"use client";

import { useState } from "react";
import { WindowBar } from "@/components/solutions/sceneKit";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

const STAGES = ["Flujo", "Boceto", "Diseño", "Prototipo"];
const FLOW = ["Inicio", "Clientes", "Ficha del cliente", "Nueva venta"];
const PEOPLE: { name: string; state: string; color: string; tone: string }[] = [
  { name: "Ana López", state: "Activo", color: "#0f74fd", tone: "bg-ok-50 text-ok-600" },
  { name: "Luis Ortega", state: "Nuevo", color: "#ff7a8a", tone: "bg-brand-50 text-brand-600" },
  { name: "Marta Gil", state: "Activo", color: "#24b36b", tone: "bg-ok-50 text-ok-600" },
  { name: "Pablo Ruiz", state: "Pendiente", color: "#f5a524", tone: "bg-[#fff3dc] text-[#b07400]" },
];
const MENU = ["Inicio", "Clientes", "Ventas", "Reportes"];

type S = { stage: number; parts: number; cursor: boolean; press: boolean; detail: boolean; comment: 0 | 1 | 2 };
/** First paint, no JS and reduced motion: the prototype, with the client's note already applied. */
const END: S = { stage: 3, parts: 9, cursor: false, press: false, detail: true, comment: 2 };

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <span className={`block h-[0.6em] rounded-full bg-ink-100 ${className}`} style={{ width: w }} />;
}

/**
 * "Del boceto al prototipo" (/methodology/architecture, Ian 2026-11-27): the
 * same screen of a made-up system going through the stage: the users' flow,
 * the grey sketch, the design with its brand and real content, and the
 * prototype you can click; the client leaves a note and it's applied before
 * anything is programmed. Generic, no character.
 *
 * React state + CSS, everything in em.
 */
export function DesignStages() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ stage: 0, parts: 0, cursor: false, press: false, detail: false, comment: 0 });
      for (let i = 1; i <= FLOW.length; i++) {
        await wait(550);
        up({ parts: i });
      }
      await wait(1100);
      up({ stage: 1, parts: 0 });
      for (let i = 1; i <= 9; i++) {
        await wait(170);
        up({ parts: i });
      }
      await wait(1100);
      up({ stage: 2 });
      await wait(2200);
      up({ stage: 3, cursor: true });
      await wait(900);
      up({ press: true });
      await wait(300);
      up({ press: false, cursor: false, detail: true });
      await wait(1100);
      up({ comment: 1 });
      await wait(1700);
      up({ comment: 2 });
      await wait(3400);
    }
  });

  const designed = s.stage >= 2;
  const shown = (n: number) => s.stage >= 2 || s.parts >= n;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="diseño · tu sistema" />

        {/* Where the screen is in the stage */}
        <div className="flex gap-[0.4em] px-[1.2em] pt-[0.9em]">
          {STAGES.map((st, i) => (
            <span
              key={st}
              className={`rounded-full px-[0.8em] py-[0.25em] text-[0.74em] font-medium transition-colors duration-300 ${s.stage === i ? "bg-ink-900 text-white" : i < s.stage ? "bg-brand-50 text-brand-600" : "text-ink-400"}`}
            >
              {st}
            </span>
          ))}
        </div>

        <div className="relative mx-[1.2em] mb-[1.2em] mt-[0.8em] h-[21em]">
          {s.stage === 0 ? (
            /* The users' flow */
            <div className="flex h-full items-center justify-between gap-[0.5em]">
              {FLOW.map((f, i) => (
                <div key={f} className="flex flex-1 items-center gap-[0.5em]">
                  {s.parts > i && (
                    <span className="ap-entry grid min-h-[4.4em] flex-1 place-items-center rounded-[0.9em] bg-white px-[0.6em] text-center text-[0.8em] font-semibold leading-[1.25] text-ink-900 shadow-card ring-1 ring-ink-100">
                      {f}
                    </span>
                  )}
                  {i < FLOW.length - 1 && (
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-[1.3em] w-[1.3em] shrink-0 transition-opacity ${s.parts > i + 1 ? "text-brand-500 opacity-100" : "opacity-0"}`}
                      aria-hidden="true"
                    >
                      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          ) : (
            /* The same screen: sketch, design, prototype */
            <div className="flex h-full overflow-hidden rounded-[0.9em] ring-1 ring-ink-100">
              <div
                className={`w-[7.4em] shrink-0 px-[0.7em] pt-[0.8em] transition-colors duration-500 ${designed ? "bg-ink-900" : "bg-ink-50"} ${shown(1) ? "opacity-100" : "opacity-0"}`}
              >
                {designed ? <span className="block text-[0.86em] font-bold tracking-[-0.02em] text-white">tu sistema</span> : <Bar w="70%" className="bg-ink-200" />}
                <span className="mt-[1em] block space-y-[0.45em]">
                  {MENU.map((m, i) =>
                    designed ? (
                      <span key={m} className={`block rounded-[0.4em] px-[0.5em] py-[0.25em] text-[0.72em] ${i === 1 ? "bg-brand-500 text-white" : "text-white/70"}`}>
                        {m}
                      </span>
                    ) : (
                      <Bar key={m} w={["80%", "65%", "72%", "60%"][i]} className="bg-ink-200" />
                    ),
                  )}
                </span>
              </div>

              <div className="relative min-w-0 flex-1 bg-white px-[1em] pt-[0.9em]">
                {s.detail ? (
                  /* The prototype: one click away, the client's card */
                  <div key="detail" className="ai-swap">
                    <span className="text-[0.66em] text-ink-400">Clientes › Luis Ortega</span>
                    <span className="mt-[0.5em] flex items-center gap-[0.6em]">
                      <span className="grid h-[2.4em] w-[2.4em] place-items-center rounded-full text-[0.9em] font-bold text-white" style={{ backgroundColor: PEOPLE[1].color }}>
                        L
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[1em] font-semibold text-ink-900">Luis Ortega</span>
                        <span className="block text-[0.7em] text-ink-500">Cliente nuevo</span>
                      </span>
                      <span className="rounded-full bg-brand-500 px-[0.8em] py-[0.3em] text-[0.7em] font-semibold text-white">Nueva venta</span>
                    </span>
                    <span className="mt-[0.9em] block space-y-[0.4em] text-[0.74em]">
                      {[
                        ["Correo", "luis@correo.com"],
                        ["Teléfono", "55 •••• 1204"],
                      ].map(([k, v]) => (
                        <span key={k} className="flex">
                          <span className="w-[6em] text-ink-400">{k}</span>
                          <span className="text-ink-900">{v}</span>
                        </span>
                      ))}
                      {s.comment === 2 && (
                        <span data-on="" className="ec-row ap-entry -mx-[0.4em] flex rounded-[0.4em] px-[0.4em] py-[0.15em]">
                          <span className="w-[6em] text-ink-400">WhatsApp</span>
                          <span className="font-medium text-ink-900">Mandar mensaje</span>
                        </span>
                      )}
                    </span>
                  </div>
                ) : (
                  /* The list of clients */
                  <div>
                    <span className={`flex items-center ${shown(2) ? "opacity-100" : "opacity-0"}`}>
                      {designed ? <span className="flex-1 text-[1em] font-semibold text-ink-900">Clientes</span> : <Bar w="34%" className="flex-none" />}
                      <span className="flex-1" />
                      {designed ? (
                        <span className="rounded-full bg-brand-500 px-[0.8em] py-[0.25em] text-[0.68em] font-semibold text-white">+ Nuevo</span>
                      ) : (
                        <span className="h-[1.4em] w-[4.2em] rounded-full bg-ink-100" />
                      )}
                    </span>
                    <span className={`mt-[0.7em] block h-[1.9em] rounded-[0.5em] ${designed ? "bg-ink-50" : "bg-ink-100/70"} ${shown(3) ? "opacity-100" : "opacity-0"}`}>
                      {designed && <span className="block px-[0.7em] text-[0.68em] leading-[2.8em] text-ink-400">Buscar cliente…</span>}
                    </span>
                    <ul className="mt-[0.6em] space-y-[0.35em]">
                      {PEOPLE.map((p, i) => (
                        <li
                          key={p.name}
                          data-press={i === 1 && s.press ? "" : undefined}
                          className={`ap-tap flex h-[2.6em] items-center gap-[0.6em] rounded-[0.6em] px-[0.5em] transition-colors duration-300 ${shown(4 + i) ? "opacity-100" : "opacity-0"} ${s.stage === 3 && i === 1 ? "bg-brand-50" : ""}`}
                        >
                          <span className="h-[1.6em] w-[1.6em] shrink-0 rounded-full transition-colors duration-500" style={{ backgroundColor: designed ? p.color : "#e3e8f2" }} />
                          {designed ? (
                            <>
                              <span className="flex-1 truncate text-[0.76em] font-medium text-ink-900">{p.name}</span>
                              <span className={`rounded-full px-[0.6em] py-[0.1em] text-[0.62em] font-semibold ${p.tone}`}>{p.state}</span>
                            </>
                          ) : (
                            <>
                              <Bar w="40%" />
                              <span className="flex-1" />
                              <span className="h-[1.1em] w-[3.4em] rounded-full bg-ink-100" />
                            </>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* The cursor, on the prototype */}
                <svg
                  viewBox="0 0 24 24"
                  className={`absolute left-0 top-0 h-[1.5em] w-[1.5em] transition-[transform,opacity] duration-700 ease-out ${s.cursor ? "opacity-100" : "opacity-0"}`}
                  style={{ transform: s.cursor ? "translate(9em, 8.6em)" : "translate(16em, 16em)" }}
                  aria-hidden="true"
                >
                  <path d="M4 2v17l4.5-4 3 7 3-1.4-3-6.8H17z" fill="#1d2a55" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>

                {/* The client's note, applied */}
                <div data-on={s.comment >= 1 ? "" : undefined} className="ap-push absolute bottom-[0.8em] right-[0.8em] w-[14em] rounded-[0.9em] bg-white p-[0.7em] shadow-window">
                  <span className="flex items-center gap-[0.45em]">
                    <MethodIcon icon="user" className="h-[1.1em] w-[1.1em] text-ink-900" />
                    <span className="text-[0.66em] text-ink-400">Comentario</span>
                  </span>
                  <span className="mt-[0.35em] block text-[0.76em] leading-[1.35] text-ink-900">¿Agregamos su WhatsApp a la ficha?</span>
                  <span key={s.comment} className={`ai-swap mt-[0.4em] block text-[0.66em] font-semibold ${s.comment === 2 ? "text-ok-600" : "text-ink-400"}`}>
                    {s.comment === 2 ? "✓ Listo, antes de programar" : "Pendiente"}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
