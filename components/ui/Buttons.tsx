"use client";

import type { ReactNode } from "react";
import { goToForm } from "@/lib/prefill";

export const ArrowIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const btnPrimary =
  "inline-flex items-center justify-center gap-2.5 bg-ink-blue hover:bg-coral-dark text-white font-body font-bold text-sm py-4 px-7 rounded-xl shadow-md shadow-ink-blue/20 hover:shadow-lg hover:shadow-ink-blue/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-line-blue bg-paper hover:border-ink-blue/50 text-ink-dark font-body font-bold text-sm py-4 px-7 rounded-xl transition-colors duration-200";

/** Scrolls to the page's contact form and pre-fills it with `message`. */
export const FormButton = ({
  message,
  children,
  className = btnPrimary,
  arrow = true,
}: {
  message?: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) => (
  <button type="button" className={className} onClick={() => goToForm(message)}>
    <span>{children}</span>
    {arrow && <ArrowIcon />}
  </button>
);
