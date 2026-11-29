import Image from "next/image";
import cheer from "@/assets/characters/full/glasses-cheer.webp";
import { ArtDefs, Floor, Thread } from "./artKit";
import { AppTile, Monitor, Notice, Phone, R } from "./deviceArt";

/**
 * Still illustration of /solutions/apps (Ian, 2026-11-26): the same app on
 * the office computer, an iPhone and an Android, its icons floating out and
 * a notification that just came in, and someone of the team cheering.
 *
 * Same toy plastic as the other Soluciones illustrations (artKit, deviceArt).
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "16 17 572 455";

export function AppsArt() {
  return (
    <div className="relative mx-auto aspect-[572/455] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.25))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M128 104C150 112 170 118 192 122" />
        <Floor cx={112} cy={462} rx={96} ry={13} />
        <Floor cx={448} cy={452} rx={150} ry={15} />

        {/* The office computer */}
        <Monitor x={232} y={28} w={356} h={238}>
          {R(0, 0, 70, 210, 12, "#f3f8ff")}
          <circle cx="22" cy="24" r="9" fill="url(#art-azure)" />
          {[0, 1, 2, 3].map((i) => R(14, 48 + i * 22, i === 0 ? 44 : 36, 8, 4, i === 0 ? "#0f74fd" : "#c9dcfb", i))}
          {R(86, 16, 92, 10, 5, "#2a3457")}
          {R(270, 13, 44, 15, 7.5, "#eef4ff")}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {R(86 + i * 78, 40, 70, 46, 11, i === 0 ? "url(#art-azure)" : "#f3f8ff")}
              {R(96 + i * 78, 52, 28, 6, 3, i === 0 ? "#bfe0ff" : "#a9c4ee")}
              {R(96 + i * 78, 66, 42, 9, 4.5, i === 0 ? "#ffffff" : "#2a3457")}
            </g>
          ))}
          {R(86, 98, 226, 98, 12, "#f3f8ff")}
          {[30, 46, 38, 58, 50, 70].map((h, i) => (
            <rect key={i} x={102 + i * 34} y={184 - h} width="18" height={h} rx="7" fill={i === 5 ? "url(#art-azure)" : "#c9dcfb"} />
          ))}
        </Monitor>

        {/* iPhone */}
        <Phone x={296} y={196} w={108} h={232} rot={-5}>
          {R(0, 0, 92, 70, 17, "url(#art-azure)")}
          {R(12, 30, 40, 8, 4, "#ffffff")}
          {R(12, 44, 58, 10, 5, "#ffffff")}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <circle cx="22" cy={94 + i * 32} r="11" fill={i === 0 ? "url(#art-azure)" : "#dbe6f8"} />
              {R(40, 87 + i * 32, 36, 7, 3.5, "#2a3457")}
              {R(40, 99 + i * 32, 26, 6, 3, "#c9dcfb")}
            </g>
          ))}
          {R(14, 186, 64, 18, 9, "url(#art-azure)")}
        </Phone>

        {/* Android */}
        <Phone x={480} y={232} w={98} h={204} rot={6} android>
          {R(10, 24, 36, 8, 4, "#2a3457")}
          {R(10, 38, 24, 6, 3, "#c9dcfb")}
          {R(8, 54, 66, 58, 12, "#f3f8ff")}
          <circle cx="41" cy="83" r="17" fill="none" stroke="#c9dcfb" strokeWidth="9" />
          <path d="M41 66a17 17 0 0 1 16 22" stroke="#0f74fd" strokeWidth="9" strokeLinecap="round" fill="none" />
          {[0, 1].map((i) => (
            <g key={i}>
              {R(8, 124 + i * 24, 66, 18, 7, "#f3f8ff")}
              {R(16, 130 + i * 24, 30, 6, 3, i === 0 ? "#2a3457" : "#a9c4ee")}
            </g>
          ))}
        </Phone>

        {/* Its icons, and what just came in */}
        <AppTile x={56} y={66} kind="chat" rot={-10} />
        <AppTile x={128} y={18} s={46} kind="chart" rot={6} />
        <AppTile x={22} y={146} s={40} kind="box" rot={-4} />
        <Notice x={192} y={96} w={152} rot={-4} />
      </svg>
      <Image
        src={cheer}
        alt="Una persona del equipo celebra junto a la misma app en la computadora de la oficina, en un iPhone y en un Android"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 300px, 28vw"
        className="absolute bottom-[0.9%] left-0 h-auto w-[34.6%] max-w-none"
      />
    </div>
  );
}
