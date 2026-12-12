/**
 * Real projects only. Add new ones here as the package format accumulates
 * cases — never invent results or numbers. Each case has a write-up in the
 * blog (content/blog/<slug>.md); its cover doubles as the card image.
 */
export interface Work {
  id: string;
  client: string;
  title: string;
  text: string;
  url?: string;
  /** Link to a write-up of this project, e.g. a blog case study. */
  caseHref?: string;
  media:
    | { type: "image"; src: string; width: number; height: number; alt: string }
    | { type: "video"; webm: string; mp4: string; poster?: string; label: string };
  tags: ("site" | "smm" | "maps" | "ads" | "med" | "b2b")[];
}

/** A case cover from public/blog/<slug>/cover.webp (1600×900). */
const cover = (slug: string, alt: string): Work["media"] => ({
  type: "image",
  src: `/blog/${slug}/cover.webp`,
  width: 1600,
  height: 900,
  alt,
});

export const WORKS: Work[] = [
  {
    id: "rtc-direct",
    client: "RTC Телеком",
    title: "Яндекс Директ: 9 заявок за 5 дней",
    text: "Поиск и РСЯ по горячим запросам оптовых закупщиков. 9 заявок по 553 ₽ за первую рабочую неделю.",
    caseHref: "/blog/rtc-telecom-yandex-direkt/",
    media: cover("rtc-telecom-yandex-direkt", "Обложка кейса: реклама в Яндекс Директе для RTC Телеком — 9 конверсий по 553 ₽"),
    tags: ["ads", "b2b"],
  },
  {
    id: "tomatis-vk-ads",
    client: "Томатис Самара",
    title: "Реклама ВКонтакте: 8 клиентов на курс",
    text: "Реклама на родителей с переходом в сообщество. Бюджет 3 093 ₽ за месяц — 8 купленных курсов, около 240 000 ₽ выручки.",
    caseHref: "/blog/tomatis-samara-reklama-vkontakte/",
    media: cover("tomatis-samara-reklama-vkontakte", "Обложка кейса: реклама ВКонтакте для «Томатис Самара» — 8 клиентов на курс"),
    tags: ["ads", "smm", "med"],
  },
  {
    id: "tomatis-site",
    client: "Томатис Самара",
    title: "Сайт детского центра",
    text: "Многостраничный сайт с квизом, услугами и ценами и блогом. Родители находят центр в поиске и записываются сами.",
    url: "tomatis-samara.ru",
    caseHref: "/blog/tomatis-samara-sajt/",
    media: cover("tomatis-samara-sajt", "Обложка кейса: сайт детского центра «Томатис Самара»"),
    tags: ["site", "med"],
  },
  {
    id: "rtc-site",
    client: "RTC Телеком",
    title: "Корпоративный сайт с каталогом",
    text: "Онлайн-витрина производителя: каталог с характеристиками, запрос цены в один клик и SEO под оптовые запросы.",
    url: "td-rtc.ru",
    caseHref: "/blog/rtc-telecom-korporativnyj-sajt/",
    media: cover("rtc-telecom-korporativnyj-sajt", "Обложка кейса: корпоративный сайт с каталогом для RTC Телеком"),
    tags: ["site", "b2b"],
  },
  {
    id: "tomatis-vk",
    client: "Томатис Самара",
    title: "Сообщество ВКонтакте с нуля",
    text: "Обложка, меню, услуги, отзывы и формы заявок. Контент-план и публикации 2 раза в неделю.",
    caseHref: "/blog/tomatis-samara-soobshchestvo-vkontakte/",
    media: cover("tomatis-samara-soobshchestvo-vkontakte", "Обложка кейса: сообщество ВКонтакте «Томатис Самара» с нуля"),
    tags: ["smm", "med"],
  },
  {
    id: "tomatis-maps",
    client: "Томатис Самара",
    title: "Карточки на Яндекс Картах, 2ГИС и Google",
    text: "Фото, услуги с ценами, график и контакты. 336 просмотров карточки на Яндекс Картах за месяц.",
    caseHref: "/blog/tomatis-samara-karty/",
    media: cover("tomatis-samara-karty", "Обложка кейса: карточки «Томатис Самара» на Яндекс Картах, 2ГИС и Google Картах"),
    tags: ["maps", "med"],
  },
];

export const worksByTag = (tag?: string) =>
  tag ? WORKS.filter((w) => w.tags.includes(tag as Work["tags"][number])) : WORKS;
