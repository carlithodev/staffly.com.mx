import Image from "next/image";
import seller from "@/assets/characters/full/bun-peace.webp";
import { ArtDefs, Floor } from "./artKit";
import { Notice, Phone, R } from "./deviceArt";
import { BankCard, PriceTag, ShoeShot, ShopBag } from "./storeKit";
import { Browser } from "./webKit";

/**
 * Still illustration of /solutions/ecommerce (Ian, 2026-11-26): your store
 * never closes. The seller cheering next to her store, open on the computer
 * and on the phone; the bag of a sale, the card it's paid with, a discount and
 * the order that just came in.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's (the CTA's line on desktop). */
const VIEW = "0 7 597 471";

/** The store's front page, on a 364-wide screen: three products. */
function Storefront() {
  const tones = ["navy", "azure", "navy"] as const;
  const bgs = ["#eef3ff", "#fff1e6", "#e9f6ef"];
  return (
    <g>
      {R(18, 14, 44, 11, 5.5, "#2a3457")}
      {[0, 1, 2].map((i) => R(170 + i * 40, 16, 30, 7, 3.5, "#c9dcfb", i))}
      <circle cx="334" cy="20" r="11" fill="url(#art-azure)" />
      <path d="M328 16h2l1.6 6.5h6l1.4-4.5h-8" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {[0, 1, 2].map((i) => {
        const x = 16 + i * 112;
        return (
          <g key={i}>
            <ShoeShot x={x} y={42} w={100} h={92} r={12} tone={tones[i]} bg={bgs[i]} />
            {R(x + 2, 144, 64, 8, 4, "#2a3457")}
            {R(x + 2, 158, 40, 7, 3.5, "#8fb2ea")}
            <circle cx={x + 86} cy={160} r={12} fill={i === 0 ? "url(#art-azure)" : "#dbe6f8"} />
            <path d={`M${x + 80.5} 160h11M${x + 86} 154.5v11`} stroke={i === 0 ? "#ffffff" : "#8fb2ea"} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        );
      })}
      {R(16, 186, 332, 26, 13, "#f3f8ff")}
      {R(32, 195, 120, 8, 4, "#c9dcfb")}
      {R(276, 192, 60, 14, 7, "url(#art-azure)")}
    </g>
  );
}

export function EcommerceArt() {
  return (
    <div className="relative mx-auto aspect-[597/471] w-full max-w-[min(100%,48svh)] select-none landscape:max-w-[min(100%,26rem)] desk:mx-0 desk:ml-auto desk:max-w-[min(100%,34.5rem,calc((100svh-var(--header-h)-4rem)*1.27))]">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Floor cx={104} cy={468} rx={92} ry={12} />
        <Floor cx={340} cy={462} rx={96} ry={11} />
        <Floor cx={540} cy={432} rx={70} ry={10} />

        {/* Paid by card */}
        <BankCard x={34} y={36} rot={-12} />

        {/* The store, on the computer and on the phone */}
        <Browser x={196} y={56} w={388} h={272}>
          <Storefront />
        </Browser>
        <PriceTag x={462} y={14} rot={14} />
        <Phone x={480} y={214} w={112} h={212}>
          <ShoeShot x={0} y={22} w={96} h={70} r={10} tone="navy" />
          {R(8, 102, 60, 8, 4, "#2a3457")}
          {R(8, 116, 36, 7, 3.5, "#8fb2ea")}
          {[0, 1, 2, 3].map((i) => R(8 + i * 21, 132, 17, 15, 5, i === 1 ? "#2a3457" : "#eef3ff", i))}
          {R(8, 160, 80, 22, 11, "url(#art-azure)")}
        </Phone>

        {/* The sale */}
        <ShopBag x={286} y={318} rot={-4} />
        <Notice x={372} y={414} w={150} tone="green" />
      </svg>
      <Image
        src={seller}
        alt="Una vendedora celebrando junto a su tienda en línea, abierta en la computadora y en el celular; la bolsa de una venta, la tarjeta con la que se pagó, un descuento y un pedido que acaba de llegar"
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 64rem) 300px, 28vw"
        className="absolute bottom-[0.2%] left-0 h-auto w-[32.2%] max-w-none"
      />
    </div>
  );
}
