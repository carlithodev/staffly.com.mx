import { ArtDefs, Database, Floor, Thread } from "./artKit";
import { IconTile, type IconKind } from "./customKit";

/** Hugs the drawing. */
const VIEW = "36 26 527 408";

/** The seven things we build around one database: center of each tile, its glyph and its colour. */
const TILES: [number, number, IconKind, "azure" | "sky" | "navy"][] = [
  [300, 60, "cart", "azure"],
  [485, 127, "doc", "sky"],
  [529, 274, "person", "navy"],
  [403, 392, "box", "azure"],
  [197, 392, "calc", "sky"],
  [71, 274, "pie", "navy"],
  [115, 127, "window", "azure"],
];

/**
 * "Todo tu negocio, en un mismo lugar" (/solutions/custom-software, Ian
 * 2026-11-26): sales, contracts, clients, stock, administration, dashboards
 * and desktop apps around one database, all joined to it.
 */
export function TogetherArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Ventas, contratos, clientes, inventario, administración, tableros y apps de escritorio alrededor de una sola base de datos, todos unidos a ella"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.29))] select-none overflow-visible"
    >
      <ArtDefs />
      {TILES.map(([cx, cy]) => {
        const dx = 300 - cx;
        const dy = 240 - cy;
        const k = 0.36;
        return <Thread key={`${cx}-${cy}`} d={`M${cx + dx * k} ${cy + dy * k}L${300 - dx * 0.42} ${240 - dy * 0.42}`} />;
      })}
      <Floor cx={300} cy={330} rx={110} ry={14} />
      <Database cx={300} y={186} rx={80} ry={22} h={92} />
      {TILES.map(([cx, cy, kind, tone]) => (
        <IconTile key={kind} x={cx - 34} y={cy - 34} s={68} kind={kind} tone={tone} />
      ))}
    </svg>
  );
}
