import { ArtDefs, Floor, Lock, LogCard, Thread } from "./artKit";
import { LoginFace, CodeScreen } from "./cloudKit";
import { Phone } from "./deviceArt";
import { Card } from "./storeKit";

/**
 * "Entrar fácil, y seguro" (/solutions/saas-platforms, Ian 2026-11-26): the
 * sign-in (with mail or another account), the code on the phone for the
 * second step, the padlock and the log where every action stays.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "6 60 540 354";

export function AccessArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un formulario para iniciar sesión con correo o con otra cuenta, el código de verificación en el teléfono, un candado y la bitácora donde queda cada acción"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.52))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={280} cy={404} rx={250} ry={13} />
      <Thread d="M376 170C392 166 404 168 416 176" />
      <Thread d="M120 190C140 196 156 200 172 204" />

      {/* Locked, and written down */}
      <g transform="translate(14 60)">
        <Lock />
      </g>
      <g transform="translate(6 242)">
        <LogCard />
      </g>

      {/* Signing in */}
      <Card x={168} y={60} w={210} h={200}>
        <LoginFace w={190} />
      </Card>

      {/* The second step */}
      <Phone x={414} y={84} w={132} h={252}>
        <CodeScreen w={116} />
      </Phone>
    </svg>
  );
}
