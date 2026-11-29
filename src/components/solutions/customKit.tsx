import { R } from "./deviceArt";

/**
 * Pieces of the /solutions/custom-software illustrations, same toy plastic as
 * artKit and deviceArt (their gradients come from ArtDefs). Each one is drawn
 * from its own top-left corner and placed with x/y.
 *
 * Named customKit, not customArt: on Windows that would be the same file as
 * the page's hero (CustomSoftwareArt).
 */

const at = (x: number, y: number, rot = 0, cx = 0, cy = 0) => `translate(${x} ${y})${rot ? ` rotate(${rot} ${cx} ${cy})` : ""}`;

/** A jigsaw piece: 84×84 body from (0, 10), a knob up to y −2 and one right to x 96. */
export const PIECE =
  "M0 18a8 8 0 0 1 8-8h22a12 12 0 1 1 24 0h22a8 8 0 0 1 8 8v22a12 12 0 1 1 0 24v22a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z";

export type IconKind = "wrench" | "tooth" | "truck" | "doc" | "person" | "box" | "coins" | "pie" | "cart" | "window" | "braces" | "cloud" | "db" | "calc";

/** A glyph for a 52-unit tile. */
export function Glyph({ kind, color = "#ffffff", accent = "#3f97ff" }: { kind: IconKind; color?: string; accent?: string }) {
  switch (kind) {
    case "wrench":
      return <path d="M35 13a9 9 0 0 0-11.3 11.3L12.5 35.5l4 4 11.2-11.2A9 9 0 0 0 39 17l-5.5 5.5-4-4z" fill={color} />;
    case "tooth":
      return <path d="M19 13c-5 0-8 4-7 10 1 5 3 8 4 14 1 4 5 4 6 0l2-6 2 6c1 4 5 4 6 0 1-6 3-9 4-14 1-6-2-10-7-10-3 0-4 2-5 2s-2-2-5-2z" fill={color} />;
    case "truck":
      return (
        <>
          {R(9, 16, 22, 17, 3, color)}
          <path d="M31 21h6.5l5 6v6H31z" fill={color} />
          {[17, 36].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="35" r="5" fill={color} />
              <circle cx={cx} cy="35" r="2" fill={accent} />
            </g>
          ))}
        </>
      );
    case "doc":
      return (
        <>
          {R(14, 9, 24, 32, 4, color)}
          {[16, 22, 28].map((y, i) => R(19, y, i === 2 ? 9 : 14, 3, 1.5, accent, y))}
          <path d="M19 35c3-4 4 1 6-2s3 1 5-1" stroke={accent} strokeWidth="2" strokeLinecap="round" fill="none" />
        </>
      );
    case "person":
      return (
        <>
          <circle cx="26" cy="19" r="7" fill={color} />
          <path d="M13 39a13 11 0 0 1 26 0z" fill={color} />
        </>
      );
    case "box":
      return (
        <>
          <path d="M13 20l13-6 13 6v14l-13 6-13-6z" fill={color} />
          <path d="M13 20l13 6 13-6M26 26v14" stroke={accent} strokeWidth="2.4" strokeLinejoin="round" fill="none" />
        </>
      );
    case "coins":
      return (
        <>
          {[33, 27, 21].map((y) => (
            <g key={y}>
              <ellipse cx="26" cy={y + 3} rx="12" ry="4.5" fill={accent} />
              <ellipse cx="26" cy={y} rx="12" ry="4.5" fill={color} />
            </g>
          ))}
        </>
      );
    case "pie":
      return (
        <>
          <circle cx="26" cy="27" r="13" fill={color} />
          <path d="M26 27V14a13 13 0 0 1 12.4 9z" fill={accent} />
        </>
      );
    case "cart":
      return (
        <>
          <path d="M11 14h5l4 17h16l3-12H18" stroke={color} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="22" cy="37" r="3" fill={color} />
          <circle cx="34" cy="37" r="3" fill={color} />
        </>
      );
    case "window":
      return (
        <>
          {R(11, 14, 30, 24, 4, color)}
          {R(11, 14, 30, 6, 3, accent)}
        </>
      );
    case "calc":
      return (
        <>
          {R(15, 10, 22, 32, 5, color)}
          {R(19, 14, 14, 7, 2, accent)}
          {[0, 1, 2, 3, 4, 5].map((i) => R(19 + (i % 2) * 8, 25 + Math.floor(i / 2) * 5.5, 6, 3.5, 1.5, accent, i))}
        </>
      );
    case "cloud":
      return <path d="M17 36a8 8 0 0 1-1-15.9A10 10 0 0 1 35 18a8 8 0 0 1 1 18z" fill={color} />;
    case "db":
      return (
        <>
          <path d="M14 17v18c0 3 5.4 5 12 5s12-2 12-5V17" fill={color} />
          <ellipse cx="26" cy="17" rx="12" ry="5" fill={color} />
          <path d="M14 23c0 3 5.4 5 12 5s12-2 12-5M14 29c0 3 5.4 5 12 5s12-2 12-5" stroke={accent} strokeWidth="2" fill="none" />
        </>
      );
    case "braces":
      return (
        <path
          d="M21 14c-4 0-5 2-5 5v3c0 2-1 4-4 4 3 0 4 2 4 4v3c0 3 1 5 5 5M31 14c4 0 5 2 5 5v3c0 2 1 4 4 4-3 0-4 2-4 4v3c0 3-1 5-5 5"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      );
  }
}

/** A rounded tile with a glyph, s units wide. */
export function IconTile({ x, y, s = 52, rot = 0, kind, tone = "azure" }: { x: number; y: number; s?: number; rot?: number; kind: IconKind; tone?: "azure" | "navy" | "sky" }) {
  const fill = tone === "navy" ? "url(#art-navy)" : tone === "sky" ? "url(#art-board)" : "url(#art-azure)";
  const edge = tone === "navy" ? "#111a3a" : tone === "sky" ? "#9bbdf2" : "#0552c4";
  return (
    <g transform={`${at(x, y, rot, s / 2, s / 2)} scale(${s / 52})`}>
      {R(0, 6, 52, 52, 15, edge)}
      {R(0, 0, 52, 52, 15, fill)}
      <path d="M13 5h16" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
      <Glyph kind={kind} color={tone === "sky" ? "#0f74fd" : "#ffffff"} accent={tone === "sky" ? "#ffffff" : "#3f97ff"} />
    </g>
  );
}

/** A jigsaw piece in plastic, with a glyph on it if it has one. */
export function Piece({ x, y, s = 1, rot = 0, kind }: { x: number; y: number; s?: number; rot?: number; kind?: IconKind }) {
  return (
    <g transform={`${at(x, y, rot, 48, 50)} scale(${s})`}>
      <path d={PIECE} fill="#0552c4" transform="translate(0 8)" />
      <path d={PIECE} fill="url(#art-azure)" />
      <path d="M12 20c4-4 9-5 16-5" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" fill="none" />
      {kind && (
        <g transform="translate(16 26)">
          <Glyph kind={kind} />
        </g>
      )}
    </g>
  );
}

/** A blueprint: navy sheet, faint grid and the parts of a system joined. */
export function Blueprint({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={at(x, y, rot, 100, 70)}>
      {R(0, 9, 200, 140, 20, "#111a3a")}
      {R(0, 0, 200, 140, 20, "url(#art-navy)")}
      {[30, 60, 90, 120].map((gy) => (
        <path key={`h${gy}`} d={`M10 ${gy}h180`} stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" />
      ))}
      {[40, 80, 120, 160].map((gx) => (
        <path key={`v${gx}`} d={`M${gx} 10v120`} stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" />
      ))}
      <path d="M62 44h40M102 44v52M62 96h40M142 70h-40" stroke="#8fd6ff" strokeWidth="3" strokeDasharray="6 6" fill="none" />
      {[
        [26, 30],
        [26, 82],
        [142, 56],
      ].map(([bx, by]) => (
        <g key={`${bx}-${by}`}>
          <rect x={bx} y={by} width="36" height="28" rx="7" fill="none" stroke="#ffffff" strokeWidth="3.5" />
          {R(bx + 8, by + 9, 20, 4, 2, "#8fd6ff")}
        </g>
      ))}
      <circle cx="102" cy="70" r="12" fill="none" stroke="#ffffff" strokeWidth="3.5" />
      <path d="M22 9c8-4 18-5 30-5" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** A round badge with a glyph, a check or two arrows going round (a backup). */
export function Badge({ x, y, r = 28, kind, tone = "azure" }: { x: number; y: number; r?: number; kind: IconKind | "check" | "refresh"; tone?: "azure" | "green" | "navy" }) {
  const fill = tone === "green" ? "url(#art-green)" : tone === "navy" ? "url(#art-navy)" : "url(#art-azure)";
  const edge = tone === "green" ? "#1a9c4f" : tone === "navy" ? "#111a3a" : "#0552c4";
  const k = r / 26;
  return (
    <g>
      <circle cx={x} cy={y + 6} r={r} fill={edge} />
      <circle cx={x} cy={y} r={r} fill={fill} />
      <g transform={`translate(${x - 26 * k} ${y - 26 * k}) scale(${k})`}>
        {kind === "check" ? (
          <path d="M16 27l7 7 13-15" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        ) : kind === "refresh" ? (
          <>
            <path d="M15 24a11 11 0 0 1 19-6M37 28a11 11 0 0 1-19 6" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M35 11v8h-8M17 41v-8h8" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        ) : (
          <Glyph kind={kind} />
        )}
      </g>
      <path d={`M${x - r * 0.55} ${y - r * 0.5}a${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.5} -${r * 0.3}`} stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}
