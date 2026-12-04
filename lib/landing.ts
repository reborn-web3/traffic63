import type { FaqItem } from "./offer";

/** Shape shared by service pages (/services/[slug]) and niche pages (/for/[slug]). */
export interface LandingData {
  slug: string;
  /** Short name used in menus, breadcrumbs and cross-links. */
  name: string;
  /** One line for cross-link cards. */
  teaser: string;
  meta: {
    title: string;
    description: string;
    keywords: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    titleAfter?: string;
    lead: string;
    bullets: string[];
    cta: string;
  };
  visual:
    | { kind: "web" }
    | { kind: "smm" }
    | { kind: "maps"; query: string; name: string }
    | { kind: "support" }
    | { kind: "ads" }
    | { kind: "niche"; query: string; name: string; posts: { tag: string; text: string }[] };
  pains: {
    title: string;
    accent: string;
    items: { title: string; text: string }[];
  };
  included: {
    title: string;
    accent: string;
    lead?: string;
    groups: { label: string; price: string; items: string[] }[];
  };
  faq: FaqItem[];
  /** Which tariff the page sells; default «Старт» (two steps). */
  tariff?: "start" | "growth";
  /** Works with this tag are shown; omitted → all works. */
  worksTag?: string;
  formMessage: string;
}
