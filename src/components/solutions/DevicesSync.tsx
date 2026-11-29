"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { DesktopBar, PhoneFrame } from "./sceneKit";

type Status = "Nuevo" | "Preparando" | "En camino" | "Entregado";
type Order = { id: string; who: string; st: Status };
type Device = "ios" | "desk" | "android";

/** The orders before the first event and after each one. */
const STATES: Order[][] = [
  [
    { id: "1052", who: "Café Norte", st: "Preparando" },
    { id: "1051", who: "Hotel Mar", st: "En camino" },
    { id: "1050", who: "Ana R.", st: "Entregado" },
  ],
  [
    { id: "1053", who: "Gym Sur", st: "Nuevo" },
    { id: "1052", who: "Café Norte", st: "Preparando" },
    { id: "1051", who: "Hotel Mar", st: "En camino" },
  ],
  [
    { id: "1053", who: "Gym Sur", st: "Nuevo" },
    { id: "1052", who: "Café Norte", st: "En camino" },
    { id: "1051", who: "Hotel Mar", st: "En camino" },
  ],
  [
    { id: "1053", who: "Gym Sur", st: "Nuevo" },
    { id: "1052", who: "Café Norte", st: "Entregado" },
    { id: "1051", who: "Hotel Mar", st: "En camino" },
  ],
];

/** Who does each thing, and what it says. */
const EVENTS: { from: Device; label: string }[] = [
  { from: "ios", label: "Pedido nuevo desde iPhone" },
  { from: "desk", label: "Despachado desde la oficina" },
  { from: "android", label: "Entregado desde Android" },
];

/** 0 rest · 1 it happens on one device · 2 syncing · 3 the others update · 4 rest. */
const HOLD = [500, 1100, 700, 900, 1900];

const PILL: Record<Status, string> = {
  Nuevo: "bg-brand-50 text-brand-600",
  Preparando: "bg-warn-50 text-warn-600",
  "En camino": "bg-ink-100 text-ink-700",
  Entregado: "bg-ok-50 text-ok-600",
};

function Orders({ orders, prev, compact = false }: { orders: Order[]; prev: Order[]; compact?: boolean }) {
  return (
    <ul className={compact ? "px-[0.8em]" : "px-[1.2em]"}>
      {orders.map((o) => {
        const before = prev.find((p) => p.id === o.id);
        const isNew = !before;
        const changed = before && before.st !== o.st;
        return (
          <li key={o.id} className={`flex items-center gap-[0.5em] border-b border-ink-100 ${compact ? "h-[3.3em]" : "h-[2.9em]"} ${isNew ? "ap-entry" : ""}`}>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[1em] font-semibold leading-[1.2] text-ink-900">{o.who}</span>
              <span className="block text-[0.85em] tabular-nums text-ink-400">#{o.id}</span>
            </span>
            <span key={o.st} className={`${changed ? "ai-swap" : ""} whitespace-nowrap rounded-full px-[0.6em] py-[0.15em] text-[0.82em] font-medium ${PILL[o.st]}`}>
              {o.st}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Intro of /solutions/apps (Ian, 2026-11-26): the same app on iPhone, on the
 * office computer and on Android. Something happens on one and the other two
 * follow.
 *
 * React state + CSS, everything in em. Narrow, the computer goes on top and
 * the phones under it. First paint, no JS and reduced motion = after the last
 * event.
 */
export function DevicesSync() {
  const [{ e, phase }, setS] = useState({ e: EVENTS.length - 1, phase: HOLD.length - 1 });

  const ref = useScene(async (wait) => {
    await wait(1500);
    for (let i = 0; ; i++) {
      const next = i % EVENTS.length;
      for (let p = 0; p < HOLD.length; p++) {
        setS({ e: next, phase: p });
        await wait(HOLD[p]);
      }
    }
  });

  const src = EVENTS[e].from;
  const view = (d: Device) => (phase >= (d === src ? 1 : 3) ? STATES[e + 1] : STATES[e]);
  const lit = (d: Device) => (d === src ? phase === 1 || phase === 2 : phase === 3);
  const prevOf = (d: Device) => (view(d) === STATES[e + 1] ? STATES[e] : view(d));

  const phoneScreen = (d: Device) => (
    <>
      <div className="flex items-center px-[0.8em] pb-[0.5em] pt-[0.6em]">
        <span className="flex-1 text-[1.15em] font-semibold text-ink-900">Pedidos</span>
        <span className="grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-brand-500 text-[0.9em] font-semibold text-white">+</span>
      </div>
      <Orders orders={view(d)} prev={prevOf(d)} compact />
      {/* Tab bar */}
      <span className="mt-auto flex justify-around border-t border-ink-100 px-[0.6em] pb-[0.9em] pt-[0.7em]">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-[1.1em] w-[1.1em] rounded-[0.35em] ${i === 0 ? "bg-brand-500" : "bg-ink-200"}`} />
        ))}
      </span>
    </>
  );

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(48rem,calc((100svh-var(--header-h))*1.55))] select-none">
      <div className="relative text-[calc(100cqw/38)] @min-[30rem]:text-[calc(100cqw/62)]">
        {/* What just happened, and where. */}
        <div className="mb-[1.2em] flex justify-center">
          <span key={`${e}-${phase >= 1}`} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.45em] text-[1.02em] font-medium text-white">
            <span className={`h-[0.55em] w-[0.55em] rounded-full ${phase === 2 ? "bg-[#ffd36b]" : "bg-[#58e0a6]"}`} />
            {phase >= 1 && phase <= 3 ? (phase === 2 ? "Sincronizando…" : EVENTS[e].label) : "Todo al día"}
          </span>
        </div>

        <div className="grid grid-cols-2 items-end gap-[1.2em] @min-[30rem]:flex @min-[30rem]:gap-[1.5em]">
          <div className="col-span-2 @min-[30rem]:order-2 @min-[30rem]:flex-1">
            <div data-on={lit("desk") ? "" : undefined} className="ap-phone flex h-[21em] flex-col overflow-hidden rounded-[1em] bg-surface-raised shadow-window">
              <DesktopBar title="Tu sistema · Pedidos" />
              <div className="flex min-h-0 flex-1">
                <aside className="w-[8.5em] shrink-0 space-y-[0.3em] border-r border-ink-100 bg-ink-50/60 p-[0.7em]">
                  {["Pedidos", "Clientes", "Inventario", "Reportes"].map((n, i) => (
                    <span key={n} className={`block rounded-[0.5em] px-[0.6em] py-[0.35em] text-[0.92em] ${i === 0 ? "bg-white font-medium text-ink-900 shadow-card" : "text-ink-500"}`}>
                      {n}
                    </span>
                  ))}
                </aside>
                <div className="min-w-0 flex-1 pt-[0.6em]">
                  <Orders orders={view("desk")} prev={prevOf("desk")} />
                </div>
              </div>
            </div>
          </div>
          <PhoneFrame lit={lit("ios")} className="h-[20.5em] @min-[30rem]:order-1 @min-[30rem]:h-[25em] @min-[30rem]:w-[13.5em] @min-[30rem]:shrink-0">
            {phoneScreen("ios")}
          </PhoneFrame>
          <PhoneFrame android lit={lit("android")} className="h-[20.5em] @min-[30rem]:order-3 @min-[30rem]:h-[25em] @min-[30rem]:w-[13.5em] @min-[30rem]:shrink-0">
            {phoneScreen("android")}
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}
