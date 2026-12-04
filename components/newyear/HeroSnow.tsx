"use client";

import type { CSSProperties } from "react";
import { useNewYear } from "@/hooks/useNewYear";

const rnd = (i: number) => {
  const s = Math.sin(i * 91.7 + 17.3) * 24634.6345;
  return s - Math.floor(s);
};

/** Sparse, slow snowfall inside the hero band (only in season). */
const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: rnd(i) * 100,
  size: 2.5 + rnd(i + 100) * 4.5,
  fall: 9 + rnd(i + 200) * 9,
  delay: -rnd(i + 300) * 18,
  sway: 1.2 + rnd(i + 400) * 1.8,
  drift: 8 + rnd(i + 500) * 18,
  alpha: 0.45 + rnd(i + 600) * 0.45,
  mobile: i % 2 === 0,
}));

export const HeroSnow = () => {
  const on = useNewYear();
  if (!on) return null;
  return (
    <div className="ny-snow" aria-hidden="true">
      {FLAKES.map((fl, i) => (
        <span
          key={i}
          className={`ny-snow__col${fl.mobile ? "" : " ny-snow__col--desktop"}`}
          style={
            {
              left: `${fl.left}%`,
              "--fall": `${fl.fall}s`,
              "--delay": `${fl.delay}s`,
            } as CSSProperties
          }
        >
          <span
            className="ny-snow__flake"
            style={
              {
                width: fl.size,
                height: fl.size,
                opacity: fl.alpha,
                "--sway": `${fl.sway}s`,
                "--drift": `${fl.drift}px`,
              } as CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
};

