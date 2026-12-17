/**
 * Original gold floor plan of one villa (no stock artwork), drawn on a 640×560 grid and
 * returned as an SVG group so the About section's background site plan (AboutArt.tsx) can
 * place it as "Detail A". Styles: `.ab__plan .bp*` in about-band.css.
 */

const GOLD = 'url(#bp-gold)';

/** Grid axis with a lettered/numbered bubble. */
function Axis({
  x,
  y,
  label,
  vertical,
}: {
  x: number;
  y: number;
  label: string;
  vertical?: boolean;
}) {
  return (
    <g className="bp-axis">
      {vertical ? (
        <line x1={x} y1={70} x2={x} y2={y - 11} />
      ) : (
        <line x1={x + 11} y1={y} x2={600} y2={y} />
      )}
      <circle cx={x} cy={y} r={10} />
      <text x={x} y={y + 3.5} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

/** Dimension tick (short 45° slash). */
const Tick = ({ x, y }: { x: number; y: number }) => (
  <line x1={x - 4} y1={y + 4} x2={x + 4} y2={y - 4} />
);

export function AboutBlueprint({ transform }: { transform?: string }) {
  return (
    <g className="bp" transform={transform}>
      <defs>
        <linearGradient id="bp-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="560">
          <stop offset="0" stopColor="#8a6516" />
          <stop offset="0.35" stopColor="#c9a24a" />
          <stop offset="0.6" stopColor="#e2c47c" />
          <stop offset="1" stopColor="#9c7424" />
        </linearGradient>
        <pattern
          id="bp-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="7" stroke="#c9a24a" strokeWidth="0.9" />
        </pattern>
        <pattern id="bp-deck" width="6" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="6" stroke="#c9a24a" strokeWidth="0.7" />
        </pattern>
      </defs>

      {/* Structural grid: axes A–D and 1–3 */}
      <Axis x={150} y={548} label="A" vertical />
      <Axis x={290} y={548} label="B" vertical />
      <Axis x={380} y={548} label="C" vertical />
      <Axis x={470} y={548} label="D" vertical />
      <Axis x={28} y={130} label="1" />
      <Axis x={28} y={300} label="2" />
      <Axis x={28} y={440} label="3" />

      {/* Terraces (hatched) */}
      <g className="bp-fill">
        <rect x="70" y="190" width="80" height="210" fill="url(#bp-deck)" />
        <path d="M360 130 L396 94 L506 204 L470 240 Z" fill="url(#bp-hatch)" />
      </g>
      <g className="bp-thin">
        <rect x="70" y="190" width="80" height="210" />
        <path d="M360 130 L396 94 L506 204 L470 240" />
      </g>

      {/* Outer walls */}
      <path
        className="bp-draw bp-wall"
        pathLength={1}
        d="M150 130 H360 L470 240 V400 L430 440 H380 L360 472 H280 L260 440 H150 Z"
        stroke={GOLD}
      />
      <path
        className="bp-draw bp-wall-inner"
        pathLength={1}
        d="M157 137 H357 L463 243 V397 L427 433 H375 L355 465 H285 L265 433 H157 Z"
        stroke={GOLD}
      />

      {/* Interior walls (door openings left as gaps) */}
      <path
        className="bp-draw bp-iwall"
        pathLength={1}
        d="M290 137 V300 M157 300 H205 M240 300 H290 M290 330 V433 M215 300 V360 H157 M290 230 H372"
        stroke={GOLD}
      />

      {/* Door swings */}
      <g className="bp-thin">
        <path d="M205 300 V266 A34 34 0 0 1 239 300" />
        <path d="M290 300 H320 A30 30 0 0 1 290 330" />
        <path d="M300 433 V407 A26 26 0 0 0 326 433" />
        <path d="M352 433 V407 A26 26 0 0 1 326 433" />
      </g>

      {/* Stair */}
      <g className="bp-thin">
        <rect x="300" y="240" width="52" height="56" />
        {[248, 256, 264, 272, 280, 288].map((y) => (
          <line key={y} x1="300" y1={y} x2="352" y2={y} />
        ))}
        <path d="M326 292 V246 M321 252 L326 246 L331 252" />
      </g>

      {/* Entrance steps */}
      <g className="bp-thin">
        <rect x="292" y="472" width="56" height="34" />
        {[478, 484, 490, 496, 502].map((y) => (
          <line key={y} x1="292" y1={y} x2="348" y2={y} />
        ))}
      </g>

      {/* Furniture */}
      <g className="bp-furn">
        {/* terrace dining */}
        <rect x="96" y="246" width="28" height="104" rx="3" />
        {[262, 284, 306, 328].map((y) => (
          <g key={y}>
            <circle cx="87" cy={y} r="5" />
            <circle cx="133" cy={y} r="5" />
          </g>
        ))}
        {/* bedroom */}
        <rect x="170" y="150" width="62" height="78" rx="3" />
        <rect x="176" y="156" width="22" height="14" rx="3" />
        <rect x="204" y="156" width="22" height="14" rx="3" />
        <path d="M170 184 H232" />
        <rect x="240" y="150" width="16" height="16" rx="2" />
        <rect x="246" y="250" width="36" height="42" rx="2" />
        {/* kitchen counter */}
        <path d="M300 152 H360 M300 137 V152 M348 152 V214 H372" />
        <circle cx="318" cy="145" r="4" />
        <circle cx="332" cy="145" r="4" />
        <rect x="306" y="176" width="30" height="30" rx="15" />
        {/* living */}
        <rect x="432" y="270" width="20" height="104" rx="5" />
        <rect x="380" y="384" width="66" height="18" rx="5" />
        <circle cx="398" cy="330" r="18" />
        <rect x="350" y="304" width="20" height="20" rx="4" />
        <rect x="350" y="338" width="20" height="20" rx="4" />
        {/* study */}
        <rect x="168" y="402" width="74" height="18" rx="2" />
        <circle cx="205" cy="390" r="7" />
        <circle cx="255" cy="372" r="14" />
        {/* bath */}
        <rect x="164" y="312" width="22" height="38" rx="10" />
        <circle cx="203" cy="345" r="6" />
      </g>

      {/* Room names */}
      <g className="bp-label">
        <text x="205" y="252">
          BEDROOM
        </text>
        <text x="318" y="222" className="bp-label--sm">
          KITCHEN
        </text>
        <text x="400" y="365">
          LIVING
        </text>
        <text x="212" y="370">
          STUDY
        </text>
        <text x="110" y="378" className="bp-label--sm">
          TERRACE
        </text>
        <text x="320" y="425" className="bp-label--sm">
          FOYER
        </text>
        <text x="433" y="182" className="bp-label--sm" transform="rotate(45 433 182)">
          DECK
        </text>
      </g>

      {/* Dimension strings */}
      <g className="bp-dim">
        <line x1="150" y1="522" x2="470" y2="522" />
        <Tick x={150} y={522} />
        <Tick x={290} y={522} />
        <Tick x={380} y={522} />
        <Tick x={470} y={522} />
        <line x1="56" y1="130" x2="56" y2="440" />
        <Tick x={56} y={130} />
        <Tick x={56} y={300} />
        <Tick x={56} y={440} />
      </g>
      <g className="bp-num">
        <text x="220" y="516">
          4200
        </text>
        <text x="335" y="516">
          2700
        </text>
        <text x="425" y="516">
          2700
        </text>
        <text x="50" y="215" transform="rotate(-90 50 215)">
          5100
        </text>
        <text x="50" y="370" transform="rotate(-90 50 370)">
          4200
        </text>
      </g>

      {/* Compass */}
      <g className="bp-compass" transform="translate(574 74)">
        <circle r="22" />
        <path d="M0 -30 L5 0 L0 30 L-5 0 Z" className="bp-compass__needle" />
        <path d="M-30 0 L0 -4 L30 0 L0 4 Z" />
        <text y="-35" textAnchor="middle">
          N
        </text>
      </g>

      {/* Scale bar */}
      <g className="bp-scale" transform="translate(486 478)">
        <rect width="114" height="5" />
        <rect width="19" height="5" className="bp-scale__fill" />
        <rect x="38" width="19" height="5" className="bp-scale__fill" />
        <rect x="76" width="19" height="5" className="bp-scale__fill" />
        <text x="0" y="18">
          0
        </text>
        <text x="57" y="18" textAnchor="middle">
          5
        </text>
        <text x="114" y="18" textAnchor="end">
          10 m
        </text>
      </g>
    </g>
  );
}
