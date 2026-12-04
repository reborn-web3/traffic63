"use client";

import React, { useEffect, useRef } from "react";

/**
 * Number that counts up from 0 when it scrolls into view (ru-RU grouping).
 * No animation library: IntersectionObserver + requestAnimationFrame.
 * The final value is rendered on the server, so there is no layout shift
 * and the price is correct without JavaScript.
 */
export function CountUp({
  to,
  duration = 1.6,
  className,
  separator,
}: {
  to: number;
  duration?: number;
  className?: string;
  /** Thousands separator; defaults to the ru-RU space. */
  separator?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fmt = (n: number) => {
      const s = n.toLocaleString("ru-RU");
      return separator === undefined ? s : s.replace(/\s/g, separator);
    };
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / (duration * 1000));
          const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
          el.textContent = fmt(Math.round(to * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration, separator]);

  const initial = to.toLocaleString("ru-RU");
  return (
    <span ref={ref} className={className}>
      {separator === undefined ? initial : initial.replace(/\s/g, separator)}
    </span>
  );
}
