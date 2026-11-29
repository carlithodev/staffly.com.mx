import Image from "next/image";
import laptop from "@/assets/effly-page6/laptop.webp";
import { ArtDefs, Chat, Clock, Floor, Gear, Mail, Tasks, Thread } from "./artKit";

/**
 * Still illustration of Agentes IA & Automatizaciones (Ian, 2026-11-25): E-ffly
 * at work, and around it what it runs for a business: mail, WhatsApp, the task
 * list, the engine's gears and the clock, all on one line.
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "33 22 579 495";

export function AiAgentsArt() {
  return (
    <div className="relative mx-auto aspect-[579/495] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.17))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        {/* One line through everything, like the thread of a day's work. */}
        <Thread d="M78 326C62 298 62 268 80 238" />
        <Thread d="M176 112C198 88 222 76 252 74" />
        <Thread d="M402 84C432 88 450 98 470 118" />
        <Thread d="M556 298C568 320 572 338 569 360" />
        <Thread d="M508 446C492 458 480 464 464 468" />
        <Floor cx={316} cy={497} rx={178} ry={21} />
        <Mail />
        <Chat />
        <Tasks />
        <Clock />
        <Gear cx={100} cy={404} root={45} tip={59} teeth={9} fill="url(#art-azure)" edge="#0552c4" hole={19} />
      </svg>
      <Image
        src={laptop}
        alt="E-ffly trabajando en su laptop, conectado al correo, WhatsApp, una lista de tareas, engranes y un reloj"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 640px, 55vw"
        className="absolute left-[22.5%] top-[34.3%] h-auto w-[56.4%] max-w-none"
      />
      {/* In front of E-ffly. */}
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <Gear cx={168} cy={464} root={24} tip={33} teeth={8} fill="url(#art-sky)" edge="#86aef2" hole={10} />
      </svg>
    </div>
  );
}
