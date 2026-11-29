"use client";

import { useState } from "react";
import { ERP_TABS } from "@/lib/erpCrm";
import { useScene } from "@/lib/useScene";
import { Tick } from "./sceneKit";

const PILL = "rounded-full px-[0.65em] py-[0.15em] text-[0.88em] font-medium";

function Ventas({ acted }: { acted: boolean }) {
  const rows = [
    ...(acted ? [{ f: "V-3053", c: "Hotel Mar", t: "$18,400", st: "Nuevo", cls: "bg-brand-50 text-brand-600", n: true }] : []),
    { f: "V-3052", c: "Laura M.", t: "$2,670", st: "Pagado", cls: "bg-ok-50 text-ok-600", n: false },
    { f: "V-3051", c: "Café Norte", t: "$6,200", st: "Por cobrar", cls: "bg-warn-50 text-warn-600", n: false },
    { f: "V-3050", c: "Ana R.", t: "$1,350", st: "Pagado", cls: "bg-ok-50 text-ok-600", n: false },
  ].slice(0, 3);
  return (
    <>
      <p className="text-[1.25em] font-semibold text-ink-900">Pedidos de hoy</p>
      <ul className="mt-[0.8em]">
        {rows.map((r) => (
          <li key={r.f} className={`flex h-[3em] items-center gap-[0.8em] border-b border-ink-100 text-[1.02em] ${r.n ? "ap-entry" : ""}`}>
            <span className="w-[4.4em] tabular-nums text-ink-400">{r.f}</span>
            <span className="min-w-0 flex-1 truncate font-medium text-ink-800">{r.c}</span>
            <span className="tabular-nums font-semibold text-ink-900">{r.t}</span>
            <span className={`${PILL} ${r.cls}`}>{r.st}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Inventario({ acted }: { acted: boolean }) {
  const rows = [
    { p: "Tenis negro · 27", a: "Centro", n: 29 },
    { p: "Botas café · 26", a: "Centro", n: acted ? 2 : 6, low: acted },
    { p: "Sandalia · 24", a: "Norte", n: 14 },
  ];
  return (
    <>
      <div className="flex items-center">
        <p className="flex-1 text-[1.25em] font-semibold text-ink-900">Existencias</p>
        <span className="text-[0.95em] text-ink-400">Kardex al día</span>
      </div>
      <ul className="mt-[0.8em]">
        {rows.map((r) => (
          <li key={r.p} className="flex h-[3em] items-center gap-[0.8em] border-b border-ink-100 text-[1.02em]">
            <span className="min-w-0 flex-1 truncate font-medium text-ink-800">{r.p}</span>
            <span className="w-[4em] text-ink-400">{r.a}</span>
            <span key={r.n} className="ai-swap w-[2.2em] text-right font-semibold tabular-nums text-ink-900">{r.n}</span>
            <span className={`${PILL} w-[4.4em] text-center ${r.low ? "bg-warn-50 text-warn-600" : "bg-ok-50 text-ok-600"}`}>{r.low ? "Bajo" : "Bien"}</span>
          </li>
        ))}
      </ul>
      <p className={`mt-[0.9em] text-[0.98em] text-brand-600 ${acted ? "ap-entry" : "invisible"}`}>Sugerencia: pedir 20 pares de botas café</p>
    </>
  );
}

function Compras({ acted }: { acted: boolean }) {
  const steps = ["Solicitada", "Aprobada", "Recibida"];
  const done = acted ? 3 : 2;
  return (
    <>
      <div className="flex items-center">
        <p className="flex-1 text-[1.25em] font-semibold text-ink-900">OC-118</p>
        <span key={done} className={`ai-swap ${PILL} ${done === 3 ? "bg-ok-50 text-ok-600" : "bg-brand-50 text-brand-600"}`}>{done === 3 ? "Recibida" : "En camino"}</span>
      </div>
      <p className="mt-[0.2em] text-[1em] text-ink-500">Calzado Leo · 20 pares tenis negro</p>
      <ol className="mt-[1.3em] flex items-start">
        {steps.map((st, i) => (
          <li key={st} className="flex flex-1 flex-col items-center gap-[0.45em] text-[0.98em]">
            <span className="flex w-full items-center">
              <span className={`h-[0.22em] flex-1 ${i === 0 ? "opacity-0" : i < done ? "bg-brand-500" : "bg-ink-100"}`} />
              <span className={`grid h-[2em] w-[2em] place-items-center rounded-full ${i < done ? "bg-brand-500 text-white" : "bg-ink-100 text-transparent"}`}>
                <span key={`${st}-${i < done}`} className={i === 2 && acted ? "ai-tick" : ""}>
                  <Tick className="h-[1.1em] w-[1.1em]" />
                </span>
              </span>
              <span className={`h-[0.22em] flex-1 ${i === 2 ? "opacity-0" : i + 1 < done ? "bg-brand-500" : "bg-ink-100"}`} />
            </span>
            <span className={i < done ? "font-medium text-ink-800" : "text-ink-400"}>{st}</span>
          </li>
        ))}
      </ol>
      <p className={`mt-[1em] text-[0.98em] text-brand-600 ${acted ? "ap-entry" : "invisible"}`}>Inventario actualizado: +20 pares</p>
    </>
  );
}

function Finanzas({ acted }: { acted: boolean }) {
  const bars = [40, 62, 48, 70, 58, acted ? 84 : 66];
  return (
    <>
      <div className="grid grid-cols-2 gap-[1em]">
        {[
          { l: "Por cobrar", v: acted ? "$21,630" : "$24,300" },
          { l: "Por pagar", v: "$11,800" },
        ].map((k) => (
          <div key={k.l}>
            <p className="text-[0.95em] text-ink-500">{k.l}</p>
            <p key={k.v} className="ai-swap text-[1.6em] font-semibold tabular-nums tracking-[-0.02em] text-ink-900">{k.v}</p>
          </div>
        ))}
      </div>
      <div className="mt-[0.8em] flex h-[5.6em] items-end gap-[0.6em]">
        {bars.map((h, i) => (
          <span key={i} className={`flex-1 rounded-[0.4em] transition-[height] duration-700 ${i === bars.length - 1 ? "bg-brand-500" : "bg-brand-100"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <p className={`mt-[0.8em] text-[0.98em] text-ok-600 ${acted ? "ap-entry" : "invisible"}`}>Cobro registrado · V-3052 · $2,670</p>
    </>
  );
}

const VIEWS = { Ventas, Inventario, Compras, Finanzas };

/**
 * The ERP's section of /solutions/erp-crm (Ian, 2026-11-26): the system going
 * through its modules, one tab after another, and something happening in each.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced motion
 * = the Ventas tab, with its new order.
 */
export function ErpModules() {
  const [{ tab, acted }, setS] = useState({ tab: 0, acted: true });

  const ref = useScene(async (wait) => {
    await wait(2200);
    for (let i = 1; ; i++) {
      setS({ tab: i % ERP_TABS.length, acted: false });
      await wait(1300);
      setS((x) => ({ ...x, acted: true }));
      await wait(2800);
    }
  });

  const name = ERP_TABS[tab];
  const View = VIEWS[name];

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <div className="flex h-[4.2em] items-center gap-[0.8em] border-b border-ink-100 px-[1.4em]">
          <span className="grid h-[2.2em] w-[2.2em] place-items-center rounded-[0.6em] bg-ink-900 text-[0.95em] font-semibold text-white">T</span>
          <span className="flex-1 text-[1.15em] font-semibold text-ink-900">Tu sistema</span>
          <span className="rounded-full bg-brand-50 px-[0.8em] py-[0.25em] text-[0.92em] font-medium text-brand-600">ERP</span>
        </div>
        <div className="flex gap-[0.4em] border-b border-ink-100 px-[1em] py-[0.7em]">
          {ERP_TABS.map((t, i) => (
            <span key={t} data-on={i === tab ? "" : undefined} className="ec-tab flex-1 rounded-[0.7em] py-[0.5em] text-center text-[1em] font-medium">
              {t}
            </span>
          ))}
        </div>
        <div key={name} className="ai-swap h-[19.5em] px-[1.5em] py-[1.3em]">
          <View acted={acted} />
        </div>
      </div>
    </div>
  );
}
