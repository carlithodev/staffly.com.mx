"use client";

import { useState } from "react";
import { SYNC_EVENTS } from "@/lib/erpCrm";
import { useScene } from "@/lib/useScene";
import { WindowBar } from "./sceneKit";

/** What each side shows before the first event and after each one. */
const STATES = [
  { stock: 12, due: "$0", dueNote: "Al día", po: "En camino", stage: "Seguimiento", log: ["Cotización enviada", "Primer contacto · WhatsApp"] },
  { stock: 9, due: "$2,670", dueNote: "V-3052", po: "En camino", stage: "Venta", log: ["Venta cerrada · 3 pares", "Cotización enviada"] },
  { stock: 9, due: "$0", dueNote: "Cobrado", po: "En camino", stage: "Venta", log: ["Pagó V-3052", "Venta cerrada · 3 pares"] },
  { stock: 29, due: "$0", dueNote: "Cobrado", po: "Recibida", stage: "Venta", log: ["Pagó V-3052", "Venta cerrada · 3 pares"] },
];

/** Which rows each event changes, on each side. */
const TOUCHES: { erp: ("stock" | "po" | "due")[]; crm: boolean }[] = [
  { erp: ["stock", "due"], crm: true },
  { erp: ["due"], crm: true },
  { erp: ["stock", "po"], crm: false },
];

/** 0 the event shows · 1 leaves its side · 2 the database · 3 the other side changes · 4 rest. */
const HOLD = [700, 650, 650, 700, 2300];

function DbIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 48 56" className="h-full w-full" aria-hidden="true">
      <path d="M4 10v34c0 5 9 9 20 9s20-4 20-9V10z" className={on ? "fill-brand-500" : "fill-brand-400"} style={{ transition: "fill .3s" }} />
      <path d="M4 22c0 5 9 9 20 9s20-4 20-9M4 33c0 5 9 9 20 9s20-4 20-9" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" fill="none" />
      <ellipse cx="24" cy="10" rx="20" ry="8" className="fill-brand-200" />
    </svg>
  );
}

function Row({ label, detail, value, on }: { label: string; detail: string; value: string; on: boolean }) {
  return (
    <div data-on={on ? "" : undefined} className="ec-row flex items-center gap-[0.8em] rounded-[0.9em] px-[0.9em] py-[0.75em]">
      <span className="min-w-0 flex-1">
        <span className="block text-[1.08em] font-semibold leading-[1.25] text-ink-900">{label}</span>
        <span className="block truncate text-[0.95em] leading-[1.3] text-ink-500">{detail}</span>
      </span>
      <span key={value} className="ai-swap whitespace-nowrap text-[1.2em] font-semibold tabular-nums text-ink-900">
        {value}
      </span>
    </div>
  );
}

/**
 * Intro of /solutions/erp-crm (Ian, 2026-11-26): the ERP and the CRM in one
 * web system, writing in the same database. Something happens on one side,
 * goes through the database and the other side changes on its own.
 *
 * React state + CSS, everything in em. Narrow, the sides stack. First paint,
 * no JS and reduced motion = after the last event.
 */
export function ErpCrmCanvas() {
  const [{ e, phase }, setS] = useState({ e: SYNC_EVENTS.length - 1, phase: HOLD.length - 1 });

  const ref = useScene(async (wait) => {
    await wait(1600);
    for (let i = 0; ; i++) {
      const next = i % SYNC_EVENTS.length;
      for (let p = 0; p < HOLD.length; p++) {
        setS({ e: next, phase: p });
        await wait(HOLD[p]);
      }
    }
  });

  const ev = SYNC_EVENTS[e];
  const fromCrm = ev.from === "crm";
  const done = phase >= 3;
  const s = STATES[done ? e + 1 : e];
  const erpLit = (k: "stock" | "po" | "due") => TOUCHES[e].erp.includes(k) && (fromCrm ? phase === 3 || phase === 4 : phase >= 1 && phase <= 2);
  const crmLit = TOUCHES[e].crm && (fromCrm ? phase >= 1 && phase <= 2 : false);
  const lineL = fromCrm ? phase >= 3 : phase >= 1 && phase <= 2;
  const lineR = fromCrm ? phase >= 1 && phase <= 2 : false;

  const pane = "flex min-w-0 flex-1 flex-col gap-[0.55em] rounded-[1.2em] bg-surface p-[0.9em]";
  const tag = "px-[0.4em] text-[0.88em] font-semibold uppercase tracking-[0.1em]";

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(46rem,calc((100svh-var(--header-h))*1.45))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.2em] bg-surface-raised text-[calc(100cqw/38)] shadow-window @min-[30rem]:text-[calc(100cqw/62)]">
        <WindowBar url="tunegocio.mx/sistema" />
        <div className="flex h-[3.6em] items-center justify-center border-b border-ink-100">
          <span key={`${e}-${phase < 1}`} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.45em] text-[1.02em] font-medium text-white">
            <span className="h-[0.55em] w-[0.55em] rounded-full bg-[#58e0a6]" />
            {ev.toast}
          </span>
        </div>

        <div className="flex flex-col items-stretch gap-[0.8em] p-[1.2em] @min-[30rem]:flex-row @min-[30rem]:items-center @min-[30rem]:gap-0">
          <div className={pane}>
            <span className={`${tag} text-brand-500`}>ERP</span>
            <Row label="Inventario" detail="Tenis negro · 27" value={`${s.stock} pares`} on={erpLit("stock")} />
            <Row label="Compras" detail="OC-118 · 20 pares" value={s.po} on={erpLit("po")} />
            <Row label="Por cobrar" detail={s.dueNote} value={s.due} on={erpLit("due")} />
          </div>

          {/* The database in the middle, and the two lines to it. */}
          <div className="flex shrink-0 items-center justify-center gap-[0.4em] @min-[30rem]:w-[13em]">
            <span data-on={lineL ? "" : undefined} className="ec-line hidden h-[0.3em] flex-1 rounded-full @min-[30rem]:block" />
            <span className="flex flex-col items-center gap-[0.3em]">
              <span className="h-[3.6em] w-[3.1em]">
                <DbIcon on={phase === 2} />
              </span>
              <span className="whitespace-nowrap text-[0.9em] font-medium text-ink-500">Una base de datos</span>
            </span>
            <span data-on={lineR ? "" : undefined} className="ec-line hidden h-[0.3em] flex-1 rounded-full @min-[30rem]:block" />
          </div>

          <div className={pane}>
            <span className={`${tag} text-ink-900`}>CRM</span>
            <div data-on={crmLit ? "" : undefined} className="ec-row rounded-[0.9em] px-[0.9em] py-[0.8em]">
              <div className="flex items-center gap-[0.7em]">
                <span className="grid h-[2.4em] w-[2.4em] shrink-0 place-items-center rounded-full bg-brand-500 text-[0.95em] font-semibold text-white">LM</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[1.08em] font-semibold leading-[1.25] text-ink-900">Laura M.</span>
                  <span className="block text-[0.95em] text-ink-500">Cliente desde 2024</span>
                </span>
                <span key={s.stage} className={`ai-swap rounded-full px-[0.7em] py-[0.2em] text-[0.9em] font-medium ${s.stage === "Venta" ? "bg-ok-50 text-ok-600" : "bg-brand-50 text-brand-600"}`}>
                  {s.stage}
                </span>
              </div>
              <ul className="mt-[0.8em] space-y-[0.35em]">
                {s.log.map((l, i) => (
                  <li key={l} className={`flex items-center gap-[0.55em] text-[0.98em] ${i ? "text-ink-500" : "text-ink-800"} ${i === 0 && l !== STATES[0].log[0] ? "ap-entry" : ""}`}>
                    <span className={`h-[0.45em] w-[0.45em] rounded-full ${i ? "bg-ink-200" : "bg-brand-500"}`} />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
