import Image from "next/image";
import owner from "@/assets/characters/full/beret-overalls.webp";
import { ArtDefs, Floor, Thread } from "./artKit";
import { MapPin, Notice, Phone, R } from "./deviceArt";
import { Browser, Cursor, Globe, Pic, SearchBar } from "./webKit";

/**
 * Still illustration of /solutions/web-development (Ian, 2026-11-26: you have
 * your business, show it to the whole world): the owner celebrating next to
 * her site, on the computer and on the phone; the world, someone searching
 * and the message that just came in.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "0 -22 596 499";

/** The site's front page, on a w-wide screen. */
function FrontPage() {
  return (
    <g>
      <circle cx="20" cy="17" r="7" fill="#ffb547" />
      {R(32, 13, 50, 8, 4, "#2a3457")}
      {[0, 1, 2].map((i) => R(196 + i * 34, 14, 26, 6, 3, "#c9dcfb", i))}
      {R(304, 9, 32, 15, 7.5, "url(#art-azure)")}
      {R(18, 46, 134, 13, 6.5, "#2a3457")}
      {R(18, 65, 98, 13, 6.5, "#2a3457")}
      {R(18, 88, 136, 6, 3, "#c9dcfb")}
      {R(18, 100, 112, 6, 3, "#c9dcfb")}
      {R(18, 118, 80, 25, 12.5, "url(#art-azure)")}
      {R(33, 127.5, 50, 6, 3, "#ffffff")}
      <Pic x={176} y={40} w={158} h={106} tone="warm" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {R(18 + i * 106, 160, 96, 40, 10, "#f3f8ff")}
          <circle cx={36 + i * 106} cy={180} r={9} fill={i === 0 ? "url(#art-azure)" : "#c9dcfb"} />
          {R(52 + i * 106, 172, 46, 6, 3, "#2a3457")}
          {R(52 + i * 106, 184, 32, 5, 2.5, "#c9dcfb")}
        </g>
      ))}
    </g>
  );
}

export function WebArt() {
  return (
    <div className="relative mx-auto aspect-[596/499] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.25))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M152 66C180 52 204 40 230 34" />
        <Floor cx={104} cy={468} rx={92} ry={12} />
        <Floor cx={470} cy={452} rx={130} ry={13} />

        {/* The world, and someone in it looking for you */}
        <Globe cx={92} cy={74} r={56} />
        <MapPin x={104} y={-22} s={0.5} />
        <SearchBar x={236} y={4} w={240} />

        {/* The site, on the computer and on the phone */}
        <Browser x={214} y={78} w={376} h={262}>
          <FrontPage />
        </Browser>
        <Cursor x={318} y={250} s={0.9} click={false} />
        <Phone x={492} y={232} w={104} h={206}>
          <Pic x={6} y={22} w={76} h={52} r={8} tone="warm" />
          {R(8, 84, 62, 8, 4, "#2a3457")}
          {R(8, 97, 46, 8, 4, "#2a3457")}
          {R(8, 112, 70, 5, 2.5, "#c9dcfb")}
          {R(8, 122, 56, 5, 2.5, "#c9dcfb")}
          {R(8, 138, 72, 20, 10, "url(#art-azure)")}
          {R(8, 166, 72, 18, 7, "#f3f8ff")}
        </Phone>

        {/* Someone wrote */}
        <Notice x={318} y={372} w={158} tone="green" />
      </svg>
      <Image
        src={owner}
        alt="La dueña de un negocio celebrando junto a su sitio web, abierto en la computadora y en el celular; el mundo, alguien que busca y un mensaje que acaba de llegar"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 300px, 28vw"
        className="absolute bottom-[0.2%] left-0 h-auto w-[32.9%] max-w-none"
      />
    </div>
  );
}
