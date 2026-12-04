/**
 * Geometry for the New Year decor on the gradient ribbons:
 *  - ornaments hanging on threads from the fairly level parts of the ribbon;
 *  - snow caps lying on top of the level parts.
 * Measured from the real SVG paths (getPointAtLength), so it follows any ribbon shape.
 */

type Pt = [number, number];
export type Rect = { x: number; y: number; w: number; h: number };
export type DecoSeg = { d: string; depth?: string; delay?: number; dur?: number };

export type Ornament = {
  key: string;
  /** thread attachment point */
  x: number;
  y: number;
  thread: number;
  r: number;
  tone: number;
  /** position along the whole ribbon, 0..1 */
  at: number;
  /** ms after which the ribbon has been drawn up to this point */
  delay: number;
  swing: number;
  phase: number;
};

export type SnowCap = { d: string; seg: number };

export const ORNAMENT_TONES = 5;

const NS = "http://www.w3.org/2000/svg";
const f = (n: number) => n.toFixed(1);
/** Deterministic pseudo-random in [0, 1): stable across re-renders and resizes. */
const rnd = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

type Opts = {
  stroke: number;
  width: number;
  /** lowest y a ball may reach */
  maxBottom: number;
  count: number;
  mobile: boolean;
  /** areas the balls must stay clear of (text) */
  avoid?: Rect[];
};

export const buildRibbonDeco = (segs: DecoSeg[], o: Opts): { ornaments: Ornament[]; caps: SnowCap[] } => {
  const svg = document.createElementNS(NS, "svg");
  svg.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
  document.body.appendChild(svg);
  const els = segs.map((s) => {
    const el = document.createElementNS(NS, "path");
    el.setAttribute("d", s.d);
    svg.appendChild(el);
    return el;
  });
  const lens = els.map((el) => el.getTotalLength());

  // getPointAtLength re-measures the whole path on every call, so on a ribbon
  // made of hundreds of tiny curves each call is slow and we make thousands.
  // Split "M … C … C …" paths into one element per curve: same geometry,
  // each lookup only measures a single curve.
  const parts = segs.map((s, i) => splitCurves(s.d, svg) ?? { els: [els[i]], starts: [0] });

  const pt = (i: number, l: number): Pt => {
    const L = Math.max(0, Math.min(lens[i], l));
    const { els: pe, starts } = parts[i];
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= L) lo = mid;
      else hi = mid - 1;
    }
    const q = pe[lo].getPointAtLength(L - starts[lo]);
    return [q.x, q.y];
  };
  /** point + the unit normal that points up (screen y < 0) */
  const frame = (i: number, l: number) => {
    const a = pt(i, l - 1.5);
    const b = pt(i, l + 1.5);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const [tx, ty] = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    let n: Pt = [-ty, tx];
    if (n[1] > 0) n = [ty, -tx];
    return { p: pt(i, l), n };
  };

  const visible = (i: number) => segs[i].depth !== "tuck";
  const { stroke: s, mobile } = o;

  // ---- snow caps: bumpy white drifts on the level stretches ----
  const caps: SnowCap[] = [];
  const step = 5;
  segs.forEach((_, i) => {
    if (!visible(i)) return;
    let run: { p: Pt; n: Pt; l: number }[] = [];
    const flush = () => {
      if (run.length * step >= (mobile ? 30 : 48)) caps.push({ d: capPath(run, s), seg: i });
      run = [];
    };
    for (let l = 0; l <= lens[i]; l += step) {
      const fr = frame(i, l);
      if (fr.n[1] < -0.84) run.push({ ...fr, l });
      else flush();
    }
    flush();
  });

  // ---- ornaments ----
  const offsets: number[] = [];
  let total = 0;
  lens.forEach((l) => {
    offsets.push(total);
    total += l;
  });
  total = total || 1;

  type Cand = Ornament & { box: Rect };
  const cands: Cand[] = [];
  const nC = o.count * 6;
  for (let k = 0; k < nC; k++) {
    const L = total * (0.05 + (0.9 * (k + 0.5)) / nC);
    let i = offsets.length - 1;
    while (i > 0 && offsets[i] > L) i--;
    if (!visible(i)) continue;
    const l = L - offsets[i];
    const fr = frame(i, l);
    if (fr.n[1] > -0.8) continue; // only hang from fairly level parts
    const r = (mobile ? 7 : 11) + rnd(k) * (mobile ? 2.5 : 4.5);
    const thread = (mobile ? 6 : 10) + rnd(k + 17) * (mobile ? 16 : 30);
    const x = fr.p[0];
    const y = fr.p[1] + s * 0.32;
    const bottom = y + thread + 4 + 2 * r;
    if (x < r + 8 || x > o.width - r - 8 || bottom > o.maxBottom) continue;
    const box: Rect = { x: x - r - 6, y, w: 2 * r + 12, h: bottom - y + 6 };
    if (o.avoid?.some((a) => overlaps(a, box))) continue;
    const seg = segs[i];
    cands.push({
      key: `o${k}`,
      x,
      y,
      thread,
      r,
      tone: 0,
      at: L / total,
      delay: (seg.delay ?? 0) + (seg.dur ?? 0) * (lens[i] ? l / lens[i] : 0),
      swing: 2.6 + rnd(k + 31) * 1.6,
      phase: -rnd(k + 47) * 3,
      box,
    });
  }

  // greedy spread, then thin evenly down to `count`
  const gap = mobile ? 34 : 70;
  const picked: Cand[] = [];
  for (const c of cands) {
    const grown: Rect = { x: c.box.x - gap / 2, y: c.box.y, w: c.box.w + gap, h: c.box.h };
    if (picked.every((p) => !overlaps(p.box, grown))) picked.push(c);
  }
  const n = Math.min(o.count, picked.length);
  const ornaments: Ornament[] = [];
  for (let j = 0; j < n; j++) {
    const c = picked[n === 1 ? Math.floor(picked.length / 2) : Math.round((j * (picked.length - 1)) / (n - 1))];
    const { box: _box, ...orn } = c;
    void _box;
    ornaments.push({ ...orn, tone: j % ORNAMENT_TONES });
  }

  svg.remove();
  return { ornaments, caps };
};

/**
 * "M x y C … L … C …" (absolute, one subpath) → one <path> per curve/line,
 * with the length at which each one starts. Anything else → null (the caller
 * then measures the whole path).
 */
const PATH_OK = /^\s*M[\d\s.,eE+-]*([CL][\d\s.,eE+-]*)*$/;
const splitCurves = (d: string, host: SVGSVGElement): { els: SVGPathElement[]; starts: number[] } | null => {
  if (!PATH_OK.test(d)) return null;
  const cmds = d.match(/[MCL][^MCL]*/g) ?? [];
  const nums = (s: string) => s.slice(1).trim().split(/[\s,]+/).filter(Boolean).map(Number);
  const first = nums(cmds[0] ?? "");
  if (first.length !== 2 || first.some((n) => !Number.isFinite(n))) return null;
  const els: SVGPathElement[] = [];
  const starts: number[] = [];
  let [x, y] = first;
  let acc = 0;
  for (const c of cmds.slice(1)) {
    const v = nums(c);
    const per = c[0] === "C" ? 6 : 2;
    if (!v.length || v.length % per !== 0 || v.some((n) => !Number.isFinite(n))) return null;
    for (let k = 0; k < v.length; k += per) {
      const el = document.createElementNS(NS, "path");
      el.setAttribute(
        "d",
        per === 6
          ? `M ${x} ${y} C ${v[k]} ${v[k + 1]} ${v[k + 2]} ${v[k + 3]} ${v[k + 4]} ${v[k + 5]}`
          : `M ${x} ${y} L ${v[k]} ${v[k + 1]}`,
      );
      host.appendChild(el);
      els.push(el);
      starts.push(acc);
      acc += el.getTotalLength();
      x = v[k + per - 2];
      y = v[k + per - 1];
    }
  }
  return els.length ? { els, starts } : null;
};

/** Closed drift shape: bumpy top edge, bottom edge sunk into the tube, tapered ends. */
const capPath = (run: { p: Pt; n: Pt; l: number }[], s: number) => {
  const N = run.length;
  const top: string[] = [];
  const bot: string[] = [];
  run.forEach(({ p, n, l }, k) => {
    const t = N > 1 ? k / (N - 1) : 0.5;
    const taper = Math.pow(Math.sin(Math.PI * t), 0.55);
    const bump = s * (0.3 + 0.1 * Math.sin(l * 0.11) + 0.06 * Math.sin(l * 0.29 + 1.3)) * taper;
    const out = s / 2 + bump;
    const sink = s / 2 - s * 0.22 * taper;
    top.push(`${f(p[0] + n[0] * out)} ${f(p[1] + n[1] * out)}`);
    bot.push(`${f(p[0] + n[0] * sink)} ${f(p[1] + n[1] * sink)}`);
  });
  return `M ${top.join(" L ")} L ${bot.reverse().join(" L ")} Z`;
};
