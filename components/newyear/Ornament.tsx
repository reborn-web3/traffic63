import type { CSSProperties } from "react";
import type { Ornament } from "./ribbonDeco";

/** [highlight, body, shade] for each ornament tone: gold, pink, silver, violet, red. */
const TONES: [string, string, string][] = [
  ["#fff3c4", "#fbbf24", "#b45309"],
  ["#ffe4f1", "#f472b6", "#9d174d"],
  ["#ffffff", "#e2e8f0", "#64748b"],
  ["#ede9fe", "#a78bfa", "#5b21b6"],
  ["#fee2e2", "#ef4444", "#7f1d1d"],
];

/** Gradients shared by every ornament in one <svg>. */
export const OrnamentDefs = ({ id }: { id: string }) => (
  <defs>
    {TONES.map(([a, b, c], i) => (
      <radialGradient key={i} id={`${id}-o${i}`} cx="34%" cy="30%" r="78%">
        <stop offset="0" stopColor={a} />
        <stop offset="0.5" stopColor={b} />
        <stop offset="1" stopColor={c} />
      </radialGradient>
    ))}
    <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#b45309" />
      <stop offset="0.45" stopColor="#fef3c7" />
      <stop offset="1" stopColor="#92400e" />
    </linearGradient>
    <linearGradient id={`${id}-snow`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#e0ecff" />
    </linearGradient>
  </defs>
);

/** One ball on a thread, drawn with its attachment point at (0, 0); swings around it. */
export const OrnamentShape = ({ o, id }: { o: Ornament; id: string }) => {
  const cy = o.thread + 4 + o.r;
  return (
    <g className="ny-swing" style={{ "--ny-swing": `${o.swing}s`, "--ny-phase": `${o.phase}s` } as CSSProperties}>
      <line x1="0" y1="0" x2="0" y2={o.thread} stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" />
      <rect x={-o.r * 0.32} y={o.thread - 1} width={o.r * 0.64} height="5" rx="1.2" fill={`url(#${id}-cap)`} />
      <circle cx="0" cy={cy} r={o.r} fill={`url(#${id}-o${o.tone})`} />
      {o.tone % 2 === 0 && (
        <path
          d={`M ${-o.r * 0.97} ${cy + o.r * 0.12} Q 0 ${cy + o.r * 0.55} ${o.r * 0.97} ${cy + o.r * 0.12}`}
          fill="none"
          stroke="rgba(255,255,255,0.6)"
          strokeWidth="1.4"
        />
      )}
      <ellipse
        cx={-o.r * 0.36}
        cy={cy - o.r * 0.4}
        rx={o.r * 0.3}
        ry={o.r * 0.18}
        fill="#fff"
        opacity="0.75"
        transform={`rotate(-32 ${-o.r * 0.36} ${cy - o.r * 0.4})`}
      />
    </g>
  );
};

/** Two interleaved rows of tiny lights along a ribbon path, twinkling in turn. */
export const RibbonLights = ({ d, stroke, clipPath }: { d: string; stroke: number; clipPath?: string }) => {
  const gap = stroke * 2.1;
  const w = Math.max(3, stroke * 0.24);
  return (
    <g className="ny-lights" clipPath={clipPath}>
      <path className="ny-lights__dot" d={d} stroke="#fff7d1" strokeWidth={w} strokeDasharray={`0 ${gap}`} />
      <path
        className="ny-lights__dot ny-lights__dot--b"
        d={d}
        stroke="#ffffff"
        strokeWidth={w}
        strokeDasharray={`0 ${gap}`}
        strokeDashoffset={-gap / 2}
      />
    </g>
  );
};
