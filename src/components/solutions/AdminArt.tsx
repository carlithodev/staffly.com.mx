import { ArtDefs, Bell, Calendar, Floor, People } from "./artKit";
import { AdminScreen } from "./cloudKit";
import { Browser } from "./webKit";

/**
 * "Tu plataforma, bajo control" (/solutions/saas-platforms, Ian 2026-11-26):
 * the admin panel with every client, its figures and the state of each
 * account; around it the users, the next renewal and a bell for support.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "0 9 531 405";

export function AdminArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="El panel de administración de una plataforma con todos sus clientes, sus cifras y el estado de cada cuenta; alrededor, los usuarios, la próxima renovación en el calendario y una campana de soporte"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.31))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={290} cy={404} rx={250} ry={13} />

      <Browser x={60} y={40} w={440} h={312}>
        <AdminScreen w={416} h={262} rows={4} />
      </Browser>

      <g transform="translate(462 4) scale(0.8)">
        <Bell />
      </g>
      <g transform="translate(0 250) scale(0.85)">
        <Calendar />
      </g>
      <g transform="translate(330 318)">
        <People />
      </g>
    </svg>
  );
}
