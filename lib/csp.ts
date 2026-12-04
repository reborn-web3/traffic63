// Content-Security-Policy для <meta http-equiv> (platform/SECURITY.md, «Сайты»).
// Сайт — статика в бакете: заголовки бакет не ставит, поэтому CSP — через <meta>.
//
// Ограничения CSP через <meta> на статике:
// - script-src требует 'unsafe-inline': Next встраивает inline-скрипты с данными страницы,
//   плюс скрипт темы и JSON-LD в layout. Поэтому CSP здесь в первую очередь ограничивает,
//   КУДА страница может отправить данные (connect-src, form-action, img-src), а не все XSS.
// - frame-ancestors, report-uri и sandbox в <meta> не работают; HSTS — только заголовком (через CDN).
// - В `next dev` добавляются 'unsafe-eval' и ws: — их требует режим разработки; в сборку не попадают.

function originOf(url: string | undefined): string | null {
  try {
    return url ? new URL(url).origin : null;
  } catch {
    return null;
  }
}

/** Яндекс Метрика — единственный разрешённый сторонний скрипт (сейчас не подключена). */
const METRIKA = "https://mc.yandex.ru";

export function contentSecurityPolicy(): string {
  const dev = process.env.NODE_ENV === "development";
  // Переменные NEXT_PUBLIC_* подставляются при сборке — обращаться только буквально.
  const lead = originOf(process.env.NEXT_PUBLIC_LEAD_URL);
  const chatbot = originOf(process.env.NEXT_PUBLIC_CHATBOT_URL);
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", "'unsafe-inline'", METRIKA, ...(chatbot ? [chatbot] : []), ...(dev ? ["'unsafe-eval'"] : [])],
    "connect-src": ["'self'", ...(lead ? [lead] : []), ...(chatbot ? [chatbot] : []), METRIKA, ...(dev ? ["ws:"] : [])],
    "img-src": ["'self'", "data:", METRIKA],
    "media-src": ["'self'"],
    "style-src": ["'self'", "'unsafe-inline'"],
    "font-src": ["'self'"],
    "frame-src": chatbot ? [chatbot] : ["'none'"],
    "form-action": ["'self'"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
  };
  return Object.entries(directives)
    .map(([name, values]) => `${name} ${values.join(" ")}`)
    .join("; ");
}
