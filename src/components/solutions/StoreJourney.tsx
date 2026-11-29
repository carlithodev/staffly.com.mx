"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Tick, WindowBar } from "./sceneKit";
import { Item, type ItemKind, type Shade, ShopIcon } from "./shopKit";

type Product = { name: string; price: string; kind: ItemKind; shade: Shade };
const PRODUCTS: Product[] = [
  { name: "Tenis Nube", price: "$1,290", kind: "sneaker", shade: "negro" },
  { name: "Sudadera Bruma", price: "$890", kind: "hoodie", shade: "arena" },
  { name: "Gorra Ruta", price: "$390", kind: "cap", shade: "azul" },
  { name: "Mochila Cima", price: "$1,150", kind: "bag", shade: "coral" },
];
const COLORS: Shade[] = ["blanco", "negro", "azul"];
const SIZES = ["24", "25", "26", "27", "28"];
const CARD = "4242 4242 4242 4242";
const STEPS = ["Ve tu catálogo", "Elige talla y color", "Lo agrega al carrito", "Paga con tarjeta", "Te llega el pedido"];
/** The owner's orders of the day, before this one. */
const TODAY = [
  { id: "#1041", name: "Sudadera Bruma", total: "$890", state: "Preparando" },
  { id: "#1040", name: "Gorra Ruta", total: "$390", state: "En camino" },
  { id: "#1039", name: "Mochila Cima", total: "$1,150", state: "Entregado" },
  { id: "#1038", name: "Tenis Nube", total: "$1,290", state: "Entregado" },
];

type Press = "item" | "color" | "size" | "add" | "pay" | "buy" | null;
type S = {
  step: number;
  color: number;
  size: number;
  typed: number;
  busy: boolean;
  press: Press;
};
/** First paint, no JS and reduced motion: the order paid and in the owner's phone. */
const END: S = {
  step: 4,
  color: 1,
  size: 2,
  typed: CARD.length,
  busy: false,
  press: null,
};

/** The card number as it's typed, every digit but the last four hidden once it's done. */
function cardText(n: number) {
  const s = CARD.slice(0, n);
  return n === CARD.length ? "•••• •••• •••• 4242" : s;
}

function Price({ children }: { children: string }) {
  return <span className="font-semibold tabular-nums text-ink-900">{children}</span>;
}

/** What reaches the owner: a new order. */
function NewOrder({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-[0.6em] rounded-[1em] bg-white/95 p-[0.7em] shadow-window">
      <span className="grid h-[2.1em] w-[2.1em] shrink-0 place-items-center rounded-[0.6em] bg-ok-600 text-white">
        <ShopIcon icon="cart" className="h-[1.15em] w-[1.15em]" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex text-[0.72em] text-ink-400">
          <span className="flex-1">Kora · tu tienda</span>ahora
        </span>
        <span className="block text-[0.86em] font-semibold leading-[1.25] text-ink-900">Nuevo pedido #1042 · $1,419</span>
        {!compact && <span className="block text-[0.78em] leading-[1.3] text-ink-500">Tenis Nube · 26 · Negro · pagado</span>}
      </span>
    </span>
  );
}

/**
 * Intro of /solutions/ecommerce (Ian, 2026-11-26): a whole sale. Someone
 * looks through a made-up store, picks a size and colour, adds it to the cart
 * and pays by card; the owner gets the order in the store's app.
 *
 * React state + CSS, everything in em. Narrow, the order lands inside the
 * browser instead of on the owner's phone.
 */
export function StoreJourney() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const tap = async (press: Press, then: Partial<S>, hold: number) => {
      up({ press });
      await wait(320);
      up({ press: null, ...then });
      await wait(hold);
    };
    await wait(1400);
    for (;;) {
      setS({ step: 0, color: 0, size: -1, typed: 0, busy: false, press: null });
      await wait(1800);
      await tap("item", { step: 1 }, 900);
      await tap("color", { color: 1 }, 600);
      await tap("size", { size: 2 }, 700);
      await tap("add", { step: 2 }, 1900);
      await tap("pay", { step: 3 }, 500);
      for (let i = 1; i <= CARD.length; i++) {
        up({ typed: i });
        await wait(i % 5 === 0 ? 30 : 60);
      }
      await wait(500);
      await tap("buy", { busy: true }, 1100);
      up({ busy: false, step: 4 });
      await wait(4200);
    }
  });

  const shoe = PRODUCTS[0];
  const view = ["catalog", "product", "product", "checkout", "done"][s.step];
  const url = ["kora.mx", "kora.mx/tenis-nube", "kora.mx/tenis-nube", "kora.mx/pago", "kora.mx/gracias"][s.step];

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(48rem,calc((100svh-var(--header-h))*1.55))] select-none">
      <div className="relative text-[calc(100cqw/38)] @min-[30rem]:text-[calc(100cqw/62)]">
        {/* Where we are in the sale */}
        <div className="mb-[1.2em] flex justify-center">
          <span key={s.step} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.45em] text-[1.02em] font-medium text-white">
            <span className="font-mono text-[0.85em] tabular-nums text-white/55">0{s.step + 1}</span>
            {STEPS[s.step]}
          </span>
        </div>

        <div className="flex items-end gap-[1.5em]">
          {/* The customer's browser */}
          <div className="relative flex h-[24em] min-w-0 flex-1 flex-col overflow-hidden rounded-[1.2em] bg-surface-raised shadow-window @min-[30rem]:h-[27em]">
            <WindowBar url={url} />

            {/* The store's own header */}
            <div className="flex items-center gap-[0.7em] px-[1.4em] pt-[0.9em]">
              <span className="text-[1.05em] font-bold tracking-[-0.03em] text-ink-900">kora</span>
              <span className="hidden flex-1 gap-[1.1em] pl-[0.8em] text-[0.78em] text-ink-500 @min-[30rem]:flex">
                <span>Tenis</span>
                <span>Ropa</span>
                <span>Accesorios</span>
              </span>
              <span className="flex-1 @min-[30rem]:hidden" />
              <ShopIcon icon="search" className="h-[1.2em] w-[1.2em] text-ink-500" />
              <span className="relative text-ink-900">
                <ShopIcon icon="cart" className="h-[1.35em] w-[1.35em]" />
                {s.step >= 2 && (
                  <span className="ai-tick absolute -right-[0.55em] -top-[0.45em] grid h-[1.15em] w-[1.15em] place-items-center rounded-full bg-brand-500 text-[0.66em] font-bold text-white">
                    1
                  </span>
                )}
              </span>
            </div>

            <div key={view} className="ai-swap relative min-h-0 flex-1 px-[1.4em] pt-[1em]">
              {view === "catalog" && (
                <>
                  <span className="block rounded-[0.6em] bg-brand-50 py-[0.4em] text-center text-[0.74em] font-medium text-brand-600">Envío gratis en compras desde $999</span>
                  <span className="mt-[0.8em] block text-[1.3em] font-semibold tracking-[-0.01em] text-ink-900">Lo nuevo</span>
                  <div className="mt-[0.6em] grid grid-cols-3 gap-[0.8em] @min-[30rem]:grid-cols-4">
                    {PRODUCTS.map((p, i) => (
                      <span
                        key={p.name}
                        data-press={i === 0 && s.press === "item" ? "" : undefined}
                        className={`ap-tap ap-entry block ${i > 2 ? "hidden @min-[30rem]:block" : ""}`}
                        style={{ animationDelay: `${i * 80}ms` }}
                      >
                        <Item kind={p.kind} shade={p.shade} className="aspect-[5/4] rounded-[0.8em] @min-[30rem]:aspect-square" />
                        <span className="mt-[0.35em] block truncate text-[0.8em] font-medium text-ink-900">{p.name}</span>
                        <span className="block text-[0.76em] text-ink-500">{p.price}</span>
                      </span>
                    ))}
                  </div>
                </>
              )}

              {view === "product" && (
                <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[1.3em]">
                  <Item kind="sneaker" shade={COLORS[s.color]} className="aspect-[5/4] self-start rounded-[1em]" />
                  <div>
                    <span className="block text-[1.4em] font-semibold leading-[1.1] tracking-[-0.02em] text-ink-900">{shoe.name}</span>
                    <span className="mt-[0.2em] block text-[1em]">
                      <Price>{shoe.price}</Price>
                    </span>
                    <span className="mt-[0.7em] block text-[0.72em] font-medium text-ink-500">Color</span>
                    <span className="mt-[0.3em] flex gap-[0.5em]">
                      {COLORS.map((c, i) => (
                        <span
                          key={c}
                          data-press={i === 1 && s.press === "color" ? "" : undefined}
                          className={`ap-tap h-[1.6em] w-[1.6em] rounded-full ring-offset-2 transition-shadow ${s.color === i ? "ring-2 ring-brand-500" : "ring-1 ring-ink-200"}`}
                          style={{
                            backgroundColor: ["#f6f8fc", "#2a3457", "#0f74fd"][i],
                          }}
                        />
                      ))}
                    </span>
                    <span className="mt-[0.7em] block text-[0.72em] font-medium text-ink-500">Talla</span>
                    <span className="mt-[0.3em] flex flex-wrap gap-[0.35em]">
                      {SIZES.map((z, i) => (
                        <span
                          key={z}
                          data-press={i === 2 && s.press === "size" ? "" : undefined}
                          className={`ap-tap grid h-[1.9em] w-[2.3em] place-items-center rounded-[0.5em] text-[0.78em] font-medium ${s.size === i ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-700"}`}
                        >
                          {z}
                        </span>
                      ))}
                    </span>
                    <span
                      data-press={s.press === "add" ? "" : undefined}
                      className="ap-tap mt-[0.9em] block rounded-full bg-brand-500 py-[0.5em] text-center text-[0.84em] font-semibold text-white"
                    >
                      Agregar al carrito
                    </span>
                  </div>
                </div>
              )}

              {view === "checkout" && (
                <div className="space-y-[0.7em]">
                  <span className="block text-[1.3em] font-semibold tracking-[-0.01em] text-ink-900">Pago</span>
                  <span className="flex items-center gap-[0.6em] text-[0.8em] text-ink-700">
                    <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full bg-ok-50 text-ok-600">
                      <Tick className="h-[0.95em] w-[0.95em]" />
                    </span>
                    <span className="min-w-0 flex-1 truncate">Envío a Ana López · Monterrey, N.L. · CP 64000</span>
                  </span>
                  <span className="flex items-center gap-[0.6em]">
                    <Item kind="sneaker" shade="negro" className="h-[2.6em] w-[3.2em] shrink-0 rounded-[0.5em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8em] font-medium text-ink-900">Tenis Nube · 26 · Negro</span>
                      <span className="block text-[0.7em] text-ink-500">$1,290 + envío $129</span>
                    </span>
                    <span className="text-[0.9em]">
                      <Price>$1,419</Price>
                    </span>
                  </span>
                  <span className="block">
                    <span className="block text-[0.72em] font-medium text-ink-500">Tarjeta</span>
                    <span data-on={s.typed < CARD.length ? "" : undefined} className="ec-row mt-[0.2em] flex h-[2.2em] items-center gap-[0.6em] rounded-[0.55em] px-[0.7em]">
                      <ShopIcon icon="card" className="h-[1.1em] w-[1.1em] shrink-0 text-ink-400" />
                      <span className="flex-1 font-mono text-[0.86em] tabular-nums text-ink-900">{cardText(s.typed)}</span>
                      <span className="text-[0.72em] text-ink-400">12/29</span>
                    </span>
                  </span>
                  <span
                    data-press={s.press === "buy" ? "" : undefined}
                    className="ap-tap flex items-center justify-center gap-[0.5em] rounded-full bg-brand-500 py-[0.55em] text-[0.86em] font-semibold text-white"
                  >
                    {s.busy ? (
                      "Procesando con tu banco…"
                    ) : (
                      <>
                        <ShopIcon icon="lock" className="h-[1em] w-[1em]" />
                        Pagar $1,419
                      </>
                    )}
                  </span>
                  <span className="block text-center text-[0.68em] text-ink-400">La tarjeta la cobra la pasarela de pago: la tienda no la guarda.</span>
                </div>
              )}

              {view === "done" && (
                <>
                  <span className="mt-[0.4em] flex flex-col items-center rounded-[1em] bg-ok-50 px-[1.2em] py-[1.4em] text-center">
                    <span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-ok-600 text-white">
                      <Tick className="h-[1.4em] w-[1.4em]" />
                    </span>
                    <span className="mt-[0.7em] text-[1.1em] font-semibold text-ink-900">¡Gracias, Ana!</span>
                    <span className="text-[0.86em] text-ink-500">Tu pedido #1042 está pagado. Te avisamos cuando salga.</span>
                  </span>
                  <span className="mt-[1em] hidden items-center gap-[0.6em] @min-[30rem]:flex">
                    <Item kind="sneaker" shade="negro" className="h-[2.6em] w-[3.2em] shrink-0 rounded-[0.5em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8em] font-medium text-ink-900">Tenis Nube · 26 · Negro</span>
                      <span className="block truncate text-[0.7em] text-ink-500">Envío a Monterrey, N.L.</span>
                    </span>
                    <span className="text-[0.9em]">
                      <Price>$1,419</Price>
                    </span>
                  </span>
                </>
              )}

              {/* The cart, sliding in over the product */}
              {view === "product" && (
                <div
                  data-on={s.step === 2 ? "" : undefined}
                  className="ap-push absolute inset-y-0 right-0 w-[19em] max-w-[78%] rounded-tl-[1em] bg-white px-[1.1em] pt-[0.9em] shadow-window"
                >
                  <span className="block text-[1em] font-semibold text-ink-900">Tu carrito</span>
                  <span className="mt-[0.6em] flex items-center gap-[0.6em]">
                    <Item kind="sneaker" shade="negro" className="h-[2.9em] w-[3.6em] shrink-0 rounded-[0.5em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.8em] font-medium text-ink-900">Tenis Nube</span>
                      <span className="block text-[0.7em] text-ink-500">26 · Negro · 1 pieza</span>
                    </span>
                    <span className="text-[0.78em]">
                      <Price>$1,290</Price>
                    </span>
                  </span>
                  <span className="mt-[0.8em] block space-y-[0.25em] text-[0.76em] text-ink-500">
                    <span className="flex">
                      <span className="flex-1">Envío (CP 64000)</span>
                      <span className="tabular-nums">$129</span>
                    </span>
                    <span className="flex text-[1.08em]">
                      <span className="flex-1 font-semibold text-ink-900">Total</span>
                      <Price>$1,419</Price>
                    </span>
                  </span>
                  <span
                    data-press={s.press === "pay" ? "" : undefined}
                    className="ap-tap mt-[0.8em] block rounded-full bg-brand-500 py-[0.5em] text-center text-[0.84em] font-semibold text-white"
                  >
                    Pagar
                  </span>
                </div>
              )}
            </div>

            {/* Narrow: the order lands here */}
            <div data-on={s.step === 4 ? "" : undefined} className="ap-push absolute inset-x-[1.2em] bottom-[1.2em] @min-[30rem]:hidden">
              <NewOrder compact />
            </div>
          </div>

          {/* The owner's phone, in the store's app */}
          <PhoneFrame lit={s.step === 4} className="hidden h-[26em] w-[13em] shrink-0 @min-[30rem]:block">
            <div className="flex flex-1 flex-col px-[0.8em] pt-[0.7em]">
              <span className="block text-[0.72em] text-ink-400">Kora · Pedidos</span>
              <span className="flex items-baseline gap-[0.35em]">
                <span key={s.step === 4 ? 8 : 7} className="ai-swap text-[2em] font-semibold tabular-nums tracking-[-0.02em] text-ink-900">
                  {s.step === 4 ? 8 : 7}
                </span>
                <span className="text-[0.76em] text-ink-500">hoy</span>
              </span>
              <ul className="mt-[0.5em] space-y-[0.4em]">
                {s.step === 4 && (
                  <li data-on="" className="ec-row ap-entry rounded-[0.6em] px-[0.6em] py-[0.4em]">
                    <span className="flex text-[0.7em] font-semibold text-ink-900">
                      <span className="flex-1">#1042 · Nuevo</span>
                      <span className="tabular-nums">$1,419</span>
                    </span>
                    <span className="block truncate text-[0.64em] text-ink-500">Tenis Nube · 26 · Negro</span>
                  </li>
                )}
                {TODAY.map((o) => (
                  <li key={o.id} className="ec-row rounded-[0.6em] px-[0.6em] py-[0.4em]">
                    <span className="flex text-[0.7em] font-medium text-ink-900">
                      <span className="flex-1">{o.id}</span>
                      <span className="tabular-nums">{o.total}</span>
                    </span>
                    <span className="flex text-[0.64em] text-ink-500">
                      <span className="flex-1 truncate">{o.name}</span>
                      {o.state}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}
