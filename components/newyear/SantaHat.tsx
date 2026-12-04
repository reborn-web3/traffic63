"use client";

import { useNewYear } from "@/hooks/useNewYear";

/** A small Santa hat perched on the logo's first letter (only in season). */
export const SantaHat = () => {
  const on = useNewYear();
  if (!on) return null;
  return (
    <svg className="ny-hat" viewBox="0 0 64 52" aria-hidden="true" focusable="false">
      <path d="M8 40 C 14 20, 26 6, 44 6 C 52 6, 58 12, 60 22 C 54 18, 48 18, 44 22 C 40 28, 40 36, 42 40 Z" fill="#ef4444" />
      <path d="M44 6 C 52 6, 58 12, 60 22 C 56 19, 51 18, 47 20 C 49 14, 47 9, 44 6 Z" fill="#b91c1c" />
      <rect x="2" y="36" width="46" height="13" rx="6.5" fill="#fff" stroke="#e2e8f0" strokeWidth="1" />
      <circle cx="58" cy="26" r="6.5" fill="#fff" stroke="#e2e8f0" strokeWidth="1" />
    </svg>
  );
};

