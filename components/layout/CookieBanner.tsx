"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const KEY = "traffic63-cookie-consent";

/** Cookie notice. Lives in the root layout, so it stays tiny: CSS entrance, no animation library. */
export const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let consent: string | null = null;
    try {
      consent = localStorage.getItem(KEY);
    } catch {}
    if (consent) return;
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const close = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Уведомление об использовании файлов cookie"
      className="rise fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-[900] w-auto md:w-[360px]"
    >
      <div className="bg-paper/95 dark:bg-paper-dark/95 backdrop-blur-md border border-line-blue rounded-2xl p-5 shadow-xl relative">
        <p className="font-body text-xs sm:text-sm text-pencil leading-relaxed mb-4">
          Мы используем файлы cookie для анализа трафика и корректной работы сайта. Подробнее — в{" "}
          <Link
            href="/privacy"
            className="text-ink-blue hover:text-coral transition-colors underline underline-offset-2 font-semibold"
          >
            политике конфиденциальности
          </Link>
          .
        </p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => close("accepted")}
            className="flex-1 bg-ink-blue hover:bg-coral-dark text-white dark:text-slate-900 font-body text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer text-center"
          >
            Принять
          </button>
          <button
            type="button"
            onClick={() => close("declined")}
            className="flex-1 border border-line-blue hover:bg-paper-dark text-ink-dark font-body text-xs font-bold py-2.5 rounded-xl transition-colors cursor-pointer text-center"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};
