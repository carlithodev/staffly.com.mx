import { ArtDefs, Database, Floor, Thread } from "./artKit";
import { Cloud, NoSignal, Notice, Phone, R } from "./deviceArt";

/** Hugs the drawing. */
const VIEW = "70 36 488 415";

/** A pending change: a little clock waiting. */
function Pending({ y, done = false }: { y: number; done?: boolean }) {
  return (
    <g>
      {R(10, y, 114, 40, 12, done ? "#e7f6ec" : "#f3f8ff")}
      <circle cx="30" cy={y + 20} r="11" fill={done ? "url(#art-green)" : "#ffcf6b"} />
      {done ? (
        <path d={`M25 ${y + 20}l4 4 7-8`} stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ) : (
        <path d={`M30 ${y + 14}v6l4 3`} stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      )}
      {R(50, y + 11, 52, 7, 3.5, "#2a3457")}
      {R(50, y + 23, 36, 6, 3, "#c9dcfb")}
    </g>
  );
}

/**
 * "Sigue funcionando aunque no haya señal" (/solutions/apps, Ian
 * 2026-11-26): the phone with no signal keeps what's done, waiting; when the
 * signal is back it goes up to the cloud and into the system's database.
 */
export function OfflineArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un teléfono sin señal guarda los cambios pendientes; cuando vuelve el internet suben a la nube y llegan a la base de datos del sistema"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.17))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M318 150C352 140 372 128 396 116" />
      <Thread d="M492 156C496 196 494 226 488 262" />
      <Floor cx={226} cy={440} rx={116} ry={14} />
      <Floor cx={488} cy={436} rx={86} ry={11} />

      <Phone x={152} y={56} w={150} h={316}>
        {R(0, 0, 134, 62, 17, "url(#art-navy)")}
        {R(14, 30, 48, 8, 4, "#ffffff")}
        {R(14, 43, 30, 6, 3, "#7f93c4")}
        <circle cx="112" cy="38" r="10" fill="#ff7a7a" />
        <path d="M108 34l8 8M116 34l-8 8" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
        <Pending y={76} done />
        <Pending y={124} />
        <Pending y={172} />
        <Pending y={220} />
        {R(26, 270, 82, 18, 9, "#ffcf6b")}
        {R(40, 276, 54, 6, 3, "#ffffff")}
      </Phone>
      <NoSignal x={70} y={36} />

      <Cloud x={398} y={36} s={0.92} />
      <Database cx={488} y={278} rx={66} ry={20} h={86} />
      <Notice x={318} y={356} w={150} rot={-3} tone="green" />
    </svg>
  );
}
