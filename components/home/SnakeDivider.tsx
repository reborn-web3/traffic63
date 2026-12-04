"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useNewYear } from "@/hooks/useNewYear";
import { useIdleOrNear } from "@/hooks/useIdleOrNear";
import { buildRibbonDeco, type Ornament } from "@/components/newyear/ribbonDeco";
import { OrnamentDefs, OrnamentShape, RibbonLights } from "@/components/newyear/Ornament";

/**
 * Section divider: the hero's gradient "snake" ribbon enters from the right
 * edge, coils once and slides out to the left. It draws itself as the divider
 * scrolls into view.
 *
 * `flip` mirrors it (enters from the left), `tone` picks the seam colours
 * (see .snake-divider--* in globals.css).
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

/** A ball that drops in once the self-drawing ribbon reaches it. */
const SnakeOrnament = ({ o, id, progress, reduce }: { o: Ornament; id: string; progress: MotionValue<number>; reduce: boolean }) => {
  const range = [o.at - 0.02, o.at + 0.015];
  const opacity = useTransform(progress, range, [0, 1]);
  const y = useTransform(progress, range, [-12, 0]);
  return (
    <g transform={`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`}>
      <motion.g style={reduce ? undefined : { opacity, y }}>
        <OrnamentShape o={o} id={id} />
      </motion.g>
    </g>
  );
};

export const SnakeDivider = ({
  flip = false,
  tone,
}: {
  flip?: boolean;
  tone?: "paper-to-tint" | "tint-to-paper" | "paper";
} = {}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const reduce = useReducedMotion();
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

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "center 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const pathLength = useTransform(progress, [0, 1], [0, 1]);

  const grad = `snake-grad-${uid}`;
  const stroke = size && size.w < 768 ? 14 : 22;
  const d = size ? buildPath(size.w, size.h) : "";
  const settled = useTransform(progress, [0.9, 1], [0, 1]);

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
    <div ref={ref} className={tone ? `snake-divider snake-divider--${tone}` : "snake-divider"} aria-hidden="true">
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
          <motion.path
            d={d}
            fill="none"
            stroke={`url(#${grad})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={reduce ? undefined : { pathLength }}
          />
          {deco && (
            <>
              <motion.g style={reduce ? undefined : { opacity: settled }}>
                {deco.caps.map((c, i) => (
                  <path key={i} d={c.d} fill={`url(#${uid}-snow)`} />
                ))}
                <RibbonLights d={d} stroke={stroke} />
              </motion.g>
              {deco.ornaments.map((o) => (
                <SnakeOrnament key={o.key} o={o} id={uid} progress={pathLength} reduce={!!reduce} />
              ))}
            </>
          )}
        </svg>
      )}
    </div>
  );
};

