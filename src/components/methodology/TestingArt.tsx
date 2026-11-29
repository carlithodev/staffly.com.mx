import { ArtDefs, Floor, Thread } from "@/components/solutions/artKit";
import { Badge } from "@/components/solutions/customKit";
import { Phone, R } from "@/components/solutions/deviceArt";
import { Shield } from "@/components/solutions/storeKit";
import { Browser, Magnifier, TickDot } from "@/components/solutions/webKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/testing (Ian, 2026-11-27): the browser
 * with its list of tests, all passed but one; the magnifier that found the
 * bug; the shield; and the phone where it's validated, with its tick. No
 * character (Ian: no characters in the illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "35 40 516 418";

/** A bug: the error a test finds. Drawn around its centre. */
function Bug({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  const leg = { stroke: "#1d2a55", strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <path d="M-13-4l-11-7M-15 6l-12 2M-12 16l-9 9M-5-21l-6-10" {...leg} />
        </g>
      ))}
      <circle cx="0" cy="-15" r="9" fill="#1d2a55" />
      <ellipse cx="0" cy="8" rx="16" ry="19" fill="#c93a4e" />
      <ellipse cx="0" cy="4" rx="16" ry="19" fill="#ff6b78" />
      <path d="M0-14v36" stroke="#c93a4e" strokeWidth="2.5" />
      {[
        [-7, -2],
        [7, 4],
        [-6, 12],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="3.2" fill="#c93a4e" />
      ))}
      <path d="M-10-6c1-4 3-7 6-8" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function TestingArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un navegador con su lista de pruebas, todas pasadas menos una; la lupa que encontró el error; un escudo; y el teléfono donde se valida, con su palomita"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={300} cy={448} rx={240} ry={13} />

      <Thread d="M500 150C516 168 520 184 516 200" />

      {/* The tests, in the browser */}
      <Browser x={120} y={40} w={340} h={250}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            {i === 2 ? (
              <g>
                <circle cx={30} cy={32 + i * 44} r={12} fill="#c93a4e" />
                <path d={`M25 ${27 + i * 44}l10 10M35 ${27 + i * 44}l-10 10`} stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" />
              </g>
            ) : (
              <TickDot cx={30} cy={32 + i * 44} r={12} />
            )}
            {R(54, 24 + i * 44, [150, 120, 170, 104][i], 9, 4.5, "#2a3457")}
            {R(54, 39 + i * 44, [96, 130, 80, 112][i], 7, 3.5, i === 2 ? "#ffc2c8" : "#c9dcfb")}
          </g>
        ))}
      </Browser>

      {/* The bug, found */}
      <Magnifier x={250} y={236} rot={-6} />
      <Bug cx={298} cy={286} s={0.72} />

      {/* Safe, and validated on the phone */}
      <Shield x={30} y={196} s={1.05} />
      <Phone x={430} y={196} w={112} h={206} rot={7}>
        {R(0, 0, 96, 190, 17, "#ffffff")}
        <circle cx={48} cy={74} r={28} fill="url(#art-green)" />
        <path d="M35 74l9 9 17-19" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {R(22, 120, 52, 9, 4.5, "#2a3457")}
        {R(28, 138, 40, 7, 3.5, "#c9dcfb")}
      </Phone>
      <Badge x={500} y={124} r={26} kind="check" tone="green" />
    </svg>
  );
}
