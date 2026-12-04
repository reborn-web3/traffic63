"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { useNewYear } from "@/hooks/useNewYear";
import { useIdleOrNear } from "@/hooks/useIdleOrNear";
import { buildRibbonDeco, type Ornament } from "@/components/newyear/ribbonDeco";
import { OrnamentDefs, OrnamentShape, RibbonLights } from "@/components/newyear/Ornament";

/**
 * Section divider: the hero's gradient "snake" ribbon enters from the right
 * edge, coils once and slides out to the left. It draws itself as the divider
 * scrolls into view — a CSS scroll-driven animation (see .snake-divider in
 * globals.css): no animation library, no per-frame JavaScript. Browsers
 * without scroll timelines simply show the finished ribbon.
 *
 * `flip` mirrors it (enters from the left), `tone` picks the seam colours.
 */

const buildPath = (w: number, h: number) => {
  const mobile = w < 768;
  const s = mobile ? 0.62 : 1; // scales vertical shape and coil size
  const cy = h / 2;
  const cx = w * (mobile ? 0.42 : 0.4);
  const r = 58 * s;
  const y = (v: number) => cy + v * s;

  return [
    `M ${w + 40} ${y(-55)}`,
    // glide in from the right, dipping down
    `C ${w * 0.8} ${y(-70)}, ${cx + 280 * s} ${y(70)}, ${cx + 90 * s} ${y(60)}`,
    // run into the coil: up the left side…
    `C ${cx - 40 * s} ${y(60)}, ${cx - r} ${y(35)}, ${cx - r} ${y(-5)}`,
    // …over the top…
    `C ${cx - r} ${y(-50)}, ${cx + r} ${y(-65)}, ${cx + r} ${y(-10)}`,
    // …and back down, crossing over the incoming strand
    `C ${cx + r} ${y(45)}, ${cx - 30 * s} ${y(80)}, ${cx - 150 * s} ${y(70)}`,
    // slide out to the left
    `C ${cx - 320 * s} ${y(55)}, ${w * 0.12} ${y(-10)}, -40 ${y(15)}`,
  ].join(" ");
};

/**
 * Part of the divider's view timeline over which the ribbon draws (see
 * .snake-divider__path in globals.css). Mid-page: cover 5%–50%. At the page
 * end the page may stop scrolling before that, so there it draws while the
 * divider enters the viewport (entry 0%–100%), which every screen reaches.
 */
type DrawRange = { phase: "cover" | "entry"; from: number; span: number };
const DRAW_MID: DrawRange = { phase: "cover", from: 5, span: 45 };
const DRAW_END: DrawRange = { phase: "entry", from: 0, span: 100 };

const rangeOf = (r: DrawRange, a: number, b: number) =>
  `${r.phase} ${Math.max(0, a).toFixed(1)}% ${r.phase} ${Math.min(r.phase === "entry" ? 100 : 200, b).toFixed(1)}%`;

/** A ball that drops in once the self-drawing ribbon reaches it. */
const SnakeOrnament = ({ o, id, draw }: { o: Ornament; id: string; draw: DrawRange }) => {
  const start = draw.from + draw.span * o.at;
  const range = rangeOf(draw, start - 1, start + 1.5);
  return (
    <g transform={"translate(" + o.x.toFixed(1) + " " + o.y.toFixed(1) + ")"}>
      <g className="snake-divider__drop" style={{ animationRange: range } as CSSProperties}>
        <OrnamentShape o={o} id={id} />
      </g>
    </g>
  );
};

export const SnakeDivider = ({
  flip = false,
  tone = "paper-to-tint",
  atEnd = false,
}: {
  flip?: boolean;
  tone?: "paper-to-tint" | "tint-to-paper" | "paper";
  /** The divider sits at the end of the page (above the footer): draw it as it enters the viewport. */
  atEnd?: boolean;
}) => {
  const draw = atEnd ? DRAW_END : DRAW_MID;
  const drawEnd = draw.from + draw.span;
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const uid = useId().replace(/:/g, "");
  const newYear = useNewYear();
  // decor math is heavy: do it when idle or as the divider nears the screen
  const decoReady = useIdleOrNear(ref);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setSize((prev) =>
        prev && Math.abs(prev.w - r.width) < 1 && Math.abs(prev.h - r.height) < 1
          ? prev
          : { w: r.width, h: r.height },
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const grad = `snake-grad-${uid}`;
  const stroke = size && size.w < 768 ? 14 : 22;
  const d = size ? buildPath(size.w, size.h) : "";

  const deco = useMemo(() => {
    if (!newYear || !size || !decoReady) return null;
    const mobile = size.w < 768;
    return buildRibbonDeco([{ d }], {
      stroke,
      width: size.w,
      maxBottom: size.h - 4,
      count: mobile ? 3 : 6,
      mobile,
    });
  }, [newYear, size, d, stroke, decoReady]);

  return (
    <div ref={ref} className={`snake-divider snake-divider--${tone}`} aria-hidden="true">
      {size && (
        <svg
          className="snake-divider__svg"
          width={size.w}
          height={size.h}
          viewBox={`0 0 ${size.w} ${size.h}`}
          focusable="false"
          style={flip ? { transform: "scaleX(-1)" } : undefined}
        >
          {deco && <OrnamentDefs id={uid} />}
          <defs>
            <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1={size.w} y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fbbf24" />
              <stop offset="0.5" stopColor="#f472b6" />
              <stop offset="1" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <path
            className="snake-divider__path"
            pathLength={1}
            d={d}
            fill="none"
            stroke={`url(#${grad})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={atEnd ? { animationRange: rangeOf(draw, draw.from, drawEnd) } : undefined}
          />
          {deco && (
            <>
              <g
                className="snake-divider__settle"
                style={atEnd ? { animationRange: rangeOf(draw, drawEnd - 7, drawEnd) } : undefined}
              >
                {deco.caps.map((c, i) => (
                  <path key={i} d={c.d} fill={`url(#${uid}-snow)`} />
                ))}
                <RibbonLights d={d} stroke={stroke} />
              </g>
              {deco.ornaments.map((o) => (
                <SnakeOrnament key={o.key} o={o} id={uid} draw={draw} />
              ))}
            </>
          )}
        </svg>
      )}
    </div>
  );
};

