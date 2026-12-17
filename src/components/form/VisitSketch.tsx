import type { ReactNode } from 'react';

/*
 * Original pencil-style real-estate sketches for the blank areas of the site-visit section:
 * a construction crane over a rising building, a tall tower with a bungalow, and a small
 * scene (bungalow, lamp post, gate, staked plots, trees). Every shape is drawn twice — a firm
 * line plus a faint, slightly offset "pencil" pass — for the hand-sketched look.
 * Colours: visit-sketch.css.
 */

const G = 282; // ground line

/** Draw a shape with its offset pencil pass. */
function Sk({ children }: { children: ReactNode }) {
  return (
    <>
      <g className="vs-line">{children}</g>
      <g className="vs-ghost" transform="translate(1.6 -1.3)">
        {children}
      </g>
    </>
  );
}

function Windows({
  x,
  y,
  cols,
  rows,
  w = 14,
  h = 16,
  gx = 10,
  gy = 12,
}: {
  x: number;
  y: number;
  cols: number;
  rows: number;
  w?: number;
  h?: number;
  gx?: number;
  gy?: number;
}) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = x + c * (w + gx);
      const wy = y + r * (h + gy);
      out.push(
        <g key={`${r}-${c}`}>
          <rect x={wx} y={wy} width={w} height={h} />
          <path
            d={`M${wx + w / 2} ${wy} V${wy + h} M${wx} ${wy + h / 2} H${wx + w}`}
            className="vs-thin"
          />
        </g>,
      );
    }
  return <>{out}</>;
}

/** Pitched-roof bungalow. */
function Bungalow({
  x,
  w = 150,
  h = 84,
  chimney = false,
}: {
  x: number;
  w?: number;
  h?: number;
  chimney?: boolean;
}) {
  const top = G - h;
  return (
    <Sk>
      <path d={`M${x - 10} ${top + 2} L${x + w / 2} ${top - 46} L${x + w + 10} ${top + 2}`} />
      <path
        d={`M${x + 14} ${top - 8} L${x + w / 2} ${top - 36} L${x + w - 14} ${top - 8}`}
        className="vs-thin"
      />
      {chimney && (
        <path d={`M${x + w * 0.72} ${top - 22} V${top - 44} H${x + w * 0.82} V${top - 14}`} />
      )}
      <rect x={x} y={top} width={w} height={h} />
      <rect x={x + w / 2 - 13} y={G - 44} width={26} height={44} />
      <circle cx={x + w / 2 + 7} cy={G - 22} r={1.6} className="vs-fill" />
      <Windows x={x + 14} y={top + 18} cols={1} rows={1} w={26} h={22} />
      <Windows x={x + w - 40} y={top + 18} cols={1} rows={1} w={26} h={22} />
      <path
        d={`M${x - 6} ${G} H${x + w + 6} M${x + w / 2 - 22} ${G + 6} H${x + w / 2 + 22}`}
        className="vs-thin"
      />
    </Sk>
  );
}

/** Scribbly line-art tree. */
function Tree({ x, s = 1 }: { x: number; s?: number }) {
  const r = 22 * s;
  const cy = G - 46 * s - r;
  return (
    <Sk>
      <path d={`M${x} ${G} C${x - 2} ${G - 20 * s} ${x + 2} ${G - 34 * s} ${x} ${cy + r * 0.6}`} />
      <path
        d={`M${x - r} ${cy + 4} C${x - r - 6} ${cy - r * 0.8} ${x - r * 0.2} ${cy - r * 1.3} ${x + r * 0.2} ${cy - r}
            C${x + r * 1.1} ${cy - r * 1.2} ${x + r * 1.3} ${cy - r * 0.2} ${x + r} ${cy + r * 0.3}
            C${x + r * 1.1} ${cy + r * 1.1} ${x - r * 0.2} ${cy + r * 1.2} ${x - r * 0.6} ${cy + r * 0.8}
            C${x - r * 1.2} ${cy + r * 0.8} ${x - r * 1.1} ${cy + r * 0.3} ${x - r} ${cy + 4} Z`}
      />
      <path
        d={`M${x - r * 0.4} ${cy} q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0 M${x + r * 0.1} ${cy + r * 0.45} q${r * 0.3} ${-r * 0.3} ${r * 0.6} 0`}
        className="vs-thin"
      />
    </Sk>
  );
}

function Lamp({ x }: { x: number }) {
  return (
    <Sk>
      <path d={`M${x} ${G} V${G - 120} q0 -14 16 -14 h8`} />
      <path d={`M${x + 18} ${G - 134} h14 l-3 8 h-8 Z`} />
      <circle cx={x + 25} cy={G - 122} r={3} className="vs-fill" />
      <path d={`M${x - 8} ${G} h16`} />
    </Sk>
  );
}

/** Gated entrance: two pillars with lanterns and an arch board. */
function Gate({ x, w = 170 }: { x: number; w?: number }) {
  const p = 22;
  return (
    <Sk>
      <rect x={x} y={G - 132} width={p} height={132} />
      <rect x={x + w - p} y={G - 132} width={p} height={132} />
      <path d={`M${x - 4} ${G - 132} h${p + 8} M${x + w - p - 4} ${G - 132} h${p + 8}`} />
      <path d={`M${x + p} ${G - 104} Q${x + w / 2} ${G - 150} ${x + w - p} ${G - 104}`} />
      <path
        d={`M${x + p} ${G - 92} Q${x + w / 2} ${G - 136} ${x + w - p} ${G - 92}`}
        className="vs-thin"
      />
      <rect x={x + w / 2 - 30} y={G - 140} width={60} height={14} />
      {[0, 1].map((i) => (
        <path key={i} d={`M${x + p / 2 + i * (w - p)} ${G - 132} v-10 m-6 0 h12 l-2 -10 h-8 Z`} />
      ))}
      {Array.from({ length: 9 }, (_, i) => x + p + 10 + i * ((w - p * 2 - 20) / 8)).map((bx) => (
        <path key={bx} d={`M${bx} ${G} V${G - 62}`} className="vs-thin" />
      ))}
      <path
        d={`M${x + p} ${G - 62} H${x + w - p} M${x + p} ${G - 30} H${x + w - p}`}
        className="vs-thin"
      />
    </Sk>
  );
}

/** Staked plots with string lines and a sign board. */
function Plots({ x, w = 170 }: { x: number; w?: number }) {
  const pegs = [0, 0.33, 0.66, 1].map((t) => x + t * w);
  return (
    <Sk>
      {pegs.map((px) => (
        <path key={px} d={`M${px} ${G} v-16 m-3 0 h6`} />
      ))}
      <path d={`M${x} ${G - 12} H${x + w}`} className="vs-thin vs-dash" />
      <path d={`M${x + w * 0.42} ${G} V${G - 70} M${x + w * 0.58} ${G} V${G - 70}`} />
      <rect x={x + w * 0.3} y={G - 104} width={w * 0.4} height={38} />
      <path
        d={`M${x + w * 0.36} ${G - 92} h${w * 0.28} M${x + w * 0.36} ${G - 80} h${w * 0.18}`}
        className="vs-thin"
      />
    </Sk>
  );
}

function Birds({ x, y }: { x: number; y: number }) {
  return (
    <g className="vs-line vs-thin">
      {[
        [0, 0, 1],
        [22, -8, 0.8],
        [40, 4, 0.7],
      ].map(([dx, dy, s]) => (
        <path
          key={dx}
          d={`M${x + dx!} ${y + dy!} q${5 * s!} ${-5 * s!} ${10 * s!} 0 q${5 * s!} ${-5 * s!} ${10 * s!} 0`}
        />
      ))}
    </g>
  );
}

/** Construction crane lifting a beam over a building going up (left margin). */
function CraneSite() {
  const top = G - 470;
  const lattice = [];
  for (let y = G; y > top + 20; y -= 22)
    lattice.push(`M34 ${y} L48 ${y - 22} M48 ${y} L34 ${y - 22}`);
  return (
    <>
      <Sk>
        {/* mast */}
        <path d={`M34 ${G} V${top} M48 ${G} V${top}`} />
        <path d={lattice.join(' ')} className="vs-thin" />
        {/* cab, jib, counter-jib and weight */}
        <rect x={30} y={top - 18} width={22} height={18} />
        <path
          d={`M41 ${top - 18} L41 ${top - 44} M6 ${top} H196 M6 ${top} L41 ${top - 44} L196 ${top}`}
        />
        <path
          d={`M60 ${top} l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10 l10 10`}
          className="vs-thin"
        />
        <rect x={6} y={top + 2} width={18} height={16} />
        {/* trolley, cable, hook, load */}
        <path
          d={`M150 ${top} V${top + 8} M146 ${top + 8} h8 M150 ${top + 8} V${G - 246}`}
          className="vs-thin"
        />
        <path d={`M150 ${G - 246} q-6 6 0 12 q6 0 4 -6`} />
        <path
          d={`M150 ${G - 232} L128 ${G - 214} M150 ${G - 232} L172 ${G - 214}`}
          className="vs-thin"
        />
        <rect x={118} y={G - 214} width={64} height={10} />
        {/* building under construction */}
        {[74, 106, 138, 170].map((x) => (
          <path key={x} d={`M${x} ${G} V${G - 190}`} />
        ))}
        {[0, 1, 2, 3].map((f) => (
          <path key={f} d={`M70 ${G - 48 * f - 46} H174`} />
        ))}
        <path
          d={`M74 ${G - 190} V${G - 230} M106 ${G - 190} V${G - 218}`}
          className="vs-thin vs-dash"
        />
        <Windows x={80} y={G - 38} cols={3} rows={1} w={20} h={24} gx={12} />
        <Windows x={80} y={G - 86} cols={2} rows={1} w={20} h={24} gx={12} />
        <path d={`M66 ${G} H180`} />
      </Sk>
      <Tree x={22} s={0.8} />
    </>
  );
}

/** Tall tower, bungalow and trees (right margin). */
function TowerSite() {
  const top = G - 400;
  return (
    <>
      <Sk>
        <path d={`M80 ${top - 60} V${top - 30} M74 ${top - 50} H86`} />
        <rect x={62} y={top - 30} width={36} height={14} />
        <rect x={52} y={top - 16} width={56} height={16} />
        <rect x={42} y={top} width={76} height={400} />
        <path d={`M42 ${top + 132} H118 M42 ${top + 266} H118`} className="vs-thin" />
        <rect x={68} y={G - 40} width={24} height={40} />
      </Sk>
      <g className="vs-line">
        <Windows x={50} y={top + 14} cols={3} rows={12} w={14} h={16} gx={9} gy={13} />
      </g>
      <Bungalow x={132} w={60} h={56} />
      <Tree x={20} s={0.75} />
      <Birds x={110} y={top - 30} />
      <path d={`M0 ${G} H200`} className="vs-line" />
    </>
  );
}

/** Small scene under the contact details: bungalow, tree, gate and staked plots. */
function SmallScene() {
  return (
    <>
      <Bungalow x={20} w={112} h={72} />
      <Lamp x={152} />
      <Tree x={200} s={0.85} />
      <Gate x={234} w={140} />
      <Plots x={398} w={140} />
      <Tree x={578} s={0.7} />
      <g className="vs-line">
        <path d={`M0 ${G} H620`} />
        <path d={`M0 ${G + 6} H620`} className="vs-thin vs-dash" />
      </g>
    </>
  );
}

/** Pencil sketches placed in the section's blank areas (see visit-sketch.css). */
export function VisitSketch() {
  return (
    <>
      <svg
        className="vs-side vs-side--left"
        viewBox="0 -240 200 535"
        aria-hidden="true"
        focusable="false"
      >
        <CraneSite />
      </svg>
      <svg
        className="vs-side vs-side--right"
        viewBox="0 -240 200 535"
        aria-hidden="true"
        focusable="false"
      >
        <TowerSite />
      </svg>
    </>
  );
}

export function VisitScene() {
  return (
    <svg className="vs-scene" viewBox="0 110 620 186" aria-hidden="true" focusable="false">
      <SmallScene />
    </svg>
  );
}
