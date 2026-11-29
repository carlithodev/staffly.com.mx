import { ArtDefs, Floor, Thread } from "@/components/solutions/artKit";
import { Badge } from "@/components/solutions/customKit";
import { Notice, R } from "@/components/solutions/deviceArt";
import { Browser } from "@/components/solutions/webKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/launch (Ian, 2026-11-27): the rocket
 * lifting off its pad in a cloud of smoke, the site already live with its
 * visits rising, the notice of the first order and the tick. No character
 * (Ian: no characters in the illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "19 36 553 426";

const BODY = "M300 36C342 68 358 130 358 200V296Q358 320 334 320H266Q242 320 242 296V200C242 130 258 68 300 36Z";
const NOSE = "M300 36C327 57 343 86 351 120H249C257 86 273 57 300 36Z";
const FIN = "M242 232L200 296Q194 318 216 316L242 306Z";

/** The rocket, flame and all, standing on x = 300. */
function Rocket() {
  return (
    <g>
      <defs>
        <linearGradient id="lc-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffcf5c" />
          <stop offset="1" stopColor="#ff7a45" />
        </linearGradient>
      </defs>
      {/* Flame */}
      <path d="M272 334Q300 446 328 334Z" fill="url(#lc-flame)" />
      <path d="M287 334Q300 400 313 334Z" fill="#fff3c4" />
      {/* Fins */}
      {[1, -1].map((k) => (
        <g key={k} transform={k === -1 ? "translate(600 0) scale(-1 1)" : undefined}>
          <path d={FIN} fill="#0552c4" transform="translate(0 8)" />
          <path d={FIN} fill="url(#art-azure)" />
        </g>
      ))}
      {/* Nozzle */}
      {R(268, 318, 64, 24, 8, "#111a3a")}
      {R(268, 312, 64, 24, 8, "url(#art-navy)")}
      {/* Body */}
      <path d={BODY} fill="#9bbdf2" transform="translate(0 8)" />
      <path d={BODY} fill="url(#art-board)" />
      <path d={NOSE} fill="url(#art-azure)" />
      {R(242, 258, 116, 16, 0, "url(#art-azure)")}
      {/* Window */}
      <circle cx={300} cy={182} r={32} fill="url(#art-navy)" />
      <circle cx={300} cy={182} r={22} fill="url(#art-sky)" />
      <path d="M287 174a15 15 0 0 1 12-9" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M262 120c-6 30-8 80-6 150" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="7" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A puff of smoke: three overlapping clouds. */
function Puff({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill="#c9dcfb" transform="translate(0 6)">
        <circle cx="0" cy="0" r="26" />
        <circle cx="30" cy="-8" r="32" />
        <circle cx="62" cy="2" r="24" />
      </g>
      <g fill="#eef3ff">
        <circle cx="0" cy="0" r="26" />
        <circle cx="30" cy="-8" r="32" />
        <circle cx="62" cy="2" r="24" />
      </g>
    </g>
  );
}

/** A four-pointed sparkle. */
function Star({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <path
      d={`M${x} ${y - r}Q${x + r * 0.2} ${y - r * 0.2} ${x + r} ${y}Q${x + r * 0.2} ${y + r * 0.2} ${x} ${y + r}Q${x - r * 0.2} ${y + r * 0.2} ${x - r} ${y}Q${x - r * 0.2} ${y - r * 0.2} ${x} ${y - r}Z`}
      fill="#8fb2ea"
    />
  );
}

export function LaunchArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un cohete despegando de su plataforma entre humo, el sitio ya en vivo con sus visitas subiendo, el aviso del primer pedido y una palomita"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={300} cy={452} rx={240} ry={13} />

      <Thread d="M178 214C204 226 216 236 232 252" />

      {/* Live: the site, its visits rising */}
      <Browser x={24} y={96} w={196} h={150} rot={-5}>
        {R(14, 14, 42, 14, 7, "#e7f6ec")}
        <circle cx={24} cy={21} r={4} fill="#1fbd5b" />
        <path d="M14 92L40 84L62 88L88 66L110 70L136 46L160 38V100H14Z" fill="#eef3ff" />
        <path d="M14 92L40 84L62 88L88 66L110 70L136 46L160 38" stroke="#0f74fd" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Browser>

      {/* The rocket, lifting off */}
      <Rocket />

      {/* The pad, in its smoke */}
      {R(206, 410, 188, 22, 11, "#111a3a")}
      {R(206, 404, 188, 22, 11, "url(#art-navy)")}
      <Puff x={156} y={404} s={1} />
      <Puff x={352} y={408} s={0.95} />
      <Puff x={250} y={420} s={0.8} />

      {/* The first order, and it all went well */}
      <Notice x={396} y={250} w={176} tone="green" />
      <Badge x={500} y={150} r={28} kind="check" tone="green" />
      <Star x={430} y={70} r={12} />
      <Star x={150} y={52} r={9} />
      <Star x={540} y={226} r={8} />
    </svg>
  );
}
