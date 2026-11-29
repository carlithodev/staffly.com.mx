/**
 * Artwork for home page 2's stage: the shared pedestal and orbit, plus the
 * four floating cards of each of the three stages. Pure SVG, no state and no
 * JS animation — WhyStory finds the moving parts by their `data-a` hooks.
 *
 * Every piece draws in its own card's viewBox (the card's size in stage
 * units, see SLOTS in WhyStage), so it scales with the stage.
 *
 * This is artwork, so hex is used directly (same as scene/glyphs.tsx), in the
 * ILLUSTRATION blue (#016dfd), not the UI blue.
 */

const AZ = "#016dfd";
const AZ_MID = "#5aa2ff";
const AZ_SOFT = "#a3c9ff";
const AZ_PALE = "#dcebff";
const AZ_MIST = "#eef5ff";
const GREY = "#e1e8f2";
const GREY_LINE = "#cfd9e8";

/** Gradients shared by every stage card (one hidden <svg>, referenced by id). */
export function WhyDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="why-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f8fff" />
          <stop offset="1" stopColor={AZ} />
        </linearGradient>
        <linearGradient id="why-star" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62a8ff" />
          <stop offset="1" stopColor={AZ} />
        </linearGradient>
        <linearGradient id="why-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ecf4ff" />
          <stop offset="1" stopColor="#f8fbff" />
        </linearGradient>
        <linearGradient id="why-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={AZ} stopOpacity="0.24" />
          <stop offset="1" stopColor={AZ} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="why-ped-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eef3ff" />
        </linearGradient>
        <linearGradient id="why-ped-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfcff" />
          <stop offset="0.7" stopColor="#e9effc" />
          <stop offset="1" stopColor="#d9e4fb" />
        </linearGradient>
        <linearGradient id="why-ped-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.82" stopColor="#c9d8fb" stopOpacity="0" />
          <stop offset="1" stopColor="#c9d8fb" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="why-ped-shadow">
          <stop offset="0" stopColor={AZ} stopOpacity="0.26" />
          <stop offset="0.6" stopColor={AZ} stopOpacity="0.08" />
          <stop offset="1" stopColor={AZ} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="why-orbit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={AZ} stopOpacity="0.75" />
          <stop offset="0.55" stopColor={AZ} stopOpacity="0.55" />
          <stop offset="1" stopColor={AZ} stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Shared stage: pedestal + orbit (stage box 740 × 520, top at y −70)  */
/* ------------------------------------------------------------------ */

/** Orbit ellipse, written as a path so the dots can travel along it. */
const ORBIT = { cx: 330, cy: 296, rx: 292, ry: 92, tilt: -9 };
const ORBIT_D =
  `M ${ORBIT.cx - ORBIT.rx} ${ORBIT.cy} ` +
  `a ${ORBIT.rx} ${ORBIT.ry} 0 1 0 ${ORBIT.rx * 2} 0 ` +
  `a ${ORBIT.rx} ${ORBIT.ry} 0 1 0 ${-ORBIT.rx * 2} 0`;

/** The white toy block the characters stand on. Feet land at y ≈ 352. */
export function Pedestal() {
  return (
    <g data-a="pedestal">
      <ellipse cx="330" cy="444" rx="196" ry="20" fill="url(#why-ped-shadow)" />
      {/* Front face */}
      <rect x="186" y="344" width="288" height="96" rx="22" fill="url(#why-ped-front)" />
      <rect x="186" y="344" width="288" height="96" rx="22" fill="url(#why-ped-side)" />
      {/* Top face, a touch lighter, with a highlight on its front edge */}
      <rect x="186" y="330" width="288" height="38" rx="19" fill="url(#why-ped-top)" />
      <path
        d="M206 367.5 H454"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.95"
      />
    </g>
  );
}

/**
 * The tilted orbit around the character, plus the arc that leaves from the
 * top-right badge. Drawn after the pedestal and before the character: the
 * front of the ring crosses the block, the back passes behind the body.
 */
export function Orbit() {
  return (
    <g fill="none">
      <g transform={`rotate(${ORBIT.tilt} ${ORBIT.cx} ${ORBIT.cy})`}>
        <path
          data-a="orbit"
          d={ORBIT_D}
          stroke="url(#why-orbit)"
          strokeWidth="1.6"
        />
        {[0, 1].map((i) => (
          <g key={i} data-a="orbit-dot">
            <circle r="11" fill={AZ} opacity="0.12" />
            <circle r="6" fill={AZ} stroke="#ffffff" strokeWidth="2" />
          </g>
        ))}
      </g>
      <path
        d="M580 12 C 642 -6 700 -14 742 -4 C 776 6 786 50 772 92"
        stroke={AZ}
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />
      <circle cx="638" cy="-2" r="2.6" fill={AZ} opacity="0.7" />
      <circle cx="742" cy="-4" r="6" fill={AZ} stroke="#ffffff" strokeWidth="2" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces shared by the window-style cards                             */
/* ------------------------------------------------------------------ */

function WindowChrome() {
  return (
    <>
      <circle cx="26" cy="26" r="4.6" fill={AZ} />
      <circle cx="39.5" cy="26" r="4.6" fill={AZ} />
      <circle cx="53" cy="26" r="4.6" fill={AZ_SOFT} />
      <rect x="68" y="22" width="112" height="8" rx="4" fill={GREY} />
    </>
  );
}

function Panel() {
  return <rect x="16" y="44" width="222" height="108" rx="12" fill="url(#why-panel)" />;
}

const tick = (x: number, y: number) => `M${x - 4.4} ${y} l3.6 3.8 l6.6 -7.4`;

/* ------------------------------------------------------------------ */
/* Stage 1 — Mayor eficiencia                                          */
/* ------------------------------------------------------------------ */

/** Tasks ticking themselves off. 172 × 136 */
export function ChecklistArt() {
  const rows: { y: number; segs: [number, number][]; light?: boolean }[] = [
    { y: 34, segs: [[58, 64]] },
    { y: 68, segs: [[58, 44], [108, 42]] },
    { y: 102, segs: [[58, 44], [108, 42]], light: true },
  ];
  return (
    <svg viewBox="0 0 172 136" className="h-full w-full">
      {rows.map((r) => (
        <g key={r.y}>
          <rect
            x="22"
            y={r.y - 11}
            width="22"
            height="22"
            rx="6.5"
            fill="#ffffff"
            stroke={GREY_LINE}
            strokeWidth="2"
          />
          <rect
            data-a="box"
            x="22"
            y={r.y - 11}
            width="22"
            height="22"
            rx="6.5"
            fill={r.light ? AZ_SOFT : AZ}
          />
          <path
            data-a="tick"
            d={tick(33, r.y)}
            stroke="#ffffff"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {r.segs.map(([x, w]) => (
            <rect key={x} x={x} y={r.y - 5} width={w} height="10" rx="5" fill={GREY} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Three rising bars. 82 × 82 */
export function BarsBadgeArt() {
  return (
    <svg viewBox="0 0 82 82" className="h-full w-full">
      <rect data-a="bar" x="22" y="46" width="10" height="16" rx="4" fill="url(#why-blue)" />
      <rect data-a="bar" x="36" y="35" width="10" height="27" rx="4" fill="url(#why-blue)" />
      <rect data-a="bar" x="50" y="22" width="10" height="40" rx="4" fill="url(#why-blue)" />
    </svg>
  );
}

const WAVE =
  "M32 128 C50 128 58 110 76 110 C96 110 102 124 122 118 " +
  "C144 111 148 92 168 94 C188 96 198 80 222 62";

/** Window with a line chart that draws itself. 254 × 168 */
export function LineChartArt() {
  return (
    <svg viewBox="0 0 254 168" className="h-full w-full">
      <WindowChrome />
      <Panel />
      {[76, 104, 132].map((y) => (
        <path key={y} d={`M30 ${y} H224`} stroke="#ffffff" strokeWidth="1.5" />
      ))}
      <path data-a="area" d={`${WAVE} L222 152 L32 152 Z`} fill="url(#why-area)" />
      <path
        data-a="line"
        d={WAVE}
        stroke={AZ}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <circle data-a="ring" cx="222" cy="62" r="7" fill={AZ} opacity="0" />
      <circle data-a="end" cx="222" cy="62" r="6.5" fill={AZ} stroke="#ffffff" strokeWidth="2.5" />
    </svg>
  );
}

/** Lightning bolt with a charge-up glow. 84 × 84 */
export function BoltBadgeArt() {
  return (
    <svg viewBox="0 0 84 84" className="h-full w-full">
      <circle data-a="glow" cx="42" cy="42" r="24" fill={AZ} opacity="0.08" />
      <path
        data-a="bolt"
        d="M47 16 L26 46 H40 L35 68 L58 37 H44.5 L50 16 Z"
        fill="url(#why-blue)"
        stroke="url(#why-blue)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Stage 2 — Crecimiento sostenible                                    */
/* ------------------------------------------------------------------ */

/** Tool tiles, and a new one being added "a tu medida". 172 × 136 */
export function ToolTilesArt() {
  return (
    <svg viewBox="0 0 172 136" className="h-full w-full">
      {/* Tile 1: reports */}
      <rect x="20" y="18" width="60" height="44" rx="11" fill={AZ} />
      <rect x="36" y="42" width="6" height="10" rx="2" fill="#ffffff" opacity="0.7" />
      <rect x="47" y="35" width="6" height="17" rx="2" fill="#ffffff" opacity="0.85" />
      <rect x="58" y="28" width="6" height="24" rx="2" fill="#ffffff" />
      {/* Tile 2: pie */}
      <rect x="92" y="18" width="60" height="44" rx="11" fill={AZ_PALE} />
      <circle cx="122" cy="40" r="12" fill={AZ_SOFT} />
      <path d="M122 40 V28 A12 12 0 0 1 133.4 43.7 Z" fill={AZ} />
      {/* Tile 3: list */}
      <rect x="20" y="74" width="60" height="44" rx="11" fill={AZ_PALE} />
      <circle cx="34" cy="89" r="3.5" fill={AZ} />
      <rect x="42" y="86" width="26" height="6" rx="3" fill={AZ_SOFT} />
      <circle cx="34" cy="103" r="3.5" fill={AZ} />
      <rect x="42" y="100" width="20" height="6" rx="3" fill={AZ_SOFT} />
      {/* Tile 4: the slot for the next tool */}
      <rect
        data-a="slot"
        x="93"
        y="75"
        width="58"
        height="42"
        rx="10"
        fill="#ffffff"
        stroke={AZ_SOFT}
        strokeWidth="2"
        strokeDasharray="5 4"
      />
      <path
        data-a="plus"
        d="M122 88 V104 M114 96 H130"
        stroke={AZ}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect data-a="new" x="92" y="74" width="60" height="44" rx="11" fill={AZ} opacity="0" />
      <path
        data-a="new-tick"
        d="M114.5 96 l5 5.2 l9.5 -10.4"
        stroke="#ffffff"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0"
      />
    </svg>
  );
}

/** Trend arrow going up. 82 × 82 */
export function TrendBadgeArt() {
  return (
    <svg viewBox="0 0 82 82" className="h-full w-full">
      <path
        data-a="trend"
        d="M19 57 L33 43 L43 52 L61 32"
        stroke="url(#why-blue)"
        strokeWidth="5.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-a="head"
        d="M48.5 30 H62.5 V44"
        stroke={AZ}
        strokeWidth="5.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const GROWTH = [
  { x: 36, h: 24 },
  { x: 76, h: 38 },
  { x: 116, h: 52 },
  { x: 156, h: 68 },
  { x: 196, h: 84 },
];

/** Window with bars that keep climbing. 254 × 168 */
export function GrowthChartArt() {
  const base = 142;
  const pts = GROWTH.map((b) => [b.x + 11, base - b.h - 12] as const);
  return (
    <svg viewBox="0 0 254 168" className="h-full w-full">
      <WindowChrome />
      <Panel />
      {GROWTH.map((b, i) => (
        <rect
          key={b.x}
          data-a="gbar"
          x={b.x}
          y={base - b.h}
          width="22"
          height={b.h}
          rx="6"
          fill="url(#why-blue)"
          opacity={0.38 + i * 0.155}
        />
      ))}
      <path
        data-a="gline"
        d={`M${pts.map((p) => p.join(" ")).join(" L")}`}
        stroke={AZ}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {pts.map(([x, y]) => (
        <circle key={x} data-a="gdot" cx={x} cy={y} r="4.2" fill="#ffffff" stroke={AZ} strokeWidth="2.6" />
      ))}
    </svg>
  );
}

/** Layers stacking up. 84 × 84 */
export function LayersBadgeArt() {
  const layer = (y: number) => `M42 ${y} L65 ${y + 11.5} L42 ${y + 23} L19 ${y + 11.5} Z`;
  return (
    <svg viewBox="0 0 84 84" className="h-full w-full">
      <path d={layer(41)} fill="#cfe3ff" stroke="#cfe3ff" strokeWidth="3" strokeLinejoin="round" />
      <path data-a="layer" d={layer(31)} fill="#7db4ff" stroke="#7db4ff" strokeWidth="3" strokeLinejoin="round" />
      <path data-a="layer" d={layer(20)} fill="url(#why-blue)" stroke={AZ} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Stage 3 — Trabajo más inteligente                                   */
/* ------------------------------------------------------------------ */

const LINKS = [
  "M41 40 Q60 44 72 59",
  "M41 96 Q60 92 72 77",
  "M131 40 Q112 44 100 59",
  "M131 96 Q112 92 100 77",
];

/** Four processes feeding one hub. 172 × 136 */
export function IntegrationArt() {
  const nodes: [number, number][] = [
    [30, 32],
    [30, 104],
    [142, 32],
    [142, 104],
  ];
  return (
    <svg viewBox="0 0 172 136" className="h-full w-full">
      {LINKS.map((d) => (
        <path key={d} data-a="link" d={d} stroke={AZ_SOFT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      ))}
      {nodes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="13" fill="#ffffff" stroke={AZ_SOFT} strokeWidth="2" />
          <rect x={x - 5} y={y - 5} width="10" height="10" rx="3" fill={AZ_PALE} stroke={AZ_MID} strokeWidth="1.6" />
        </g>
      ))}
      {LINKS.map((d) => (
        <circle key={`p-${d}`} data-a="packet" r="3.6" fill={AZ} opacity="0" />
      ))}
      <circle data-a="hub-ring" cx="86" cy="68" r="17" fill="none" stroke={AZ} strokeWidth="2" opacity="0" />
      <g data-a="hub">
        <circle cx="86" cy="68" r="17" fill="url(#why-blue)" />
        {[
          [-4.5, -4.5],
          [4.5, -4.5],
          [-4.5, 4.5],
          [4.5, 4.5],
        ].map(([dx, dy]) => (
          <circle key={`${dx}${dy}`} cx={86 + dx} cy={68 + dy} r="2.6" fill="#ffffff" />
        ))}
      </g>
    </svg>
  );
}

/** Sparkles. 82 × 82 */
export function SparkleBadgeArt() {
  return (
    <svg viewBox="0 0 82 82" className="h-full w-full">
      <path
        data-a="star"
        d="M37 19 C39 35 45 41 61 43 C45 45 39 51 37 67 C35 51 29 45 13 43 C29 41 35 35 37 19 Z"
        fill="url(#why-star)"
      />
      <path
        data-a="star-sm"
        d="M60 12 C61 18.5 62.5 20 69 21 C62.5 22 61 23.5 60 30 C59 23.5 57.5 22 51 21 C57.5 20 59 18.5 60 12 Z"
        fill={AZ_SOFT}
      />
    </svg>
  );
}

/** Donut arc between two fractions of the turn, starting at 12 o'clock. */
function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const pt = (f: number) => {
    const a = f * Math.PI * 2 - Math.PI / 2;
    return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  };
  return `M ${pt(from)} A ${r} ${r} 0 ${to - from > 0.5 ? 1 : 0} 1 ${pt(to)}`;
}

const SEGMENTS = [
  { from: 0.015, to: 0.455, color: AZ },
  { from: 0.485, to: 0.725, color: AZ_MID },
  { from: 0.755, to: 0.985, color: "#bcd8ff" },
];

/** Window with a breakdown and the option that wins. 254 × 168 */
export function DecisionArt() {
  const rows = [
    { y: 74, w: 50, color: AZ },
    { y: 100, w: 38, color: AZ_MID },
    { y: 126, w: 44, color: "#bcd8ff" },
  ];
  return (
    <svg viewBox="0 0 254 168" className="h-full w-full">
      <WindowChrome />
      <Panel />
      <circle cx="74" cy="99" r="30" fill="none" stroke="#e7eefa" strokeWidth="13" />
      {SEGMENTS.map((s) => (
        <path
          key={s.from}
          data-a="seg"
          d={arc(74, 99, 30, s.from, s.to)}
          stroke={s.color}
          strokeWidth="13"
          fill="none"
          strokeLinecap="round"
        />
      ))}
      <rect data-a="pick" x="122" y="62" width="106" height="24" rx="9" fill="#ffffff" />
      {rows.map((r) => (
        <g key={r.y}>
          <circle cx="136" cy={r.y} r="5" fill={r.color} />
          <rect x="148" y={r.y - 4} width={r.w} height="8" rx="4" fill={GREY_LINE} />
        </g>
      ))}
      <g data-a="pick-check">
        <circle cx="216" cy="74" r="8.5" fill={AZ} />
        <path
          d={tick(216, 74)}
          stroke="#ffffff"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

/** Dart hitting the bullseye. 84 × 84 */
export function TargetBadgeArt() {
  return (
    <svg viewBox="0 0 84 84" className="h-full w-full">
      <g data-a="target">
        <circle cx="38" cy="46" r="24" fill={AZ_MIST} stroke={AZ_SOFT} strokeWidth="2" />
        <circle cx="38" cy="46" r="15.5" fill="#cfe3ff" />
        <circle cx="38" cy="46" r="7" fill={AZ} />
      </g>
      <circle data-a="ripple" cx="38" cy="46" r="7" fill="none" stroke={AZ} strokeWidth="2" opacity="0" />
      <g data-a="dart">
        <path d="M38 46 L62 22" stroke="#0a3f9c" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M58.5 16.5 L67.5 16.5 L67.5 25.5 L62.5 24 L60 21.5 Z" fill={AZ_MID} />
      </g>
    </svg>
  );
}
