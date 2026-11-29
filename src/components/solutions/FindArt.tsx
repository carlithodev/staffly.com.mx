import { ArtDefs, Floor } from "./artKit";
import { R } from "./deviceArt";
import { FilterTile, Review, ShoeShot } from "./storeKit";
import { Browser, SearchBar } from "./webKit";

/**
 * "Que encuentren lo que buscan" (/solutions/ecommerce, Ian 2026-11-26): a
 * product's own page (its photos, opinions, colours, sizes and the button to
 * buy it), with the store's search box and its filters, and an opinion.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "-2 12 543 402";

/** Five little stars, four lit. */
function Stars({ x, y }: { x: number; y: number }) {
  const star = (cx: number, cy: number, r: number) =>
    Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const k = i % 2 ? r * 0.46 : r;
      return `${(cx + k * Math.cos(a)).toFixed(1)},${(cy + k * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <polygon key={i} points={star(x + 7 + i * 17, y + 7, 7.5)} fill={i < 4 ? "#ffb547" : "#ffe2b0"} />
      ))}
    </g>
  );
}

export function FindArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="La página de un producto en una tienda en línea, con sus fotos, opiniones, colores, tallas y el botón para comprarlo; arriba el buscador de la tienda y sus filtros, y abajo una opinión de un cliente"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.35))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={270} cy={404} rx={240} ry={13} />

      {/* The product's own page */}
      <Browser x={40} y={78} w={420} h={300}>
        <ShoeShot x={16} y={14} w={180} h={150} r={14} tone="azure" />
        {(["navy", "azure", "navy"] as const).map((t, i) => (
          <ShoeShot key={i} x={16 + i * 63} y={176} w={54} h={46} r={10} tone={t} bg={["#eef3ff", "#fff1e6", "#e9f6ef"][i]} />
        ))}
        {R(214, 18, 150, 12, 6, "#2a3457")}
        {R(214, 36, 100, 12, 6, "#2a3457")}
        <Stars x={214} y={58} />
        {R(214, 84, 70, 12, 6, "#0f74fd")}
        {["url(#art-navy)", "url(#art-azure)", "#ff7a8a"].map((c, i) => (
          <circle key={c} cx={224 + i * 26} cy={118} r={9} fill={c} />
        ))}
        <circle cx={224} cy={118} r={13} stroke="#0f74fd" strokeWidth="2.5" />
        {[0, 1, 2, 3].map((i) => R(214 + i * 40, 138, 32, 24, 8, i === 1 ? "#2a3457" : "#eef3ff", i))}
        {R(214, 176, 166, 32, 16, "url(#art-azure)")}
        {R(262, 188, 70, 8, 4, "#ffffff")}
      </Browser>

      {/* Finding it */}
      <SearchBar x={150} y={6} w={290} />
      <FilterTile x={0} y={34} rot={-8} />
      <Review x={372} y={300} rot={4} />
    </svg>
  );
}
