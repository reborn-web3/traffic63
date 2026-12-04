"use client";

import React, { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/** Number that counts up from 0 when it scrolls into view (ru-RU grouping). */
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
  const fmt = (n: number) => {
    const s = n.toLocaleString("ru-RU");
    return separator === undefined ? s : s.replace(/\s/g, separator);
  };
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt(Math.round(v));
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to, duration, separator]);

  return (
    <span ref={ref} className={className}>
      {fmt(to)}
    </span>
  );
}
