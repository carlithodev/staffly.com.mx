import { ArtDefs, Floor, Thread } from "./artKit";
import { R } from "./deviceArt";
import { Browser, Cursor, LogoTile, Pen, Pic, Selection, Swatches, TypeCard } from "./webKit";

/**
 * "Con tu marca, no con una plantilla" (/solutions/web-development, Ian
 * 2026-11-26): the site being designed. The client's logo, colours and type
 * around it, the hero photo selected and resized, the pen of the design tool.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "7 30 552 405";

export function DesignArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="El sitio de un negocio mientras se diseña: la foto principal seleccionada, y alrededor su logo, sus colores, su tipografía y la pluma del diseño"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.36))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M134 120C146 126 152 132 160 140" />
      <Floor cx={360} cy={424} rx={190} ry={13} />

      <Browser x={150} y={30} w={400} h={290}>
        <circle cx="20" cy="18" r="8" fill="#ffb547" />
        {R(34, 14, 54, 8, 4, "#2a3457")}
        {[0, 1, 2].map((i) => R(232 + i * 34, 15, 26, 6, 3, "#c9dcfb", i))}
        {R(20, 52, 150, 14, 7, "#2a3457")}
        {R(20, 72, 112, 14, 7, "#2a3457")}
        {R(20, 96, 150, 6, 3, "#c9dcfb")}
        {R(20, 108, 124, 6, 3, "#c9dcfb")}
        {R(20, 128, 84, 26, 13, "#ffb547")}
        {R(36, 137.5, 52, 7, 3.5, "#ffffff")}
        <Pic x={196} y={44} w={162} h={112} tone="warm" />
        <Selection x={196} y={44} w={162} h={112} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            {R(20 + i * 116, 176, 104, 50, 10, "#fff6ea")}
            <circle cx={40 + i * 116} cy={201} r={10} fill={i === 0 ? "#ffb547" : "#ffd9a6"} />
            {R(58 + i * 116, 192, 50, 7, 3.5, "#2a3457")}
            {R(58 + i * 116, 205, 34, 6, 3, "#ffd9a6")}
          </g>
        ))}
      </Browser>
      <Cursor x={520} y={226} s={0.8} click={false} />

      {/* The client's brand */}
      <Swatches x={8} y={86} rot={-8} />
      <TypeCard x={40} y={196} rot={6} />
      <LogoTile x={86} y={324} rot={-8} />
      <Pen x={498} y={300} rot={24} />
    </svg>
  );
}
