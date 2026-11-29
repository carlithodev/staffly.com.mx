import Image from "next/image";
import blazer from "@/assets/characters/full/blazer-point.webp";
import { ArtDefs, Board, Box, Client, Floor, Receipt, Thread } from "./artKit";

/**
 * Still illustration of ERP & CRM (Ian, 2026-11-26): someone of the team
 * pointing at the business on one board (sales, numbers, stock), with a
 * client's card, the stock box and a receipt around it, all joined.
 *
 * Same toy plastic as the other Soluciones illustrations (artKit).
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "20 20 578 461";

export function ErpCrmArt() {
  return (
    <div className="relative mx-auto aspect-[578/461] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.25))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M210 118C224 128 230 138 236 150" />
        <Thread d="M548 338C556 346 560 352 562 360" />
        <Thread d="M380 392C356 398 340 400 320 398" />
        <Floor cx={130} cy={462} rx={110} ry={16} />
        <Floor cx={520} cy={470} rx={78} ry={10} />
        <Board />
        <Client />
        <Receipt />
        <Box />
      </svg>
      <Image
        src={blazer}
        alt="Una persona del equipo señala el tablero del negocio: ventas, números e inventario, con la ficha de un cliente y un recibo alrededor"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 440px, 32vw"
        className="absolute bottom-[1.3%] left-[1.6%] h-auto w-[37.5%] max-w-none"
      />
    </div>
  );
}
