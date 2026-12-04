// Отправка заявки в функцию lead (platform/lead). Контракт — platform/lead/README.md.
// Работает только в браузере.

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const STORAGE_KEY = "lead:first-visit";

/** Поля, которые заполняет посетитель. Остальное (site, page, utm…) добавляет submitLead. */
export type LeadInput = {
  /** id формы из настроек сайта в sites.json; по умолчанию "default" */
  form?: string;
  name?: string;
  phone?: string;
  email?: string;
  /** Другой способ связи: Telegram @username, ссылка VK/t.me, иностранный номер. ≤ 100 символов */
  contact?: string;
  message?: string;
  /** Доп. поля формы: ≤ 20 пар, ключ ≤ 40, значение ≤ 500 символов */
  fields?: Record<string, string>;
  /** Галочка согласия на обработку ПД */
  consent: boolean;
  /** Honeypot: человек его не видит и не заполняет */
  website?: string;
  /** Токен SmartCaptcha — только у сайтов с captcha: true */
  captcha?: string;
  /** Время отрисовки формы, мс */
  ts: number;
};

export type LeadError =
  | "validation" // 400: неверные поля или нет согласия
  | "captcha" // 400: капча не прошла
  | "origin" // 403: неизвестный сайт или чужой домен
  | "too_large" // 413
  | "rate_limit" // 429: лимит шлюза
  | "delivery" // 502: письмо не ушло — показываем телефон
  | "network" // запрос не дошёл (нет сети, CORS, таймаут)
  | "config" // не заданы NEXT_PUBLIC_LEAD_URL / NEXT_PUBLIC_SITE_ID
  | "unknown";

export type LeadResult =
  | { ok: true; id: string }
  | { ok: false; error: LeadError; fields?: string[]; status?: number };

type FirstVisit = { utm: Record<string, string>; referrer: string };

/**
 * Запоминает UTM-метки и внешний referrer при первом заходе в рамках сессии.
 * Вызывается на каждой странице (компонент UtmCapture в layout); пишет только один раз,
 * поэтому переходы по сайту метки не затирают.
 */
export function captureFirstVisit(): void {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const value = params.get(key);
      if (value) utm[key] = value.slice(0, 200);
    }
    const data: FirstVisit = { utm, referrer: document.referrer.slice(0, 500) };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // sessionStorage недоступен (приватный режим, запрет cookies) — работаем без меток.
  }
}

function readFirstVisit(): FirstVisit {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<FirstVisit>;
      return { utm: parsed.utm ?? {}, referrer: parsed.referrer ?? "" };
    }
  } catch {
    // см. выше
  }
  return { utm: {}, referrer: "" };
}

const ERROR_BY_STATUS: Record<number, LeadError> = {
  403: "origin",
  413: "too_large",
  429: "rate_limit",
  502: "delivery",
};

export type SubmitOptions = {
  /** Для тестов; по умолчанию глобальный fetch */
  fetch?: typeof fetch;
  /** Таймаут запроса, мс */
  timeoutMs?: number;
};

export async function submitLead(input: LeadInput, options: SubmitOptions = {}): Promise<LeadResult> {
  // Переменные NEXT_PUBLIC_* подставляются в код при сборке — обращаться только так, буквально.
  const url = process.env.NEXT_PUBLIC_LEAD_URL;
  const site = process.env.NEXT_PUBLIC_SITE_ID;
  if (!url || !site) {
    console.error("lead: не заданы NEXT_PUBLIC_LEAD_URL или NEXT_PUBLIC_SITE_ID");
    return { ok: false, error: "config" };
  }

  const firstVisit = readFirstVisit();
  const body = {
    site,
    form: input.form ?? "default",
    name: input.name ?? "",
    phone: input.phone ?? "",
    email: input.email ?? "",
    contact: input.contact ?? "",
    message: input.message ?? "",
    fields: input.fields ?? {},
    page: window.location.pathname,
    utm: firstVisit.utm,
    referrer: firstVisit.referrer || document.referrer,
    consent: input.consent,
    captcha: input.captcha ?? "",
    website: input.website ?? "",
    ts: input.ts,
  };

  const doFetch = options.fetch ?? fetch;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 15000);

  let response: Response;
  try {
    response = await doFetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch {
    return { ok: false, error: "network" };
  } finally {
    clearTimeout(timer);
  }

  let data: { ok?: boolean; id?: string; error?: string; fields?: string[] } = {};
  try {
    data = await response.json();
  } catch {
    // 429 от шлюза и прочие ответы без JSON
  }

  if (response.ok && data.ok === true) {
    return { ok: true, id: typeof data.id === "string" ? data.id : "" };
  }

  if (response.status === 400) {
    return data.error === "captcha"
      ? { ok: false, error: "captcha", status: 400 }
      : {
          ok: false,
          error: "validation",
          fields: Array.isArray(data.fields) ? data.fields : [],
          status: 400,
        };
  }

  return {
    ok: false,
    error: ERROR_BY_STATUS[response.status] ?? "unknown",
    status: response.status,
  };
}
