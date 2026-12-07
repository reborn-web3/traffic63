/**
 * Single source of truth for the offer: prices, plan contents, terms, contacts
 * and the questions every page answers. Every page reads from here, so the
 * numbers can never disagree between the home page, /prices and service pages.
 *
 * Lines marked `TODO(confirm)` are drafts of business policy written while
 * restructuring the site — check them against how the agency actually works.
 */

export const CONTACTS = {
  phone: "+7 (919) 803-72-32",
  phoneHref: "tel:+79198037232",
  telegram: "@manager_traffic63",
  telegramUrl: "https://t.me/manager_traffic63",
  vkUrl: "https://vk.ru/traffic63.agency",
  email: "traffic63.agency@mail.ru",
  city: "Самара",
  geo: "Самара · работаем по всей России",
} as const;

/**
 * Who stands behind the site: used by /privacy (оператор ПД) and /terms (исполнитель).
 * TODO(confirm): fill in the real details. Until `name` is set, the pages
 * show no requisites block, and an offer without the seller's name is weak.
 */
export const LEGAL = {
  /** e.g. «ИП Иванов Иван Иванович» or «ООО „Трафик 63“». */
  name: "",
  inn: "",
  /** ОГРНИП for an ИП, ОГРН for an ООО. */
  ogrn: "",
  address: "",
  /** Date of the current edition of /privacy and /terms. */
  edition: "5 декабря 2026 г.",
} as const;

/**
 * «Старт» — the entry tariff. Service and niche pages sell it, so these two
 * numbers are the ones most pages quote.
 */
export const PRICES = {
  launch: 30000,
  monthly: 15000,
} as const;

/** «Про» and «Ультра». */
export const GROWTH_PRICES = {
  launch: 70000,
  monthly: 30000,
} as const;
export const CUSTOM_FROM = 150000;

export const formatRub = (n: number) =>
  `${n.toLocaleString("ru-RU").replace(/ /g, " ")} ₽`;

// TODO(confirm): real launch time from brief to going live.
export const LAUNCH_TERM = "до 14 рабочих дней";

/* ------------------------------------------------------------------ */
/* Tariffs: Старт → Про → Ультра                              */
/* ------------------------------------------------------------------ */

export interface Tariff {
  id: "start" | "growth" | "custom";
  name: string;
  /** Who it's for, one line. */
  tagline: string;
  /** Badge on the card; only factual labels, never "popular". */
  badge?: string;
  launch: { price: number; from?: boolean; note: string };
  monthly: { price?: number; note: string };
  /** Line in front of the list, e.g. "Всё из «Старта», плюс:". */
  includesPrev?: string;
  launchItems: string[];
  monthlyItems: string[];
  cta: string;
  formMessage: string;
  accent?: boolean;
}

export const TARIFFS: Tariff[] = [
  {
    id: "start",
    name: "Старт",
    tagline: "Чтобы вас нашли: кафе, салон, мастер, кабинет",
    launch: { price: PRICES.launch, note: "запуск, разово" },
    monthly: { price: PRICES.monthly, note: "ведение в месяц" },
    launchItems: [
      "Лендинг под вашу услугу",
      "Карточки в 2ГИС и Яндекс Картах",
      "Сообщество ВКонтакте или Telegram",
      "Первые посты и оформление",
    ],
    monthlyItems: [
      "Домен, хостинг и техподдержка сайта",
      "Ответы на отзывы на картах",
      "Регулярные посты в соцсети",
      "Правки по сайту, карточкам и сообществу",
    ],
    cta: "Выбрать «Старт»",
    formMessage: `Здравствуйте! Интересует тариф «Старт»: запуск за ${formatRub(PRICES.launch)} и ведение.`,
  },
  {
    id: "growth",
    name: "Про",
    tagline: "Чтобы заявки шли каждый день: сайт + реклама",
    launch: { price: GROWTH_PRICES.launch, note: "запуск, разово" },
    monthly: { price: GROWTH_PRICES.monthly, note: "ведение в месяц" },
    includesPrev: "Всё из «Старта», плюс:",
    launchItems: [
      "Многостраничный сайт: услуги, цены, о вас",
      "Блог для статей и поиска",
      "Настройка Яндекс Директа и VK Рекламы",
      "Метрика и цели: видно, откуда заявки",
    ],
    monthlyItems: [
      "Ведение рекламы в Директе и VK",
      "Статьи в блог",
      "Отчёт: заявки и цена заявки",
    ],
    cta: "Выбрать «Про»",
    formMessage: `Здравствуйте! Интересует тариф «Про»: сайт, реклама в Яндекс Директе и VK.`,
  },
  {
    id: "custom",
    name: "Ультра",
    tagline: "Интернет-магазин или сервис с личным кабинетом",
    launch: { price: CUSTOM_FROM, from: true, note: "точная цена — после брифа" },
    monthly: { note: "ведение — по смете" },
    includesPrev: "Всё из «Про», плюс:",
    launchItems: [
      "Каталог, корзина и онлайн-оплата",
      "Личный кабинет и админка",
      "Интеграции: 1С, CRM, доставка",
    ],
    monthlyItems: [
      "Поддержка и развитие проекта",
      "Реклама и контент как в «Про»",
    ],
    cta: "Обсудить проект",
    formMessage: "Здравствуйте! Хочу обсудить тариф «Ультра» (интернет-магазин / сервис).",
  },
];

/** «Старт» as two steps (launch → monthly), for service and niche pages. */
export interface Plan {
  id: "launch" | "support";
  step: string;
  name: string;
  price: number;
  note: string;
  items: string[];
  cta: string;
  formMessage: string;
  accent?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "launch",
    step: "Шаг 1 · разово",
    name: "Запуск",
    price: PRICES.launch,
    note: "разовый платёж",
    items: [
      "Лендинг под вашу услугу",
      "Карточки в 2ГИС и Яндекс Картах",
      "Сообщество ВКонтакте или Telegram",
      "Первые посты и оформление",
    ],
    cta: "Запустить",
    formMessage: "Здравствуйте! Хочу запуск под ключ: сайт, карты и соцсеть.",
  },
  {
    id: "support",
    step: "Шаг 2 · каждый месяц",
    name: "Ведение",
    price: PRICES.monthly,
    note: "в месяц, фиксированная цена",
    items: [
      "Домен, хостинг и техподдержка сайта",
      "Ответы на отзывы в 2ГИС и Яндекс Картах",
      "Регулярные посты в соцсети",
      "Правки по сайту, карточкам и сообществу",
    ],
    cta: "Подключить ведение",
    formMessage: "Здравствуйте! Интересует ежемесячное ведение за 15 000 ₽.",
    accent: true,
  },
];

/** What is explicitly outside the package — stated up front to avoid surprises. */
export const NOT_INCLUDED = [
  "Рекламный бюджет — вы платите его напрямую в рекламный кабинет, без нашей наценки",
  "Профессиональная фото- и видеосъёмка",
  "Платные сервисы: онлайн-запись, касса, эквайринг, CRM (подключим ваши)",
];

export interface Step {
  title: string;
  text: string;
}

export const PROCESS_STEPS: Step[] = [
  {
    title: "Созвон 15 минут",
    text: "Узнаём, чем вы занимаетесь, кто ваши клиенты и что уже есть: сайт, карточки, группа.",
  },
  {
    title: "Материалы",
    text: "Вы присылаете фото, прайс и контакты. Тексты, структуру и оформление делаем мы.",
  },
  {
    title: "Запуск",
    text: `Собираем сайт, оформляем карточки и сообщество, показываем и вносим правки. Срок — ${LAUNCH_TERM}.`,
  },
  {
    title: "Ведение",
    text: "Каждый месяц: сайт работает, отзывы с ответами, посты выходят. Вы занимаетесь бизнесом.",
  },
];

export const FROM_CLIENT = [
  "30 минут на созвон",
  "Фото работ, помещения или команды (можно с телефона)",
  "Прайс и контакты",
  "Доступ к карточкам, если они уже есть",
];

/**
 * "Why not hire someone" comparison.
 * TODO(confirm): the market estimates for an employee and freelancers in Samara.
 */
export const COMPARE = {
  columns: ["Штатный маркетолог", "Три фрилансера", "traffic63"],
  rows: [
    { label: "Стоимость в месяц", values: ["от 50 000 ₽ + налоги", "30 000–45 000 ₽", `от ${formatRub(PRICES.monthly)}`] },
    { label: "Сайт, карты и соцсеть", values: ["Если умеет всё сразу", "Каждый — своё", "Всё в одних руках"] },
    { label: "С кем решать вопросы", values: ["С сотрудником", "С тремя людьми", "С одним менеджером"] },
    { label: "Отпуск и больничный", values: ["Работа стоит", "Кто-то пропадает", "Работаем без пауз"] },
    { label: "Цена известна заранее", values: ["Плюс налоги и рабочее место", "Каждый выставляет своё", "Да, фиксированная"] },
  ],
};

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ = {
  whichTariff: {
    question: "Какой тариф выбрать?",
    answer:
      "«Старт» — если клиенты приходят по рекомендации и с карт, и нужно, чтобы вас было видно в интернете. «Про» — если хотите, чтобы заявки шли каждый день: многостраничный сайт и реклама в Яндекс Директе и VK. «Ультра» — если нужен интернет-магазин или сервис с оплатой и личным кабинетом. Не уверены — напишите, подскажем на созвоне.",
  },
  // TODO(confirm): estimate is fixed in the contract before work starts.
  customEstimate: {
    question: "Почему у тарифа «Ультра» цена «от»?",
    answer:
      "Интернет-магазины и сервисы слишком разные: где-то 20 товаров и оплата картой, где-то обмен с 1С и доставка по всей России. Поэтому сначала бриф, потом смета с точной ценой и сроками. Смету фиксируем в договоре до начала работ — в процессе она не растёт.",
  },
  // TODO(confirm): how switching tariffs is billed.
  switchTariff: {
    question: "Можно начать со «Старта» и перейти на «Про»?",
    answer:
      "Да. Ведение пересчитаем по новому тарифу со следующего месяца, а стоимость доработки сайта и запуска рекламы назовём заранее, до начала работ.",
  },
  launchIncluded: {
    question: `Что входит в «Старт» за ${formatRub(PRICES.launch)}?`,
    answer:
      "Одностраничный сайт под вашу услугу, оформленные карточки в 2ГИС и Яндекс Картах, сообщество ВКонтакте или Telegram и первые посты, чтобы страница не выглядела пустой. Тексты и оформление делаем мы.",
  },
  supportIncluded: {
    question: `Что входит в ведение «Старта» за ${formatRub(PRICES.monthly)} в месяц?`,
    answer:
      "Домен, хостинг и техническая поддержка сайта, ответы на отзывы в 2ГИС и Яндекс Картах, регулярные посты в соцсети и правки: новые цены, часы работы, акции. Раз в месяц присылаем короткий отчёт, что сделано.",
  },
  term: {
    question: "Сколько времени занимает запуск?",
    answer: `${LAUNCH_TERM.charAt(0).toUpperCase() + LAUNCH_TERM.slice(1)} с момента, когда у нас есть материалы: фото, прайс и контакты. Модерация карточек на картах может занять дополнительно несколько дней — это зависит от площадки.`,
  },
  // TODO(confirm): exit policy — domain transfer and notice period.
  exit: {
    question: "Сайт и домен будут моими? Что если я захочу уйти?",
    answer:
      "Пока идёт ведение, домен и сервер обслуживаем мы — вам не нужно разбираться с продлениями и хостингом. Если решите прекратить, предупредите за месяц: перенесём домен на вас и передадим файлы сайта. Карточки на картах и сообщество с самого начала оформляются на вас.",
  },
  // Confirmed: no minimum term on any tariff.
  supportRequired: {
    question: "Обязательно ли подключать ведение после запуска?",
    answer:
      "Ведение — это то, что держит сайт онлайн и не даёт карточкам и сообществу зарасти. Минимального срока нет ни в одном тарифе: можно остановить в любой месяц, предупредив заранее.",
  },
  ads: {
    question: "Реклама входит в тариф?",
    answer:
      "В «Старт» — нет: он про то, чтобы вас было видно, — сайт, карты и соцсеть. Настройка и ведение рекламы в Яндекс Директе и VK Рекламе входят в «Про». Рекламный бюджет оплачивается отдельно, напрямую в рекламный кабинет, — его размер подбираем вместе под вашу нишу и город.",
  },
  contract: {
    question: "Работаете по договору?",
    answer:
      "Да. Заключаем договор с ИП или ООО, предоставляем закрывающие документы, работаем по безналичному расчёту.",
  },
  // TODO(confirm): payment schedule.
  payment: {
    question: "Как происходит оплата?",
    answer:
      "По договору и счёту: запуск оплачивается перед началом работ, ведение — в начале каждого месяца. Цена тарифа фиксированная и не меняется в процессе; у тарифа «Ультра» — по смете, согласованной до старта.",
  },
  geo: {
    question: "Вы работаете только в Самаре?",
    answer:
      "Мы из Самары, но работаем по всей России: созвоны, материалы и согласования проходят онлайн.",
  },
} satisfies Record<string, FaqItem>;
