"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface WhatWeDoItem {
  title: string;
  text: string;
  href: string;
  icon: React.ReactNode;
}

const ITEMS: WhatWeDoItem[] = [
  {
    title: "Создание лендингов",
    text: "Продающие одностраничники под рекламу: быстрые, адаптивные, с формой заявки и аналитикой.",
    href: "/services/web-development",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18" />
        <path d="M7 13h6M7 16h4" />
      </svg>
    ),
  },
  {
    title: "Карточки на картах",
    text: "Оформляем и продвигаем компанию в Яндекс Картах и 2ГИС: фото, отзывы, рейтинг и поток звонков.",
    href: "/services",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Ведение соцсетей",
    text: "Стратегия, контент-план, посты, Reels и сторис во ВКонтакте и Telegram — регулярно и в одном стиле.",
    href: "/services/smm",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.4A8.5 8.5 0 1 1 21 12z" />
        <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" />
      </svg>
    ),
  },
];

// The cards fade in with CSS (.reveal-on-view), not framer-motion: this block is in the
// first screen on phones, and a JS reveal kept it invisible until hydration, delaying LCP.
// The phone illustration is decorative and costly to paint (filters, endless animations):
// it appears only after the page has loaded and the browser is idle, so it does not
// compete with loading (Lighthouse TBT ~750 ms → ~150 ms on desktop).
export const WhatWeDo = () => {
  const sceneReady = useAfterLoad();
  return (
    <section id="what-we-do" className="wwd relative w-full bg-paper py-16 md:py-24 lg:py-28">
      <div className="container mx-auto px-5 md:px-10 max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_1fr] items-center gap-12 lg:gap-16">
          {/* Left: cards */}
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink-dark leading-[1.1]">
              Что мы{" "}
              <span className="font-editorial italic text-coral font-medium">делаем</span>
            </h2>
            <p className="font-body text-pencil text-base sm:text-[17px] leading-relaxed mt-4 max-w-md">
              Сайты, карты и соцсети — для стабильного потока клиентов.
            </p>

            <ul className="mt-8 flex flex-col gap-4">
              {ITEMS.map((item) => (
                <li key={item.title} className="reveal-on-view">
                  <Link href={item.href} className="wwd-card group">
                    <span className="wwd-card__icon">{item.icon}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-heading text-lg font-bold text-ink-dark">
                        {item.title}
                      </span>
                      <span className="block font-body text-sm sm:text-[15px] text-pencil leading-relaxed mt-1">
                        {item.text}
                      </span>
                    </span>
                    <span className="wwd-card__arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: phone illustration */}
          <div className={`wwd-stage${sceneReady ? " wwd-stage--ready" : ""}`} aria-hidden="true">
            <PhoneScene />
          </div>
        </div>
      </div>
    </section>
  );
};

/** True once the window has loaded and the browser is idle. */
function useAfterLoad(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idle = 0;
    const show = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(() => setReady(true), { timeout: 1500 })
        : window.setTimeout(() => setReady(true), 200);
    };
    if (document.readyState === "complete") show();
    else window.addEventListener("load", show, { once: true });
    return () => {
      window.removeEventListener("load", show);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      window.clearTimeout(idle);
    };
  }, []);
  return ready;
}

const PhoneScene = () => (
  <div className="wwd-scene">
    <div className="wwd-blob" />

    {/* Paper plane + trail */}
    <svg className="wwd-trail" viewBox="0 0 400 300" fill="none">
      <defs>
        <linearGradient id="wwd-trail-g" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f59e0b" stopOpacity="0" />
          <stop offset="0.5" stopColor="#f59e0b" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fb923c" />
        </linearGradient>
      </defs>
      <path
        className="wwd-trail__path"
        d="M40 290 C 20 200, 120 160, 190 120 S 300 60, 330 40"
        stroke="url(#wwd-trail-g)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
    <svg className="wwd-plane" viewBox="0 0 64 48">
      <path d="M2 26 62 2 40 46 30 30z" fill="#ffffff" />
      <path d="M2 26 30 30 62 2z" fill="#e2e8f0" />
      <path d="M30 30 34 44 40 46z" fill="#cbd5e1" />
      <path d="M2 26 30 30 26 34z" fill="#fb923c" />
    </svg>

    {/* Phone */}
    <div className="wwd-phone">
      <div className="wwd-phone__screen">
        <div className="wwd-phone__notch" />
        <MapBackground />
        <svg className="wwd-pin" viewBox="0 0 40 52">
          <path d="M20 51S3 32 3 19a17 17 0 0 1 34 0c0 13-17 32-17 32z" fill="#f97316" />
          <circle cx="20" cy="19" r="7" fill="#fff" />
        </svg>
        <div className="wwd-pin__shadow" />
      </div>
    </div>

    {/* Place card, as it looks in a maps app */}
    <div className="wwd-place">
      <div className="wwd-place__gallery">
        <CafePhoto />
        <div className="wwd-place__thumbs">
          <CafeCup />
          <span className="wwd-place__thumbs-last">
            <CafeCounter />
            <span className="wwd-place__more">+48</span>
          </span>
        </div>
      </div>
      <div className="wwd-place__body">
        <div className="wwd-place__title">Кофейня «Зерно»</div>
        <div className="wwd-place__meta">Кофейня · 350 м</div>
        <div className="wwd-place__rating">
          <b>4,9</b>
          <span className="wwd-place__stars">
            {[0, 1, 2, 3, 4].map((s) => (
              <svg key={s} viewBox="0 0 24 24">
                <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
              </svg>
            ))}
          </span>
          <span className="wwd-place__count">1 284 оценки</span>
        </div>
        <div className="wwd-place__status">
          <span className="wwd-place__open">Открыто</span> до 22:00
        </div>
        <div className="wwd-place__actions">
          <span className="wwd-place__btn wwd-place__btn--primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11 21 3l-8 18-2-8z" />
            </svg>
            Маршрут
          </span>
          <span className="wwd-place__btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
            </svg>
            Позвонить
          </span>
        </div>
      </div>
    </div>

    {/* Floating tiles: VK, website, Telegram */}
    <div className="wwd-tile wwd-tile--vk">
      <svg viewBox="0 0 24 24" fill="#fff">
        <path d="M12.8 17.5C6.6 17.5 3.1 13.3 3 6.5h3.1c.1 5 2.3 7.1 4 7.5V6.5h2.9v4.3c1.7-.2 3.5-2.1 4.1-4.3H20c-.5 2.7-2.4 4.6-3.8 5.4 1.4.7 3.6 2.4 4.4 5.6h-3.2c-.7-2.1-2.4-3.8-4.6-4v4z" />
      </svg>
    </div>
    <div className="wwd-tile wwd-tile--web">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M4.6 7.5h14.8M4.6 16.5h14.8" />
        <path d="M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z" />
      </svg>
    </div>
    <div className="wwd-tile wwd-tile--tg">
      <svg viewBox="0 0 24 24" fill="#fff">
        <path d="M20.7 4.3 2.9 11.2c-1.2.5-1.2 1.2-.2 1.5l4.6 1.4 1.7 5.4c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l3-14.1c.3-1.3-.5-1.8-1.5-1.4zM9.1 13.8l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3.1z" />
      </svg>
    </div>
  </div>
);

const MapBackground = () => (
  <svg className="wwd-map" viewBox="0 0 200 400" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="400" className="wwd-map__bg" />
    <g className="wwd-map__block">
      <rect x="10" y="40" width="50" height="60" rx="6" />
      <rect x="76" y="30" width="60" height="44" rx="6" />
      <rect x="150" y="50" width="44" height="70" rx="6" />
      <rect x="20" y="130" width="70" height="50" rx="6" />
      <rect x="110" y="150" width="40" height="40" rx="6" />
      <rect x="160" y="150" width="34" height="80" rx="6" />
      <rect x="0" y="210" width="60" height="70" rx="6" />
      <rect x="80" y="220" width="64" height="50" rx="6" />
      <rect x="20" y="310" width="70" height="60" rx="6" />
      <rect x="110" y="300" width="80" height="50" rx="6" />
    </g>
    <g className="wwd-map__park">
      <rect x="76" y="86" width="60" height="50" rx="10" />
    </g>
    <g className="wwd-map__road" strokeLinecap="round">
      <path d="M-10 118 L210 104" strokeWidth="9" />
      <path d="M-10 196 L210 206" strokeWidth="7" />
      <path d="M68 -10 L72 410" strokeWidth="8" />
      <path d="M150 -10 L154 410" strokeWidth="6" />
      <path d="M-10 292 L210 286" strokeWidth="8" />
      <path d="M0 400 L200 250" strokeWidth="5" />
    </g>
  </svg>
);

/* Coffee-shop interior: daylight window, pendant lamps, counter, plant */
const CafePhoto = () => (
  <svg className="wwd-place__photo" viewBox="0 0 160 84" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="wwd-cafe-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#efe4d6" />
        <stop offset="1" stopColor="#dccab4" />
      </linearGradient>
      <linearGradient id="wwd-cafe-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bfdbfe" />
        <stop offset="1" stopColor="#e0f2fe" />
      </linearGradient>
      <linearGradient id="wwd-cafe-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9a6a43" />
        <stop offset="1" stopColor="#6f4a2d" />
      </linearGradient>
      <radialGradient id="wwd-cafe-glow" cx="0.5" cy="0" r="1">
        <stop offset="0" stopColor="#fde68a" stopOpacity="0.55" />
        <stop offset="1" stopColor="#fde68a" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="160" height="84" fill="url(#wwd-cafe-wall)" />
    {/* window */}
    <rect x="8" y="10" width="52" height="40" rx="2" fill="#5b4636" />
    <rect x="10" y="12" width="48" height="36" fill="url(#wwd-cafe-sky)" />
    <path d="M10 40c8-6 14-4 20-8s14-3 28 2v14H10z" fill="#a7c4a0" opacity="0.7" />
    <path d="M34 12v36M10 30h48" stroke="#5b4636" strokeWidth="1.6" />
    {/* shelves with jars */}
    <rect x="82" y="18" width="46" height="2" fill="#7c5434" />
    <rect x="82" y="34" width="46" height="2" fill="#7c5434" />
    {[85, 93, 101, 110, 119].map((x, i) => (
      <rect key={x} x={x} y={i % 2 ? 9 : 11} width="6" height={i % 2 ? 9 : 7} rx="1.2" fill={["#c2410c", "#e7d7c1", "#78716c", "#d6a461", "#f5f5f4"][i]} />
    ))}
    {[86, 96, 106, 117].map((x, i) => (
      <circle key={x} cx={x} cy="31" r="3" fill={["#ffffff", "#e7d7c1", "#ffffff", "#d6a461"][i]} />
    ))}
    {/* pendant lamps */}
    {[72, 140].map((x) => (
      <g key={x}>
        <line x1={x} y1="0" x2={x} y2="14" stroke="#292524" strokeWidth="0.8" />
        <path d={`M${x - 6} 20 Q${x} 10 ${x + 6} 20z`} fill="#1c1917" />
        <circle cx={x} cy="20.5" r="2" fill="#fef3c7" />
        <ellipse cx={x} cy="34" rx="20" ry="16" fill="url(#wwd-cafe-glow)" />
      </g>
    ))}
    {/* plant */}
    <path d="M148 58c-2-10 2-18 6-22-1 8 0 14-2 22zM146 58c-6-6-8-12-6-18 3 5 6 10 8 18z" fill="#4d7c0f" />
    <rect x="142" y="56" width="12" height="10" rx="2" fill="#e7e5e4" />
    {/* counter with espresso machine */}
    <rect x="0" y="54" width="160" height="5" fill="#d6c3a9" />
    <rect x="0" y="59" width="160" height="25" fill="url(#wwd-cafe-wood)" />
    <path d="M0 66h160M0 74h160" stroke="#5c3d24" strokeWidth="0.6" opacity="0.6" />
    <rect x="92" y="40" width="30" height="14" rx="2" fill="#a8a29e" />
    <rect x="94" y="42" width="26" height="4" rx="1" fill="#d6d3d1" />
    <rect x="100" y="47" width="3" height="5" fill="#44403c" />
    <rect x="111" y="47" width="3" height="5" fill="#44403c" />
    <rect x="70" y="48" width="7" height="6" rx="1" fill="#ffffff" />
    <rect x="78" y="49" width="5" height="5" rx="1" fill="#f5f5f4" />
  </svg>
);

/* Barista pouring latte art — second gallery frame */
const CafeCounter = () => (
  <svg className="wwd-place__thumb" viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice">
    <rect width="60" height="60" fill="#3f2e22" />
    <rect y="38" width="60" height="22" fill="#6f4a2d" />
    <circle cx="20" cy="22" r="10" fill="#fde68a" opacity="0.35" />
    <path d="M18 38h20l-2 12H20z" fill="#f8f5f0" />
    <path d="M38 41c4 0 4 6 0 6" stroke="#f8f5f0" strokeWidth="2" fill="none" />
    <path d="M30 14h10l-2 10h-6z" fill="#d6d3d1" />
    <path d="M32 24c0 5 -2 9 -4 14" stroke="#f3e3cf" strokeWidth="2" fill="none" />
  </svg>
);

/* Top-down latte on a wooden table */
const CafeCup = () => (
  <svg className="wwd-place__thumb" viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice">
    <rect width="60" height="60" fill="#b7835a" />
    <path d="M0 14h60M0 31h60M0 48h60" stroke="#a0704b" strokeWidth="1.2" />
    <ellipse cx="47" cy="34" rx="7" ry="3" fill="#f4efe8" transform="rotate(-20 47 34)" />
    <circle cx="28" cy="30" r="17" fill="#f8f5f0" />
    <circle cx="28" cy="30" r="13" fill="#c08552" />
    <path d="M28 21c-4 3-5 7-3 11 1 2 3 3 3 6 0-3 2-4 3-6 2-4 1-8-3-11z" fill="#f3e3cf" />
    <path d="M28 24v13" stroke="#c08552" strokeWidth="0.8" />
  </svg>
);
