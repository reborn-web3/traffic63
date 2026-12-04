"use client";

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useNewYear } from "@/hooks/useNewYear";
import { buildRibbonDeco, type Rect } from "@/components/newyear/ribbonDeco";
import { OrnamentDefs, OrnamentShape, RibbonLights } from "@/components/newyear/Ornament";

/**
 * Decorative gradient ribbon in the hero (same tube style as SnakeDivider).
 *
 * Several trajectory variants, selectable for review with `?ribbon=<name>`:
 *  - swoosh: one long sweeping arc from the page up across the band;
 *  - wave:   a calm full-width wave threading behind the tagline;
 *  - orbit:  a level elliptical ring around the pill (far side behind it);
 *  - stitch: weaves along the band's lower edge, in front of and behind it;
 *  - metro:  straight runs + circular arcs hugging the pill;
 *  - curl:   the stitch wave along the band edge, then rising into a single
 *            cursive loop and out through the right edge.
 *
 * Every variant is an ordered list of contiguous segments, each with a depth:
 *  - "band":  above the band, under the text block (the pill covers it);
 *  - "tuck":  behind the band (hidden by the blue background, visible below);
 *  - "front": above the text block.
 */

type Pt = [number, number];
type Depth = "band" | "tuck" | "front";
/** `dMid`: optional longer version drawn in the above-band layer (clipped by the band edge). */
type Seg = { d: string; depth: Depth; dMid?: string };
type Box = { w: number; h: number; pill: { x: number; y: number; w: number; h: number }; head?: Rect };

export const RIBBON_VARIANTS = ["curl", "swoosh", "wave", "orbit", "stitch", "metro"] as const;
type Variant = (typeof RIBBON_VARIANTS)[number];
const DEFAULT_VARIANT: Variant = "curl";

const EXTEND_BELOW = 170;
const DRAW_MS = 2200;
const f = (n: number) => n.toFixed(2);

/** Smooth path for y = fn(x) on [x0, x1], using the analytic slope (Hermite → cubic). */
const fnPath = (fn: (x: number) => number, dfn: (x: number) => number, x0: number, x1: number, step = 24) => {
  const n = Math.max(1, Math.ceil((x1 - x0) / step));
  const dx = (x1 - x0) / n;
  let d = `M ${f(x0)} ${f(fn(x0))}`;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * dx;
    const b = a + dx;
    d += ` C ${f(a + dx / 3)} ${f(fn(a) + (dfn(a) * dx) / 3)}, ${f(b - dx / 3)} ${f(fn(b) - (dfn(b) * dx) / 3)}, ${f(b)} ${f(fn(b))}`;
  }
  return d;
};

/** Smooth path for a parametric curve P(t) on [t0, t1] with analytic derivative (Hermite → cubic). */
const paramPath = (P: (t: number) => Pt, dP: (t: number) => Pt, t0: number, t1: number, n = 48, move = true) => {
  const dt = (t1 - t0) / n;
  const a0 = P(t0);
  let d = move ? `M ${f(a0[0])} ${f(a0[1])}` : "";
  for (let i = 0; i < n; i++) {
    const ta = t0 + i * dt;
    const tb = ta + dt;
    const [a, b, da, db] = [P(ta), P(tb), dP(ta), dP(tb)];
    d += ` C ${f(a[0] + (da[0] * dt) / 3)} ${f(a[1] + (da[1] * dt) / 3)}, ${f(b[0] - (db[0] * dt) / 3)} ${f(b[1] - (db[1] * dt) / 3)}, ${f(b[0])} ${f(b[1])}`;
  }
  return d;
};

/** Polyline with every interior corner replaced by a circular arc. */
const roundedPath = (pts: Pt[], radii: number[]) => {
  const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
  const len = (v: Pt) => Math.hypot(v[0], v[1]);
  let d = `M ${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
    const ba = sub(a, b);
    const bc = sub(c, b);
    const la = len(ba);
    const lc = len(bc);
    const u: Pt = [ba[0] / la, ba[1] / la];
    const v: Pt = [bc[0] / lc, bc[1] / lc];
    const theta = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1])));
    const half = Math.tan(theta / 2);
    const dist = Math.min(radii[i] / half, la / 2 + 0.01, lc / 2 + 0.01);
    const r = dist * half;
    const p1: Pt = [b[0] + u[0] * dist, b[1] + u[1] * dist];
    const p2: Pt = [b[0] + v[0] * dist, b[1] + v[1] * dist];
    const sweep = -u[0] * v[1] + u[1] * v[0] > 0 ? 1 : 0;
    d += ` L ${f(p1[0])} ${f(p1[1])} A ${f(r)} ${f(r)} 0 0 ${sweep} ${f(p2[0])} ${f(p2[1])}`;
  }
  const last = pts[pts.length - 1];
  return `${d} L ${f(last[0])} ${f(last[1])}`;
};

export const RIBBON_ANIMS = ["draw", "fade", "flow", "none"] as const;
type Anim = (typeof RIBBON_ANIMS)[number];
type Opts = { anim: Anim; weave: boolean };
/** Horizontal period the "flow" animation shifts by (set by variants that support it). */
type Built = { segs: Seg[]; flowDx?: number };

const variants: Record<Variant, (b: Box, mobile: boolean, s: number, o: Opts) => Seg[] | Built> = {
  curl: ({ w, h }, mobile) => {
    // The stitch wave (all humps visible) runs along the band's lower edge;
    // on the rising flank after the middle hump it leaves the wave, climbs
    // up-right through one cursive loop and exits through the right edge.
    const A = mobile ? 28 : 46;
    const L = mobile ? 0.6 * w : 0.28 * w;
    const k = (2 * Math.PI) / L;
    const x0 = -L / 2;
    const fn = (x: number) => h - A * Math.sin(k * (x - x0));
    const dfn = (x: number) => -A * k * Math.cos(k * (x - x0));

    // Break where the wave climbs at exactly the loop's baseline angle (smooth join).
    const theta = ((mobile ? 16 : 18) * Math.PI) / 180;
    const phi = -Math.acos(Math.min(1, Math.tan(theta) / (A * k)));
    const n = Math.round(((mobile ? 0.38 : 0.6) * w - x0) / L - phi / (2 * Math.PI));
    const xb = x0 + (phi + 2 * Math.PI * n) / k;
    const S: Pt = [xb, fn(xb)];

    // Trochoid along a baseline tilted by theta: it starts at its low point
    // heading along the baseline, loops over the top and settles back.
    const R = mobile ? 17 : 50; // rolling radius (sets the loop's spacing)
    const d = mobile ? 29 : 86; // > R makes the loop; d/R ≈ 1.7 keeps it open and round
    const e: Pt = [Math.cos(theta), -Math.sin(theta)]; // along the baseline
    const nUp: Pt = [-Math.sin(theta), -Math.cos(theta)]; // perpendicular, "up"
    const P = (t: number): Pt => {
      const u = R * (t - Math.PI) - d * Math.sin(t);
      const v = d * Math.cos(t) + d;
      return [S[0] + u * e[0] + v * nUp[0], S[1] + u * e[1] + v * nUp[1]];
    };
    const dP = (t: number): Pt => {
      const du = R - d * Math.cos(t);
      const dv = -d * Math.sin(t);
      return [du * e[0] + dv * nUp[0], du * e[1] + dv * nUp[1]];
    };
    const end = P(3 * Math.PI);
    const reach = (w + 60 - end[0]) / e[0];
    const out: Pt = [end[0] + e[0] * reach, end[1] + e[1] * reach];

    const d0 = fnPath(fn, dfn, -0.05 * w, xb, 12);
    const d1 = paramPath(P, dP, Math.PI, 3 * Math.PI, 64, false);
    return [{ depth: "band", d: `${d0}${d1} L ${f(out[0])} ${f(out[1])}` }];
  },

  swoosh: ({ w, h, pill: p }, mobile) => {
    // One long arc: rises from the page, crosses the band edge, sweeps just
    // under the pill and leaves through the right edge high up.
    const bottom = p.y + p.h;
    const start: Pt = [-0.06 * w, h + (mobile ? 60 : 96)];
    const end: Pt = [1.06 * w, mobile ? p.y - 70 : p.y - 150];
    const c1: Pt = [0.3 * w, h + (mobile ? 50 : 70)];
    const c2: Pt = [0.62 * w, bottom + (mobile ? 50 : 80)];
    return [
      {
        depth: "band",
        d: `M ${f(start[0])} ${f(start[1])} C ${f(c1[0])} ${f(c1[1])}, ${f(c2[0])} ${f(c2[1])}, ${f(end[0])} ${f(end[1])}`,
      },
    ];
  },

  wave: ({ w, pill: p }, mobile) => {
    // A calm sine wave centred on the pill: it slips behind the pill on one
    // side and comes out on the other.
    const A = mobile ? 26 : 44;
    const L = mobile ? 0.95 * w : 0.62 * w;
    const cx = p.x + p.w / 2;
    const cy = p.y + p.h / 2 + (mobile ? 4 : 8);
    const k = (2 * Math.PI) / L;
    const fn = (x: number) => cy - A * Math.sin(k * (x - cx));
    const dfn = (x: number) => -A * k * Math.cos(k * (x - cx));
    return [{ depth: "band", d: fnPath(fn, dfn, -0.05 * w, 1.05 * w) }];
  },

  orbit: ({ w, pill: p }, mobile, s) => {
    // Level ellipse around the pill: far half behind, near half in front,
    // sized so the near half clears the pill's text everywhere.
    const cx = p.x + p.w / 2;
    const off = mobile ? 7 : 8;
    const cy = p.y + p.h / 2 + off;
    const rx = mobile ? Math.min(p.w / 2 + 24, w / 2 - s) : p.w / 2 + 90;
    const u = p.w / 2 - p.h / 2;
    const need = p.h / 2 + s / 2 + (mobile ? 3 : 4) - off;
    const ry = Math.max(mobile ? 30 : 34, need / Math.sqrt(Math.max(0.05, 1 - (u / rx) ** 2)));
    const at = (t: number): Pt => [cx + rx * Math.cos(t), cy + ry * Math.sin(t)];
    const e = 0.06; // far half overshoots a little under the near half: no seams at the sides
    const [b0, b1] = [at(Math.PI - e), at(2 * Math.PI + e)];
    const [n0, n1] = [at(0), at(Math.PI)];
    return [
      // far half, over the top (behind the pill)
      { depth: "band", d: `M ${f(b0[0])} ${f(b0[1])} A ${f(rx)} ${f(ry)} 0 1 1 ${f(b1[0])} ${f(b1[1])}` },
      // near half, under the pill (in front)
      { depth: "front", d: `M ${f(n0[0])} ${f(n0[1])} A ${f(rx)} ${f(ry)} 0 0 1 ${f(n1[0])} ${f(n1[1])}` },
    ];
  },

  stitch: ({ w, h }, mobile, _s, o) => {
    // A wave centred on the band's lower edge. With `weave`, every other hump
    // above the edge slips behind the band — the ribbon looks sewn through it.
    const A = mobile ? 28 : 46;
    const L = mobile ? 0.6 * w : 0.28 * w;
    const k = (2 * Math.PI) / L;
    const period = 2 * L; // the in/out pattern repeats every two waves
    // For "flow" the wave is drawn one period further left and slides right.
    const x0 = -L / 2 - (o.anim === "flow" ? period : 0);
    const fn = (x: number) => h - A * Math.sin(k * (x - x0));
    const dfn = (x: number) => -A * k * Math.cos(k * (x - x0));
    const segs: Seg[] = [];
    let hump = 0;
    for (let a = x0; a < 1.05 * w; a += L / 2) {
      const above = Math.round((a - x0) / (L / 2)) % 2 === 0;
      const front = !o.weave || hump % 2 === 0;
      if (above) hump++;
      const d = fnPath(fn, dfn, a, a + L / 2, 12);
      // Visible humps run a little past the edge on both sides, so the band
      // edge (the clip) cuts them cleanly instead of their slanted ends.
      const dMid = above && front ? fnPath(fn, dfn, a - L * 0.06, a + L / 2 + L * 0.06, 12) : undefined;
      segs.push({ depth: above && front ? "band" : "tuck", d, dMid });
    }
    return { segs, flowDx: period };
  },

  metro: ({ w, h, pill: p }, mobile, s) => {
    const gap = mobile ? 7 : 11;
    const right = p.x + p.w;
    const midY = p.y + p.h / 2;
    const capR = p.h / 2;
    const R = capR + gap + s / 2;
    const top = midY - R;
    const under = midY + R;
    const wrapX = right - capR + R;
    const k = mobile ? 0.55 : 1;
    const dropX = p.x + p.w * (mobile ? 0.36 : 0.4);
    const floor = h + (mobile ? 46 : 74);
    const pts: Pt[] = [
      [-0.06 * w, h - 30 * k],
      [p.x - 190 * k, h - 30 * k],
      [p.x + p.w * 0.12, top],
      [wrapX, top],
      [wrapX, under],
      [dropX, under],
      [dropX - 40 * k, floor],
      [w + 40, floor],
    ];
    const radii = [0, 150 * k, 150 * k, R, R, 56 * k, 64 * k, 0];
    return [{ depth: "band", d: roundedPath(pts, radii) }];
  },
};

const readOptions = (): { variant: Variant; opts: Opts } => {
  const q = new URLSearchParams(typeof window === "undefined" ? "" : window.location.search);
  const pick = <T extends string>(list: readonly T[], v: string | null, dflt: T): T =>
    (list as readonly string[]).includes(v ?? "") ? (v as T) : dflt;
  return {
    variant: pick(RIBBON_VARIANTS, q.get("ribbon"), DEFAULT_VARIANT),
    opts: { anim: pick(RIBBON_ANIMS, q.get("anim"), "draw"), weave: q.get("weave") !== "0" },
  };
};

/** Measure path lengths to time the draw-in across segments. */
const measure = (ds: string[]) => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  document.body.appendChild(svg);
  const out = ds.map((d) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    svg.appendChild(el);
    return el.getTotalLength();
  });
  svg.remove();
  return out;
};

export const HeroRibbon = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [variant, setVariant] = useState<Variant>(DEFAULT_VARIANT);
  const [opts, setOpts] = useState<Opts>({ anim: "draw", weave: true });
  const uid = useId().replace(/:/g, "");
  const newYear = useNewYear();

  useEffect(() => {
    const o = readOptions();
    setVariant(o.variant);
    setOpts(o.opts);
    const band = hostRef.current?.parentElement;
    // The "pill" is the rotating tagline under the wordmark (the line the
    // ribbon variants and the New Year decorations steer around).
    const pillEl = band?.querySelector<HTMLElement>(".hero-rotator");
    if (!band || !pillEl) return;

    const update = () => {
      const b = band.getBoundingClientRect();
      const p = pillEl.getBoundingClientRect();
      // Ignore the entrance transform so the ribbon matches the resting position.
      const headEl = band.querySelector<HTMLElement>(".hero-band__headline");
      const hr = headEl?.getBoundingClientRect();
      const hs = headEl ? getComputedStyle(headEl) : null;
      const hty = hs && hs.transform !== "none" ? new DOMMatrix(hs.transform).m42 : 0;
      // The tagline sits inside the headline, so it moves with the headline's transform.
      const ty = headEl?.contains(pillEl) ? hty : 0;
      const next: Box = {
        w: b.width,
        h: b.height,
        pill: { x: p.left - b.left, y: p.top - b.top - ty, w: p.width, h: p.height },
        head: hr ? { x: hr.left - b.left, y: hr.top - b.top - hty, w: hr.width, h: hr.height } : undefined,
      };
      setBox((prev) =>
        prev &&
        Math.abs(prev.w - next.w) < 1 &&
        Math.abs(prev.h - next.h) < 1 &&
        Math.abs(prev.pill.x - next.pill.x) < 1 &&
        Math.abs(prev.pill.y - next.pill.y) < 1 &&
        Math.abs(prev.pill.w - next.pill.w) < 1
          ? prev
          : next,
      );
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(band, { box: "border-box" });
    ro.observe(pillEl, { box: "border-box" });
    window.addEventListener("resize", update);
    const settle = window.setTimeout(update, 900);
    document.fonts?.ready.then(update).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
      window.clearTimeout(settle);
    };
  }, []);

  const built = useMemo(() => {
    if (!box) return null;
    const mobile = box.w < 768;
    const stroke = mobile ? 14 : 22;
    const out = variants[variant](box, mobile, stroke, opts);
    const { segs, flowDx } = Array.isArray(out) ? { segs: out, flowDx: undefined } : out;
    const lens = measure(segs.map((s) => s.d));
    const total = lens.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    const timed = segs.map((s, i) => {
      const t = { ...s, delay: (acc / total) * DRAW_MS, dur: (lens[i] / total) * DRAW_MS };
      acc += lens[i];
      return t;
    });
    return { stroke, segs: timed, flowDx, mobile };
  }, [box, variant, opts]);

  // New Year: balls on threads, snow on the level stretches, twinkling lights.
  const deco = useMemo(() => {
    if (!newYear || !box || !built) return null;
    const pad = built.mobile ? 6 : 12;
    const grow = (r: Rect): Rect => ({ x: r.x - pad, y: r.y - pad, w: r.w + 2 * pad, h: r.h + 2 * pad });
    const avoid = [grow(box.pill), ...(box.head ? [grow(box.head)] : [])];
    return buildRibbonDeco(built.segs, {
      stroke: built.stroke,
      width: box.w,
      maxBottom: box.h + (built.mobile ? 30 : 125),
      count: built.mobile ? 4 : 7,
      mobile: built.mobile,
      avoid,
    });
  }, [newYear, box, built]);

  // "flow": slide the wave by whole periods while counter-shifting the
  // gradient, so the colours stay put and the loop never jumps.
  const flowDx = built?.flowDx;
  const flowing = opts.anim === "flow" && !!flowDx;
  useEffect(() => {
    const host = hostRef.current;
    if (!flowing || !flowDx || !host || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const groups = host.querySelectorAll<SVGGElement>(".hero-ribbon__flow");
    const gradEl = host.querySelector<SVGLinearGradientElement>("linearGradient");
    const speed = box.w < 768 ? 22 : 34; // px per second
    let raf = 0;
    let x = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (!document.hidden) {
        x = (x + (speed * dt) / 1000) % flowDx;
        groups.forEach((g) => g.setAttribute("transform", `translate(${x.toFixed(2)} 0)`));
        gradEl?.setAttribute("gradientTransform", `translate(${(-x).toFixed(2)} 0)`);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [flowing, flowDx, box]);

  if (!box || !built) return <div ref={hostRef} className="hero-ribbon" aria-hidden="true" />;

  const { segs, stroke } = built;
  const anim: Anim = opts.anim === "flow" && !flowing ? "draw" : opts.anim;
  const svgH = box.h + EXTEND_BELOW;
  const grad = `ribbon-grad-${uid}`;
  const clip = `ribbon-band-${uid}`;

  // back: everything (the band hides what sits behind it);
  // mid: in-band segments, clipped to the band, under the text block;
  // front: segments above the text block.
  const inLayer = (layer: "back" | "mid" | "front", s: Seg) =>
    layer === "back" ? s.depth !== "front" : layer === "mid" ? s.depth === "band" : s.depth === "front";

  // Consecutive segments of a layer are merged into one path (no seams
  // between pieces); the draw-in timing spans the merged pieces.
  const draw = (layer: "back" | "mid" | "front") => {
    const groups: { d: string; delay: number; dur: number }[] = [];
    let prev = -2;
    segs.forEach((s, i) => {
      if (!inLayer(layer, s)) return;
      const own = layer === "mid" && s.dMid ? s.dMid : s.d;
      const last = groups[groups.length - 1];
      if (last && prev === i - 1 && !(layer === "mid" && s.dMid)) {
        last.d += " " + own.replace(/^M\s*\S+\s+\S+\s*/, ""); // continue the same subpath
        last.dur += s.dur;
      } else groups.push({ d: own, delay: s.delay, dur: s.dur });
      prev = i;
    });
    const clipRef = layer === "mid" ? `url(#${clip})` : undefined;
    return (
      <>
        {groups.map((g, i) => (
          <path
            key={`${layer}-${i}`}
            className="hero-ribbon__body"
            d={g.d}
            pathLength={1}
            stroke={`url(#${grad})`}
            strokeWidth={stroke}
            clipPath={clipRef}
            style={{ "--d": `${g.delay}ms`, "--t": `${g.dur}ms` } as CSSProperties}
          />
        ))}
        {deco && (
          <g className="ny-ribbon-deco" style={{ "--ny-in": `${anim === "draw" ? DRAW_MS + 300 : 600}ms` } as CSSProperties}>
            {deco.caps
              .filter((c) => inLayer(layer, segs[c.seg]))
              .map((c, i) => (
                <path key={`cap-${layer}-${i}`} className="ny-snowcap" d={c.d} fill={`url(#${uid}-snow)`} clipPath={clipRef} />
              ))}
            {groups.map((g, i) => (
              <RibbonLights key={`lights-${layer}-${i}`} d={g.d} stroke={stroke} clipPath={clipRef} />
            ))}
          </g>
        )}
      </>
    );
  };

  const svg = (layer: "back" | "mid" | "front", defs?: ReactNode) => (
    <svg
      className={`hero-ribbon__svg hero-ribbon__svg--${layer}`}
      width={box.w}
      height={svgH}
      viewBox={`0 0 ${box.w} ${svgH}`}
      aria-hidden="true"
      focusable="false"
    >
      {defs}
      {/* outer group keeps the clip fixed while the inner one slides ("flow") */}
      <g>
        <g className="hero-ribbon__flow">{draw(layer)}</g>
      </g>
    </svg>
  );

  return (
    <div
      ref={hostRef}
      className={`hero-ribbon hero-ribbon--${anim}`}
      aria-hidden="true"
      data-variant={variant}
    >
      {deco && (
        <svg className="hero-ribbon__defs" width="0" height="0" aria-hidden="true" focusable="false">
          <OrnamentDefs id={uid} />
        </svg>
      )}
      {svg(
        "back",
        <defs>
          <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={box.w} y2="0">
            <stop offset="0" stopColor="#fbbf24" />
            <stop offset="0.5" stopColor="#f472b6" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
          <clipPath id={clip}>
            {/* Only the band's lower edge matters; the rect is extra wide so it
                still covers everything while the ribbon slides ("flow"). */}
            <rect x={-box.w} y="0" width={box.w * 3} height={box.h} />
          </clipPath>
        </defs>,
      )}
      {svg("mid")}
      {deco && !flowing && (
        <svg
          className="hero-ribbon__svg hero-ribbon__svg--deco"
          width={box.w}
          height={svgH}
          viewBox={`0 0 ${box.w} ${svgH}`}
          aria-hidden="true"
          focusable="false"
        >
          {deco.ornaments.map((o) => (
            <g key={o.key} transform={`translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})`}>
              <g
                className="ny-drop"
                style={{ "--ny-delay": `${(anim === "draw" ? o.delay + 300 : 400) + 120}ms` } as CSSProperties}
              >
                <OrnamentShape o={o} id={uid} />
              </g>
            </g>
          ))}
        </svg>
      )}
      {svg("front")}
    </div>
  );
};

