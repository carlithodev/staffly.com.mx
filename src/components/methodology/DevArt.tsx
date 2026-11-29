import { ArtDefs, Floor, Gear, Thread } from "@/components/solutions/artKit";
import { Badge, IconTile } from "@/components/solutions/customKit";
import { Monitor, R } from "@/components/solutions/deviceArt";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/development (Ian, 2026-11-27): the
 * editor with code on the monitor, the terminal where it's checked, the
 * branch of versions growing, the </> and the gear of the build, and the tick
 * of a version that works. No character (Ian: no characters in the
 * illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "18 36 526 430";

/** Lines of code on a w-wide dark screen: [indent, width, colour]. */
const CODE: [number, number, string][] = [
  [0, 0.42, "#8fd6ff"],
  [1, 0.5, "#ffffff"],
  [1, 0.36, "#5fe890"],
  [2, 0.46, "#ffcf5c"],
  [2, 0.3, "#ffffff"],
  [1, 0.4, "#5fe890"],
  [0, 0.12, "#8fd6ff"],
];

export function DevArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un editor con código en el monitor, la terminal donde se revisa, la rama de versiones que crece, el símbolo de código y un engrane; una palomita de versión que ya funciona"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={310} cy={456} rx={250} ry={13} />

      {/* The editor */}
      <Monitor x={168} y={36} w={372} h={244}>
        {R(0, 0, 344, 216, 12, "#1d2a55")}
        {R(0, 0, 70, 216, 12, "#263569")}
        {[0, 1, 2, 3, 4].map((i) => R(14, 20 + i * 18, 40 - (i % 2) * 12, 6, 3, i === 1 ? "#8fd6ff" : "#4a5c94", i))}
        {CODE.map(([ind, w, c], i) => (
          <g key={i}>
            {R(84, 24 + i * 24, 10, 7, 3.5, "#4a5c94")}
            {R(104 + ind * 18, 24 + i * 24, 230 * w, 7, 3.5, c)}
          </g>
        ))}
      </Monitor>

      {/* The terminal, checking it */}
      <g>
        {R(18, 262, 228, 136, 20, "#111a3a")}
        {R(18, 254, 228, 136, 20, "url(#art-navy)")}
        {["#ff8a80", "#ffcf5c", "#6fdc96"].map((c, i) => (
          <circle key={c} cx={40 + i * 14} cy={274} r={4.5} fill={c} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={`M38 ${304 + i * 26}l6 5-6 5`} stroke="#5fe890" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {R(54, 304 + i * 26, [120, 96, 140][i], 9, 4.5, i === 2 ? "#5fe890" : "#7d8fc4")}
          </g>
        ))}
      </g>

      {/* The versions, growing on their branch */}
      <Thread d="M480 410C480 380 520 372 520 346" />
      <path d="M440 330v86" stroke="#0f74fd" strokeWidth="6" strokeLinecap="round" />
      {[332, 372, 412].map((y, i) => (
        <circle key={y} cx={440} cy={y} r={11} fill={i === 0 ? "url(#art-azure)" : "#ffffff"} stroke="#0f74fd" strokeWidth="5" />
      ))}
      <Badge x={520} y={326} r={24} kind="check" tone="green" />

      {/* The code mark and the build */}
      <IconTile x={40} y={60} s={92} kind="braces" rot={-8} />
      <Gear cx={150} cy={210} root={26} tip={36} teeth={9} fill="url(#art-sky)" edge="#8db4f5" hole={10} />
    </svg>
  );
}
