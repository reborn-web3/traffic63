"use client";

import React from "react";
import { ContactForm } from "./ContactForm";
import { nb } from "@/lib/typo";

const CONTACTS = [
  {
    label: "Telegram",
    value: "@manager_traffic63",
    href: "https://t.me/manager_traffic63",
    external: true,
    icon: (
      <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-2.04 1.29-5.73 3.79-.54.37-1.03.55-1.47.54-.48-.01-1.41-.27-2.09-.49-.84-.27-1.5-.42-1.44-.88.03-.24.36-.49.99-.75 3.88-1.69 6.46-2.8 7.74-3.35 3.68-1.56 4.44-1.83 4.94-1.84.11 0 .35.03.5.16.13.1.17.24.18.35.01.08 0 .25-.01.32z" />
      </svg>
    ),
  },
  {
    label: "Телефон",
    value: "+7 (919) 803-72-32",
    href: "tel:+79198037232",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Почта",
    value: "traffic63.agency@mail.ru",
    href: "mailto:traffic63.agency@mail.ru",
    icon: (
      <svg fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7l8 6 8-6" />
      </svg>
    ),
  },
];

/**
 * Final call to action: a heading, three big contact icons and a small
 * one-line form underneath. The form can be pre-filled by any FormButton /
 * plan button on the page (see lib/prefill) — the note travels with the
 * request even though the compact form has no message field.
 */
export const CTASection = ({
  defaultMessage,
  title = "Готовы к",
  accent = "сотрудничеству?",
  badge,
}: {
  defaultMessage?: string;
  title?: string;
  accent?: string;
  /** Optional element above the heading (e.g. the New Year countdown). */
  badge?: React.ReactNode;
}) => (
  <section className="cta relative bg-paper py-16 md:py-24 border-t border-line-blue/70 overflow-hidden" id="contact">
    <div className="cta__glow" aria-hidden="true" />
    <div className="relative container mx-auto px-5 md:px-10 max-w-4xl flex flex-col items-center text-center">
      {badge}
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.1] text-ink-dark tracking-tight">
        {nb(title)}{" "}
        <span className="cta__accent font-editorial italic text-coral font-medium">
          {nb(accent)}
          <svg className="cta__squiggle" viewBox="0 0 220 16" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="cta-squiggle-grad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#fbbf24" />
                <stop offset="0.5" stopColor="#f472b6" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
            <path
              d="M3 10 C 30 2, 50 2, 75 9 S 120 15, 145 8 S 190 2, 217 8"
              pathLength={1}
              fill="none"
              stroke="url(#cta-squiggle-grad)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </h2>
      <p className="mt-5 font-body text-pencil text-base md:text-lg max-w-xl">
        Напишите, как удобнее, — обсудим задачу и предложим решение
      </p>

      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 w-full mt-10 md:mt-12">
        {CONTACTS.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="cta-contact group"
            >
              <span className="cta-contact__icon">{c.icon}</span>
              <span className="flex flex-col items-start sm:items-center min-w-0">
                <span className="font-heading text-base font-bold text-ink-dark">{c.label}</span>
                <span className="font-body text-sm text-pencil group-hover:text-ink-blue transition-colors break-all">
                  {c.value}
                </span>
              </span>
              <svg className="cta-contact__arrow" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
              </svg>
            </a>
          </li>
        ))}
      </ul>

      <div className="cta__divider" aria-hidden="true">
        <span>или</span>
      </div>

      <div className="cta-form w-full">
        <div className="cta-form__head">
          <p className="font-heading text-lg md:text-xl font-bold text-ink-dark">Оставьте контакт</p>
          <p className="font-body text-pencil text-[15px]">Перезвоним в рабочее время</p>
        </div>
        <ContactForm defaultMessage={defaultMessage} compact />
      </div>
    </div>
  </section>
);
