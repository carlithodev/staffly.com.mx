import type { ReactNode } from "react";
import { R } from "./deviceArt";

/**
 * Pieces of the /solutions/web-development illustrations, in the same toy
 * plastic as artKit and deviceArt (their gradients come from ArtDefs): a
 * browser, the globe, a search bar, a cursor, a palette… Each one is drawn
 * from its own top-left corner at (0, 0) and placed with x/y.
 */

const at = (x: number, y: number, rot = 0, cx = 0, cy = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot} ${cx} ${cy})` : ""}`;

function Glint({ x, y, w }: { x: number; y: number; w: number }) {
  return <path d={`M${x} ${y}h${w}`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />;
}

/** A browser window, w×h. Its page (children) starts at (0, 0) and measures (w − 24)×(h − 50). */
export function Browser({ x, y, w, h, rot = 0, children }: { x: number; y: number; w: number; h: number; rot?: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y, rot, w / 2, h / 2)}>
      {R(0, 10, w, h, 22, "#9bbdf2")}
      {R(0, 0, w, h, 22, "url(#art-board)")}
      {["#ff8a80", "#ffcf5c", "#6fdc96"].map((c, i) => (
        <circle key={c} cx={24 + i * 16} cy={20} r={5} fill={c} />
      ))}
      {R(84, 11, w - 168, 18, 9, "#ffffff")}
      {R(w / 2 - 34, 17, 68, 6, 3, "#c9dcfb")}
      {R(12, 38, w - 24, h - 50, 12, "#ffffff")}
      <g transform="translate(12 38)">{children}</g>
      <Glint x={26} y={5} w={w * 0.18} />
    </g>
  );
}

/** A photo on a page: a soft block with hills and a sun. */
export function Pic({ x, y, w, h, r = 10, tone = "azure" }: { x: number; y: number; w: number; h: number; r?: number; tone?: "azure" | "sky" | "warm" }) {
  const bg = tone === "azure" ? "url(#art-azure)" : tone === "warm" ? "#ffe2c2" : "#dcebff";
  const hill = tone === "azure" ? "#ffffff" : tone === "warm" ? "#ffb877" : "#8fb2ea";
  const sun = tone === "azure" ? "#bfe0ff" : tone === "warm" ? "#ff9a52" : "#ffffff";
  const k = Math.min(w, h * 1.4);
  return (
    <g>
      {R(x, y, w, h, r, bg)}
      <circle cx={x + w * 0.72} cy={y + h * 0.32} r={k * 0.09} fill={sun} />
      <path
        d={`M${x} ${y + h * 0.82}L${x + w * 0.3} ${y + h * 0.5}L${x + w * 0.52} ${y + h * 0.7}L${x + w * 0.68} ${y + h * 0.58}L${x + w} ${y + h * 0.86}V${y + h - r}q0 ${r} -${r} ${r}H${x + r}q-${r} 0 -${r} -${r}z`}
        fill={hill}
        fillOpacity={tone === "azure" ? 0.55 : 1}
      />
    </g>
  );
}

/** The internet: a plastic globe with its meridians and parallels. r is its radius. */
export function Globe({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const line = { stroke: "#ffffff", strokeOpacity: 0.55, strokeWidth: r * 0.06, fill: "none" } as const;
  return (
    <g>
      <circle cx={cx} cy={cy + r * 0.1} r={r} fill="#0552c4" />
      <circle cx={cx} cy={cy} r={r} fill="url(#art-azure)" />
      <ellipse cx={cx} cy={cy} rx={r * 0.46} ry={r * 0.97} {...line} />
      <path d={`M${cx} ${cy - r * 0.97}V${cy + r * 0.97}`} {...line} />
      <path d={`M${cx - r * 0.97} ${cy}H${cx + r * 0.97}`} {...line} />
      <path d={`M${cx - r * 0.8} ${cy - r * 0.55}Q${cx} ${cy - r * 0.35} ${cx + r * 0.8} ${cy - r * 0.55}`} {...line} />
      <path d={`M${cx - r * 0.8} ${cy + r * 0.55}Q${cx} ${cy + r * 0.75} ${cx + r * 0.8} ${cy + r * 0.55}`} {...line} />
      <path d={`M${cx - r * 0.62} ${cy - r * 0.48}a${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.5} -${r * 0.34}`} stroke="#ffffff" strokeOpacity="0.6" strokeWidth={r * 0.11} strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A search bar with something typed, w wide (46 high). */
export function SearchBar({ x, y, w, rot = 0 }: { x: number; y: number; w: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, w / 2, 23)}>
      {R(0, 7, w, 46, 23, "#b5cdf3")}
      {R(0, 0, w, 46, 23, "#ffffff")}
      <circle cx="25" cy="21" r="7.5" stroke="#0f74fd" strokeWidth="3.6" fill="none" />
      <path d="M30.5 26.5l5 5" stroke="#0f74fd" strokeWidth="3.6" strokeLinecap="round" />
      {R(46, 18, w * 0.42, 9, 4.5, "#2a3457")}
      {R(46 + w * 0.42 + 6, 18, w * 0.14, 9, 4.5, "#c9dcfb")}
      {R(w - 40, 6, 34, 34, 17, "url(#art-azure)")}
      <path d={`M${w - 30} 23h14M${w - 22} 16.5l6.5 6.5-6.5 6.5`} stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** The mouse pointer, with the ripple of a click. */
export function Cursor({ x, y, s = 1, click = true }: { x: number; y: number; s?: number; click?: boolean }) {
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      {click && <path d="M-6 -12l-4-8M-13 -2l-9-3M2 -14l1-9" stroke="#0f74fd" strokeWidth="3.4" strokeLinecap="round" />}
      <path d="M0 0v40l10.5-9.5 7.5 17 8.5-3.8-7.6-16.8H33z" fill="#111a3a" transform="translate(0 4)" />
      <path d="M0 0v40l10.5-9.5 7.5 17 8.5-3.8-7.6-16.8H33z" fill="url(#art-navy)" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

/** A card of brand colours. 128×74. */
export function Swatches({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 64, 37)}>
      {R(0, 8, 128, 74, 20, "#9bbdf2")}
      {R(0, 0, 128, 74, 20, "#ffffff")}
      {["#0f74fd", "#1d2a55", "#ffb547", "#ff7a8a"].map((c, i) => (
        <g key={c}>
          <circle cx={24 + i * 27} cy={40} r={12} fill={c} />
          <path d={`M${17 + i * 27} ${34}a8 8 0 0 1 6 -4`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="3" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </g>
  );
}

/** A type specimen: "Aa". 92×92. */
export function TypeCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 46, 46)}>
      {R(0, 8, 92, 92, 22, "#111a3a")}
      {R(0, 0, 92, 92, 22, "url(#art-navy)")}
      <text x="46" y="60" textAnchor="middle" fontSize="40" fontWeight="700" fill="#ffffff" letterSpacing="-1">
        Aa
      </text>
      {R(26, 70, 40, 5, 2.5, "#8fb2ea")}
      <Glint x={20} y={5} w={24} />
    </g>
  );
}

/** A client's logo: a leaf on a tile. 64×64. */
export function LogoTile({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 32, 32)}>
      {R(0, 7, 64, 64, 18, "#e0882d")}
      <rect x="0" y="0" width="64" height="64" rx="18" fill="#ffb547" />
      <path d="M20 44c0-14 10-24 26-25 0 16-10 26-24 26" fill="#ffffff" />
      <path d="M20 44l14-13" stroke="#ffb547" strokeWidth="3" strokeLinecap="round" />
      <Glint x={14} y={5} w={18} />
    </g>
  );
}

/** A design tool's selection: dashed box with its handles. */
export function Selection({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" stroke="#0f74fd" strokeWidth="2.6" strokeDasharray="7 5" fill="none" />
      {[
        [x, y],
        [x + w, y],
        [x, y + h],
        [x + w, y + h],
      ].map(([hx, hy]) => (
        <rect key={`${hx}-${hy}`} x={hx - 5} y={hy - 5} width="10" height="10" rx="2.5" fill="#ffffff" stroke="#0f74fd" strokeWidth="2.6" />
      ))}
    </g>
  );
}

/** A vector pen nib. 60×96, pointing down. */
export function Pen({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 30, 48)}>
      {R(14, 6, 32, 30, 9, "#111a3a")}
      {R(14, 0, 32, 30, 9, "url(#art-navy)")}
      <path d="M8 38h44L30 92z" fill="#0552c4" transform="translate(0 5)" />
      <path d="M8 38h44L30 92z" fill="url(#art-azure)" />
      <circle cx="30" cy="62" r="5.5" fill="#ffffff" />
      <path d="M30 67v20" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M15 42h12" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** A speed dial with its needle up high. 156×104. */
export function Gauge({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  const arc = (r: number, from: number, to: number) => {
    const p = (a: number) => `${(78 + r * Math.cos(a)).toFixed(1)} ${(84 - r * Math.sin(a)).toFixed(1)}`;
    return `M${p(from)}A${r} ${r} 0 0 1 ${p(to)}`;
  };
  return (
    <g transform={at(x, y, rot, 78, 52)}>
      {R(0, 8, 156, 104, 26, "#9bbdf2")}
      {R(0, 0, 156, 104, 26, "#ffffff")}
      <path d={arc(52, Math.PI, 0)} stroke="#dcebff" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d={arc(52, Math.PI, Math.PI * 0.16)} stroke="url(#art-azure)" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M78 84L117 60" stroke="#1d2a55" strokeWidth="6" strokeLinecap="round" />
      <circle cx="78" cy="84" r="9" fill="url(#art-navy)" />
    </g>
  );
}

/** A lightning bolt on a tile. 58×58. */
export function BoltTile({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 29, 29)}>
      {R(0, 7, 58, 58, 17, "#e0882d")}
      {R(0, 0, 58, 58, 17, "#ffb547")}
      <path d="M33 10L17 32h11l-4 17 17-24H30z" fill="#ffffff" />
      <Glint x={14} y={5} w={18} />
    </g>
  );
}

/** A magnifying glass. 120×120, the lens at the top left. */
export function Magnifier({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 60, 60)}>
      <path d="M78 78l30 30" stroke="#111a3a" strokeWidth="22" strokeLinecap="round" transform="translate(0 5)" />
      <path d="M78 78l30 30" stroke="url(#art-navy)" strokeWidth="22" strokeLinecap="round" />
      <circle cx="48" cy="48" r="44" fill="#0552c4" transform="translate(0 5)" />
      <circle cx="48" cy="48" r="44" fill="url(#art-azure)" />
      <circle cx="48" cy="48" r="31" fill="#ffffff" fillOpacity="0.9" />
      <path d="M30 36a22 22 0 0 1 14 -13" stroke="#8fb2ea" strokeWidth="6" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A chat bubble with a link preview: the site shared by WhatsApp. 168×150. */
export function ShareCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 84, 75)}>
      <path d="M22 0h124a22 22 0 0 1 22 22v96a22 22 0 0 1-22 22H40l-22 14 4-16a22 22 0 0 1-22-20V22A22 22 0 0 1 22 0z" fill="#9fd9b0" transform="translate(0 7)" />
      <path d="M22 0h124a22 22 0 0 1 22 22v96a22 22 0 0 1-22 22H40l-22 14 4-16a22 22 0 0 1-22-20V22A22 22 0 0 1 22 0z" fill="#dcf8e4" />
      {R(12, 12, 144, 104, 12, "#ffffff")}
      <Pic x={12} y={12} w={144} h={56} r={12} tone="warm" />
      {R(24, 78, 96, 8, 4, "#2a3457")}
      {R(24, 92, 118, 6, 3, "#c9dcfb")}
      {R(24, 104, 64, 6, 3, "#9fd9b0")}
      {R(110, 124, 40, 6, 3, "#6fbf86")}
    </g>
  );
}

/** A social post with an ad: who it comes from, its picture and a button. 132×170. */
export function PostCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 66, 85)}>
      {R(0, 8, 132, 170, 22, "#9bbdf2")}
      {R(0, 0, 132, 170, 22, "#ffffff")}
      <circle cx="24" cy="22" r="10" fill="url(#art-azure)" />
      {R(40, 15, 52, 7, 3.5, "#2a3457")}
      {R(40, 26, 32, 5, 2.5, "#c9dcfb")}
      <Pic x={10} y={42} w={112} h={76} r={12} tone="warm" />
      {R(10, 128, 112, 30, 12, "url(#art-azure)")}
      {R(38, 139, 56, 8, 4, "#ffffff")}
    </g>
  );
}

/** A letter on a navy disc: one part of the landing page. */
export function Letter({ cx, cy, ch }: { cx: number; cy: number; ch: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy + 4} r="17" fill="#111a3a" />
      <circle cx={cx} cy={cy} r="17" fill="url(#art-navy)" />
      <text x={cx} y={cy + 6.5} textAnchor="middle" fontSize="18" fontWeight="700" fill="#ffffff">
        {ch}
      </text>
    </g>
  );
}

/** A tick on a small round: a benefit. */
export function TickDot({ cx, cy, r = 8 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#art-green)" />
      <path d={`M${cx - r * 0.45} ${cy}l${r * 0.32} ${r * 0.32} ${r * 0.6}-${r * 0.68}`} stroke="#ffffff" strokeWidth={r * 0.32} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}
