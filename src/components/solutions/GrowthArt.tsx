import { ArtDefs, Floor } from "./artKit";
import { Badge } from "./customKit";
import { R } from "./deviceArt";
import { Card, CartMail, Coupon, SalesChart, ShoeShot } from "./storeKit";

/**
 * "Y que vuelvan a comprar" (/solutions/ecommerce, Ian 2026-11-26): the
 * panel's sales going up, a coupon, the reminder of a cart left half way, a
 * customer's account with what they bought before, and the arrows of coming
 * back.
 *
 * Same toy plastic as the other Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the scene's. */
const VIEW = "10 14 522 400";

export function GrowthArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="La gráfica de ventas de una tienda en línea subiendo; un cupón de descuento, el correo que recuerda un carrito a medias, la cuenta de un cliente con sus compras anteriores y dos flechas que dan la vuelta: clientes que regresan"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.3))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={290} cy={404} rx={250} ry={13} />

      {/* The panel */}
      <SalesChart x={168} y={34} w={304} h={196} />
      <Badge x={478} y={46} r={32} kind="refresh" />

      {/* What brings them back */}
      <Coupon x={14} y={92} rot={-12} />
      <CartMail x={28} y={262} rot={-6} />

      {/* A customer's account, with what they bought */}
      <Card x={292} y={222} w={240} h={164}>
        <circle cx="26" cy="26" r="15" fill="url(#art-sky)" />
        <circle cx="26" cy="22" r="5.5" fill="#8fb2ea" />
        <path d="M16 36a10 9 0 0 1 20 0" fill="#8fb2ea" />
        {R(50, 16, 80, 9, 4.5, "#2a3457")}
        {R(50, 31, 52, 7, 3.5, "#c9dcfb")}
        {[0, 1].map((i) => (
          <g key={i}>
            <ShoeShot x={14} y={56 + i * 42} w={46} h={34} r={9} tone={i ? "azure" : "navy"} bg={i ? "#fff1e6" : "#eef3ff"} />
            {R(70, 63 + i * 42, 66, 8, 4, "#2a3457")}
            {R(70, 77 + i * 42, 42, 6, 3, "#c9dcfb")}
            {R(152, 64 + i * 42, 50, 20, 10, i ? "#eef3ff" : "url(#art-azure)")}
          </g>
        ))}
      </Card>
    </svg>
  );
}
