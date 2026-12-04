/**
 * Real projects only. Add new ones here as the package format accumulates
 * cases — never invent results or numbers.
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

export const WORKS: Work[] = [
  {
    id: "tomatis-vk-ads",
    client: "Томатис Самара",
    title: "VK Реклама: ROI 3000%",
    text: "Таргет на родителей, которые ищут логопеда, и мягкий вход через экспресс-тест на сайте. Каждые 1 000 ₽ рекламы вернули 30 000 ₽ выручки.",
    caseHref: "/blog/3000-roi-effektivnaya-vk-reklama-or-reklamnyi-keis",
    media: {
      type: "image",
      src: "/images/cases/vk-ads-roi.webp",
      width: 800,
      height: 500,
      alt: "Обложка кейса: реклама ВКонтакте для «Томатис Самара» с ROI 3000%",
    },
    tags: ["ads", "smm", "med"],
  },
  {
    id: "rtc-telecom",
    client: "РТС-Телеком",
    title: "Корпоративный сайт и каталог",
    text: "Сайт торгового дома с каталогом продукции и формой заявки.",
    url: "td-rtc.ru",
    media: {
      type: "image",
      src: "/images/cases/rtc-telecom.webp",
      width: 536,
      height: 288,
      alt: "Сайт ТД «РТС-Телеком», сделанный traffic63",
    },
    tags: ["site", "b2b"],
  },
  {
    id: "tomatis-site",
    client: "Томатис Самара",
    title: "Сайт медицинского центра",
    text: "Сайт центра с описанием методики, услугами и записью на консультацию.",
    url: "tomatis-samara.ru",
    caseHref: "/blog/keis-prodvizhenie-detskogo-centra-tomatis-samara",
    media: {
      type: "video",
      webm: "/videos/0809.webm",
      mp4: "/videos/0809.mp4",
      poster: "/images/cases/tomatis-hero.webp",
      label: "Запись экрана: сайт «Томатис Самара»",
    },
    tags: ["site", "med"],
  },
  {
    id: "tomatis-vk",
    client: "Томатис Самара",
    title: "Сообщество ВКонтакте",
    text: "Оформление сообщества и регулярный контент: обложка, меню, посты.",
    url: "vk.com/tomatis_samara",
    caseHref: "/blog/keis-prodvizhenie-detskogo-centra-tomatis-samara",
    media: {
      type: "image",
      src: "/images/cases/vk-tomatis-smm.webp",
      width: 577,
      height: 354,
      alt: "Сообщество ВКонтакте «Томатис Самара», оформленное traffic63",
    },
    tags: ["smm", "med"],
  },
];

export const worksByTag = (tag?: string) =>
  tag ? WORKS.filter((w) => w.tags.includes(tag as Work["tags"][number])) : WORKS;
