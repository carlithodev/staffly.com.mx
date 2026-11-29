import type { ReactNode } from "react";

/**
 * Pieces of the /solutions/apps illustrations, in the same toy plastic as
 * artKit (its gradients come from ArtDefs): devices, cloud, folder, printer,
 * camera… Each one is drawn from its own top-left corner at (0, 0) and placed
 * with x/y, so the illustrations only say where things go.
 */

export const R = (x: number, y: number, w: number, h: number, r: number, fill: string, key?: number | string) => (
  <rect key={key} x={x} y={y} width={w} height={h} rx={r} fill={fill} />
);

const at = (x: number, y: number, rot = 0, cx = 0, cy = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot} ${cx} ${cy})` : ""}`;

/** A white streak along the top-left edge: the light. */
function Glint({ x, y, w }: { x: number; y: number; w: number }) {
  return <path d={`M${x} ${y}h${w}`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />;
}

/** A phone, w×h. Its screen (children) starts at (0, 0) and measures (w − 16)×(h − 16). */
export function Phone({ x, y, w, h, rot = 0, android = false, children }: { x: number; y: number; w: number; h: number; rot?: number; android?: boolean; children?: ReactNode }) {
  const r = android ? 17 : 25;
  return (
    <g transform={at(x, y, rot, w / 2, h / 2)}>
      {R(0, 9, w, h, r, "#111a3a")}
      {R(0, 0, w, h, r, "url(#art-navy)")}
      {R(8, 8, w - 16, h - 16, r - 8, "#ffffff")}
      <g transform="translate(8 8)">{children}</g>
      {android ? <circle cx={w / 2} cy={17} r={3.6} fill="#1d2a55" /> : R(w / 2 - 15, 13, 30, 8, 4, "#1d2a55")}
      <Glint x={r * 0.75} y={4.5} w={w * 0.3} />
    </g>
  );
}

/** A desk monitor on its stand, w×h without the stand. Its screen (children) measures (w − 28)×(h − 28). */
export function Monitor({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y)}>
      <path d={`M${w / 2 - 22} ${h - 6}h44l9 44h-62z`} fill="#8fb2ea" />
      {R(w / 2 - 74, h + 40, 148, 16, 8, "#8fb2ea")}
      {R(w / 2 - 74, h + 34, 148, 15, 7.5, "url(#art-board)")}
      {R(0, 10, w, h, 24, "#9bbdf2")}
      {R(0, 0, w, h, 24, "url(#art-board)")}
      {R(14, 14, w - 28, h - 28, 12, "#ffffff")}
      <g transform="translate(14 14)">{children}</g>
      <Glint x={30} y={6} w={w * 0.22} />
    </g>
  );
}

/** A laptop, w wide; its screen (children) measures (w − 40)×(h − 30). */
export function Laptop({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) {
  return (
    <g transform={at(x, y)}>
      {R(0, 0, w, h, 20, "url(#art-navy)")}
      {R(20, 15, w - 40, h - 30, 8, "#ffffff")}
      <g transform="translate(20 15)">{children}</g>
      <path d={`M-30 ${h}h${w + 60}l-14 24H-16z`} fill="#8fb2ea" transform="translate(0 8)" />
      <path d={`M-30 ${h}h${w + 60}l-14 24H-16z`} fill="url(#art-board)" />
      {R(w / 2 - 36, h + 2, 72, 7, 3.5, "#9bbdf2")}
      <Glint x={22} y={5} w={w * 0.2} />
    </g>
  );
}

/** Lines of text on a screen: dark title and light lines. */
export function TextLines({ x, y, widths, gap = 13, h = 7 }: { x: number; y: number; widths: number[]; gap?: number; h?: number }) {
  return (
    <g>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={i === 0 ? h + 2 : h} rx={(i === 0 ? h + 2 : h) / 2} fill={i === 0 ? "#2a3457" : "#c9dcfb"} />
      ))}
    </g>
  );
}

/** A rounded app icon with something on it. */
export function AppTile({ x, y, s = 52, rot = 0, kind }: { x: number; y: number; s?: number; rot?: number; kind: "chat" | "chart" | "box" | "check" }) {
  const k = s / 52;
  return (
    <g transform={`${at(x, y, rot, s / 2, s / 2)} scale(${k})`}>
      {R(0, 6, 52, 52, 15, "#0552c4")}
      {R(0, 0, 52, 52, 15, "url(#art-azure)")}
      <Glint x={13} y={5} w={16} />
      {kind === "chat" && <path d="M14 17h24a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H24l-7 6v-6h-3a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4z" fill="#ffffff" />}
      {kind === "chart" && [10, 18, 13, 24].map((h, i) => R(12 + i * 8, 38 - h, 5, h, 2.5, "#ffffff", i))}
      {kind === "box" && (
        <>
          <path d="M14 21l12-6 12 6v13l-12 6-12-6z" fill="#ffffff" />
          <path d="M14 21l12 6 12-6M26 27v13" stroke="#3f97ff" strokeWidth="2.4" strokeLinejoin="round" fill="none" />
        </>
      )}
      {kind === "check" && <path d="M15 27l7 7 15-16" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
    </g>
  );
}

/** A notification card: app icon, title and a line. */
export function Notice({ x, y, w = 150, rot = 0, tone = "azure" }: { x: number; y: number; w?: number; rot?: number; tone?: "azure" | "green" }) {
  return (
    <g transform={at(x, y, rot, w / 2, 24)}>
      {R(0, 6, w, 48, 16, "#c9dcfb")}
      {R(0, 0, w, 48, 16, "#ffffff")}
      {R(10, 10, 28, 28, 9, tone === "green" ? "url(#art-green)" : "url(#art-azure)")}
      {tone === "green" ? (
        <path d="M17 24l5 5 9-10" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ) : (
        <circle cx="24" cy="24" r="5" fill="#ffffff" />
      )}
      {R(48, 13, w * 0.42, 8, 4, "#2a3457")}
      {R(48, 28, w * 0.55, 7, 3.5, "#c9dcfb")}
    </g>
  );
}

/** A cloud with an arrow up: things going up to the server. */
export function Cloud({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const shape = (
    <>
      <circle cx="44" cy="52" r="28" />
      <circle cx="86" cy="38" r="36" />
      <circle cx="128" cy="56" r="26" />
      <rect x="16" y="52" width="138" height="32" rx="16" />
    </>
  );
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      <g fill="#0552c4" transform="translate(0 9)">
        {shape}
      </g>
      <g fill="url(#art-azure)">{shape}</g>
      <path d="M62 20c8-10 20-16 34-14" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M86 74V44M74 55l12-12 12 12" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** A folder with papers in it. */
export function Folder({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 60, 46)}>
      <path d="M0 14a10 10 0 0 1 10-10h30l10 10h60a10 10 0 0 1 10 10v58a10 10 0 0 1-10 10H10A10 10 0 0 1 0 82z" fill="#0552c4" />
      {R(14, 14, 84, 56, 6, "#ffffff")}
      {R(24, 26, 46, 6, 3, "#c9dcfb")}
      {R(24, 38, 60, 6, 3, "#c9dcfb")}
      <path d="M0 40a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10H10A10 10 0 0 1 0 82z" fill="#0552c4" transform="translate(0 7)" />
      <path d="M0 40a10 10 0 0 1 10-10h100a10 10 0 0 1 10 10v42a10 10 0 0 1-10 10H10A10 10 0 0 1 0 82z" fill="url(#art-azure)" />
      <Glint x={14} y={35} w={40} />
    </g>
  );
}

/** A printer with a page coming out. */
export function Printer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={at(x, y)}>
      {/* The page */}
      <rect x="30" y="0" width="80" height="66" rx="6" fill="#ffffff" stroke="#c9dcfb" strokeWidth="3" />
      {R(42, 12, 40, 7, 3.5, "#2a3457")}
      {R(42, 26, 56, 6, 3, "#c9dcfb")}
      {[10, 18, 14, 22].map((h, i) => R(44 + i * 14, 54 - h, 8, h, 3, i === 3 ? "#0f74fd" : "#a9c4ee", i))}
      {/* Body */}
      {R(0, 52, 140, 66, 20, "#8fb2ea")}
      {R(0, 44, 140, 66, 20, "url(#art-board)")}
      {R(22, 50, 96, 8, 4, "#5f7fb8")}
      {R(22, 84, 96, 34, 10, "url(#art-navy)")}
      {R(34, 92, 72, 6, 3, "#3b4a7c")}
      <circle cx="118" cy="68" r="5" fill="#2fd46c" />
      <Glint x={20} y={48} w={44} />
    </g>
  );
}

/** A camera. */
export function Camera({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 50, 40)}>
      {R(24, 0, 34, 16, 6, "#0552c4")}
      {R(0, 16, 104, 70, 20, "#0552c4")}
      {R(0, 8, 104, 70, 20, "url(#art-azure)")}
      <circle cx="54" cy="45" r="27" fill="#1d2a55" />
      <circle cx="54" cy="43" r="20" fill="url(#art-sky)" />
      <circle cx="47" cy="36" r="6" fill="#ffffff" fillOpacity="0.9" />
      <circle cx="88" cy="24" r="5" fill="#ffffff" />
      <Glint x={16} y={13} w={22} />
    </g>
  );
}

/** A card with a client's signature and the pen. */
export function SignCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 70, 44)}>
      {R(0, 7, 140, 88, 18, "#9bbdf2")}
      {R(0, 0, 140, 88, 18, "#ffffff")}
      {R(16, 14, 50, 7, 3.5, "#a9c4ee")}
      <path d="M18 60c8-16 13-22 17-22 5 0-4 22 3 22 5 0 8-13 13-13 4 0 3 10 8 10 4 0 6-8 11-8s2 7 7 7 14-6 24-8" stroke="#1d2a55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M16 72h108" stroke="#dbe6f8" strokeWidth="3" strokeLinecap="round" />
      {/* The pen */}
      <g transform="rotate(-38 118 40)">
        {R(96, 32, 58, 14, 7, "url(#art-azure)")}
        <path d="M96 32l-14 7 14 7z" fill="#f3d9b0" />
        <path d="M86 37l-4 2 4 2z" fill="#1d2a55" />
      </g>
    </g>
  );
}

/** A map pin. */
export function MapPin({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const d = "M40 104S0 66 0 40a40 40 0 0 1 80 0c0 26-40 64-40 64z";
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      <path d={d} fill="#0552c4" transform="translate(0 7)" />
      <path d={d} fill="url(#art-azure)" />
      <circle cx="40" cy="40" r="16" fill="#ffffff" />
      <path d="M18 22c5-7 12-11 20-12" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="5" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A QR / barcode card. */
export function CodeCard({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 48, 48)}>
      {R(0, 7, 96, 96, 20, "#9bbdf2")}
      {R(0, 0, 96, 96, 20, "url(#art-board)")}
      {R(14, 14, 68, 68, 10, "#ffffff")}
      {[
        [20, 20],
        [56, 20],
        [20, 56],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          {R(cx, cy, 20, 20, 5, "#1d2a55")}
          {R(cx + 5, cy + 5, 10, 10, 3, "#ffffff")}
        </g>
      ))}
      {[
        [46, 48],
        [58, 48],
        [64, 58],
        [52, 62],
        [46, 70],
        [64, 70],
      ].map(([cx, cy]) => R(cx, cy, 8, 8, 2.5, "#0f74fd", `${cx}-${cy}`))}
    </g>
  );
}

/** An installer: a package with an arrow down. */
export function Installer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={at(x, y)}>
      <path d="M0 34l52-22 52 22v58l-52 22-52-22z" fill="#8fb2ea" transform="translate(0 7)" />
      <path d="M0 34l52 22v58L0 92z" fill="url(#art-sky)" />
      <path d="M104 34L52 56v58l52-22z" fill="#a8c6f7" />
      <path d="M0 34l52-22 52 22-52 22z" fill="url(#art-board)" />
      <circle cx="52" cy="-4" r="24" fill="#0552c4" transform="translate(0 6)" />
      <circle cx="52" cy="-4" r="24" fill="url(#art-azure)" />
      <path d="M52 -16v22M42 -3l10 10 10-10" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** Two arrows going round: a new version. */
export function UpdateBadge({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`${at(x, y)} scale(${s})`}>
      <circle cx="36" cy="42" r="36" fill="#1a9c4f" />
      <circle cx="36" cy="36" r="36" fill="url(#art-green)" />
      <path d="M20 32a17 17 0 0 1 29-9M52 40a17 17 0 0 1-29 9" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M50 13v11H39M22 59V48h11" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M14 22c4-6 10-10 17-11" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** No signal: the bars crossed out, on a little navy badge. */
export function NoSignal({ x, y }: { x: number; y: number }) {
  return (
    <g transform={at(x, y)}>
      {R(0, 7, 76, 60, 20, "#111a3a")}
      {R(0, 0, 76, 60, 20, "url(#art-navy)")}
      {[10, 18, 26, 34].map((h, i) => R(16 + i * 11, 46 - h, 7, h, 3.5, "#5f7fb8", i))}
      <path d="M14 14l48 34" stroke="#ff7a7a" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}
