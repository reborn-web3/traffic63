// Невидимая Yandex SmartCaptcha для формы заявки (platform/lead/README.md, «Капча»).
//
// Включается переменной сборки NEXT_PUBLIC_SMARTCAPTCHA_KEY (клиентский ключ капчи).
// Без неё капчи нет и форма работает как раньше. Порядок включения:
//   1) задеплоить сайт с ключом — форма начинает присылать токен;
//   2) потом включить `captcha: true` у сайта в platform/sites.json и положить серверный
//      ключ в Lockbox lead-secrets → SMARTCAPTCHA_SERVER_KEY.
// Наоборот нельзя: функция lead отклонит заявки без токена.
//
// Скрипт грузится только при первой отправке формы, а не при открытии страницы:
// не тормозит сайт и не обращается к Яндексу у тех, кто форму не трогал.

const SCRIPT_SRC = "https://smartcaptcha.cloud.yandex.ru/captcha.js?render=onload&onload=__t63CaptchaReady";
/** Домены капчи для CSP (lib/csp.ts). */
export const CAPTCHA_ORIGINS = ["https://smartcaptcha.cloud.yandex.ru", "https://smartcaptcha.yandexcloud.net"];
/** Дольше ждать нельзя: человек решит, что форма зависла. */
const LOAD_TIMEOUT_MS = 10000;
const SOLVE_TIMEOUT_MS = 120000;

type SmartCaptcha = {
  render(container: HTMLElement, params: Record<string, unknown>): number;
  execute(widgetId?: number): void;
  reset(widgetId?: number): void;
  getResponse(widgetId?: number): string;
  subscribe(widgetId: number, event: string, cb: (arg?: unknown) => void): () => void;
};

declare global {
  interface Window {
    smartCaptcha?: SmartCaptcha;
    __t63CaptchaReady?: () => void;
  }
}

export function captchaKey(): string {
  // NEXT_PUBLIC_* подставляется при сборке — обращаться только буквально.
  return process.env.NEXT_PUBLIC_SMARTCAPTCHA_KEY ?? "";
}

let loading: Promise<SmartCaptcha> | null = null;

function loadScript(): Promise<SmartCaptcha> {
  if (window.smartCaptcha) return Promise.resolve(window.smartCaptcha);
  if (loading) return loading;
  loading = new Promise<SmartCaptcha>((resolve, reject) => {
    const timer = setTimeout(() => fail(new Error("captcha: load timeout")), LOAD_TIMEOUT_MS);
    function fail(err: Error) {
      clearTimeout(timer);
      script.remove();
      loading = null; // следующая отправка попробует ещё раз
      reject(err);
    }
    window.__t63CaptchaReady = () => {
      clearTimeout(timer);
      if (window.smartCaptcha) resolve(window.smartCaptcha);
      else fail(new Error("captcha: no smartCaptcha"));
    };
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onerror = () => fail(new Error("captcha: script error"));
    document.head.appendChild(script);
  });
  return loading;
}

export type CaptchaOutcome =
  | { ok: true; token: string }
  /** closed — человек закрыл окно с заданием; error — капча не загрузилась или сломалась */
  | { ok: false; reason: "closed" | "error" };

const widgets = new WeakMap<HTMLElement, number>();

/**
 * Запускает проверку и ждёт токен. Обычно человек ничего не видит;
 * подозрительным показывается задание. Токен одноразовый — вызывать на каждую отправку.
 */
export async function getCaptchaToken(container: HTMLElement): Promise<CaptchaOutcome> {
  const sitekey = captchaKey();
  if (!sitekey) return { ok: true, token: "" };

  let api: SmartCaptcha;
  try {
    api = await loadScript();
  } catch (err) {
    console.error(err);
    return { ok: false, reason: "error" };
  }

  let widgetId = widgets.get(container);
  if (widgetId === undefined) {
    widgetId = api.render(container, {
      sitekey,
      invisible: true,
      hideShield: true, // уведомление о SmartCaptcha выведено текстом под формой
      hl: "ru",
    });
    widgets.set(container, widgetId);
  } else {
    api.reset(widgetId);
  }

  const id = widgetId;
  return new Promise<CaptchaOutcome>((resolve) => {
    const unsubs: Array<() => void> = [];
    const timer = setTimeout(() => done({ ok: false, reason: "error" }), SOLVE_TIMEOUT_MS);
    let settled = false;
    function done(outcome: CaptchaOutcome) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      unsubs.forEach((u) => u());
      resolve(outcome);
    }
    unsubs.push(
      api.subscribe(id, "success", (token) => done({ ok: true, token: String(token ?? "") })),
      // Окно задания закрывается и после решения: даём success прийти, потом проверяем токен.
      api.subscribe(id, "challenge-hidden", () =>
        setTimeout(() => {
          const token = api.getResponse(id);
          done(token ? { ok: true, token } : { ok: false, reason: "closed" });
        }, 500),
      ),
      api.subscribe(id, "network-error", () => done({ ok: false, reason: "error" })),
      api.subscribe(id, "javascript-error", () => done({ ok: false, reason: "error" })),
    );
    api.execute(id);
  });
}
