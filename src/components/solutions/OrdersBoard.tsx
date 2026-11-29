"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";
import { Item, ShopIcon } from "./shopKit";

type State = "Pagado" | "Preparando" | "En camino" | "Entregado";
const PILL: Record<State, string> = {
  Pagado: "bg-brand-50 text-brand-600",
  Preparando: "bg-ink-100 text-ink-700",
  "En camino": "bg-brand-500 text-white",
  Entregado: "bg-ok-50 text-ok-600",
};
const OLDER: { id: string; who: string; total: string; state: State }[] = [
  { id: "#1043", who: "Luis Ortega", total: "$890", state: "Preparando" },
  { id: "#1042", who: "Marta Gil", total: "$390", state: "En camino" },
  { id: "#1041", who: "Pablo Ruiz", total: "$1,150", state: "Entregado" },
];
const GUIDE = "7741 0923 5518";

type S = {
  arrived: boolean;
  state: State;
  packed: boolean;
  typed: number;
  sent: boolean;
  press: "pack" | "send" | null;
};
/** First paint, no JS and reduced motion: on its way, and the customer told. */
const END: S = {
  arrived: true,
  state: "En camino",
  packed: true,
  typed: GUIDE.length,
  sent: true,
  press: null,
};

function Pill({ state }: { state: State }) {
  return (
    <span key={state} className={`ai-swap shrink-0 rounded-full px-[0.55em] py-[0.12em] text-[0.62em] font-semibold ${PILL[state]}`}>
      {state}
    </span>
  );
}

/**
 * "Cada pedido, de principio a fin" (/solutions/ecommerce, Ian 2026-11-26):
 * a made-up store's orders panel. A paid order comes in, the owner packs it,
 * types its shipping guide and sends it: the order goes out and the customer
 * gets the tracking number by WhatsApp.
 *
 * React state + CSS, everything in em.
 */
export function OrdersBoard() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({
        arrived: false,
        state: "Pagado",
        packed: false,
        typed: 0,
        sent: false,
        press: null,
      });
      await wait(1200);
      up({ arrived: true });
      await wait(1900);
      up({ press: "pack" });
      await wait(320);
      up({ press: null, packed: true, state: "Preparando" });
      await wait(1400);
      for (let i = 1; i <= GUIDE.length; i++) {
        up({ typed: i });
        await wait(GUIDE[i - 1] === " " ? 30 : 70);
      }
      await wait(500);
      up({ press: "send" });
      await wait(320);
      up({ press: null, state: "En camino" });
      await wait(800);
      up({ sent: true });
      await wait(4200);
    }
  });

  const typing = s.packed && s.typed < GUIDE.length;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="relative flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="kora.mx/panel/pedidos" />

        <div className="grid h-[21em] grid-cols-[minmax(0,15fr)_minmax(0,23fr)] gap-[1.2em] px-[1.3em] pt-[1em]">
          {/* The orders */}
          <div className="min-w-0">
            <span className="block text-[1.05em] font-semibold tracking-[-0.01em] text-ink-900">Pedidos</span>
            <ul className="mt-[0.6em] space-y-[0.4em]">
              {s.arrived && (
                <li data-on="" className="ec-row ap-entry rounded-[0.65em] px-[0.6em] py-[0.45em]">
                  <span className="flex items-center gap-[0.4em]">
                    <span className="flex-1 text-[0.76em] font-semibold text-ink-900">#1044</span>
                    <Pill state={s.state} />
                  </span>
                  <span className="mt-[0.1em] flex text-[0.66em] text-ink-500">
                    <span className="flex-1 truncate">Ana López</span>
                    <span className="tabular-nums">$1,419</span>
                  </span>
                </li>
              )}
              {OLDER.map((o) => (
                <li key={o.id} className="ec-row rounded-[0.65em] px-[0.6em] py-[0.45em]">
                  <span className="flex items-center gap-[0.4em]">
                    <span className="flex-1 text-[0.76em] font-medium text-ink-900">{o.id}</span>
                    <Pill state={o.state} />
                  </span>
                  <span className="mt-[0.1em] flex text-[0.66em] text-ink-500">
                    <span className="flex-1 truncate">{o.who}</span>
                    <span className="tabular-nums">{o.total}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The new one, open */}
          {s.arrived ? (
            <div key="open" className="ai-swap min-w-0">
              <span className="flex items-center gap-[0.5em]">
                <span className="flex-1 text-[1.05em] font-semibold tracking-[-0.01em] text-ink-900">#1044 · Ana López</span>
                <Pill state={s.state} />
              </span>

              <span className="mt-[0.7em] flex items-center gap-[0.6em]">
                <Item kind="sneaker" shade="negro" className="h-[2.6em] w-[3.2em] shrink-0 rounded-[0.5em]" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.78em] font-medium text-ink-900">Tenis Nube</span>
                  <span className="block text-[0.68em] text-ink-500">26 · Negro · 1 pieza</span>
                </span>
              </span>

              <span className="mt-[0.7em] flex gap-[0.5em] text-[0.72em] leading-[1.4] text-ink-700">
                <ShopIcon icon="home" className="mt-[0.15em] h-[1.1em] w-[1.1em] shrink-0 text-ink-400" />
                <span>
                  Av. Constitución 410, Centro
                  <br />
                  Monterrey, N.L. · CP 64000
                </span>
              </span>

              <span data-press={s.press === "pack" ? "" : undefined} className="ap-tap mt-[0.8em] flex items-center gap-[0.5em] text-[0.76em] text-ink-900">
                <span
                  className={`grid h-[1.3em] w-[1.3em] place-items-center rounded-[0.35em] transition-colors duration-300 ${s.packed ? "bg-ok-600 text-white" : "ring-1 ring-ink-300"}`}
                >
                  {s.packed && <Tick className="ai-tick h-[0.9em] w-[0.9em]" />}
                </span>
                Empacado
              </span>

              <span className="mt-[0.7em] block text-[0.68em] font-medium text-ink-500">Guía de envío</span>
              <span className="mt-[0.2em] flex gap-[0.4em]">
                <span data-on={typing ? "" : undefined} className="ec-row flex h-[2em] min-w-0 flex-1 items-center gap-[0.45em] rounded-[0.5em] px-[0.55em]">
                  <ShopIcon icon="truck" className="h-[1em] w-[1em] shrink-0 text-ink-400" />
                  <span className="truncate font-mono text-[0.72em] tabular-nums text-ink-900">{GUIDE.slice(0, s.typed)}</span>
                </span>
                <span
                  data-press={s.press === "send" ? "" : undefined}
                  className={`ap-tap grid place-items-center rounded-full px-[0.9em] text-[0.74em] font-semibold transition-colors duration-300 ${s.state === "En camino" ? "bg-ok-50 text-ok-600" : "bg-brand-500 text-white"}`}
                >
                  {s.state === "En camino" ? "Enviado" : "Enviar"}
                </span>
              </span>
            </div>
          ) : (
            <div className="grid place-items-center text-center text-[0.8em] text-ink-400">Esperando pedidos…</div>
          )}
        </div>

        {/* What the customer gets */}
        <div data-on={s.sent ? "" : undefined} className="ap-push absolute bottom-[1.1em] right-[1.1em] w-[21em] max-w-[60%]">
          <span className="flex gap-[0.6em] rounded-[1em] bg-white p-[0.7em] shadow-window">
            <span className="h-[2em] w-[2em] shrink-0">
              <WhatsAppIcon className="h-full w-full" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex text-[0.68em] text-ink-400">
                <span className="flex-1">WhatsApp · a Ana</span>ahora
              </span>
              <span className="block text-[0.76em] leading-[1.35] text-ink-900">Tu pedido #1044 de Kora va en camino. Guía: {GUIDE}</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
