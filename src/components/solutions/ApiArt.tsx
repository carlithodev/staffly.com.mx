import { ArtDefs, ApiPlug, Floor, Thread } from "./artKit";
import { CodeFace } from "./cloudKit";
import { AppTile, Cloud, Notice } from "./deviceArt";
import { Card } from "./storeKit";

/**
 * "Abierta a otras herramientas" (/solutions/saas-platforms, Ian 2026-11-26):
 * the platform in the cloud with its API plugged in; a request and its answer
 * on one side, the other tools it talks to on the other, and the notice its
 * webhook sends on its own.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "0 10 508 404";

export function ApiArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="La plataforma en la nube con su API conectada; de un lado una petición y su respuesta en código, del otro las herramientas con las que intercambia datos y el aviso que manda sola con un webhook"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.25))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={280} cy={404} rx={250} ry={13} />
      <Thread d="M270 110C270 130 270 140 270 156" />
      <Thread d="M372 206C410 190 430 150 452 128" />
      <Thread d="M372 226C410 226 430 232 452 240" />
      <Thread d="M372 246C404 268 420 314 446 334" />
      <Thread d="M262 254C258 282 248 300 238 320" />

      {/* The platform and its API */}
      <Cloud x={186} y={8} s={1} />
      <g transform="translate(196 160)">
        <ApiPlug />
      </g>

      {/* A request and its answer */}
      <Card x={0} y={150} w={176} h={128}>
        <CodeFace />
      </Card>

      {/* The tools it talks to, and the notice it sends */}
      <AppTile x={452} y={96} s={56} kind="chart" />
      <AppTile x={452} y={212} s={56} kind="chat" />
      <AppTile x={446} y={320} s={56} kind="check" />
      <Notice x={140} y={322} w={168} />
    </svg>
  );
}
