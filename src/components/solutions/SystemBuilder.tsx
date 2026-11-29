"use client";

import { useState } from "react";
import { BUILDS } from "@/lib/customSoftware";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";

const TONE: Record<string, string> = {
  Listo: "bg-ok-50 text-ok-600",
  Confirmada: "bg-ok-50 text-ok-600",
  Cargado: "bg-ok-50 text-ok-600",
  "En taller": "bg-brand-50 text-brand-600",
  "En consulta": "bg-brand-50 text-brand-600",
  "En camino": "bg-brand-50 text-brand-600",
};
const WARN = "bg-warn-50 text-warn-600";

type S = { b: number; notes: number; mods: number; view: boolean };
/** First paint, no JS and reduced motion: the workshop's system, finished. */
const END: S = { b: 0, notes: 3, mods: 5, view: true };

/**
 * Intro of /solutions/custom-software (Ian, 2026-11-26: any business can
 * have its own software): what a business tells us on the left, and its
 * system coming out of it on the right, module by module, with its own main
 * screen. A workshop, a dental clinic and a distributor, one after another.
 *
 * React state + CSS, everything in em. Narrow, the notes go on top.
 */
export function SystemBuilder() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    await wait(2600);
    for (let i = 1; ; i++) {
      const b = i % BUILDS.length;
      setS({ b, notes: 0, mods: 0, view: false });
      await wait(700);
      for (let n = 1; n <= 3; n++) {
        setS((x) => ({ ...x, notes: n }));
        await wait(650);
      }
      await wait(300);
      for (let m = 1; m <= 5; m++) {
        setS((x) => ({ ...x, mods: m }));
        await wait(260);
      }
      setS((x) => ({ ...x, view: true }));
      await wait(3200);
    }
  });

  const biz = BUILDS[s.b];
  const building = s.notes === 3 && !s.view;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(46rem,calc((100svh-var(--header-h))*1.55))] select-none">
      <div className="flex flex-col gap-[1.2em] text-[calc(100cqw/38)] @min-[30rem]:flex-row @min-[30rem]:items-center @min-[30rem]:gap-[1.4em] @min-[30rem]:text-[calc(100cqw/62)]">
        {/* What they told us */}
        <div className="shrink-0 rounded-[1.1em] bg-surface-raised p-[1.1em] shadow-window @min-[30rem]:w-[17em]">
          <span className="block text-[0.78em] text-ink-400">Lo que nos contaste</span>
          <span key={biz.name} className="ai-swap block text-[1.15em] font-semibold text-ink-900">
            {biz.name}
          </span>
          <ul className="mt-[0.8em] space-y-[0.55em]">
            {biz.notes.map((n, i) => (
              <li key={`${s.b}-${n}`} data-on={i < s.notes ? "" : undefined} className="ai-in flex gap-[0.5em] text-[0.92em] leading-[1.35] text-ink-700">
                <span className="text-[1.3em] font-semibold leading-[1] text-brand-400">“</span>
                {n}
              </li>
            ))}
          </ul>
        </div>

        {/* Into */}
        <svg viewBox="0 0 24 24" className="mx-auto h-[1.8em] w-[1.8em] shrink-0 rotate-90 @min-[30rem]:rotate-0" aria-hidden="true">
          <path
            d="M4 12h15M13 6l6 6-6 6"
            className={`transition-colors duration-300 ${building ? "stroke-brand-500" : "stroke-ink-200"}`}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>

        {/* Their system */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[1.1em] bg-surface-raised shadow-window">
          <WindowBar url={biz.url} />
          <div className="flex h-[17em]">
            <aside className="w-[9.5em] shrink-0 border-r border-ink-100 bg-ink-50/60 p-[0.8em]">
              <span className="flex items-center gap-[0.5em]">
                <span key={biz.name} className="ai-swap grid h-[1.7em] w-[1.7em] place-items-center rounded-[0.45em] bg-brand-500 text-[0.85em] font-bold text-white">
                  {biz.name[0]}
                </span>
                <span className="truncate text-[0.85em] font-semibold text-ink-900">Tu sistema</span>
              </span>
              <ul className="mt-[0.8em] space-y-[0.3em]">
                {biz.modules.map((m, i) => (
                  <li
                    key={`${s.b}-${m}`}
                    data-on={i < s.mods ? "" : undefined}
                    className={`ai-in flex items-center gap-[0.45em] rounded-[0.45em] px-[0.5em] py-[0.32em] text-[0.88em] ${i === 0 && s.view ? "bg-white font-medium text-ink-900 shadow-card" : "text-ink-500"}`}
                  >
                    <span className={`h-[0.5em] w-[0.5em] rounded-full ${i === 0 ? "bg-brand-500" : "bg-ink-200"}`} />
                    {m}
                  </li>
                ))}
              </ul>
            </aside>
            <div className="min-w-0 flex-1 p-[1em]">
              <div data-on={s.view ? "" : undefined} className="ai-in">
                <span className="flex items-center justify-between gap-[0.6em]">
                  <span className="truncate text-[1.05em] font-semibold text-ink-900">{biz.view}</span>
                  <span className="grid h-[1.6em] w-[1.6em] shrink-0 place-items-center rounded-full bg-brand-500 text-[0.85em] font-semibold text-white">+</span>
                </span>
                <ul className="mt-[0.7em]">
                  {biz.rows.map(([a, b, st]) => (
                    <li key={a} className="flex items-center gap-[0.6em] border-b border-ink-100 py-[0.55em]">
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.92em] font-medium text-ink-900">{a}</span>
                        <span className="block truncate text-[0.78em] text-ink-400">{b}</span>
                      </span>
                      <span className={`whitespace-nowrap rounded-full px-[0.6em] py-[0.15em] text-[0.76em] font-medium ${TONE[st] ?? WARN}`}>{st}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-[0.8em] flex items-center gap-[0.4em] text-[0.78em] text-ok-600">
                  <Tick className="h-[1em] w-[1em]" /> Hecho con lo que nos contaste
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
