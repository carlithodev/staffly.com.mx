import { R } from "@/components/solutions/deviceArt";

/**
 * Pieces of the Metodología illustrations, in the same toy plastic as the
 * Soluciones ones (their gradients come from ArtDefs). Each one is drawn from
 * its own top-left corner at (0, 0) and placed with x/y.
 */

const at = (x: number, y: number, rot = 0, cx = 0, cy = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot} ${cx} ${cy})` : ""}`;

const PAPER = {
  yellow: ["#ffe590", "#f2c94c"],
  sky: ["#d6e7ff", "#a8c8f5"],
  green: ["#cdf2dc", "#8fd8ad"],
  pink: ["#ffd9df", "#f4a6b3"],
} as const;
export type Paper = keyof typeof PAPER;

/** A sticky note with two lines on it, w×h. */
export function Sticky({ x, y, w = 58, h = 40, tone = "yellow", rot = 0 }: { x: number; y: number; w?: number; h?: number; tone?: Paper; rot?: number }) {
  const [c, edge] = PAPER[tone];
  return (
    <g transform={at(x, y, rot, w / 2, h / 2)}>
      {R(0, 3, w, h, 6, edge)}
      {R(0, 0, w, h, 6, c)}
      {R(8, 10, w * 0.62, 5, 2.5, "#2a3457")}
      {R(8, 20, w * 0.44, 4, 2, "#ffffff")}
    </g>
  );
}

/** A clipboard with a ticked list, 150×196. */
export function Clipboard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 75, 98)}>
      {R(0, 14, 150, 182, 20, "#0552c4")}
      {R(0, 8, 150, 182, 20, "url(#art-azure)")}
      {R(12, 30, 126, 152, 12, "#ffffff")}
      {R(45, 0, 60, 26, 10, "url(#art-navy)")}
      {R(60, 6, 30, 8, 4, "#7d8fc4")}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="34" cy={58 + i * 32} r="9" fill={i < 3 ? "url(#art-green)" : "#e3ebf8"} />
          {i < 3 && <path d={`M29.5 ${58 + i * 32}l3 3 6-6.5`} stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
          {R(52, 54 + i * 32, [70, 56, 64, 48][i], 8, 4, i < 3 ? "#2a3457" : "#c9dcfb")}
        </g>
      ))}
      <path d="M22 18h14" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** A speech bubble with what was said, w wide (dark, like the scene's). */
export function Bubble({ x, y, w = 150 }: { x: number; y: number; w?: number }) {
  const d = `M18 0h${w - 36}a18 18 0 0 1 18 18v26a18 18 0 0 1-18 18H34l-16 14 2-14A18 18 0 0 1 0 44V18A18 18 0 0 1 18 0z`;
  return (
    <g transform={at(x, y)}>
      <path d={d} fill="#111a3a" transform="translate(0 6)" />
      <path d={d} fill="url(#art-navy)" />
      {R(16, 16, w * 0.6, 8, 4, "#ffffff")}
      {R(16, 32, w * 0.42, 7, 3.5, "#7d8fc4")}
    </g>
  );
}
