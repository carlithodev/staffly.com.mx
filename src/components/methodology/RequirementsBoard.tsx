"use client";

import { useState } from "react";
import { WindowBar } from "@/components/solutions/sceneKit";
import { useScene } from "@/lib/useScene";

type Kind = "Funcional" | "No funcional";
type Col = 0 | 1 | 2 | 3;
/** What the client said, the requirement it becomes, its kind and where it goes. */
const NOTES: { said: string; story: string; short: string; kind: Kind; col: Col }[] = [
  { said: "Quiero ver lo que vendí en el día.", story: "Como dueño, quiero ver las ventas del día en un tablero.", short: "Ventas del día", kind: "Funcional", col: 0 },
  { said: "Los vendedores no deben ver los costos.", story: "Cada rol ve solo la información que le toca.", short: "Permisos por rol", kind: "No funcional", col: 0 },
  { said: "En la bodega a veces no hay señal.", story: "Funciona sin internet y se sincroniza al volver.", short: "Sin internet", kind: "No funcional", col: 1 },
  {
    said: "Estaría bien avisarle al cliente por WhatsApp.",
    story: "Como cliente, quiero un aviso cuando mi pedido esté listo.",
    short: "Aviso por WhatsApp",
    kind: "Funcional",
    col: 2,
  },
  { said: "Algún día abriremos otra sucursal.", story: "Manejar varias sucursales desde el mismo sistema.", short: "Otra sucursal", kind: "Funcional", col: 3 },
];
const COLS = ["Debe", "Debería", "Podría", "Por ahora no"];

type S = { at: number; stage: 0 | 1 | 2 | 3; placed: number };
/** First paint, no JS and reduced motion: everything heard, classified and in its box. */
const END: S = { at: NOTES.length - 1, stage: 3, placed: NOTES.length };

/**
 * "De la plática a una lista clara" (/methodology/analysis, Ian 2026-11-27):
 * what the client says in the talk becomes a requirement written from whoever
 * uses it, gets its kind (functional or not) and lands in its MoSCoW box.
 * Made-up sentences of a made-up business, generic.
 *
 * React state + CSS, everything in em.
 */
export function RequirementsBoard() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ at: 0, stage: 0, placed: 0 });
      await wait(400);
      for (let i = 0; i < NOTES.length; i++) {
        up({ at: i, stage: 1 });
        await wait(1300);
        up({ stage: 2 });
        await wait(1200);
        up({ stage: 3, placed: i + 1 });
        await wait(900);
      }
      await wait(3200);
    }
  });

  const n = NOTES[s.at];

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="requerimientos · tu proyecto" />

        <div className="px-[1.3em] pb-[1.3em] pt-[1.1em]">
          {/* What was said, and what it becomes */}
          <div className="grid h-[8.4em] grid-cols-[minmax(0,1fr)_2.2em_minmax(0,1.25fr)] items-start gap-[0.6em]">
            <div className="min-w-0">
              <span className="block text-[0.7em] font-medium text-ink-400">Lo que dijiste</span>
              <span
                key={`said${s.at}`}
                className="ai-swap mt-[0.35em] block rounded-[1em] rounded-bl-[0.3em] bg-ink-900 px-[0.9em] py-[0.7em] text-[0.86em] leading-[1.4] text-white"
              >
                “{n.said}”
              </span>
            </div>
            <svg
              viewBox="0 0 24 24"
              className={`mt-[2.4em] h-[1.6em] w-[1.6em] justify-self-center transition-colors duration-300 ${s.stage >= 2 ? "text-brand-500" : "text-ink-200"}`}
              aria-hidden="true"
            >
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <div className="min-w-0">
              <span className="block text-[0.7em] font-medium text-ink-400">Requerimiento</span>
              {s.stage >= 2 ? (
                <span key={`req${s.at}`} className="ec-card-in mt-[0.35em] block rounded-[1em] bg-white p-[0.8em] shadow-card ring-1 ring-ink-100">
                  <span
                    className={`inline-block rounded-full px-[0.6em] py-[0.1em] text-[0.62em] font-semibold ${n.kind === "Funcional" ? "bg-brand-50 text-brand-600" : "bg-[#fff3dc] text-[#b07400]"}`}
                  >
                    {n.kind}
                  </span>
                  <span className="mt-[0.35em] block text-[0.8em] font-medium leading-[1.35] text-ink-900">{n.story}</span>
                </span>
              ) : (
                <span className="mt-[0.35em] grid h-[5.4em] place-items-center rounded-[1em] border-[0.12em] border-dashed border-ink-200 text-[0.72em] text-ink-400">
                  Analizando…
                </span>
              )}
            </div>
          </div>

          {/* The four boxes */}
          <div className="mt-[1em] grid grid-cols-4 gap-[0.6em]">
            {COLS.map((c, ci) => {
              const here = NOTES.slice(0, s.placed)
                .map((x, i) => ({ ...x, i }))
                .filter((x) => x.col === ci);
              const lit = s.stage === 3 && n.col === ci && s.placed === s.at + 1;
              return (
                <div key={c} data-on={lit ? "" : undefined} className="ec-row flex h-[11.5em] flex-col rounded-[0.9em] p-[0.55em]">
                  <span className="flex items-center justify-between px-[0.15em]">
                    <span className="text-[0.74em] font-semibold text-ink-900">{c}</span>
                    <span key={here.length} className="ai-swap text-[0.66em] tabular-nums text-ink-400">
                      {here.length}
                    </span>
                  </span>
                  <span className="mt-[0.45em] block space-y-[0.35em]">
                    {here.map((x) => (
                      <span key={x.short} className={`block rounded-[0.55em] bg-white px-[0.5em] py-[0.4em] shadow-card ${x.i === s.at && lit ? "ec-card-in" : ""}`}>
                        <span className={`block h-[0.3em] w-[1.6em] rounded-full ${x.kind === "Funcional" ? "bg-brand-400" : "bg-[#f5a524]"}`} />
                        <span className="mt-[0.3em] block text-[0.66em] font-medium leading-[1.3] text-ink-800">{x.short}</span>
                      </span>
                    ))}
                  </span>
                </div>
              );
            })}
          </div>

          <span className="mt-[0.8em] flex items-center gap-[1.2em] text-[0.68em] text-ink-500">
            <span className="flex items-center gap-[0.4em]">
              <span className="h-[0.6em] w-[1.4em] rounded-full bg-brand-400" />
              Funcional
            </span>
            <span className="flex items-center gap-[0.4em]">
              <span className="h-[0.6em] w-[1.4em] rounded-full bg-[#f5a524]" />
              No funcional
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
