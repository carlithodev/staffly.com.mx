import Image from "next/image";
import owner from "@/assets/characters/full/varsity-arms.webp";
import { ArtDefs, Floor, Thread } from "./artKit";
import { IconTile, PIECE, Piece } from "./customKit";
import { Monitor, R } from "./deviceArt";

/**
 * Still illustration of /solutions/custom-software (Ian, 2026-11-26): the
 * owner of the business, arms crossed, next to the system made for it, whose
 * last piece is coming into place; a workshop, a clinic and a distributor
 * float in (any business can have its own).
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "7 -11 585 488";

export function CustomSoftwareArt() {
  return (
    <div className="relative mx-auto aspect-[585/488] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.25))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M218 92C236 98 246 106 258 118" />
        <Floor cx={110} cy={468} rx={96} ry={13} />
        <Floor cx={422} cy={350} rx={150} ry={14} />

        <Monitor x={252} y={40} w={340} h={240}>
          {R(0, 0, 64, 212, 12, "#f3f8ff")}
          <circle cx="20" cy="22" r="8" fill="url(#art-azure)" />
          {[0, 1, 2, 3].map((i) => R(12, 44 + i * 22, i === 0 ? 40 : 32, 8, 4, i === 0 ? "#0f74fd" : "#c9dcfb", i))}
          {R(80, 16, 96, 10, 5, "#2a3457")}
          {R(258, 13, 40, 15, 7.5, "#eef4ff")}
          {/* The modules, and the slot of the last one */}
          {[
            [80, 40],
            [158, 40],
            [80, 124],
            [158, 124],
            [236, 124],
          ].map(([cx, cy], i) => (
            <g key={i}>
              {R(cx, cy, 68, 72, 12, i === 0 ? "url(#art-azure)" : "#f3f8ff")}
              {R(cx + 10, cy + 12, 30, 7, 3.5, i === 0 ? "#bfe0ff" : "#a9c4ee")}
              {R(cx + 10, cy + 26, 44, 9, 4.5, i === 0 ? "#ffffff" : "#2a3457")}
              {i === 4 && [10, 18, 13, 22].map((h, b) => R(cx + 12 + b * 12, cy + 62 - h, 7, h, 3, b === 3 ? "#0f74fd" : "#c9dcfb", b))}
              {i === 3 && <circle cx={cx + 34} cy={cy + 52} r="11" fill="none" stroke="#0f74fd" strokeWidth="6" />}
            </g>
          ))}
          <path d={PIECE} transform="translate(240 42) scale(0.68)" fill="#eef4ff" stroke="#8fb2ea" strokeWidth="4" strokeDasharray="9 7" />
        </Monitor>

        {/* The last piece, coming in */}
        <Piece x={500} y={-6} s={0.72} rot={10} />

        {/* Any business */}
        <IconTile x={22} y={58} s={50} kind="wrench" rot={-8} />
        <IconTile x={98} y={14} s={46} kind="tooth" rot={6} tone="sky" />
        <IconTile x={166} y={66} s={48} kind="truck" rot={-4} tone="navy" />
      </svg>
      <Image
        src={owner}
        alt="El dueño de un negocio, de brazos cruzados, junto al sistema hecho para su negocio, al que le está entrando su última pieza"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 300px, 28vw"
        className="absolute bottom-[0.4%] left-0 h-auto w-[33.9%] max-w-none"
      />
    </div>
  );
}
