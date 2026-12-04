import { NICHES } from "./niches";
import { SERVICES } from "./services";

/** Every menu, footer column and cross-link block reads from here. */
export const SERVICE_LINKS = SERVICES.map((s) => ({
  href: `/services/${s.slug}`,
  label: s.hero.eyebrow,
  title: s.name,
  text: s.teaser,
}));

export const NICHE_LINKS = NICHES.map((n) => ({
  href: `/for/${n.slug}`,
  label: n.name,
  title: n.name,
  text: n.teaser,
}));

export const MAIN_NAV = [
  { label: "Тарифы", href: "/prices" },
  { label: "Работы", href: "/works" },
  { label: "Блог", href: "/blog" },
  { label: "Контакты", href: "/contacts" },
];
