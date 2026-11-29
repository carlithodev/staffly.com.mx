import { ArtDefs, Floor, Thread } from "./artKit";
import { Phone, R } from "./deviceArt";
import { BankCard, Card, Shield } from "./storeKit";

/**
 * "Cada pago, bien protegido" (/solutions/ecommerce, Ian 2026-11-26): the
 * card goes to the shield (the payment gateway), the store only keeps its last
 * four digits, the page goes by HTTPS and the bank asks for the purchase to be
 * confirmed on the phone.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "-10 9 552 404";

export function SecureArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Una tarjeta que pasa por un escudo, la pasarela de pago; abajo lo único que guarda la tienda, los últimos cuatro dígitos; arriba la conexión segura con HTTPS y a la derecha el teléfono donde el banco pide confirmar la compra"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.36))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={290} cy={404} rx={250} ry={13} />
      <Thread d="M168 226C190 214 204 204 222 194" />
      <Thread d="M372 176C388 172 402 172 416 178" />

      {/* The secure connection */}
      <g>
        {R(150, 8, 250, 46, 23, "#b5cdf3")}
        {R(150, 0, 250, 46, 23, "#ffffff")}
        <circle cx="174" cy="23" r="13" fill="url(#art-green)" />
        <rect x="168" y="22" width="12" height="9" rx="2.5" fill="#ffffff" />
        <path d="M170.5 22v-3a3.5 3.5 0 0 1 7 0v3" stroke="#ffffff" strokeWidth="2.2" fill="none" />
        {R(196, 18, 54, 10, 5, "#2fd46c")}
        {R(256, 18, 110, 10, 5, "#2a3457")}
      </g>

      {/* The card, the gateway and what the store keeps */}
      <g transform="translate(-4 150) scale(1.12)">
        <BankCard x={0} y={0} rot={-10} />
      </g>
      <Shield x={214} y={78} s={1.3} />
      <Card x={192} y={300} w={192} h={64}>
        {[0, 1, 2].map((g) => (
          <g key={g}>
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={16 + g * 34 + k * 6.5} cy={22} r={2.6} fill="#c9dcfb" />
            ))}
          </g>
        ))}
        {R(118, 15, 44, 14, 7, "#2a3457")}
      </Card>

      {/* The bank asks to confirm */}
      <Phone x={414} y={98} w={128} h={250}>
        {R(10, 26, 30, 30, 9, "url(#art-navy)")}
        <path d="M17 38l8-5 8 5zM18 50h14M20.5 40v7M25 40v7M29.5 40v7" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {R(48, 32, 52, 8, 4, "#2a3457")}
        {R(48, 45, 36, 6, 3, "#c9dcfb")}
        {R(10, 74, 92, 7, 3.5, "#c9dcfb")}
        {R(10, 87, 70, 7, 3.5, "#c9dcfb")}
        {R(10, 106, 74, 16, 8, "#2a3457")}
        {R(10, 140, 92, 28, 14, "url(#art-navy)")}
        {R(34, 150, 44, 8, 4, "#ffffff")}
        <circle cx="56" cy="198" r="16" fill="url(#art-green)" />
        <path d="M48 198l5.5 5.5 10.5-11.5" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Phone>
    </svg>
  );
}
