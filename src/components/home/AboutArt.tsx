/*
 * Original gold line art for the home About section (AboutBand.tsx), drawn like an
 * architect's plotting sheet:
 * - SitePlanArt: a faint colony site plan behind everything (plots, roads, park, club house
 *   and a "Detail A" villa floor plan from AboutBlueprint.tsx);
 * - VillasArt: villa elevations with plot dimensions in the bottom corners.
 * Colours come from about-band.css (classes only).
 */
import type { ReactNode } from 'react';
import { AboutBlueprint } from './AboutBlueprint';

/* ------------------------------------------------------------ Site plan */

type Span = [number, number];
const COLS: Span[] = [
  [48, 292],
  [352, 664],
  [776, 1088],
  [1148, 1392],
];
const ROWS: Span[] = [
  [48, 364],
  [436, 772],
];

/** One block of back-to-back plots, numbered from `first`. Returns the next number too. */
function plotBlock([x0, x1]: Span, [y0, y1]: Span, first: number, mark?: number) {
  const n = Math.max(1, Math.round((x1 - x0 - 16) / 52));
  const w = (x1 - x0 - 16) / n;
  const mid = (y0 + y1) / 2;
  const out: ReactNode[] = [];
  let no = first;
  for (const [a, b] of [
    [y0 + 8, mid],
    [mid, y1 - 8],
  ] as Span[]) {
    for (let i = 0; i < n; i++) {
      const x = x0 + 8 + i * w;
      const hl = no === mark;
      out.push(
        <g key={no} className={hl ? 'ab-plan-plot ab-plan-plot--hl' : 'ab-plan-plot'}>
          <rect x={x} y={a} width={w} height={b - a} />
          <text x={x + w / 2} y={(a + b) / 2 + 3} textAnchor="middle">
            {String(no).padStart(2, '0')}
          </text>
        </g>,
      );
      no++;
    }
  }
  return {
    node: (
      <g key={`b${first}`}>
        <rect className="ab-plan-block" x={x0} y={y0} width={x1 - x0} height={y1 - y0} />
        {out}
      </g>
    ),
    next: no,
  };
}

/** Dimension string with 45° ticks and a centred label. */
function Dim({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) {
  return (
    <g className="ab-plan-dim">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1 - 4} y1={y + 4} x2={x1 + 4} y2={y - 4} />
      <line x1={x2 - 4} y1={y + 4} x2={x2 + 4} y2={y - 4} />
      <text x={(x1 + x2) / 2} y={y - 5} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

export function SitePlanArt() {
  // plot blocks: top-middle-left, and the whole bottom row
  const blocks: ReactNode[] = [];
  let no = 1;
  for (const [c, r] of [
    [1, 0],
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1],
  ] as [number, number][]) {
    // the third plot of the bottom-middle block is the one Detail A shows
    const b = plotBlock(COLS[c]!, ROWS[r]!, no, c === 1 && r === 1 ? no + 2 : undefined);
    blocks.push(b.node);
    no = b.next;
  }
  const trees = Array.from({ length: 20 }, (_, i) => 60 + i * 37);

  return (
    <svg
      className="ab__plan"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="ab-plan-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="6" className="ab-plan-hatch" />
        </pattern>
      </defs>

      {/* site boundary + entry */}
      <path className="ab-plan-boundary" d="M664 796 H24 V24 H1416 V796 H776" />
      <path className="ab-plan-entry" d="M720 812 V790 M713 798 L720 790 L727 798" />

      {/* roads: centre lines, the main boulevard's median and avenue trees */}
      <g className="ab-plan-road">
        <path d="M322 24 V796 M1118 24 V796 M24 400 H1416" />
      </g>
      <g className="ab-plan-median">
        <rect x="712" y="24" width="16" height="772" />
        {trees.map((y) => (
          <circle key={y} cx="720" cy={y} r="5" />
        ))}
      </g>

      {blocks}

      {/* Detail A: one villa's floor plan, called out from plot (highlighted) in the bottom row */}
      <rect className="ab-plan-block" x={COLS[0]![0]} y={ROWS[0]![0]} width={244} height={316} />
      <AboutBlueprint transform="translate(52 96) scale(0.37)" />
      <text className="ab-plan-title" x="170" y="80" textAnchor="middle">
        DETAIL A · VILLA PLAN
      </text>
      <g className="ab-plan-callout">
        <circle cx="474" cy="470" r="11" />
        <text x="474" y="474" textAnchor="middle">
          A
        </text>
      </g>

      {/* park (top, right of the boulevard) */}
      <g className="ab-plan-park">
        <rect x="776" y="48" width="312" height="316" />
        <circle cx="932" cy="206" r="96" />
        <circle cx="932" cy="206" r="54" />
        <path d="M932 56 V352 M790 206 H1074" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <circle
            key={a}
            cx={932 + Math.cos((a * Math.PI) / 180) * 122}
            cy={206 + Math.sin((a * Math.PI) / 180) * 122}
            r="9"
          />
        ))}
      </g>
      <text className="ab-plan-title" x="932" y="210" textAnchor="middle">
        CENTRAL PARK
      </text>

      {/* club house + pool (top right) */}
      <g className="ab-plan-club">
        <rect x="1148" y="48" width="244" height="316" />
        <rect x="1172" y="96" width="196" height="110" />
        <path d="M1172 150 H1250 M1250 96 V206" />
        <rect x="1196" y="236" width="148" height="88" rx="10" />
        <rect x="1196" y="236" width="148" height="88" rx="10" fill="url(#ab-plan-hatch)" />
      </g>
      <text className="ab-plan-title" x="1270" y="80" textAnchor="middle">
        CLUB HOUSE
      </text>

      {/* road names and dimension strings */}
      <g className="ab-plan-label">
        <text x="326" y="600" transform="rotate(-90 326 600)" textAnchor="middle">
          9 M ROAD
        </text>
        <text x="1122" y="600" transform="rotate(-90 1122 600)" textAnchor="middle">
          9 M ROAD
        </text>
        <text x="170" y="404" textAnchor="middle">
          12 M ROAD
        </text>
        <text x="1270" y="404" textAnchor="middle">
          12 M ROAD
        </text>
        <text x="700" y="640" transform="rotate(-90 700 640)" textAnchor="middle">
          24 M MAIN ROAD
        </text>
      </g>
      <Dim x1={352} x2={664} y={14} label="PLOTS 30′ × 50′" />
      <Dim x1={776} x2={1088} y={14} label="1.8 ACRE OPEN SPACE" />

      {/* north point */}
      <g className="ab-plan-north" transform="translate(1388 778)">
        <circle r="12" />
        <path d="M0 -18 L4 0 L0 18 L-4 0 Z" />
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- Villas */

/** A glazed window with mullions (lit = filled gold). */
function Glazing({
  x,
  y,
  w,
  h,
  panes,
  lit,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  panes: number;
  lit?: boolean;
}) {
  const step = w / panes;
  return (
    <g>
      <rect className={lit ? 'ab-win' : 'ab-win ab-win--off'} x={x} y={y} width={w} height={h} />
      <path
        className="ab-mullion"
        d={Array.from(
          { length: panes - 1 },
          (_, i) => `M${x + step * (i + 1)} ${y} V${y + h}`,
        ).join(' ')}
      />
    </g>
  );
}

function Tree({ x, r }: { x: number; r: number }) {
  const g = 336;
  return (
    <g className="ab-tree">
      <path d={`M${x} ${g} V${g - r * 1.4}`} />
      <circle cx={x} cy={g - r * 2.1} r={r} />
      <path
        d={`M${x} ${g - r * 1.5} L${x - r * 0.45} ${g - r * 2.2} M${x} ${g - r * 1.8} L${x + r * 0.4} ${g - r * 2.45}`}
      />
    </g>
  );
}

/**
 * One corner of villas, drawn as an elevation with plot dimensions. The right corner is the
 * same drawing mirrored in CSS, so its text is mirrored back here.
 */
export function VillasArt({ side }: { side: 'left' | 'right' }) {
  const G = 336;
  const plot = side === 'left' ? 'PLOT 12' : 'PLOT 27';
  const unflip = (cx: number) =>
    side === 'right' ? `translate(${cx * 2} 0) scale(-1 1)` : undefined;
  return (
    <svg
      viewBox="0 0 220 340"
      aria-hidden="true"
      focusable="false"
      className={`ab__towers ab__towers--${side}`}
    >
      {/* dimension string over the main villa */}
      <g className="ab-dim">
        <path d="M14 140 H150 M10 144 L18 136 M146 144 L154 136 M14 136 V152 M150 136 V152" />
        <text x="82" y="133" textAnchor="middle" transform={unflip(82)}>
          {plot} · 30′ × 50′
        </text>
      </g>

      {/* Villa A: two storeys, flat cantilevered roof */}
      <g className="ab-tower">
        <rect x="30" y="158" width="128" height="10" />
        <rect x="40" y="168" width="110" height="72" />
        <rect x="8" y="240" width="150" height="8" />
        <rect x="14" y="248" width="136" height={G - 248} />
      </g>
      <Glazing x={52} y={180} w={52} h={46} panes={3} lit />
      <Glazing x={114} y={180} w={24} h={46} panes={2} />
      <path
        className="ab-rail"
        d="M46 214 H110 V240 M46 214 V240 M54 214 V240 M62 214 V240 M70 214 V240 M78 214 V240 M86 214 V240 M94 214 V240 M102 214 V240"
      />
      <Glazing x={24} y={266} w={68} h={50} panes={3} lit />
      <g className="ab-tower">
        <rect x="108" y="282" width="22" height={G - 282} />
        <path d="M125 306 V314 M102 331 H136" />
      </g>
      <Glazing x={136} y={266} w={9} h={32} panes={1} />

      {/* Villa B: pitched roof */}
      <g className="ab-tower">
        <rect x="162" y="256" width="52" height={G - 256} />
        <path d="M156 258 L188 226 L220 258 Z" />
        <path d="M166 256 L188 234 L210 256" />
      </g>
      <Glazing x={170} y={270} w={18} h={24} panes={2} lit />
      <g className="ab-tower">
        <rect x="194" y="296" width="13" height={G - 296} />
      </g>

      <Tree x={154} r={10} />

      {/* boundary wall with gate */}
      <g className="ab-tower">
        <rect x="0" y="320" width="94" height="16" />
        <rect x="92" y="312" width="8" height="24" />
        <rect x="136" y="312" width="8" height="24" />
        <rect x="144" y="320" width="76" height="16" />
      </g>
      <path
        className="ab-rail"
        d="M100 322 H136 M106 322 V336 M112 322 V336 M118 322 V336 M124 322 V336 M130 322 V336"
      />

      <path className="ab-ground" d={`M0 ${G} H220`} />
    </svg>
  );
}
