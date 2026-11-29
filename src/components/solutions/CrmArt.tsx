import Image from "next/image";
import client from "@/assets/characters/full/beard-thumbsup.webp";
import { ArtDefs, Bell, Calendar, Chat, Client, Floor, Mail, Thread } from "./artKit";

/** Hugs the drawing. */
const VIEW = "0 0 600 470";

/**
 * Still illustration of the CRM's second section (Ian, 2026-11-26): the
 * client in the middle, and everything the CRM keeps about him around: his
 * card, the WhatsApp and the mail you've exchanged, the next follow-up.
 */
export function CrmArt() {
  return (
    <div className="relative aspect-[600/470] w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.27))] select-none">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M226 98C250 110 262 124 270 140" />
        <Thread d="M458 120C430 128 404 140 384 158" />
        <Thread d="M176 352C196 346 210 338 222 326" />
        <Thread d="M440 330C420 330 404 324 388 314" />
        <Floor cx={300} cy={452} rx={130} ry={17} />
        <Client />
        <g transform="translate(176 4)">
          <Chat />
        </g>
        <g transform="translate(-20 216)">
          <Mail />
        </g>
        <g transform="translate(446 266)">
          <Calendar />
        </g>
        <g transform="translate(500 160) scale(0.62)">
          <Bell />
        </g>
      </svg>
      <Image
        src={client}
        alt="Un cliente contento al centro y, alrededor, su ficha, los mensajes de WhatsApp y correo y su próximo seguimiento"
        sizes="(min-width: 64rem) 400px, 28vw"
        className="absolute bottom-[3%] left-[34.5%] h-auto w-[31%] max-w-none"
      />
    </div>
  );
}
