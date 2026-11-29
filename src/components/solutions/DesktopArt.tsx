import { ArtDefs, Floor, Thread } from "./artKit";
import { Folder, Installer, Monitor, Printer, R, UpdateBadge } from "./deviceArt";

/** Hugs the drawing. */
const VIEW = "27 28 565 422";

/**
 * "Hecha para el trabajo pesado" (/solutions/apps, Ian 2026-11-26): the
 * desktop app on its monitor, with what it uses of the computer around it:
 * its installer, the folders, the printer and the new version.
 */
export function DesktopArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Una app de escritorio procesando archivos en su monitor, con su instalador, una carpeta de archivos, la impresora de la oficina y el aviso de una versión nueva"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.33))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M132 118C150 124 160 128 172 132" />
      <Thread d="M144 330C160 320 170 312 182 300" />
      <Thread d="M470 112C456 120 446 126 432 132" />
      <Thread d="M470 300C456 292 446 286 432 278" />
      <Floor cx={300} cy={386} rx={140} ry={14} />
      <Floor cx={86} cy={440} rx={76} ry={10} />
      <Floor cx={520} cy={442} rx={84} ry={10} />

      <Monitor x={164} y={44} w={276} h={228}>
        {/* The app's window */}
        {R(0, 0, 248, 26, 12, "#eef4ff")}
        {R(12, 9, 9, 9, 3, "#0f74fd")}
        {R(28, 10, 60, 7, 3.5, "#2a3457")}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            {R(12, 38 + i * 30, 150, 24, 8, i === 3 ? "#eef4ff" : "#f3f8ff")}
            {R(20, 44 + i * 30, 12, 12, 3, "#2fd46c")}
            {R(40, 47 + i * 30, 70 - i * 6, 6, 3, "#a9c4ee")}
            <circle cx="148" cy={50 + i * 30} r="7" fill={i < 3 ? "url(#art-green)" : "#dbe6f8"} />
          </g>
        ))}
        {R(174, 38, 62, 114, 10, "#f3f8ff")}
        {[18, 30, 24, 40].map((h, i) => (
          <rect key={i} x={182 + i * 13} y={140 - h} width="8" height={h} rx="3" fill={i === 3 ? "#0f74fd" : "#c9dcfb"} />
        ))}
        {R(184, 50, 38, 7, 3.5, "#2a3457")}
        {R(12, 166, 224, 10, 5, "#dbe6f8")}
        {R(12, 166, 168, 10, 5, "url(#art-azure)")}
      </Monitor>

      <Installer x={30} y={56} />
      <Folder x={30} y={326} rot={-5} />
      <UpdateBadge x={470} y={40} s={1.05} />
      <Printer x={452} y={292} />
    </svg>
  );
}
