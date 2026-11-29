/**
 * The toy plastic the menu illustrations are made of (SolutionGlyph and
 * MethodGlyph, 104×72): rounded volumes lit from the top left, a darker edge
 * underneath and a white glint on top. Raw hex is fine here: it's artwork.
 */

export const AZURE = "#016dfd";
export const LIGHT = "#8fc0ff";
export const PALE = "#d3e6ff";
export const NAVY = "#2a3457";

/** The gradients the pieces share. Same ids in every glyph: same definitions. */
export function GlyphDefs() {
  return (
    <defs>
      <linearGradient id="sg-azure" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#4a9dff" />
        <stop offset="0.55" stopColor="#0f74fd" />
        <stop offset="1" stopColor="#0563ea" />
      </linearGradient>
      <linearGradient id="sg-sky" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#e2eeff" />
        <stop offset="1" stopColor="#a9c9ff" />
      </linearGradient>
      <linearGradient id="sg-board" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e4eeff" />
      </linearGradient>
      <linearGradient id="sg-navy" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#3d4c80" />
        <stop offset="1" stopColor="#1a2550" />
      </linearGradient>
      <linearGradient id="sg-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd36b" />
        <stop offset="1" stopColor="#ff8a3d" />
      </linearGradient>
    </defs>
  );
}

export const EDGE = { azure: "#0552c4", sky: "#8db4f5", board: "#b4cdf3", navy: "#10204a" } as const;
export type Tone = keyof typeof EDGE;

/** A rounded block with its darker edge showing underneath. */
export function Block({ x, y, w, h, r, tone, depth = 2.6 }: { x: number; y: number; w: number; h: number; r: number; tone: Tone; depth?: number }) {
  return (
    <>
      <rect x={x} y={y + depth} width={w} height={h} rx={r} fill={EDGE[tone]} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={`url(#sg-${tone})`} />
    </>
  );
}

/** Any shape, with its darker edge underneath. */
export function Solid({ d, tone, depth = 2.6 }: { d: string; tone: Tone; depth?: number }) {
  return (
    <>
      <path d={d} fill={EDGE[tone]} transform={`translate(0 ${depth})`} />
      <path d={d} fill={`url(#sg-${tone})`} />
    </>
  );
}

/** The light catching a top edge. */
export function Glint({ x, y, w }: { x: number; y: number; w: number }) {
  return <path d={`M${x} ${y}h${w}`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />;
}

/** A rounded bar: a line of text, a cell, a progress bar. */
export const Line = ({ x, y, w, c = PALE, h = 2.6 }: { x: number; y: number; w: number; c?: string; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);

/** A person: head and shoulders, in white, centred on (cx, cy). */
export const Person = ({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`} fill="#ffffff">
    <circle cx="0" cy="-2.2" r="2.6" />
    <path d="M-4.6 4.6a4.6 4.2 0 0 1 9.2 0z" />
  </g>
);

/** A tick inside a filled circle. */
export const Check = ({ cx, cy, r, fill = "url(#sg-azure)" }: { cx: number; cy: number; r: number; fill?: string }) => (
  <>
    <circle cx={cx} cy={cy} r={r} fill={fill} />
    <path
      d={`M${cx - r * 0.45} ${cy + r * 0.02}l${r * 0.32} ${r * 0.32} ${r * 0.6}-${r * 0.68}`}
      stroke="#ffffff"
      strokeWidth={r * 0.34}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </>
);
