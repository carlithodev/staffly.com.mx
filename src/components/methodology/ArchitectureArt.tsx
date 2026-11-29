import { ArtDefs, Database, Floor, Thread } from "@/components/solutions/artKit";
import { Blueprint } from "@/components/solutions/customKit";
import { Cloud, Phone, R } from "@/components/solutions/deviceArt";
import { Browser, Pen, Swatches } from "@/components/solutions/webKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/architecture (Ian, 2026-11-27): the
 * screens in sketch, on the computer and on the phone, the brand's colours and
 * the pen; behind them the blueprint of the system, joined to its base of data
 * and the cloud. No character (Ian: no characters in the illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "24 10 543 462";

/** A grey sketch of a screen with a side menu, on a w×h page. */
function Sketch({ w, h }: { w: number; h: number }) {
  return (
    <g>
      {R(10, 10, 56, h - 20, 10, "#eef2f8")}
      {[0, 1, 2, 3].map((i) => R(20, 26 + i * 18, 34 - (i % 2) * 8, 6, 3, i === 1 ? "#8fb2ea" : "#d6deec", i))}
      {R(78, 14, w * 0.3, 10, 5, "#c9d3e4")}
      {R(w - 64, 12, 52, 14, 7, "#d6deec")}
      {R(78, 36, w - 90, 18, 8, "#eef2f8")}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx={90} cy={74 + i * 26} r={7} fill="#d6deec" />
          {R(104, 70 + i * 26, w * 0.32, 7, 3.5, "#d6deec")}
          {R(w - 52, 69 + i * 26, 38, 10, 5, "#eef2f8")}
        </g>
      ))}
    </g>
  );
}

export function ArchitectureArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Las pantallas de un sistema en boceto, en la computadora y en el teléfono, los colores de la marca y una pluma; detrás, el plano del sistema unido a su base de datos y a la nube"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={300} cy={462} rx={250} ry={13} />

      {/* The blueprint of the system, joined to its data and the cloud */}
      <g transform="translate(258 18) scale(1.45)">
        <Blueprint x={0} y={0} rot={4} />
      </g>
      <Thread d="M520 248C536 270 540 292 532 316" />
      <Thread d="M410 300C432 318 452 326 472 330" />
      <Cloud x={440} y={176} s={0.82} />
      <Database cx={520} y={330} rx={42} ry={13} h={56} />

      {/* The screens, in sketch */}
      <Browser x={24} y={128} w={330} h={240}>
        <Sketch w={306} h={190} />
      </Browser>
      <Phone x={318} y={250} w={106} h={198}>
        {R(6, 20, 78, 46, 10, "#eef2f8")}
        {R(6, 76, 58, 7, 3.5, "#c9d3e4")}
        {[0, 1, 2].map((i) => R(6, 92 + i * 16, [70, 52, 62][i], 6, 3, "#d6deec", i))}
        {R(6, 144, 78, 20, 10, "#8fb2ea")}
      </Phone>

      {/* The brand, and the pen that draws it */}
      <Swatches x={40} y={34} rot={-8} />
      <Pen x={196} y={20} rot={18} />
    </svg>
  );
}
