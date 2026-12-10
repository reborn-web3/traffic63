import { Suspense } from "react";
import type { Metadata } from "next";
import { Nunito, Geist, Lora } from "next/font/google";
import { jsonLdOrganization, jsonLdLocalBusiness, jsonLdWebSite } from "@/lib/jsonld";
import { CookieBanner } from "@/components/layout/CookieBanner";
import UtmCapture from "@/components/layout/UtmCapture";
import YandexMetrikaHit from "@/components/layout/YandexMetrikaHit";
import { contentSecurityPolicy } from "@/lib/csp";
import Script from "next/script";
import "./globals.css";

// Variable fonts: one file per subset. Lora is only used for the italic accents.
const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  variable: "--font-nunito",
  display: "swap",
});

// Only the body font is preloaded: on a slow phone network every preloaded font
// competes with the critical CSS. Headings and accents swap in when they arrive
// (next/font's fallback metrics keep the layout from shifting).
const geist = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist",
  display: "swap",
  preload: false,
});

const lora = Lora({
  subsets: ["latin", "cyrillic"],
  style: ["italic"],
  variable: "--font-lora",
  display: "swap",
  preload: false,
});

/**
 * Default metadata used as a baseline for all routes.
 * Individual pages can override by exporting their own `generateMetadata`.
 */
const defaultMetadata: Metadata = {
  title: "traffic63 — сайт, Яндекс Карты, 2ГИС и соцсеть для бизнеса под ключ | Самара",
  description:
    "Сайт, карточки в Яндекс Картах и 2ГИС, сообщество ВКонтакте и реклама для бизнеса — под ключ. Три тарифа, запуск от 30 000 ₽, ведение от 15 000 ₽ в месяц. Самара и вся Россия.",
  keywords:
    "сайт для малого бизнеса самара, оформление яндекс карт и 2гис, ведение группы вконтакте, продвижение малого бизнеса в интернете, traffic63",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ru"
      className={`${nunito.variable} ${geist.variable} ${lora.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy()} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme');
                if (!theme) {
                  theme = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
                }
                document.documentElement.setAttribute('data-theme', theme);
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              })()
            `
          }}
        />
        {/* JSON‑LD Schemas for rich search results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdLocalBusiness),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdWebSite),
          }}
        />
        {/* Favicon links for all devices & browsers */}
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32x32.png?v=2" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png?v=2" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
        {/* Yandex.Metrika counter */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
              })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=114972517', 'ym');

              ym(114972517, 'init', {ssr:true, webvisor:true, clickmap:true, referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
            `,
          }}
        />
        {/* /Yandex.Metrika counter */}
      </head>
      <body suppressHydrationWarning>
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://mc.yandex.ru/watch/114972517"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>
        {children}
        <CookieBanner />
        <UtmCapture />
        <Suspense fallback={null}>
          <YandexMetrikaHit />
        </Suspense>
        {/* Traffic63 Chatbot Embed (Active when NEXT_PUBLIC_CHATBOT_URL is configured) */}
        {process.env.NEXT_PUBLIC_CHATBOT_URL && (
          <Script
            src={process.env.NEXT_PUBLIC_CHATBOT_URL}
            data-bot-id="e8c0b20c-d986-4f4e-8a52-7cd2b0e4347c"
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}

/**
 * Generates metadata for every route. The `defaultMetadata` object provides
 * baseline values; routes may override by exporting their own `generateMetadata`.
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    ...defaultMetadata,
    metadataBase: new URL("https://traffic63.ru"),
    // No canonical here on purpose: a root canonical is inherited by every
    // route and tells search engines each page is a copy of the home page.
    // Each page sets its own `alternates.canonical`.
    openGraph: {
      title: defaultMetadata.title as string,
      description: defaultMetadata.description as string,
      siteName: "traffic63",
      images: [
        {
          url: "/favicon.svg",
          width: 240,
          height: 240,
          alt: "traffic63 — сайт, карты и соцсеть для бизнеса под ключ",
        },
      ],
      locale: "ru_RU",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    twitter: {
      card: "summary_large_image",
      title: defaultMetadata.title as string,
      description: defaultMetadata.description as string,
      images: ["/favicon.svg"],
    },
    other: {
      "geo.region": "RU-SAM",
      "geo.placename": "Самара",
      "geo.position": "53.21245;50.14441",
      "ICBM": "53.21245, 50.14441",
    },
  };
}
