import Image from "next/image";
import builder from "@/assets/characters/full/wave-s-shirt.webp";
import { ArtDefs, Floor, Thread } from "./artKit";
import { Badge, Blueprint } from "./customKit";
import { Monitor, R } from "./deviceArt";

/** Hugs the drawing. */
const VIEW = "9 27 607 450";

/**
 * "De tu idea a tu sistema" (/solutions/custom-software, Ian 2026-11-26):
 * the blueprint of the system and the system already running, with someone
 * of Staffly (the S on the shirt) in between, waving.
 */
export function BuildArt() {
  return (
    <div className="relative aspect-[607/450] w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.34))] select-none">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M214 64C268 30 330 30 372 52" />
        <Floor cx={290} cy={468} rx={90} ry={12} />
        <Floor cx={476} cy={344} rx={120} ry={12} />
        <Blueprint x={14} y={40} rot={-6} />
        <Monitor x={330} y={60} w={270} h={200}>
          {R(0, 0, 56, 172, 10, "#f3f8ff")}
          {[0, 1, 2, 3].map((i) => R(10, 18 + i * 20, i === 0 ? 36 : 28, 7, 3.5, i === 0 ? "#0f74fd" : "#c9dcfb", i))}
          {R(70, 14, 80, 9, 4.5, "#2a3457")}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              {R(70, 36 + i * 42, 156, 34, 9, i === 0 ? "#eef4ff" : "#f3f8ff")}
              <circle cx={86} cy={53 + i * 42} r="7" fill={i < 2 ? "url(#art-green)" : "#dbe6f8"} />
              {R(100, 44 + i * 42, 70, 7, 3.5, "#2a3457")}
              {R(100, 56 + i * 42, 46, 6, 3, "#a9c4ee")}
            </g>
          ))}
        </Monitor>
        <Badge x={586} y={58} r={30} kind="check" tone="green" />
      </svg>
      <Image
        src={builder}
        alt=""
        sizes="(min-width: 64rem) 260px, 21vw"
        className="absolute bottom-[0.4%] left-[32.2%] h-auto w-[28.6%] max-w-none"
      />
    </div>
  );
}
