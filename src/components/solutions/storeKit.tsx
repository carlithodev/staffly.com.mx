import type { ReactNode } from "react";
import { R } from "./deviceArt";

/**
 * Pieces of the /solutions/ecommerce illustrations, in the same toy plastic as
 * artKit, deviceArt and webKit (their gradients come from ArtDefs): a
 * sneaker, the shopping bag, a card, a shield, a coupon, a chart… Each one is
 * drawn from its own top-left corner at (0, 0) and placed with x/y.
 */

const at = (x: number, y: number, rot = 0, cx = 0, cy = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot} ${cx} ${cy})` : ""}`;

function Glint({ x, y, w, o = 0.45 }: { x: number; y: number; w: number; o?: number }) {
  return <path d={`M${x} ${y}h${w}`} stroke="#ffffff" strokeOpacity={o} strokeWidth="4" strokeLinecap="round" />;
}

const UPPER = "M2 26c-1-8 1-15 5-19h12c4 2 8 1 12-5l6-2c6 9 17 15 29 17 5 1 8 5 8 9z";

/** A sneaker, 76×34 at s = 1. */
export function Sneaker({ x, y, s = 1, tone = "azure" }: { x: number; y: number; s?: number; tone?: "azure" | "navy" }) {
  const fill = tone === "azure" ? "url(#art-azure)" : "url(#art-navy)";
  const edge = tone === "azure" ? "#0552c4" : "#111a3a";
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      <path d={UPPER} fill={edge} transform="translate(0 2)" />
      <path d={UPPER} fill={fill} />
      <path d="M17 21c12-2 26-3 40-3" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" fill="none" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${34 + i * 5} ${5 + i * 3}l4 2.4`} stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      ))}
      {R(0, 25, 76, 9, 4.5, "#ffffff")}
      {R(0, 30, 76, 4, 2, "#c9dcfb")}
      <path d="M9 9h8" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

/** The product's picture on a page: its soft background and a sneaker. */
export function ShoeShot({ x, y, w, h, r = 12, tone = "azure", bg = "#eef3ff" }: { x: number; y: number; w: number; h: number; r?: number; tone?: "azure" | "navy"; bg?: string }) {
  const s = Math.min((w * 0.72) / 76, (h * 0.62) / 34);
  return (
    <g>
      {R(x, y, w, h, r, bg)}
      <ellipse cx={x + w / 2} cy={y + h / 2 + 17 * s + 2} rx={w * 0.34} ry={3 * s} fill="#1b2342" fillOpacity="0.08" />
      <Sneaker x={x + w / 2 - 38 * s} y={y + h / 2 - 17 * s} s={s} tone={tone} />
    </g>
  );
}

/** The shopping bag, 110×132, with a tick on it. */
export function ShopBag({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  const body = "M10 36h90l8 80a12 12 0 0 1-12 13H14a12 12 0 0 1-12-13z";
  const handle = "M33 44V28a22 22 0 0 1 44 0v16";
  return (
    <g transform={at(x, y, rot, 55, 66)}>
      <path d={handle} stroke="#111a3a" strokeWidth="9" strokeLinecap="round" fill="none" transform="translate(0 4)" />
      <path d={handle} stroke="url(#art-navy)" strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d={body} fill="#0552c4" transform="translate(0 9)" />
      <path d={body} fill="url(#art-azure)" />
      <circle cx="33" cy="47" r="5" fill="#1d2a55" />
      <circle cx="77" cy="47" r="5" fill="#1d2a55" />
      <path d="M17 58v38" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="5" strokeLinecap="round" />
      <path d="M38 85l12 12 23-26" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** A bank card, 156×98 (no brand on it). */
export function BankCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 78, 49)}>
      {R(0, 8, 156, 98, 16, "#111a3a")}
      {R(0, 0, 156, 98, 16, "url(#art-navy)")}
      {R(0, 22, 156, 14, 0, "#111a3a")}
      {R(18, 46, 30, 22, 6, "#ffd27a")}
      <path d="M18 57h30M33 46v22" stroke="#e8b54f" strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {[0, 1, 2, 3].map((k) => (
            <circle key={k} cx={20 + i * 31 + k * 6} cy={82} r={2.2} fill="#ffffff" fillOpacity={i === 3 ? 1 : 0.55} />
          ))}
        </g>
      ))}
      <path d="M124 48a10 10 0 0 1 0 16M131 43a17 17 0 0 1 0 26M138 38a24 24 0 0 1 0 36" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" fill="none" />
      <Glint x={18} y={6} w={44} o={0.3} />
    </g>
  );
}

/** A shield with a tick, 112×130. */
export function Shield({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const d = "M56 2l50 18v42c0 33-21 56-50 68C27 118 6 95 6 62V20z";
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      <path d={d} fill="#0552c4" transform="translate(0 9)" />
      <path d={d} fill="url(#art-azure)" />
      <path d="M56 18l36 13v31c0 24-15 41-36 51z" fill="#ffffff" fillOpacity="0.14" />
      <path d="M22 34v22" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
      <path d="M36 64l14 14 28-32" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** A price tag with its hole and a discount, 130×74. */
export function PriceTag({ x, y, rot = 0, label = "−20%" }: { x: number; y: number; rot?: number; label?: string }) {
  const d = "M34 0h84a12 12 0 0 1 12 12v50a12 12 0 0 1-12 12H34a10 10 0 0 1-7.4-3.3L3.4 44.4a10 10 0 0 1 0-14.8L26.6 3.3A10 10 0 0 1 34 0z";
  return (
    <g transform={at(x, y, rot, 65, 37)}>
      <path d={d} fill="#e2566a" transform="translate(0 7)" />
      <path d={d} fill="#ff7a8a" />
      <circle cx="28" cy="37" r="7" fill="#ffffff" />
      <text x="80" y="47" textAnchor="middle" fontSize="27" fontWeight="700" fill="#ffffff" letterSpacing="-1">
        {label}
      </text>
      <Glint x={40} y={7} w={40} o={0.4} />
    </g>
  );
}

/** A coupon with its notches and code, 176×84. */
export function Coupon({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  const d = "M14 0h148a14 14 0 0 1 14 14v18a10 10 0 0 0 0 20v18a14 14 0 0 1-14 14H14A14 14 0 0 1 0 70V52a10 10 0 0 0 0-20V14A14 14 0 0 1 14 0z";
  return (
    <g transform={at(x, y, rot, 88, 42)}>
      <path d={d} fill="#0552c4" transform="translate(0 8)" />
      <path d={d} fill="url(#art-azure)" />
      <path d="M58 12v60" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="6 7" strokeLinecap="round" />
      <text x="30" y="51" textAnchor="middle" fontSize="24" fontWeight="700" fill="#ffffff">
        %
      </text>
      {R(72, 22, 84, 10, 5, "#ffffff")}
      {R(72, 40, 60, 8, 4, "#bfe0ff")}
      {R(72, 56, 46, 12, 6, "#ffd27a")}
      <Glint x={20} y={6} w={30} o={0.4} />
    </g>
  );
}

/** A white card with an opinion: who and five stars (four and a half lit), 168×86. */
export function Review({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  const star = (cx: number, cy: number, r: number) =>
    Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const k = i % 2 ? r * 0.46 : r;
      return `${(cx + k * Math.cos(a)).toFixed(1)},${(cy + k * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  return (
    <g transform={at(x, y, rot, 84, 43)}>
      {R(0, 8, 168, 86, 20, "#9bbdf2")}
      {R(0, 0, 168, 86, 20, "#ffffff")}
      <circle cx="28" cy="28" r="13" fill="url(#art-sky)" />
      <circle cx="28" cy="25" r="5" fill="#8fb2ea" />
      <path d="M19 37a10 9 0 0 1 18 0" fill="#8fb2ea" />
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={star(56 + i * 22, 28, 9)} fill={i < 4 ? "#ffb547" : "#ffe2b0"} />
      ))}
      {R(18, 54, 128, 8, 4, "#2a3457")}
      {R(18, 68, 92, 6, 3, "#c9dcfb")}
    </g>
  );
}

/** A tile with filter sliders, 96×96. */
export function FilterTile({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 48, 48)}>
      {R(0, 8, 96, 96, 26, "#9bbdf2")}
      {R(0, 0, 96, 96, 26, "#ffffff")}
      {[
        [28, 58],
        [48, 34],
        [68, 64],
      ].map(([cy, knob], i) => (
        <g key={cy}>
          {R(18, cy - 3, 60, 6, 3, "#dbe6f8")}
          {R(18, cy - 3, knob - 18, 6, 3, i === 1 ? "#1d2a55" : "#0f74fd")}
          <circle cx={knob} cy={cy + 1.5} r={8} fill={i === 1 ? "#111a3a" : "#0552c4"} />
          <circle cx={knob} cy={cy} r={8} fill={i === 1 ? "url(#art-navy)" : "url(#art-azure)"} />
        </g>
      ))}
    </g>
  );
}

/** An envelope with a cart on it: the reminder of a cart left half way, 140×104. */
export function CartMail({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 70, 52)}>
      {R(0, 18, 128, 86, 18, "#9bbdf2")}
      {R(0, 10, 128, 86, 18, "url(#art-board)")}
      <path d="M8 22l56 40 56-40" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="116" cy="22" r="24" fill="#0552c4" transform="translate(0 4)" />
      <circle cx="116" cy="22" r="24" fill="url(#art-azure)" />
      <path d="M101 12h4.5l4 16h14l3.5-11h-19.5" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="111.5" cy="33" r="2.6" fill="#ffffff" />
      <circle cx="122" cy="33" r="2.6" fill="#ffffff" />
    </g>
  );
}

/** A card on white: the light-blue plastic frame and a white face inside, w×h. */
export function Card({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y)}>
      {R(0, 10, w, h, 24, "#9bbdf2")}
      {R(0, 0, w, h, 24, "url(#art-board)")}
      {R(10, 10, w - 20, h - 20, 16, "#ffffff")}
      <g transform="translate(10 10)">{children}</g>
    </g>
  );
}

/** A panel card: a rising line over its area and a few bars, w×h. */
export function SalesChart({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  const pts = [0, 0.18, 0.12, 0.38, 0.3, 0.58, 0.78].map((v, i, a) => [24 + (i / (a.length - 1)) * (w - 48), h - 34 - v * (h - 92)] as const);
  const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join("");
  const [ex, ey] = pts[pts.length - 1];
  return (
    <g transform={at(x, y)}>
      {R(0, 10, w, h, 24, "#9bbdf2")}
      {R(0, 0, w, h, 24, "url(#art-board)")}
      {R(10, 10, w - 20, h - 20, 16, "#ffffff")}
      {R(22, 20, 92, 9, 4.5, "#2a3457")}
      {R(22, 35, 58, 7, 3.5, "#c9dcfb")}
      <path d={`${line}L${ex} ${h - 30}L24 ${h - 30}z`} fill="url(#art-sky)" fillOpacity="0.7" />
      <path d={line} stroke="#0f74fd" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={ex} cy={ey} r="9" fill="#0f74fd" />
      <circle cx={ex} cy={ey} r="4" fill="#ffffff" />
      {children}
    </g>
  );
}
