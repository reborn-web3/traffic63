export const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://traffic63.ru/#organization",
  name: "traffic63",
  url: "https://traffic63.ru",
  logo: "https://traffic63.ru/favicon.svg",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+7 (919) 803-72-32",
      contactType: "customer service",
      areaServed: "RU",
      availableLanguage: ["Russian"],
    },
  ],
  sameAs: [
    "https://t.me/manager_traffic63",
    "https://vk.ru/traffic63.agency",
  ],
} as const;

export const jsonLdLocalBusiness = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://traffic63.ru/#localbusiness",
  name: "traffic63",
  image: "https://traffic63.ru/favicon.svg",
  url: "https://traffic63.ru",
  telephone: "+7 (919) 803-72-32",
  description:
    "Сайт, карточки в Яндекс Картах и 2ГИС, сообщество ВКонтакте и реклама в Яндекс Директе и VK — под ключ. Три тарифа: запуск от 30 000 ₽, ведение от 15 000 ₽ в месяц.",
  email: "traffic63.agency@mail.ru",
  priceRange: "от 15 000 ₽",
  areaServed: "RU",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Самара",
    addressCountry: "RU",
  },
  sameAs: [
    "https://t.me/manager_traffic63",
    "https://vk.ru/traffic63.agency",
  ],
} as const;

export const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://traffic63.ru/#website",
  name: "traffic63",
  url: "https://traffic63.ru",
  inLanguage: "ru",
} as const;

const SITE = "https://traffic63.ru";

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      // Pages are served with a trailing slash (static export, trailingSlash: true).
      item: `${SITE}${item.path.endsWith("/") ? item.path : `${item.path}/`}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function serviceJsonLd(service: { name: string; description: string; path: string; price: number }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: `${SITE}${service.path}`,
    areaServed: [{ "@type": "City", name: "Самара" }, { "@type": "Country", name: "Россия" }],
    provider: { "@id": `${SITE}/#localbusiness` },
    offers: {
      "@type": "Offer",
      price: String(service.price),
      priceCurrency: "RUB",
    },
  };
}

export function getBlogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": "https://traffic63.ru/blog/#blog",
    name: "Блог traffic63 — как малому бизнесу быть заметным в интернете",
    description:
      "Практические советы о сайтах, карточках в Яндекс Картах и 2ГИС и соцсетях для малого бизнеса.",
    url: "https://traffic63.ru/blog/",
    publisher: {
      "@id": "https://traffic63.ru/#organization",
    },
  };
}

export function getArticleJsonLd(post: {
  title: string;
  excerpt?: string;
  date?: string;
  author?: string;
  imageUrl?: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${post.url.replace(/\/$/, "")}/#article`,
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl || "https://traffic63.ru/favicon.svg",
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Person",
      name: post.author || "Команда traffic63",
    },
    publisher: {
      "@id": "https://traffic63.ru/#organization",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": post.url,
    },
  };
}
