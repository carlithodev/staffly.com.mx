"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Tick } from "./sceneKit";
import { Item, ShopIcon } from "./shopKit";

const CARD = "4242 4242 4242 4242";
const METHODS = ["Tarjeta", "Transferencia", "Efectivo en tienda"];

type Node = { name: string; icon: "store" | "card" | "bank" };
const NODES: Node[] = [
  { name: "Tu tienda", icon: "store" },
  { name: "Pasarela de pago", icon: "card" },
  { name: "Banco del cliente", icon: "bank" },
];
/** What each one is doing at each phase: [text, technical note]. */
const STATES: [string, string][][] = [
  [
    ["Pedido #1043, esperando pago", ""],
    ["Lista para cobrar", ""],
    ["", ""],
  ],
  [
    ["Envía el cobro", "POST /pagos"],
    ["Recibe la tarjeta, cifrada", "token •••• 4242"],
    ["", ""],
  ],
  [
    ["Envía el cobro", "POST /pagos"],
    ["Pide la autorización", ""],
    ["Pide confirmar la compra", "3-D Secure"],
  ],
  [
    ["Envía el cobro", "POST /pagos"],
    ["Pide la autorización", ""],
    ["Aprobado", "3-D Secure ✓"],
  ],
  [
    ["Envía el cobro", "POST /pagos"],
    ["Cobra $1,419 y avisa", "webhook pago.aprobado"],
    ["Aprobado", "3-D Secure ✓"],
  ],
  [
    ["Pagado: listo para preparar", "Pedido #1043 → Pagado"],
    ["Cobrado", "webhook pago.aprobado"],
    ["Aprobado", "3-D Secure ✓"],
  ],
];
/** Where the request is, at each phase. */
const DOT = [0, 1, 2, 2, 1, 0];
/** Which one is working, at each phase. */
const ACTIVE = [0, 1, 2, 2, 1, 0];

type S = { phase: number; typed: number; press: "pay" | "ok" | null };
/** First paint, no JS and reduced motion: the order paid. */
const END: S = { phase: 5, typed: CARD.length, press: null };

/**
 * "Cobra con tarjeta, sin complicarte" (/solutions/ecommerce, Ian
 * 2026-11-26): someone pays by card in a made-up store and, beside the phone,
 * what happens behind it: the store sends the charge to the payment gateway,
 * the bank asks the customer to confirm in its app (3-D Secure), approves it,
 * and the gateway tells the store, which marks the order as paid by itself.
 *
 * React state + CSS, everything in em.
 */
export function CheckoutPay() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ phase: 0, typed: 0, press: null });
      await wait(1000);
      for (let i = 1; i <= CARD.length; i++) {
        up({ typed: i });
        await wait(i % 5 === 0 ? 30 : 60);
      }
      await wait(500);
      up({ press: "pay" });
      await wait(320);
      up({ press: null, phase: 1 });
      await wait(1500);
      up({ phase: 2 });
      await wait(1700);
      up({ press: "ok" });
      await wait(320);
      up({ press: null, phase: 3 });
      await wait(1100);
      up({ phase: 4 });
      await wait(1500);
      up({ phase: 5 });
      await wait(3800);
    }
  });

  const done = s.typed === CARD.length;
  const card = done ? "•••• •••• •••• 4242" : CARD.slice(0, s.typed);
  const pitch = 7.4;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex items-center gap-[1.4em] text-[calc(100cqw/40)]">
        {/* The customer's phone */}
        <PhoneFrame lit={s.phase === 2} className="h-[25.5em] w-[15.5em] shrink-0">
          <div className="relative flex min-h-0 flex-1 flex-col px-[0.9em] pt-[0.7em]">
            <span className="flex items-center">
              <span className="flex-1 text-[0.92em] font-bold tracking-[-0.03em] text-ink-900">kora</span>
              <ShopIcon icon="lock" className="h-[0.95em] w-[0.95em] text-ok-600" />
              <span className="ml-[0.3em] text-[0.62em] text-ink-400">Pago seguro</span>
            </span>

            {s.phase === 5 ? (
              <span key="ok" className="ai-swap mt-[2.4em] flex flex-col items-center text-center">
                <span className="grid h-[3em] w-[3em] place-items-center rounded-full bg-ok-600 text-white">
                  <Tick className="h-[1.6em] w-[1.6em]" />
                </span>
                <span className="mt-[0.7em] text-[1.1em] font-semibold text-ink-900">¡Pago aprobado!</span>
                <span className="mt-[0.2em] text-[0.76em] leading-[1.35] text-ink-500">Pedido #1043 · $1,419. Te avisamos cuando salga.</span>
              </span>
            ) : (
              <>
                <span className="mt-[0.7em] flex items-center gap-[0.55em]">
                  <Item kind="sneaker" shade="blanco" className="h-[2.6em] w-[3.2em] shrink-0 rounded-[0.5em]" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.76em] font-medium text-ink-900">Tenis Nube · 26</span>
                    <span className="block text-[0.66em] text-ink-500">+ envío $129</span>
                  </span>
                  <span className="text-[0.82em] font-semibold tabular-nums text-ink-900">$1,419</span>
                </span>

                <span className="mt-[0.9em] block text-[0.7em] font-medium text-ink-500">Cómo quieres pagar</span>
                <ul className="mt-[0.35em] space-y-[0.3em]">
                  {METHODS.map((m, i) => (
                    <li
                      key={m}
                      data-on={i === 0 ? "" : undefined}
                      className="ec-row flex items-center gap-[0.5em] rounded-[0.55em] px-[0.6em] py-[0.4em] text-[0.74em] text-ink-900"
                    >
                      <span className={`grid h-[1.1em] w-[1.1em] place-items-center rounded-full ${i === 0 ? "bg-brand-500" : "ring-1 ring-ink-300"}`}>
                        {i === 0 && <span className="h-[0.4em] w-[0.4em] rounded-full bg-white" />}
                      </span>
                      {m}
                    </li>
                  ))}
                </ul>

                <span className="mt-[0.7em] flex h-[2.1em] items-center gap-[0.5em] rounded-[0.55em] bg-ink-50 px-[0.6em]">
                  <ShopIcon icon="card" className="h-[1em] w-[1em] shrink-0 text-ink-400" />
                  <span className="flex-1 font-mono text-[0.72em] tabular-nums text-ink-900">
                    {card}
                    {!done && <span className="ml-[0.05em] inline-block h-[1em] w-[0.1em] translate-y-[0.15em] bg-brand-500" />}
                  </span>
                </span>

                <span
                  data-press={s.press === "pay" ? "" : undefined}
                  className="ap-tap mt-[0.8em] flex items-center justify-center gap-[0.4em] rounded-full bg-brand-500 py-[0.55em] text-[0.8em] font-semibold text-white"
                >
                  {s.phase === 0 ? (
                    <>
                      <ShopIcon icon="lock" className="h-[1em] w-[1em]" />
                      Pagar $1,419
                    </>
                  ) : (
                    "Procesando…"
                  )}
                </span>

                {/* The bank asks the customer to confirm */}
                <div
                  data-on={s.phase === 2 || s.phase === 3 ? "" : undefined}
                  className="ap-push absolute inset-x-0 bottom-0 rounded-t-[1.2em] bg-white px-[0.9em] pb-[1.1em] pt-[0.9em] shadow-window"
                >
                  <span className="flex items-center gap-[0.5em]">
                    <span className="grid h-[2em] w-[2em] place-items-center rounded-[0.55em] bg-ink-900 text-white">
                      <ShopIcon icon="bank" className="h-[1.1em] w-[1.1em]" />
                    </span>
                    <span className="text-[0.86em] font-semibold text-ink-900">Tu banco</span>
                  </span>
                  <span className="mt-[0.6em] block text-[0.76em] leading-[1.4] text-ink-700">¿Confirmas la compra de $1,419 en Kora con tu tarjeta •••• 4242?</span>
                  <span
                    data-press={s.press === "ok" ? "" : undefined}
                    className="ap-tap mt-[0.8em] block rounded-full bg-ink-900 py-[0.5em] text-center text-[0.8em] font-semibold text-white"
                  >
                    {s.phase === 3 ? "Confirmado" : "Confirmar"}
                  </span>
                </div>
              </>
            )}
          </div>
        </PhoneFrame>

        {/* What happens behind it */}
        <div className="min-w-0 flex-1">
          <span className="block text-[0.74em] font-medium text-ink-400">Detrás del botón de pagar</span>
          <div className="relative mt-[0.8em]">
            {/* The line the request travels, and the request */}
            <span className="absolute left-[1.3em] top-[1.3em] w-[0.16em] -translate-x-1/2 rounded-full bg-ink-100" style={{ height: `${pitch * 2}em` }} />
            <span
              className="absolute left-[1.3em] top-[1.3em] h-[0.9em] w-[0.9em] rounded-full bg-brand-500 shadow-[0_0_0_0.3em_var(--color-brand-100)] transition-transform duration-700 ease-in-out"
              style={{
                transform: `translate(-50%, calc(-50% + ${DOT[s.phase] * pitch}em))`,
              }}
            />
            <ul>
              {NODES.map((n, i) => {
                const [text, note] = STATES[s.phase][i];
                const on = ACTIVE[s.phase] === i;
                return (
                  <li key={n.name} className="relative flex gap-[0.8em]" style={{ height: `${pitch}em` }}>
                    <span
                      className={`relative z-10 grid h-[2.6em] w-[2.6em] shrink-0 place-items-center rounded-[0.8em] transition-colors duration-300 ${on ? "bg-brand-500 text-white" : "bg-white text-ink-700 shadow-card"}`}
                    >
                      <ShopIcon icon={n.icon} className="h-[1.3em] w-[1.3em]" />
                    </span>
                    <span className="min-w-0 flex-1 pt-[0.15em]">
                      <span className="block text-[0.86em] font-semibold text-ink-900">{n.name}</span>
                      <span
                        key={text}
                        className={`ai-swap block text-[0.76em] leading-[1.35] ${text === "Aprobado" || text.startsWith("Pagado") ? "font-medium text-ok-600" : "text-ink-500"}`}
                      >
                        {text || "—"}
                      </span>
                      {note && (
                        <span key={note} className="ai-swap mt-[0.25em] inline-block rounded-[0.4em] bg-ink-50 px-[0.45em] py-[0.1em] font-mono text-[0.64em] text-ink-500">
                          {note}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
