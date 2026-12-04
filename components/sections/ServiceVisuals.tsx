"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LazyVideo } from "@/components/ui/LazyVideo";

export type ServiceSlug = "web-development" | "smm";

interface BrowserFrameProps {
  url: string;
  showLock?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const BrowserFrame = ({
  url,
  showLock = false,
  children,
  footer,
}: BrowserFrameProps) => (
  <div className="w-full max-w-[600px] mx-auto select-none">
    <div className="rounded-[22px] bg-paper dark:bg-paper-dark border border-line-blue/90 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_56px_-15px_rgba(37,99,235,0.16)]">
      {/* macOS-style browser top bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-paper-dark/90 dark:bg-paper/70 border-b border-line-blue/80">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>

        <div className="flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-paper dark:bg-paper-dark border border-line-blue/80 text-[11px] font-body font-semibold text-pencil max-w-[70%] truncate">
          {showLock && (
            <svg
              className="w-3 h-3 text-mint shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          )}
          <span className="truncate">{url}</span>
        </div>

        <div className="w-10" aria-hidden="true" />
      </div>

      {/* Browser viewport */}
      <div className="relative">{children}</div>
    </div>
    {footer}
  </div>
);

/* ── 1. Web Development Interactive Case Browser ─────────────────── */
const WEB_CASES = [
  {
    url: "td-rtc.ru",
    label: "RTC Телеком — корпоративный сайт и каталог",
    type: "image" as const,
  },
  {
    url: "tomatis-samara.ru",
    label: "Томатис Самара — сайт медицинского центра",
    type: "video" as const,
  },
];

const WebDevVisual = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const current = WEB_CASES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? WEB_CASES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === WEB_CASES.length - 1 ? 0 : prev + 1));
  };

  return (
    <BrowserFrame
      url={current.url}
      showLock
      footer={
        <div className="flex items-center justify-center gap-2 mt-4">
          {WEB_CASES.map((item, idx) => (
            <button
              key={item.url}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Показать кейс ${idx + 1}: ${item.label}`}
              aria-current={activeSlide === idx ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                activeSlide === idx
                  ? "w-6 bg-coral"
                  : "w-2 bg-line-blue hover:bg-pencil/50"
              }`}
            />
          ))}
        </div>
      }
    >
      <div className="relative aspect-[1024/550] w-full bg-paper-dark overflow-hidden">
        {current.type === "image" ? (
          <Image
            src="/images/cases/rtc-main.webp"
            alt="Корпоративный сайт RTC Телеком — кейс traffic63"
            fill
            sizes="(max-width: 768px) 100vw, 600px"
            className="object-cover object-left-top"
            priority
          />
        ) : (
          <div className="relative w-full h-full bg-ink-dark">
            <LazyVideo
              className="w-full h-full object-cover"
              webm="/videos/0809.webm"
              mp4="/videos/0809.mp4"
              poster="/images/cases/tomatis-hero.webp"
              label="Демонстрация разработанного сайта Томатис Самара"
            />
          </div>
        )}

        {/* Prev / Next case controls */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Предыдущий проект"
          className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/95 border border-line-blue shadow-md flex items-center justify-center text-ink-dark hover:text-coral hover:border-coral/50 transition-all cursor-pointer active:scale-95"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Следующий проект"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 dark:bg-slate-900/95 border border-line-blue shadow-md flex items-center justify-center text-ink-dark hover:text-coral hover:border-coral/50 transition-all cursor-pointer active:scale-95"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </BrowserFrame>
  );
};

/* ── 3. SMM Real VK Community Visual ─────────────────────────────── */
const SmmVisual = () => (
  <BrowserFrame url="vk.com/tomatis_samara">
    <div className="relative w-full bg-paper-dark overflow-hidden">
      <Image
        src="/images/cases/vk-tomatis-smm.webp"
        alt="Оформление и ведение сообщества ВКонтакте Томатис Самара — кейс traffic63"
        width={577}
        height={354}
        className="w-full h-auto block"
      />
    </div>
  </BrowserFrame>
);

export const ServiceVisual = ({ slug }: { slug: ServiceSlug }) =>
  slug === "web-development" ? <WebDevVisual /> : <SmmVisual />;
