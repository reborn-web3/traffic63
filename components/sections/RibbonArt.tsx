/**
 * The site's gradient ribbon as a standalone illustration: it glides in from
 * the right, ties one loop and leaves upward. Fills the empty half of inner
 * page heroes that have no product visual. Draws itself once on load (CSS).
 */
const PATH =
  "M 540 344 C 450 366, 320 370, 230 318 C 130 264, 120 150, 214 118 C 300 90, 352 176, 300 226 C 246 278, 160 230, 196 160 C 236 84, 380 52, 540 58";

export const RibbonArt = ({ className = "" }: { className?: string }) => (
  <svg className={`ribbon-art ${className}`} viewBox="0 0 560 420" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="ribbon-art-grad" gradientUnits="userSpaceOnUse" x1="540" y1="0" x2="120" y2="0">
        <stop offset="0" stopColor="#fbbf24" />
        <stop offset="0.5" stopColor="#f472b6" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
    <path
      className="ribbon-art__path"
      pathLength={1}
      d={PATH}
      stroke="url(#ribbon-art-grad)"
      strokeWidth="26"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* sparkles */}
    <path className="ribbon-art__spark" d="M470 168l7 17 17 7-17 7-7 17-7-17-17-7 17-7z" fill="#fbbf24" />
    <path className="ribbon-art__spark ribbon-art__spark--2" d="M118 70l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#a78bfa" />
    <path className="ribbon-art__spark ribbon-art__spark--3" d="M402 300l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#f472b6" />
  </svg>
);
