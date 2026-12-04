/**
 * Cartoon business owner in glasses, scratching his head: the face of the
 * "Знакомо?" block. Pure SVG + CSS animation (see `.puzzled` in
 * globals.css), so it costs no JavaScript and no image request. Above his
 * head the brand's gradient snake ribbon is tangled into a knot — the mess
 * he is stuck in.
 */
export const PuzzledGuy = ({ className = "" }: { className?: string }) => (
  <svg
    className={`puzzled ${className}`}
    viewBox="0 0 320 390"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient id="pg-ribbon" x1="90" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fbbf24" />
        <stop offset="0.5" stopColor="#f472b6" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
      <linearGradient id="pg-suit" x1="0" y1="260" x2="0" y2="390" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#475569" />
        <stop offset="1" stopColor="#334155" />
      </linearGradient>
      <linearGradient id="pg-tie" x1="0" y1="280" x2="0" y2="364" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#3b82f6" />
        <stop offset="1" stopColor="#1d4ed8" />
      </linearGradient>
      <radialGradient id="pg-face" cx="0.42" cy="0.38" r="0.7">
        <stop offset="0" stopColor="#ffe2cc" />
        <stop offset="1" stopColor="#f6c09c" />
      </radialGradient>
    </defs>

    {/* backdrop */}
    <circle className="puzzled__blob" cx="160" cy="214" r="146" />
    <circle cx="160" cy="214" r="146" className="puzzled__orbit" />
    <ellipse cx="160" cy="382" rx="104" ry="7" fill="#0f172a" opacity="0.08" />

    {/* tangled ribbon knot */}
    <path
      className="puzzled__knot"
      pathLength={1}
      d="M78 86 C96 34 150 30 152 62 C154 92 112 86 124 56 C136 26 196 22 202 54 C208 84 166 88 172 58 C178 30 236 30 240 66 C243 92 214 96 222 76"
      stroke="url(#pg-ribbon)"
      strokeWidth="7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* question marks */}
    <text className="puzzled__q puzzled__q--1" x="40" y="132" fontSize="54">?</text>
    <text className="puzzled__q puzzled__q--2" x="262" y="122" fontSize="38">?</text>
    <text className="puzzled__q puzzled__q--3" x="276" y="182" fontSize="24">?</text>
    <path className="puzzled__spark" d="M62 196 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill="#fbbf24" />

    {/* suit: jacket, shirt, tie */}
    <path
      d="M50 390 C52 306 94 266 160 266 C226 266 268 306 270 390 Z"
      fill="url(#pg-suit)"
      stroke="#1e293b"
      strokeWidth="3"
    />
    <rect x="143" y="234" width="34" height="38" rx="10" fill="#efb08a" />
    <path d="M124 266 L196 266 L160 352 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
    <path d="M152 282 L168 282 L165 294 L155 294 Z" fill="#1d4ed8" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M155 294 L165 294 L171 338 L160 352 L149 338 Z" fill="url(#pg-tie)" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M140 262 L160 282 L146 292 Z" fill="#fff" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M180 262 L160 282 L174 292 Z" fill="#fff" stroke="#1e293b" strokeWidth="2.5" strokeLinejoin="round" />
    {/* lapels */}
    <path d="M124 266 L108 302 L124 308 L114 318 L160 352 Z" fill="#334155" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
    <path d="M196 266 L212 302 L196 308 L206 318 L160 352 Z" fill="#334155" stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" />
    {/* brand pocket square + button */}
    <path d="M116 334 L140 334 L136 322 L129 329 L122 321 Z" fill="url(#pg-ribbon)" />
    <path d="M114 334 H142" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
    <circle cx="160" cy="366" r="3.5" fill="#1e293b" />

    {/* phone with unread badge */}
    <g className="puzzled__phone">
      <rect x="58" y="300" width="44" height="70" rx="9" fill="#0f172a" transform="rotate(-14 80 335)" />
      <rect x="63" y="307" width="34" height="54" rx="5" fill="#e0f2fe" transform="rotate(-14 80 335)" />
      <path d="M70 322 h18 M71 330 h12 M73 338 h16" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" transform="rotate(-14 80 335)" />
      <circle cx="100" cy="300" r="12" fill="#ef4444" stroke="#fff" strokeWidth="3" />
      <text x="100" y="305" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="system-ui, sans-serif">3</text>
      <ellipse cx="86" cy="366" rx="20" ry="14" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" />
    </g>

    {/* head */}
    <g className="puzzled__head">
      <ellipse cx="96" cy="182" rx="12" ry="16" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" />
      <ellipse cx="224" cy="182" rx="12" ry="16" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" />
      <ellipse cx="160" cy="174" rx="64" ry="70" fill="url(#pg-face)" stroke="#1e293b" strokeWidth="3" />
      {/* neat side-parted hair */}
      <path
        d="M97 172 C88 116 118 96 162 96 C206 96 232 116 223 172 C221 150 216 138 208 130 C182 136 146 128 130 114 C116 128 104 146 97 172 Z"
        fill="#3b2a20"
      />
      <path d="M130 114 C150 104 186 104 208 130" stroke="#5b4334" strokeWidth="3" strokeLinecap="round" />
      {/* brows */}
      <path d="M118 148 Q134 132 154 144" stroke="#3b2a20" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M170 156 Q186 150 200 158" stroke="#3b2a20" strokeWidth="5.5" strokeLinecap="round" />
      {/* eyes */}
      <g className="puzzled__eyes">
        <ellipse cx="137" cy="178" rx="11" ry="12.5" fill="#fff" />
        <ellipse cx="185" cy="181" rx="9" ry="9" fill="#fff" />
        <circle className="puzzled__pupil" cx="141" cy="173" r="5.5" fill="#1e293b" />
        <circle className="puzzled__pupil" cx="188" cy="177" r="4.5" fill="#1e293b" />
        <circle cx="143" cy="171" r="1.8" fill="#fff" />
        <circle cx="189.5" cy="175.5" r="1.4" fill="#fff" />
      </g>
      {/* glasses, slightly askew */}
      <g className="puzzled__glasses">
        <rect x="116" y="160" width="42" height="36" rx="11" fill="#bfdbfe" fillOpacity="0.22" stroke="#1e293b" strokeWidth="4" />
        <rect x="166" y="163" width="40" height="34" rx="11" fill="#bfdbfe" fillOpacity="0.22" stroke="#1e293b" strokeWidth="4" />
        <path d="M158 176 Q162 171 166 177" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        <path d="M116 172 L100 168" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        <path d="M206 176 L220 172" stroke="#1e293b" strokeWidth="4" strokeLinecap="round" />
        <path d="M122 168 L130 166" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>
      {/* nose, cheeks, wavy mouth */}
      <path d="M163 196 Q171 205 161 209" stroke="#c97b55" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="122" cy="210" r="9" fill="#fb7185" opacity="0.25" />
      <circle cx="200" cy="211" r="8" fill="#fb7185" opacity="0.25" />
      <path
        d="M140 225 Q148 218 156 225 T172 225 T184 221"
        stroke="#7c2d12"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* sweat drop */}
      <path
        className="puzzled__drop"
        d="M108 124 C102 136 100 143 108 147 C116 143 114 136 108 124 Z"
        fill="#bfdbfe"
        stroke="#3b82f6"
        strokeWidth="2"
      />
    </g>

    {/* scratching arm, drawn over the head */}
    <g className="puzzled__arm">
      <path d="M236 326 C280 288 276 210 240 156" stroke="#1e293b" strokeWidth="40" strokeLinecap="round" />
      <path d="M236 326 C280 288 276 210 240 156" stroke="#475569" strokeWidth="34" strokeLinecap="round" />
      <g className="puzzled__hand">
        <ellipse cx="236" cy="138" rx="20" ry="18" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" />
        <path d="M218 132 C210 122 214 112 224 116" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        <path d="M228 124 C222 110 230 102 238 110" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
        <path d="M240 122 C238 108 248 104 252 114" fill="#f6c09c" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  </svg>
);
