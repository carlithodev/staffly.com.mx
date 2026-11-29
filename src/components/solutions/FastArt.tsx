import { ArtDefs, Floor, Lock } from "./artKit";
import { R } from "./deviceArt";
import { BoltTile, Browser, Gauge, Magnifier, ShareCard } from "./webKit";

/**
 * "Rápido y fácil de encontrar" (/solutions/web-development, Ian 2026-11-26):
 * the site in a search engine's results, under the magnifying glass; the
 * speed dial up high, the lock of HTTPS and the preview it gets when it's
 * shared by WhatsApp.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "8 39 556 407";

export function FastArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un sitio en los resultados de un buscador, bajo una lupa; un medidor de velocidad arriba, un rayo, el candado de HTTPS y la vista previa al compartirlo por WhatsApp"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.36))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={330} cy={436} rx={210} ry={13} />

      {/* The results, with the site first */}
      <Browser x={150} y={40} w={400} h={280}>
        {R(20, 14, 250, 28, 14, "#f3f8ff")}
        <circle cx="38" cy="28" r="6" stroke="#0f74fd" strokeWidth="3" fill="none" />
        {R(52, 24, 120, 8, 4, "#2a3457")}
        {R(12, 56, 352, 78, 14, "#eef4ff")}
        <circle cx="32" cy="74" r="8" fill="#ffb547" />
        {R(46, 70, 96, 7, 3.5, "#8fb2ea")}
        {R(26, 90, 230, 11, 5.5, "#0f74fd")}
        {R(26, 108, 300, 6, 3, "#c9dcfb")}
        {R(26, 119, 240, 6, 3, "#c9dcfb")}
        {[0, 1].map((i) => (
          <g key={i}>
            {R(26, 152 + i * 44, 80, 6, 3, "#dfe6f2")}
            {R(26, 164 + i * 44, 200, 9, 4.5, "#c9dcfb")}
            {R(26, 179 + i * 44, 270, 6, 3, "#dfe6f2")}
          </g>
        ))}
      </Browser>
      <Magnifier x={400} y={96} rot={0} />

      {/* Fast, safe and shared */}
      <Gauge x={10} y={30} rot={-6} />
      <BoltTile x={128} y={150} rot={10} />
      <g transform="translate(36 214) scale(0.82)">
        <Lock />
      </g>
      <ShareCard x={392} y={268} rot={4} />
    </svg>
  );
}
