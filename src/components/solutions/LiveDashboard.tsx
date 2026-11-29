"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";

type View = { period: "Semana" | "Mes"; branch: "Todas" | "Centro" | "Norte"; kpi: [string, string, string]; bars: number[]; low: [string, string][] };

/** Made-up numbers of a made-up shop, one set per filter. */
const VIEWS: View[] = [
  {
    period: "Semana",
    branch: "Todas",
    kpi: ["$84,300", "126", "$12,900"],
    bars: [0.55, 0.62, 0.48, 0.74, 0.9, 1, 0.66],
    low: [
      ["Cable 2.5 mm", "4 rollos"],
      ["Cinta aislante", "9 pzas"],
    ],
  },
  {
    period: "Semana",
    branch: "Centro",
    kpi: ["$51,700", "78", "$7,400"],
    bars: [0.42, 0.5, 0.38, 0.66, 0.8, 0.94, 0.52],
    low: [
      ["Cable 2.5 mm", "2 rollos"],
      ["Contactos dobles", "6 pzas"],
    ],
  },
  {
    period: "Mes",
    branch: "Centro",
    kpi: ["$212,400", "331", "$7,400"],
    bars: [0.7, 0.82, 0.76, 0.95],
    low: [
      ["Cable 2.5 mm", "2 rollos"],
      ["Contactos dobles", "6 pzas"],
    ],
  },
];
const DAYS = ["L", "M", "M", "J", "V", "S", "D"];
const WEEKS = ["Sem 1", "Sem 2", "Sem 3", "Sem 4"];

type Press = "Centro" | "Mes" | "export" | null;
type S = { v: number; press: Press; toast: boolean };
/** First paint, no JS and reduced motion: the month of Centro. */
const END: S = { v: 2, press: null, toast: false };

/**
 * "Tus números, a la vista" (/solutions/custom-software, Ian 2026-11-26): a
 * business's dashboard. Filter by branch, switch to the month and export the
 * report: the figures and the chart follow each filter.
 *
 * React state + CSS, everything in em.
 */
export function LiveDashboard() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1600);
    for (;;) {
      setS({ v: 0, press: null, toast: false });
      await wait(2200);
      up({ press: "Centro" });
      await wait(350);
      up({ press: null, v: 1 });
      await wait(2300);
      up({ press: "Mes" });
      await wait(350);
      up({ press: null, v: 2 });
      await wait(2200);
      up({ press: "export" });
      await wait(350);
      up({ press: null, toast: true });
      await wait(2600);
      up({ toast: false });
      await wait(600);
    }
  });

  const v = VIEWS[s.v];
  const labels = v.period === "Mes" ? WEEKS : DAYS;
  const pill = (on: boolean) => `ap-tap rounded-full px-[0.75em] py-[0.25em] text-[0.78em] font-medium transition-colors duration-300 ${on ? "bg-ink-900 text-white" : "text-ink-500"}`;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="relative flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="ferreteria-luz.app/tablero" />

        {/* Filters */}
        <div className="flex items-center gap-[0.5em] border-b border-ink-100 px-[1.2em] py-[0.7em]">
          <span className="flex rounded-full bg-ink-100/70 p-[0.2em]">
            {(["Semana", "Mes"] as const).map((p) => (
              <span key={p} data-press={s.press === p ? "" : undefined} className={pill(v.period === p)}>
                {p}
              </span>
            ))}
          </span>
          <span className="flex rounded-full bg-ink-100/70 p-[0.2em]">
            {(["Todas", "Centro", "Norte"] as const).map((b) => (
              <span key={b} data-press={s.press === b ? "" : undefined} className={pill(v.branch === b)}>
                {b}
              </span>
            ))}
          </span>
          <span
            data-press={s.press === "export" ? "" : undefined}
            className="ap-tap ml-auto flex items-center gap-[0.35em] rounded-[0.5em] bg-brand-500 px-[0.75em] py-[0.32em] text-[0.78em] font-semibold text-white"
          >
            <svg viewBox="0 0 24 24" className="h-[1.1em] w-[1.1em]" aria-hidden="true">
              <path d="M12 4v11M7 10l5 5 5-5M5 19h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            Exportar
          </span>
        </div>

        <div className="space-y-[1em] p-[1.2em]">
          {/* The figures */}
          <div className="grid grid-cols-3 gap-[0.8em]">
            {["Ventas", "Pedidos", "Por cobrar"].map((t, i) => (
              <div key={t} className={`rounded-[0.8em] p-[0.75em] ${i === 0 ? "bg-brand-500 text-white" : "bg-ink-50"}`}>
                <span className={`block text-[0.74em] ${i === 0 ? "text-white/75" : "text-ink-400"}`}>{t}</span>
                <span key={v.kpi[i]} className={`ai-swap block text-[1.25em] font-semibold tabular-nums ${i === 0 ? "" : "text-ink-900"}`}>
                  {v.kpi[i]}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[minmax(0,1fr)_12em] gap-[1em]">
            {/* Sales by day or week */}
            <div className="rounded-[0.8em] bg-ink-50 p-[0.8em]">
              <span className="block text-[0.78em] font-medium text-ink-700">
                Ventas por {v.period === "Mes" ? "semana" : "día"} · {v.branch === "Todas" ? "todas las sucursales" : v.branch}
              </span>
              <div className="mt-[0.7em] flex h-[7.5em] items-end gap-[0.5em]">
                {Array.from({ length: 7 }, (_, i) => {
                  const h = v.bars[i];
                  return (
                    <span key={i} className={`flex h-full flex-1 flex-col justify-end ${h === undefined ? "hidden" : ""}`}>
                      <span
                        className={`block h-full origin-bottom rounded-[0.35em] transition-transform duration-500 ${h === Math.max(...v.bars) ? "bg-brand-500" : "bg-brand-200"}`}
                        style={{ transform: `scaleY(${h ?? 0})` }}
                      />
                    </span>
                  );
                })}
              </div>
              <div className="mt-[0.35em] flex gap-[0.5em]">
                {labels.map((l, i) => (
                  <span key={`${l}-${i}`} className="flex-1 text-center text-[0.68em] text-ink-400">
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Running low */}
            <div className="rounded-[0.8em] bg-ink-50 p-[0.8em]">
              <span className="block text-[0.78em] font-medium text-ink-700">Por agotarse</span>
              <ul className="mt-[0.5em] space-y-[0.45em]">
                {v.low.map(([n, q]) => (
                  <li key={n} className="flex items-center gap-[0.4em]">
                    <span className="h-[0.5em] w-[0.5em] shrink-0 rounded-full bg-[#f5a524]" />
                    <span className="min-w-0 flex-1 truncate text-[0.78em] text-ink-900">{n}</span>
                    <span key={q} className="ai-swap text-[0.72em] tabular-nums text-ink-500">
                      {q}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Exported */}
        <div
          data-on={s.toast ? "" : undefined}
          className="ap-push absolute right-[1.2em] top-[6.4em] flex items-center gap-[0.55em] rounded-[0.8em] bg-ink-900 px-[0.9em] py-[0.55em] text-white shadow-window"
        >
          <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full bg-[#2fd46c]">
            <Tick className="h-[0.9em] w-[0.9em]" />
          </span>
          <span>
            <span className="block text-[0.8em] font-semibold">Reporte listo</span>
            <span className="block font-mono text-[0.7em] text-white/60">ventas_centro_nov.pdf</span>
          </span>
        </div>
      </div>
    </div>
  );
}
