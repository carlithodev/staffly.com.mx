"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

/** The change being written: [indent, code]. */
const CODE: [number, string][] = [
  [0, "export function VentasDelDia() {"],
  [1, 'const ventas = useVentas("hoy");'],
  [1, "return <Grafica datos={ventas} />;"],
  [0, "}"],
];
const CHECKS = ["Tipos", "Pruebas automáticas", "Revisión de código"];
const BARS = [0.42, 0.58, 0.5, 0.74, 0.66, 0.9];

type S = { lines: number; commit: boolean; checks: number; running: number; live: boolean; comment: boolean };
/** First paint, no JS and reduced motion: the change checked, published and commented. */
const END: S = { lines: CODE.length, commit: true, checks: CHECKS.length, running: -1, live: true, comment: true };

/**
 * "Lo ves avanzar en cada versión" (/methodology/development, Ian
 * 2026-11-27): a change is written, committed, goes through the automatic
 * checks and the code review, and shows up in the review environment, where
 * the client sees it and leaves a note. Generic: a made-up system, no
 * character.
 *
 * React state + CSS, everything in em.
 */
export function ReviewPipeline() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ lines: 0, commit: false, checks: 0, running: -1, live: false, comment: false });
      await wait(700);
      for (let i = 1; i <= CODE.length; i++) {
        up({ lines: i });
        await wait(420);
      }
      await wait(400);
      up({ commit: true });
      await wait(700);
      for (let i = 0; i < CHECKS.length; i++) {
        up({ running: i });
        await wait(650);
        up({ running: -1, checks: i + 1 });
        await wait(200);
      }
      await wait(400);
      up({ live: true });
      await wait(1600);
      up({ comment: true });
      await wait(3600);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-[1em] text-[calc(100cqw/40)]">
        {/* The code, and the checks it goes through */}
        <div className="flex flex-col gap-[1em]">
          <div className="h-[12em] overflow-hidden rounded-[1.2em] bg-ink-900 p-[1em] shadow-window">
            <span className="flex items-center gap-[0.4em]">
              {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
                <span key={d} className={`h-[0.6em] w-[0.6em] rounded-full ${d}`} />
              ))}
              <span className="ml-[0.4em] font-mono text-[0.66em] text-white/45">ventas.tsx</span>
            </span>
            <span className="mt-[0.8em] block space-y-[0.3em] font-mono text-[0.68em] leading-[1.45]">
              {CODE.map(([ind, line], i) => (
                <span key={i} className={`block truncate transition-opacity duration-300 ${s.lines > i ? "opacity-100" : "opacity-0"}`}>
                  <span className="text-[#5fe890]">+ </span>
                  <span style={{ paddingLeft: `${ind * 1.2}em` }} className="text-white/90">
                    {line}
                  </span>
                </span>
              ))}
            </span>
            <span className={`mt-[0.9em] block truncate font-mono text-[0.64em] transition-opacity duration-300 ${s.commit ? "opacity-100" : "opacity-0"}`}>
              <span className="text-white/45">$ git commit -m </span>
              <span className="text-[#ffcf5c]">&quot;ventas del día&quot;</span>
            </span>
          </div>

          <div className="rounded-[1.2em] bg-surface-raised p-[0.9em] shadow-window">
            <span className="block text-[0.7em] font-medium text-ink-400">Revisiones automáticas</span>
            <ul className="mt-[0.5em] space-y-[0.4em]">
              {CHECKS.map((c, i) => {
                const done = s.checks > i;
                const run = s.running === i;
                return (
                  <li key={c} className="flex items-center gap-[0.5em] text-[0.76em]">
                    <span
                      className={`grid h-[1.4em] w-[1.4em] shrink-0 place-items-center rounded-full transition-colors duration-300 ${done ? "bg-ok-600 text-white" : run ? "bg-warn-50 text-warn-600" : "bg-ink-100 text-ink-400"}`}
                    >
                      {done ? <MethodIcon icon="check" className="h-[0.85em] w-[0.85em]" /> : <span className="h-[0.4em] w-[0.4em] rounded-full bg-current" />}
                    </span>
                    <span className={`flex-1 ${done ? "text-ink-900" : "text-ink-500"}`}>{c}</span>
                    <span key={`${done}${run}`} className={`ai-swap text-[0.86em] ${done ? "text-ok-600" : run ? "text-warn-600" : "text-ink-300"}`}>
                      {done ? "aprobado" : run ? "revisando…" : "en espera"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* The review environment, where the client sees it */}
        <div className="relative flex h-full flex-col overflow-hidden rounded-[1.2em] bg-surface-raised shadow-window">
          <div className="flex h-[2.4em] shrink-0 items-center gap-[0.4em] border-b border-ink-100 bg-ink-50 px-[0.9em]">
            {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
              <span key={d} className={`h-[0.6em] w-[0.6em] rounded-full ${d}`} />
            ))}
            <span className="ml-[0.3em] min-w-0 flex-1 truncate text-[0.66em] text-ink-400">revision.tuproyecto.com</span>
          </div>
          <div className="flex-1 px-[0.9em] pt-[0.8em]">
            <span className="flex items-center">
              <span className="flex-1 text-[0.86em] font-semibold text-ink-900">Inicio</span>
              <span
                key={String(s.live)}
                className={`ai-swap rounded-full px-[0.55em] py-[0.1em] text-[0.6em] font-semibold ${s.live ? "bg-ok-50 text-ok-600" : "bg-ink-50 text-ink-400"}`}
              >
                {s.live ? "v0.3 publicada" : "v0.2"}
              </span>
            </span>
            <span className="mt-[0.6em] grid grid-cols-2 gap-[0.5em]">
              {["Clientes", "Pedidos"].map((t, i) => (
                <span key={t} className="block rounded-[0.6em] bg-ink-50 px-[0.6em] py-[0.5em]">
                  <span className="block text-[0.6em] text-ink-400">{t}</span>
                  <span className="block text-[0.95em] font-semibold tabular-nums text-ink-900">{["248", "36"][i]}</span>
                </span>
              ))}
            </span>
            {s.live ? (
              <span data-on="" className="ec-row ap-entry mt-[0.5em] block rounded-[0.6em] px-[0.6em] py-[0.5em]">
                <span className="flex items-center">
                  <span className="flex-1 text-[0.68em] font-semibold text-ink-900">Ventas del día</span>
                  <span className="rounded-full bg-brand-500 px-[0.45em] text-[0.56em] font-semibold text-white">Nuevo</span>
                </span>
                <span className="mt-[0.4em] flex h-[3.4em] items-end gap-[0.25em]">
                  {BARS.map((b, i) => (
                    <span key={i} className={`flex-1 rounded-t-[0.2em] ${i === BARS.length - 1 ? "bg-brand-500" : "bg-brand-200"}`} style={{ height: `${b * 100}%` }} />
                  ))}
                </span>
              </span>
            ) : (
              <span className="mt-[0.5em] grid h-[5.3em] place-items-center rounded-[0.6em] border-[0.12em] border-dashed border-ink-200 text-[0.64em] text-ink-400">
                Próxima versión…
              </span>
            )}
          </div>

          {/* The client's note */}
          <div data-on={s.comment ? "" : undefined} className="ap-push absolute inset-x-[0.7em] bottom-[0.7em] rounded-[0.9em] bg-white p-[0.65em] shadow-window">
            <span className="flex items-center gap-[0.4em] text-[0.62em] text-ink-400">
              <MethodIcon icon="user" className="h-[1.5em] w-[1.5em] text-ink-900" />
              Tu comentario
            </span>
            <span className="mt-[0.3em] block text-[0.74em] leading-[1.35] text-ink-900">Se ve bien. ¿La podemos ver también por semana?</span>
          </div>
        </div>
      </div>
    </div>
  );
}
