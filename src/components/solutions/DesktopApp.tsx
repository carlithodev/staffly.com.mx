"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { DesktopBar, Tick } from "./sceneKit";

const FILES = ["ventas_tienda_centro.xlsx", "ventas_tienda_norte.xlsx", "ventas_en_linea.csv", "devoluciones.xlsx", "inventario_cierre.xlsx"];
const BARS = [0.52, 0.74, 0.6, 0.88, 0.7, 0.95];

type Press = "process" | "print" | "update" | null;
type Ver = "current" | "offer" | "updating";
type S = { done: number; cur: number | null; report: boolean; press: Press; toast: boolean; ver: Ver; v: number };

/** First paint: everything processed, the report ready, up to date. */
const END: S = { done: FILES.length, cur: null, report: true, press: null, toast: false, ver: "current", v: 4 };

const S_ = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function SheetIcon() {
  return (
    <svg viewBox="0 0 20 24" className="h-[1.5em] w-[1.25em] shrink-0" aria-hidden="true">
      <path d="M3 1.5h9.5L18 7v14a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 21V3a1.5 1.5 0 0 1 1-1.5z" className="fill-ok-50" />
      <path d="M12.5 1.5V7H18" className="fill-ok-600/30" />
      <path d="M6 12h8M6 15.5h8M6 19h5M10 10.5v10" className="stroke-ok-600" strokeWidth="1.3" />
    </svg>
  );
}

function NoWifi() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.15em] w-[1.15em]" aria-hidden="true">
      <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0" {...S_} opacity="0.45" />
      <circle cx="12" cy="19.4" r="1.3" fill="currentColor" />
      <path d="M4 3.5l16 17" {...S_} />
    </svg>
  );
}

function Printer() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path d="M7 9V3.5h10V9M7 17H4.5A1.5 1.5 0 0 1 3 15.5v-5A1.5 1.5 0 0 1 4.5 9h15a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H17" {...S_} />
      <path d="M7 14h10v6.5H7z" {...S_} />
    </svg>
  );
}

/**
 * "Y también para escritorio" (/solutions/apps, Ian 2026-11-26): a Windows
 * app that takes a folder of the month's files, processes them on the
 * computer itself with no internet, sends the report to the office printer
 * and, when there's a new version, updates itself. The four facts under the
 * text, in that order.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced
 * motion = report ready and up to date.
 */
export function DesktopApp() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      up({ done: 0, cur: null, report: false, toast: false, ver: "current" });
      await wait(1300);
      up({ press: "process" });
      await wait(380);
      up({ press: null });
      for (let i = 0; i < FILES.length; i++) {
        up({ cur: i });
        await wait(620);
        up({ done: i + 1 });
      }
      up({ cur: null, report: true });
      await wait(1500);
      up({ press: "print" });
      await wait(380);
      up({ press: null, toast: true });
      await wait(2300);
      up({ toast: false, ver: "offer" });
      await wait(1500);
      up({ press: "update" });
      await wait(380);
      up({ press: null, ver: "updating" });
      await wait(1700);
      setS((x) => ({ ...x, ver: "current", v: x.v + 1 }));
      await wait(2600);
    }
  });

  const ready = s.report;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(40rem,calc((100svh-var(--header-h))*1.45))] select-none">
      <div className="relative flex flex-col overflow-hidden rounded-[1em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <DesktopBar title="Reportes de ventas" />

        {/* Toolbar */}
        <div className="flex items-center gap-[0.6em] border-b border-ink-100 px-[1em] py-[0.7em]">
          <span className="min-w-0 flex-1 truncate rounded-[0.5em] bg-ink-50 px-[0.7em] py-[0.4em] font-mono text-[0.78em] text-ink-500">C:\Ventas\Noviembre</span>
          <span
            data-press={s.press === "process" ? "" : undefined}
            className="ap-tap rounded-[0.5em] bg-brand-500 px-[0.9em] py-[0.4em] text-[0.82em] font-semibold text-white"
          >
            Procesar
          </span>
          <span
            data-press={s.press === "print" ? "" : undefined}
            className={`ap-tap flex items-center gap-[0.35em] rounded-[0.5em] px-[0.8em] py-[0.4em] text-[0.82em] font-semibold transition-colors duration-300 ${ready ? "bg-ink-900 text-white" : "bg-ink-100 text-ink-400"}`}
          >
            <span className="h-[1.1em] w-[1.1em]">
              <Printer />
            </span>
            Imprimir
          </span>
        </div>

        <div className="grid grid-cols-[1.3fr_1fr] gap-[1em] p-[1em]">
          {/* The month's files */}
          <ul className="space-y-[0.35em]">
            {FILES.map((f, i) => {
              const done = i < s.done;
              const now = s.cur === i;
              return (
                <li key={f} data-on={now ? "" : undefined} className="ec-row flex items-center gap-[0.55em] rounded-[0.55em] px-[0.6em] py-[0.42em]">
                  <SheetIcon />
                  <span className="min-w-0 flex-1 truncate text-[0.76em] text-ink-700">{f}</span>
                  <span className="relative grid h-[1.3em] w-[1.3em] shrink-0 place-items-center">
                    <span data-on={now ? "" : undefined} className="ap-spin absolute inset-0 rounded-full" />
                    <span data-on={done ? "" : undefined} className="ap-tick grid h-full w-full place-items-center rounded-full bg-ok-600 text-white">
                      <Tick className="h-[0.8em] w-[0.8em]" />
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* The report */}
          <div className="flex flex-col rounded-[0.8em] bg-ink-50 p-[0.8em]">
            <span className="text-[0.72em] text-ink-400">Reporte del mes</span>
            <span className="text-[0.95em] font-semibold text-ink-900">{ready ? "Listo para imprimir" : s.cur === null ? "Sin procesar" : "Procesando…"}</span>
            <span className="mt-[0.6em] flex h-[0.4em] overflow-hidden rounded-full bg-ink-100">
              <span className="h-full origin-left rounded-full bg-brand-500 transition-transform duration-500" style={{ width: "100%", transform: `scaleX(${s.done / FILES.length})` }} />
            </span>
            <span className="mt-auto flex h-[6.2em] items-end gap-[0.45em] pt-[0.8em]">
              {BARS.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 origin-bottom rounded-[0.3em] transition-transform duration-500 ${i === BARS.length - 1 ? "bg-brand-500" : "bg-brand-200"}`}
                  style={{ height: `${h * 100}%`, transform: `scaleY(${ready ? 1 : 0.08})`, transitionDelay: ready ? `${i * 70}ms` : "0ms" }}
                />
              ))}
            </span>
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-[0.8em] border-t border-ink-100 bg-ink-50 px-[1em] py-[0.55em] text-[0.74em] text-ink-500">
          <span className="flex flex-1 items-center gap-[0.4em]">
            <NoWifi /> Sin internet · trabajando en local
          </span>
          <span
            key={s.ver}
            data-press={s.press === "update" ? "" : undefined}
            className={`ap-tap ai-swap flex items-center gap-[0.4em] rounded-full px-[0.7em] py-[0.2em] font-medium ${s.ver === "current" ? "text-ink-500" : "bg-brand-50 text-brand-600"}`}
          >
            {s.ver === "updating" && <span data-on="" className="ap-spin h-[1em] w-[1em] rounded-full" />}
            {s.ver === "current" ? `v1.${s.v} · al día` : s.ver === "offer" ? `Versión 1.${s.v + 1} · Actualizar` : "Actualizando…"}
          </span>
        </div>

        {/* Printed */}
        <div
          data-on={s.toast ? "" : undefined}
          className="ap-push absolute bottom-[3.2em] right-[1em] flex items-center gap-[0.6em] rounded-[0.8em] bg-ink-900 px-[0.9em] py-[0.6em] text-white shadow-window"
        >
          <span className="h-[1.4em] w-[1.4em] text-[#8fd6ff]">
            <Printer />
          </span>
          <span>
            <span className="block text-[0.8em] font-semibold">Enviado a la impresora</span>
            <span className="block text-[0.7em] text-white/60">Impresora de la oficina · 3 páginas</span>
          </span>
        </div>
      </div>
    </div>
  );
}
