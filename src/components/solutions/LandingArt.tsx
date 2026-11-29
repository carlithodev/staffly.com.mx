import { ArtDefs, Floor, Thread } from "./artKit";
import { Notice, Phone, R } from "./deviceArt";
import { Cursor, Letter, Pic, PostCard, TickDot } from "./webKit";

/**
 * "Hecha para que te escriban" (/solutions/web-development, Ian 2026-11-26):
 * a landing page taken apart. The ad it comes from, its parts lettered as in
 * the text (A title, B benefits, C trust, D action), the click on its one
 * button and the sign-up that comes in.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "5 10 541 446";

/** Where each lettered part sits on the phone's screen (its y, in the drawing). */
const PARTS: [string, number][] = [
  ["A", 72],
  ["B", 214],
  ["C", 280],
  ["D", 348],
];

export function LandingArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Una landing page en un celular con sus partes marcadas: A el título, B los beneficios, C la confianza y D el botón; el anuncio del que llega la visita y el registro que entra"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.21))] select-none overflow-visible"
    >
      <ArtDefs />
      <Thread d="M148 150C168 158 180 166 198 176" />
      <Floor cx={300} cy={446} rx={200} ry={13} />

      {/* The ad it comes from */}
      <PostCard x={12} y={56} rot={-8} />

      {/* The page, part by part */}
      <Phone x={206} y={10} w={176} h={420}>
        {R(14, 30, 64, 12, 6, "#dcebff")}
        {R(14, 50, 132, 14, 7, "#2a3457")}
        {R(14, 70, 98, 14, 7, "#2a3457")}
        <Pic x={14} y={96} w={132} h={72} tone="sky" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <TickDot cx={23} cy={190 + i * 20} />
            {R(37, 186 + i * 20, [86, 70, 78][i], 8, 4, "#c9dcfb")}
          </g>
        ))}
        {R(10, 246, 140, 60, 14, "#f3f8ff")}
        {["#ffb547", "#0f74fd", "#ff7a8a"].map((c, i) => (
          <circle key={c} cx={30 + i * 16} cy={266} r={10} fill={c} stroke="#f3f8ff" strokeWidth="3" />
        ))}
        {R(22, 284, 104, 6, 3, "#c9dcfb")}
        {R(22, 294, 78, 6, 3, "#c9dcfb")}
        {R(14, 322, 132, 34, 17, "url(#art-azure)")}
        {R(48, 335, 64, 8, 4, "#ffffff")}
      </Phone>
      <Cursor x={316} y={352} s={0.85} />

      {/* Its parts */}
      {PARTS.map(([ch, y]) => (
        <g key={ch}>
          <path d={`M372 ${y}H398`} stroke="#8fb2ea" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 6" />
          <Letter cx={418} cy={y} ch={ch} />
        </g>
      ))}

      {/* Someone signed up */}
      <Notice x={396} y={392} w={150} tone="green" />
    </svg>
  );
}
