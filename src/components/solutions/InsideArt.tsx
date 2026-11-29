import { ArtDefs, Floor, Lock, People, Thread } from "./artKit";
import { Badge, type IconKind } from "./customKit";
import { R } from "./deviceArt";

/** Hugs the drawing. */
const VIEW = "20 19 544 456";

/** The four layers, top to bottom: glyph, plate fill, its edge and its bars. */
const LAYERS: [IconKind, string, string, string][] = [
  ["window", "url(#art-board)", "#9bbdf2", "#2a3457"],
  ["braces", "url(#art-azure)", "#0552c4", "#ffffff"],
  ["db", "url(#art-navy)", "#111a3a", "#ffffff"],
  ["cloud", "url(#art-board)", "#9bbdf2", "#2a3457"],
];

/**
 * "Lo técnico, bien resuelto" (/solutions/custom-software, Ian 2026-11-26):
 * the system's layers, one under the other and joined (interface, API,
 * database, infrastructure), with the users and their permissions on one
 * side and the backups on the other.
 */
export function InsideArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Las capas del sistema unidas una debajo de otra: la interfaz, la API, la base de datos y la infraestructura, con los usuarios y sus permisos a un lado y los respaldos al otro"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.19))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M140 96C120 100 106 108 98 120" />
      <Thread d="M452 300C476 296 492 306 502 318" />
      <Floor cx={300} cy={466} rx={160} ry={12} />

      {/* The pipes between layers */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {R(262, 84 + i * 104, 14, 40, 7, "#8fb2ea")}
          {R(324, 84 + i * 104, 14, 40, 7, "#8fb2ea")}
        </g>
      ))}

      {LAYERS.map(([kind, fill, edge, bar], i) => {
        const y = 20 + i * 104;
        const light = bar === "#2a3457";
        return (
          <g key={kind}>
            {R(140, y + 9, 320, 74, 22, edge)}
            {R(140, y, 320, 74, 22, fill)}
            <path d={`M166 ${y + 6}c10-4 22-5 36-5h30`} stroke="#ffffff" strokeOpacity="0.5" strokeWidth="5" strokeLinecap="round" fill="none" />
            <Badge x={186} y={y + 36} r={24} kind={kind} tone={light ? "azure" : "navy"} />
            {R(228, y + 22, 92, 10, 5, bar)}
            {R(228, y + 40, 148, 8, 4, light ? "#a9c4ee" : "#ffffff")}
            {R(388, y + 26, 48, 22, 11, light ? "#ffffff" : "#ffffff")}
            <circle cx={400} cy={y + 37} r="5" fill={i === 2 ? "#2fd46c" : "#0f74fd"} />
          </g>
        );
      })}

      {/* Users and their permissions */}
      <g transform="translate(14 118) scale(0.62)">
        <People />
      </g>
      <g transform="translate(36 170) scale(0.62)">
        <Lock />
      </g>
      {/* Backups */}
      <Badge x={530} y={346} r={34} kind="refresh" tone="green" />
    </svg>
  );
}
