import { ArtDefs, Box, Database, Floor, Thread } from "@/components/solutions/artKit";
import { Badge } from "@/components/solutions/customKit";
import { Cloud, R } from "@/components/solutions/deviceArt";
import { Shield } from "@/components/solutions/storeKit";
import { Gauge, Globe } from "@/components/solutions/webKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/infrastructure (Ian, 2026-11-27): two
 * racks of servers under the cloud, the database beside them with its backup,
 * the container they run in, the shield, the world they answer to and the
 * gauge that watches them. No character (Ian: no characters in the
 * illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "39 32 549 430";

/** A rack of servers: a navy cabinet with its units, each with its vents and lights. */
function Rack({ x, y, w, h, units }: { x: number; y: number; w: number; h: number; units: number }) {
  const uh = (h - 36 - (units - 1) * 12) / units;
  return (
    <g>
      {R(x, y + 10, w, h, 26, "#111a3a")}
      {R(x, y, w, h, 26, "url(#art-navy)")}
      <path d={`M${x + 22} ${y + 12}h${w * 0.36}`} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: units }, (_, i) => {
        const yy = y + 22 + i * (uh + 12);
        return (
          <g key={i}>
            {R(x + 14, yy + 5, w - 28, uh, 12, "#0552c4")}
            {R(x + 14, yy, w - 28, uh, 12, "url(#art-azure)")}
            {R(x + 26, yy + uh / 2 - 9, (w - 28) * 0.42, 6, 3, "#ffffff")}
            {R(x + 26, yy + uh / 2 + 3, (w - 28) * 0.3, 6, 3, "#ffffff")}
            <circle cx={x + w - 40} cy={yy + uh / 2} r="5.5" fill={i === 1 ? "#ffcf5c" : "#5fe890"} />
            <circle cx={x + w - 26} cy={yy + uh / 2} r="5.5" fill="#bfe0ff" />
          </g>
        );
      })}
    </g>
  );
}

export function InfraArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Dos racks de servidores bajo la nube, la base de datos a un lado con su respaldo, el contenedor donde corre el sistema, un escudo, el mundo que se conecta y un medidor que lo vigila"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={300} cy={452} rx={250} ry={13} />

      {/* Everything, joined */}
      <Thread d="M158 118C186 108 202 100 222 94" />
      <Thread d="M300 146C298 162 290 174 280 186" />
      <Thread d="M424 344C440 344 448 336 452 326" />

      {/* The cloud, and the servers under it */}
      <Cloud x={205} y={30} s={1.2} />
      <Rack x={190} y={190} w={112} h={250} units={4} />
      <Rack x={312} y={244} w={112} h={196} units={3} />

      {/* The database and its backup */}
      <Database cx={502} y={294} rx={46} ry={14} h={64} />
      <Badge x={566} y={262} r={22} kind="refresh" tone="green" />

      {/* The container it runs in */}
      <g transform="translate(-406 -32)">
        <Box />
      </g>

      {/* Safe, watched and reachable */}
      <Shield x={34} y={196} s={0.85} />
      <Globe cx={110} cy={112} r={48} />
      <Gauge x={420} y={60} />
    </svg>
  );
}
