/*
 * Original gold line art for the home About section (AboutBand.tsx): gate arch, keystone,
 * pillar lanterns and corner towers. Colours come from about-band.css (classes only).
 */

type Pt = [number, number];
type Curve = [Pt, Pt, Pt, Pt];

const bez = ([a, b, c, d]: Curve, t: number): Pt => {
  const u = 1 - t;
  const k0 = u * u * u;
  const k1 = 3 * u * u * t;
  const k2 = 3 * u * t * t;
  const k3 = t * t * t;
  return [
    k0 * a[0] + k1 * b[0] + k2 * c[0] + k3 * d[0],
    k0 * a[1] + k1 * b[1] + k2 * c[1] + k3 * d[1],
  ];
};
const mirror = ([x, y]: Pt): Pt => [1000 - x, y];
const d = (c: Curve) =>
  `M ${c[0].join(' ')} C ${c[1].join(' ')} ${c[2].join(' ')} ${c[3].join(' ')}`;

/* left halves; the right halves are mirrored */
const OUTER: Curve = [
  [30, 148],
  [230, 38],
  [380, 6],
  [478, 6],
];
const BAND: Curve = [
  [30, 162],
  [232, 52],
  [382, 20],
  [480, 20],
];
const INNER: Curve = [
  [30, 174],
  [250, 64],
  [400, 36],
  [500, 36],
];
const BEADS: Curve = [
  [78, 175],
  [280, 78],
  [410, 50],
  [500, 50],
];
const half = (c: Curve) => `${d(c)} ${d(c.map(mirror).reverse() as Curve)}`;

/** Stonework ticks between the outer line and the band (voussoirs). */
const TICKS = Array.from({ length: 15 }, (_, i) => 0.06 + i * 0.062).flatMap((t) => {
  const a = bez(OUTER, t);
  const b = bez(BAND, t);
  return [
    [a, b],
    [mirror(a), mirror(b)],
  ] as [Pt, Pt][];
});

export function ArchArt() {
  return (
    <svg className="ab__arch" viewBox="0 0 1000 175" preserveAspectRatio="none" focusable="false">
      <defs>
        <linearGradient id="ab-arch-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" className="ab-stop-deep" />
          <stop offset="0.5" className="ab-stop-light" />
          <stop offset="1" className="ab-stop-deep" />
        </linearGradient>
      </defs>
      <path className="ab-arch-outer" d={half(OUTER)} />
      <path className="ab-arch-band" d={half(BAND)} />
      <g className="ab-arch-ticks">
        {TICKS.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
        ))}
      </g>
      <path className="ab-arch-inner" d={half(INNER)} />
      <path className="ab-arch-beads" d={half(BEADS)} />
    </svg>
  );
}

/** Keystone: nested diamond with leaf flourishes on both sides. */
export function KeystoneArt() {
  const curl = 'M 54 22 C 44 12 30 12 24 20 C 20 26 26 32 32 28 C 36 25 33 20 29 21';
  const leaf = 'M 40 22 C 34 30 22 32 12 30 C 20 24 30 22 40 22 Z';
  return (
    <svg className="ab__keystone" viewBox="0 0 160 44" aria-hidden="true" focusable="false">
      <g className="ab-key-line">
        <path d={curl} />
        <path d={curl} transform="translate(160 0) scale(-1 1)" />
        <path d={leaf} />
        <path d={leaf} transform="translate(160 0) scale(-1 1)" />
      </g>
      <circle className="ab-key-dot" cx="8" cy="22" r="2" />
      <circle className="ab-key-dot" cx="152" cy="22" r="2" />
      <rect
        className="ab-key-outer"
        x="66"
        y="8"
        width="28"
        height="28"
        transform="rotate(45 80 22)"
      />
      <rect
        className="ab-key-inner"
        x="73"
        y="15"
        width="14"
        height="14"
        transform="rotate(45 80 22)"
      />
      <circle className="ab-key-core" cx="80" cy="22" r="3" />
    </svg>
  );
}

/** Lantern on top of a pillar cap. */
export function LanternArt() {
  return (
    <svg className="ab__lantern" viewBox="0 0 40 60" aria-hidden="true" focusable="false">
      <g className="ab-lantern-line">
        <path d="M20 2 V8" />
        <circle cx="20" cy="2.5" r="1.8" />
        <path d="M8 18 L20 8 L32 18 Z" />
        <rect x="10" y="18" width="20" height="26" />
        <path d="M20 18 V44 M10 31 H30" />
        <path d="M7 44 H33 L30 50 H10 Z" />
        <path d="M14 50 V56 H26 V50" />
      </g>
      <rect className="ab-lantern-glow" x="12.5" y="20.5" width="15" height="21" />
    </svg>
  );
}

/* -------------------------------------------------------------- Towers */

function Windows({
  x,
  y,
  w,
  h,
  cols,
  seed,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  seed: number;
}) {
  const pad = 7;
  const cw = (w - pad * 2) / cols;
  const rows = Math.floor((h - 14) / 17);
  const out = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r * 7 + c * 3 + seed) % 5 !== 0;
      out.push(
        <rect
          key={`${r}-${c}`}
          className={lit ? 'ab-win' : 'ab-win ab-win--off'}
          x={x + pad + c * cw + cw * 0.2}
          y={y + 12 + r * 17}
          width={cw * 0.6}
          height={9}
        />,
      );
    }
    if (r % 4 === 3) {
      out.push(
        <line
          key={`f${r}`}
          className="ab-floor"
          x1={x + 3}
          x2={x + w - 3}
          y1={y + 12 + r * 17 + 13}
          y2={y + 12 + r * 17 + 13}
        />,
      );
    }
  }
  return <>{out}</>;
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

/** One corner of towers (the right corner is the same group mirrored in CSS). */
export function TowersArt({ side }: { side: 'left' | 'right' }) {
  const G = 336;
  return (
    <svg
      viewBox="0 0 220 340"
      aria-hidden="true"
      focusable="false"
      className={`ab__towers ab__towers--${side}`}
    >
      {/* B1: tall tower, stepped crown + antenna */}
      <g className="ab-tower">
        <path d="M34 2 V22 M30 8 H38" />
        <rect x="18" y="22" width="32" height="10" />
        <rect x="10" y="32" width="48" height="10" />
        <rect x="4" y="42" width="60" height={G - 42} />
      </g>
      <Windows x={4} y={42} w={60} h={G - 42} cols={4} seed={1} />

      {/* B2: mid-rise with parapet */}
      <g className="ab-tower">
        <rect x="76" y="132" width="52" height={G - 132} />
        <path d="M72 132 H132 M76 126 H128 V132 M76 126 V132" />
      </g>
      <Windows x={76} y={132} w={52} h={G - 132} cols={3} seed={3} />

      {/* B3: slim tower with spire */}
      <g className="ab-tower">
        <path d="M152 170 L140 198 H164 Z M152 158 V170" />
        <rect x="138" y="198" width="28" height={G - 198} />
      </g>
      <Windows x={138} y={198} w={28} h={G - 198} cols={1} seed={2} />

      {/* B4: low block with balconies */}
      <g className="ab-tower">
        <rect x="174" y="262" width="42" height={G - 262} />
        <path d="M170 262 H220 M174 286 H216 M174 310 H216" />
      </g>

      <Tree x={70} r={11} />
      <Tree x={134} r={9} />
      <Tree x={170} r={12} />

      <path className="ab-ground" d={`M0 ${G} H220`} />
    </svg>
  );
}
