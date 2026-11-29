import { ApiPlug, ArtDefs, Database, Floor, LogCard, Lock, People, Thread } from "./artKit";

/** Hugs the drawing. */
const VIEW = "0 0 600 470";

/**
 * Still illustration of the ERP's second section, "por dentro" (Ian,
 * 2026-11-26): one database in the middle and what keeps it in order around
 * it: permissions, the change log, the users and the API.
 */
export function ErpArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Una base de datos al centro, con un candado de permisos, la bitácora de cambios, los usuarios y una conexión API"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.27))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M150 118C178 132 196 150 208 172" />
      <Thread d="M414 128C400 140 394 152 392 166" />
      <Thread d="M178 382C190 374 198 366 204 356" />
      <Thread d="M440 382C424 378 412 372 402 362" />
      <Floor cx={300} cy={446} rx={170} ry={20} />
      <Database cx={300} y={176} rx={100} ry={34} h={170} />
      <g transform="translate(40 24)">
        <Lock />
      </g>
      <g transform="translate(414 22)">
        <LogCard />
      </g>
      <g transform="translate(10 352)">
        <People />
      </g>
      <g transform="translate(432 344)">
        <ApiPlug />
      </g>
    </svg>
  );
}
