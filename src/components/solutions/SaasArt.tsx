import Image from "next/image";
import builder from "@/assets/characters/full/hoodie-glasses.webp";
import { ArtDefs, Database, Floor, Thread } from "./artKit";
import { PlanFace, TenantScreen } from "./cloudKit";
import { Cloud } from "./deviceArt";
import { Card } from "./storeKit";
import { Browser } from "./webKit";

/**
 * Still illustration of /solutions/saas-platforms (Ian, 2026-11-26): your
 * platform, in the cloud, ready to grow. One platform up there and its data
 * in one base; under it, several clients, each in its own space and colour;
 * and the plan they're on. Generic on purpose: clients are colours, no business.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "0 2 598 476";

const SPACES = [
  { x: 206, y: 128, color: "#0f74fd", soft: "#dcebff" },
  { x: 404, y: 150, color: "#ff7a8a", soft: "#ffe2e6" },
  { x: 300, y: 262, color: "#24b36b", soft: "#d8f3e4" },
];

export function SaasArt() {
  return (
    <div className="relative mx-auto aspect-[598/476] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.25))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Floor cx={96} cy={468} rx={90} ry={12} />
        <Floor cx={400} cy={460} rx={150} ry={12} />

        {/* The data, in one base; the platform, in the cloud */}
        <Database cx={96} y={44} rx={44} ry={13} h={60} />
        <Thread d="M150 84C200 70 240 62 290 56" />
        <Thread d="M362 98C330 108 312 118 300 132" />
        <Thread d="M424 98C450 112 470 130 484 150" />
        <Cloud x={306} y={0} s={1.05} />

        {/* Each client, in its own space */}
        {SPACES.map((p) => (
          <Browser key={p.color} x={p.x} y={p.y} w={192} h={176}>
            <TenantScreen w={168} h={126} color={p.color} soft={p.soft} />
          </Browser>
        ))}

        {/* The plan they're on */}
        <Card x={466} y={306} w={132} h={140}>
          <PlanFace w={112} />
        </Card>
      </svg>
      <Image
        src={builder}
        alt="Un desarrollador junto a una plataforma en la nube con su base de datos; debajo, varios clientes, cada uno en su propio espacio, y el plan en el que están"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 300px, 28vw"
        className="absolute bottom-[0.2%] left-0 h-auto w-[31.1%] max-w-none"
      />
    </div>
  );
}
