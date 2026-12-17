import type { ReactElement } from 'react';

/*
 * Flat, cartoon-style spot illustrations for the amenity circles.
 * Original artwork, drawn in a 96 x 96 box; the circle behind it comes from CSS.
 * Pick one with `amenityArt(name)`.
 */

const C = {
  grass: '#8fd07c',
  grassDark: '#5fb252',
  leaf: '#4e9e45',
  leafLight: '#7cc46a',
  trunk: '#8a5a3b',
  wood: '#b9784a',
  woodDark: '#8a5332',
  roof: '#d9574a',
  red: '#e0644f',
  yellow: '#f5c242',
  orange: '#f08a3c',
  blue: '#5bb5e0',
  blueDark: '#2f86b8',
  navy: '#1f3f8f',
  steel: '#9aa5b1',
  steelDark: '#5b6675',
  concrete: '#c9ccd1',
  concreteDark: '#a7adb6',
  cream: '#efe7d6',
  soil: '#b98a5e',
  soilDark: '#946a45',
  skin: '#f2c29b',
  hair: '#3b2a20',
  pink: '#ef7fa6',
  purple: '#a77bd6',
  white: '#ffffff',
  brick: '#c8693f',
};

/** Round tree: trunk + canopy. */
function Tree({
  x,
  y,
  r = 9,
  tone = C.grassDark,
}: {
  x: number;
  y: number;
  r?: number;
  tone?: string;
}) {
  return (
    <g>
      <rect x={x - 1.2} y={y} width={2.4} height={r + 6} rx={1} fill={C.trunk} />
      <circle cx={x} cy={y} r={r} fill={tone} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.45} fill={C.leafLight} opacity={0.7} />
    </g>
  );
}

function Bush({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <circle cx={x - 4 * s} cy={y} r={4.5 * s} fill={C.leaf} />
      <circle cx={x + 3 * s} cy={y - 1 * s} r={5.5 * s} fill={C.grassDark} />
      <circle cx={x + 8 * s} cy={y + 0.5 * s} r={3.5 * s} fill={C.leaf} />
    </g>
  );
}

const Ground = ({
  y = 78,
  rx = 40,
  fill = C.grass,
}: {
  y?: number;
  rx?: number;
  fill?: string;
}) => <ellipse cx={48} cy={y} rx={rx} ry={10} fill={fill} />;

const Gate = (
  <>
    <Ground />
    <Tree x={13} y={56} r={9} />
    <Tree x={83} y={56} r={9} />
    <path d="M40 90 L56 90 L53 78 L43 78 Z" fill={C.concrete} />
    <rect x={24} y={32} width={10} height={48} rx={1.5} fill={C.cream} />
    <rect x={62} y={32} width={10} height={48} rx={1.5} fill={C.cream} />
    <rect x={24} y={44} width={10} height={2} fill="#d8ccb4" />
    <rect x={62} y={44} width={10} height={2} fill="#d8ccb4" />
    <rect x={18} y={24} width={60} height={10} rx={2.5} fill={C.navy} />
    <rect x={32} y={28} width={32} height={2.4} rx={1.2} fill={C.yellow} />
    <circle cx={29} cy={20} r={2.6} fill={C.yellow} />
    <circle cx={67} cy={20} r={2.6} fill={C.yellow} />
    <g stroke={C.steelDark} strokeWidth={1.6} strokeLinecap="round">
      <path d="M34 54 H62" />
      {[37, 42, 47, 52, 57].map((x) => (
        <path key={x} d={`M${x} 54 V78`} />
      ))}
    </g>
  </>
);

const Track = (
  <>
    <Ground y={76} rx={42} />
    <path
      d="M10 80 C26 64 40 82 58 70 S82 56 90 60 L92 68 C82 64 72 70 62 78 S30 92 14 88 Z"
      fill={C.red}
    />
    <path
      d="M14 82 C28 70 42 86 60 74 S82 62 91 64"
      fill="none"
      stroke={C.white}
      strokeWidth={1.2}
      strokeDasharray="3 3"
    />
    <Tree x={74} y={34} r={11} />
    <Tree x={86} y={46} r={7} tone={C.leaf} />
    <Bush x={16} y={62} s={0.9} />
    {/* runner */}
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M44 52 L40 62 L33 64" stroke={C.navy} strokeWidth={3.2} fill="none" />
      <path d="M44 52 L49 61 L47 69" stroke={C.navy} strokeWidth={3.2} fill="none" />
      <path d="M45 37 L44 52" stroke={C.pink} strokeWidth={5.5} fill="none" />
      <path d="M45 40 L38 46 M45 40 L52 44 L56 40" stroke={C.skin} strokeWidth={2.4} fill="none" />
    </g>
    <circle cx={46} cy={31} r={4.2} fill={C.skin} />
    <path d="M42 30 C42 25 50 25 50 30 C48 28 45 28 42 30 Z" fill={C.hair} />
    <circle cx={41.5} cy={31} r={2} fill={C.hair} />
  </>
);

const Gazebo = (
  <>
    <Ground />
    <Bush x={12} y={74} />
    <Bush x={76} y={74} />
    <rect x={20} y={70} width={56} height={6} rx={2} fill={C.woodDark} />
    {[26, 38, 58, 70].map((x) => (
      <rect key={x} x={x - 1.5} y={42} width={3} height={29} fill={C.wood} />
    ))}
    <path d="M24 60 H72" stroke={C.wood} strokeWidth={2} />
    <path
      d="M40 64 H56 M42 64 V70 M54 64 V70"
      stroke={C.woodDark}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <path d="M14 44 L48 20 L82 44 Z" fill={C.roof} />
    <path
      d="M14 44 L48 20 L82 44"
      fill="none"
      stroke="#b9443a"
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M48 20 L40 44 M48 20 L56 44" stroke="#b9443a" strokeWidth={1.2} />
    <circle cx={48} cy={18} r={2.2} fill={C.yellow} />
  </>
);

const Gardens = (
  <>
    <Ground y={76} rx={42} />
    <path d="M44 90 C46 80 52 74 50 64 L56 64 C58 74 54 82 54 90 Z" fill="#e8d3b0" />
    <Tree x={22} y={40} r={12} />
    <Tree x={74} y={38} r={13} tone={C.leaf} />
    <Tree x={50} y={30} r={9} tone={C.leafLight} />
    <ellipse cx={26} cy={72} rx={14} ry={5} fill={C.grassDark} />
    <ellipse cx={74} cy={72} rx={14} ry={5} fill={C.grassDark} />
    {[
      [18, 70, C.pink],
      [24, 73, C.yellow],
      [31, 70, C.purple],
      [68, 70, C.yellow],
      [75, 73, C.pink],
      [81, 70, C.red],
    ].map(([x, y, f]) => (
      <circle key={`${x}`} cx={x as number} cy={y as number} r={2.3} fill={f as string} />
    ))}
  </>
);

const Court = (
  <>
    <Ground />
    <path d="M14 82 L26 58 L70 58 L82 82 Z" fill="#3f9a6a" />
    <path d="M14 82 L26 58 L70 58 L82 82 Z" fill="none" stroke={C.white} strokeWidth={1.3} />
    <path d="M20 70 H76" stroke={C.white} strokeWidth={1.1} />
    <ellipse cx={48} cy={70} rx={7} ry={3} fill="none" stroke={C.white} strokeWidth={1.1} />
    <rect x={46.5} y={24} width={3} height={36} fill={C.steelDark} />
    <rect
      x={36}
      y={20}
      width={24}
      height={15}
      rx={1.5}
      fill={C.white}
      stroke={C.steelDark}
      strokeWidth={1.4}
    />
    <rect x={43} y={26} width={10} height={6} fill="none" stroke={C.red} strokeWidth={1.2} />
    <path d="M42 36 H54 L52 42 H44 Z" fill="none" stroke={C.orange} strokeWidth={1.5} />
    <circle cx={66} cy={46} r={6} fill={C.orange} />
    <path d="M60 46 H72 M66 40 V52" stroke="#b55e1f" strokeWidth={0.9} />
  </>
);

const Gym = (
  <>
    <Ground />
    <Tree x={83} y={54} r={8} />
    <Bush x={10} y={74} s={0.9} />
    <rect x={18} y={34} width={3} height={44} fill={C.woodDark} />
    <rect x={64} y={34} width={3} height={44} fill={C.woodDark} />
    <path d="M12 34 L44 26 L74 34 Z" fill={C.steelDark} />
    <rect x={12} y={33} width={62} height={3} rx={1} fill="#46505e" />
    {/* pull-up frame */}
    <path
      d="M28 78 V46 H42 V78"
      fill="none"
      stroke={C.blueDark}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path d="M31 56 H39" stroke={C.blueDark} strokeWidth={2} />
    {/* cross-trainer */}
    <path
      d="M50 78 L54 60 L60 78"
      fill="none"
      stroke={C.yellow}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M54 60 L52 50 M54 60 L58 52"
      stroke={C.yellow}
      strokeWidth={2.2}
      strokeLinecap="round"
    />
    <circle cx={55} cy={72} r={4} fill="none" stroke={C.steelDark} strokeWidth={2} />
  </>
);

const WomensGarden = (
  <>
    <Ground />
    <path d="M24 78 V44 A24 24 0 0 1 72 44 V78" fill="none" stroke={C.wood} strokeWidth={3.2} />
    {[
      [26, 50],
      [30, 36],
      [40, 26],
      [56, 26],
      [66, 36],
      [70, 50],
      [24, 62],
      [72, 62],
    ].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={4.4} fill={C.grassDark} />
        <circle cx={x! + 1.5} cy={y! - 1.5} r={2.2} fill={i % 2 ? C.pink : C.purple} />
      </g>
    ))}
    <rect x={34} y={64} width={28} height={3.2} rx={1.5} fill={C.woodDark} />
    <rect x={34} y={58} width={28} height={3} rx={1.5} fill={C.wood} />
    <path d="M37 67 V74 M59 67 V74" stroke={C.woodDark} strokeWidth={2.2} strokeLinecap="round" />
    {[16, 80].map((x) => (
      <g key={x}>
        <path d={`M${x} 80 V68`} stroke={C.leaf} strokeWidth={1.6} />
        <path d={`M${x - 3} 66 Q${x} 58 ${x + 3} 66 Q${x} 70 ${x - 3} 66 Z`} fill={C.pink} />
      </g>
    ))}
  </>
);

const KidsPlay = (
  <>
    <Ground fill="#f3d98b" />
    <Tree x={84} y={50} r={8} />
    <Bush x={8} y={72} s={0.8} />
    <rect x={20} y={42} width={3} height={36} fill={C.blueDark} />
    <rect x={38} y={42} width={3} height={36} fill={C.blueDark} />
    <rect x={18} y={54} width={25} height={4} rx={1} fill={C.yellow} />
    <path d="M16 42 L30.5 28 L45 42 Z" fill={C.red} />
    <path d="M30.5 28 V20 L37 23 L30.5 26" fill={C.orange} />
    <path d="M24 60 H38 M24 66 H38 M24 72 H38" stroke={C.steel} strokeWidth={1.4} />
    <path d="M41 56 C52 58 56 74 72 78 L72 82 C54 80 48 64 41 62 Z" fill={C.red} />
    {/* swing */}
    <path d="M56 40 L64 30 L80 30 L86 40" fill="none" stroke={C.steelDark} strokeWidth={2} />
    <path d="M70 30 V46 M76 30 V46" stroke={C.steelDark} strokeWidth={1} />
    <rect x={68} y={46} width={10} height={2.4} rx={1} fill={C.blue} />
  </>
);

const Lawn = (
  <>
    <ellipse cx={48} cy={72} rx={42} ry={17} fill={C.grass} />
    <ellipse cx={48} cy={72} rx={32} ry={11} fill="none" stroke={C.white} strokeWidth={1.3} />
    <path d="M48 61 V83" stroke={C.white} strokeWidth={1.3} />
    <ellipse cx={48} cy={72} rx={6} ry={2.6} fill="none" stroke={C.white} strokeWidth={1.2} />
    <path
      d="M14 66 V58 H22 V70"
      fill="none"
      stroke={C.white}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <path
      d="M82 66 V58 H74 V70"
      fill="none"
      stroke={C.white}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <circle cx={58} cy={76} r={3.6} fill={C.white} stroke={C.steelDark} strokeWidth={0.8} />
    <path
      d="M56.4 75 L58 76.6 L59.8 75 M58 76.6 V79"
      stroke={C.steelDark}
      strokeWidth={0.7}
      fill="none"
    />
    <Tree x={22} y={36} r={11} />
    <Tree x={74} y={34} r={12} tone={C.leaf} />
    <Tree x={48} y={30} r={7} tone={C.leafLight} />
  </>
);

const Tank = (
  <>
    <Ground />
    <Tree x={14} y={56} r={8} />
    <Bush x={76} y={74} s={0.9} />
    <path
      d="M36 80 L40 46 M60 80 L56 46 M37.5 66 H58.5 M38.5 56 H57.5"
      stroke={C.steelDark}
      strokeWidth={2.2}
    />
    <path d="M37 64 L59 56 M37 56 L59 64" stroke={C.steel} strokeWidth={1.2} />
    <rect x={30} y={22} width={36} height={26} rx={4} fill={C.blue} />
    <ellipse cx={48} cy={22} rx={18} ry={5} fill="#8fd0ef" />
    <rect x={30} y={33} width={36} height={3} fill={C.blueDark} opacity={0.5} />
    <path d="M78 28 C78 28 72 36 72 40 A6 6 0 0 0 84 40 C84 36 78 28 78 28 Z" fill={C.blue} />
    <circle cx={76} cy={40} r={1.4} fill={C.white} />
  </>
);

const RoofTank = (
  <>
    <Ground />
    <Tree x={14} y={58} r={8} />
    <Tree x={83} y={60} r={7} tone={C.leaf} />
    <rect x={28} y={46} width={40} height={32} rx={1.5} fill={C.cream} />
    <rect x={26} y={43} width={44} height={4} rx={1} fill={C.concreteDark} />
    {[33, 45, 57].map((x) => (
      <g key={x}>
        <rect x={x} y={52} width={7} height={7} rx={0.8} fill={C.blue} />
        <rect x={x} y={64} width={7} height={7} rx={0.8} fill={C.blue} />
      </g>
    ))}
    <path d="M38 43 V36 M58 43 V36" stroke={C.steelDark} strokeWidth={2} />
    <rect x={34} y={20} width={28} height={17} rx={3} fill={C.blue} />
    <ellipse cx={48} cy={20} rx={14} ry={3.6} fill="#8fd0ef" />
    <rect x={34} y={27} width={28} height={2.4} fill={C.blueDark} opacity={0.5} />
    <path d="M62 30 H70 V43" fill="none" stroke={C.steelDark} strokeWidth={1.6} />
  </>
);

const Lights = (
  <>
    <Ground fill={C.grassDark} />
    <path d="M30 90 L42 58 L54 58 L66 90 Z" fill={C.steelDark} />
    <path d="M48 62 V68 M48 74 V82" stroke={C.yellow} strokeWidth={1.6} />
    {[
      [20, 1],
      [76, -1],
    ].map(([x, d]) => (
      <g key={x}>
        <path
          d={`M${x! + d! * 7} 27 L${x! + d! * 18} 78 L${x! - d! * 4} 78 Z`}
          fill={C.yellow}
          opacity={0.22}
        />
        <rect x={x! - 1.5} y={22} width={3} height={58} rx={1} fill="#46505e" />
        <path
          d={`M${x} 23 Q${x} 16 ${x! + d! * 9} 18`}
          fill="none"
          stroke="#46505e"
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        <path d={`M${x! + d! * 4} 18 h${d! * 10} l${-d! * 2} 5 h${-d! * 6} Z`} fill="#46505e" />
        <ellipse cx={x! + d! * 8} cy={24} rx={3.2} ry={1.6} fill={C.yellow} />
      </g>
    ))}
  </>
);

const Road = (
  <>
    <ellipse cx={48} cy={72} rx={42} ry={16} fill={C.grass} />
    <path d="M28 90 L42 36 L54 36 L68 90 Z" fill={C.concrete} />
    <path d="M28 90 L42 36 M68 90 L54 36" stroke={C.concreteDark} strokeWidth={1.6} />
    <path d="M48 40 V46 M48 52 V60 M48 66 V76 M48 82 V90" stroke={C.white} strokeWidth={2} />
    <path d="M34 64 H62 M38 50 H58" stroke={C.concreteDark} strokeWidth={0.8} />
    <Tree x={16} y={46} r={9} />
    <Tree x={80} y={48} r={9} tone={C.leaf} />
    <Tree x={30} y={30} r={6} tone={C.leafLight} />
    <Tree x={68} y={30} r={6} tone={C.leafLight} />
  </>
);

const Drainage = (
  <>
    <rect x={8} y={34} width={80} height={50} rx={10} fill={C.soil} />
    <rect x={8} y={30} width={80} height={10} rx={5} fill={C.grassDark} />
    <circle cx={22} cy={58} r={1.4} fill={C.soilDark} />
    <circle cx={76} cy={74} r={1.6} fill={C.soilDark} />
    <circle cx={30} cy={78} r={1.2} fill={C.soilDark} />
    <rect x={12} y={56} width={72} height={14} rx={7} fill={C.steel} />
    <rect x={14} y={59} width={68} height={8} rx={4} fill={C.blue} />
    <path
      d="M18 63 q4 -2 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0"
      fill="none"
      stroke={C.white}
      strokeWidth={1}
    />
    <rect x={42} y={36} width={12} height={20} fill={C.concreteDark} />
    <ellipse cx={48} cy={31} rx={11} ry={4} fill="#46505e" />
    <path d="M40 31 H56 M42 29.5 H54 M42 32.5 H54" stroke={C.steel} strokeWidth={0.7} />
    <Tree x={78} y={18} r={7} />
  </>
);

const Wall = (
  <>
    <Ground />
    <Tree x={30} y={30} r={11} tone={C.leaf} />
    <Tree x={68} y={28} r={12} />
    <rect x={10} y={46} width={76} height={32} fill={C.brick} />
    <rect x={8} y={42} width={80} height={6} rx={1.5} fill={C.cream} />
    <g stroke="#a8532f" strokeWidth={1}>
      {[54, 62, 70].map((y) => (
        <path key={y} d={`M10 ${y} H86`} />
      ))}
      {[18, 34, 50, 66, 82].map((x) => (
        <path key={`a${x}`} d={`M${x} 48 V54 M${x} 62 V70`} />
      ))}
      {[26, 42, 58, 74].map((x) => (
        <path key={`b${x}`} d={`M${x} 54 V62 M${x} 70 V78`} />
      ))}
    </g>
    <rect x={44} y={38} width={8} height={40} fill={C.cream} />
  </>
);

const Electric = (
  <>
    <rect x={8} y={44} width={80} height={40} rx={10} fill={C.soil} />
    <rect x={8} y={40} width={80} height={9} rx={4.5} fill={C.grassDark} />
    <path
      d="M8 66 C30 58 60 74 88 64"
      fill="none"
      stroke="#46505e"
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M8 66 C30 58 60 74 88 64"
      fill="none"
      stroke={C.yellow}
      strokeWidth={2.4}
      strokeDasharray="6 4"
    />
    <path d="M24 40 V12 M18 16 H30" stroke="#46505e" strokeWidth={2.4} strokeLinecap="round" />
    <path d="M64 40 V24 L74 18 L84 24 V40 Z" fill={C.cream} />
    <path
      d="M62 25 L74 15 L86 25"
      fill="none"
      stroke={C.roof}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <rect x={71} y={30} width={6} height={10} fill={C.wood} />
    <path
      d="M44 16 L38 30 H46 L42 42 L54 24 H46 L50 16 Z"
      fill={C.yellow}
      stroke="#d39b17"
      strokeWidth={1}
    />
  </>
);

const Storm = (
  <>
    <Ground fill={C.grassDark} />
    <path d="M22 78 L74 78 L70 86 L26 86 Z" fill={C.concreteDark} />
    <path d="M26 80 H70" stroke="#46505e" strokeWidth={3} />
    {[32, 40, 48, 56, 64].map((x) => (
      <path key={x} d={`M${x} 78 V86`} stroke="#46505e" strokeWidth={1.4} />
    ))}
    <path
      d="M20 40 A10 10 0 0 1 30 28 A14 14 0 0 1 56 22 A11 11 0 0 1 76 34 A8 8 0 0 1 72 48 H26 A8 8 0 0 1 20 40 Z"
      fill="#c4d3e6"
    />
    <path d="M30 40 H66" stroke={C.white} strokeWidth={2} strokeLinecap="round" opacity={0.8} />
    {[
      [30, 54],
      [42, 58],
      [54, 54],
      [66, 58],
      [36, 66],
      [60, 66],
    ].map(([x, y]) => (
      <path
        key={`${x}-${y}`}
        d={`M${x} ${y} l-2 5`}
        stroke={C.blue}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    ))}
  </>
);

const Plan = (
  <>
    <rect x={12} y={18} width={72} height={64} rx={6} fill="#eaf3e2" />
    <path d="M12 46 H84 M46 18 V82" stroke={C.concrete} strokeWidth={6} />
    <path d="M12 46 H84 M46 18 V82" stroke={C.white} strokeWidth={0.8} strokeDasharray="2 2" />
    {[
      [16, 22],
      [29, 22],
      [52, 22],
      [66, 22],
      [16, 52],
      [29, 52],
      [52, 52],
      [66, 52],
    ].map(([x, y], i) => (
      <rect
        key={i}
        x={x}
        y={y}
        width={11}
        height={19}
        rx={1.5}
        fill={i === 5 ? C.yellow : C.cream}
        stroke={C.concreteDark}
        strokeWidth={0.8}
      />
    ))}
    <circle cx={71} cy={70} r={6} fill={C.grassDark} />
    <path
      d="M34.5 54 C34.5 49 41 47 41 53 C41 57 34.5 64 34.5 64 C34.5 64 28 57 28 53 C28 47 34.5 49 34.5 54 Z"
      fill={C.red}
      transform="translate(0 -14)"
    />
    <circle cx={34.5} cy={39} r={2.2} fill={C.white} />
  </>
);

const Secure = (
  <>
    <Ground />
    <Tree x={84} y={52} r={8} />
    <rect x={12} y={44} width={24} height={34} rx={2} fill={C.cream} />
    <path d="M9 46 L24 36 L39 46 Z" fill={C.navy} />
    <rect x={16} y={52} width={16} height={10} rx={1} fill={C.blue} />
    <rect x={20} y={66} width={8} height={12} fill={C.wood} />
    <rect x={40} y={62} width={6} height={16} rx={1} fill={C.steelDark} />
    <rect
      x={44}
      y={62}
      width={38}
      height={4}
      rx={2}
      fill={C.white}
      stroke={C.red}
      strokeWidth={1}
    />
    {[50, 60, 70].map((x) => (
      <rect key={x} x={x} y={62} width={5} height={4} fill={C.red} />
    ))}
    <path d="M60 18 L72 22 V32 C72 40 66 44 60 46 C54 44 48 40 48 32 V22 Z" fill={C.navy} />
    <path
      d="M54 31 L58.5 35.5 L66 27"
      fill="none"
      stroke={C.white}
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </>
);

const ART: [RegExp, ReactElement][] = [
  [/gate/i, Gate],
  [/overhead/i, RoofTank],
  [/tank/i, Tank],
  [/child|kids/i, KidsPlay],
  [/gym/i, Gym],
  [/jogging|walking|track/i, Track],
  [/light/i, Lights],
  [/electric/i, Electric],
  [/gazebo/i, Gazebo],
  [/women/i, WomensGarden],
  [/lawn/i, Lawn],
  [/storm/i, Storm],
  [/drainage/i, Drainage],
  [/garden/i, Gardens],
  [/road/i, Road],
  [/planned|infrastructure/i, Plan],
  [/wall/i, Wall],
  [/secur/i, Secure],
  [/basketball|court|sport/i, Court],
];

export function AmenityArt({ name }: { name: string }) {
  const art = ART.find(([re]) => re.test(name))?.[1] ?? Gardens;
  return (
    <svg viewBox="0 0 96 96" aria-hidden focusable="false">
      {art}
    </svg>
  );
}
