"use client";

import { useEffect, useState } from "react";

const PHRASES = ["ваш маркетинг.", "ваша разработка.", "ваш digital."] as const;
const LAST = PHRASES.length - 1;
const INTERVAL_MS = 1800;

/**
 * The hero's line under the wordmark: "ваш маркетинг. → ваша разработка. →
 * ваш digital." — runs through once and freezes on the last phrase.
 * Decorative (aria-hidden): the H1 carries the full text for search engines
 * and screen readers. The widest phrase sizes the box, so nothing jumps.
 * The phrases always change; with prefers-reduced-motion the CSS drops the
 * slide-in, so they simply swap in place. `run` holds the first phrase until
 * the headline is actually on screen.
 */
export const HeroRotator = ({ run = true }: { run?: boolean }) => {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!run || i >= LAST) return;
    const id = window.setTimeout(() => setI(i + 1), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [i, run]);

  return (
    <span
      className={`hero-rotator${i === LAST ? " hero-rotator--done" : ""}`}
      aria-hidden="true"
    >
      <span className="hero-rotator__sizer">ваша разработка.</span>
      <span key={PHRASES[i]} className="hero-rotator__word">
        {PHRASES[i]}
      </span>
    </span>
  );
};
