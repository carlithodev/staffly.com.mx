"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";

const FIELDS = [
  ["Cliente", "Constructora Robles"],
  ["Plantilla", "Mantenimiento anual"],
  ["Inicio", "1 dic 2026"],
  ["Vigencia", "12 meses"],
];
const STEPS = ["Datos", "Documento", "Aprobación", "Firmado"];

/** step: 0 data · 1 document · 2 approval · 3 signed. */
type S = { fields: number; lines: number; step: number; approved: boolean; signed: boolean; reminder: boolean };
/** First paint, no JS and reduced motion: signed, with its renewal reminder. */
const END: S = { fields: 4, lines: 4, step: 3, approved: true, signed: true, reminder: true };

/**
 * "De varios programas a un solo sistema" (/solutions/custom-software, Ian
 * 2026-11-26): a contract that used to be copied by hand. The client's data
 * fills the form, the document writes itself from the template, management
 * approves, it's signed and the system books its renewal reminder.
 *
 * React state + CSS, everything in em.
 */
export function ContractFlow() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1800);
    for (;;) {
      setS({ fields: 0, lines: 0, step: 0, approved: false, signed: false, reminder: false });
      await wait(700);
      for (let f = 1; f <= FIELDS.length; f++) {
        up({ fields: f });
        await wait(480);
      }
      up({ step: 1 });
      for (let l = 1; l <= 4; l++) {
        await wait(260);
        up({ lines: l });
      }
      await wait(700);
      up({ step: 2 });
      await wait(1000);
      up({ approved: true });
      await wait(1100);
      up({ step: 3, signed: true });
      await wait(1300);
      up({ reminder: true });
      await wait(3200);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="robles-servicios.app/contratos" />

        {/* Where it is */}
        <div className="flex items-center gap-[0.4em] border-b border-ink-100 px-[1.2em] py-[0.8em]">
          <span className="mr-auto text-[1.05em] font-semibold text-ink-900">Nuevo contrato</span>
          {STEPS.map((t, i) => (
            <span
              key={t}
              className={`rounded-full px-[0.65em] py-[0.2em] text-[0.74em] font-medium transition-colors duration-300 ${
                i < s.step ? "bg-ok-50 text-ok-600" : i === s.step ? (i === 3 ? "bg-ok-600 text-white" : "bg-brand-500 text-white") : "bg-ink-100 text-ink-400"
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-[15em_minmax(0,1fr)] gap-[1.1em] p-[1.2em]">
          {/* The form */}
          <div className="space-y-[0.7em]">
            {FIELDS.map(([label, value], i) => (
              <div key={label}>
                <span className="block text-[0.74em] text-ink-400">{label}</span>
                <span
                  data-on={s.step === 0 && i === s.fields - 1 ? "" : undefined}
                  className="ec-row mt-[0.2em] flex h-[2.2em] items-center rounded-[0.55em] px-[0.6em] text-[0.88em] text-ink-900"
                >
                  {i < s.fields ? (
                    <span key={value} className="ai-swap truncate">
                      {value}
                    </span>
                  ) : (
                    <span className="h-[0.5em] w-[5em] rounded-full bg-ink-100" />
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* The document */}
          <div className="relative flex flex-col rounded-[0.8em] bg-ink-50 p-[1em]">
            <span className="text-center text-[0.72em] font-semibold tracking-[0.12em] text-ink-700">CONTRATO DE SERVICIO</span>
            <div className="mt-[0.7em] space-y-[0.5em]">
              {[0, 1, 2, 3].map((l) => (
                <div key={l} data-on={l < s.lines ? "" : undefined} className="ai-in space-y-[0.3em]">
                  {l === 0 ? (
                    <span className="block text-[0.74em] leading-[1.35] text-ink-700">
                      Entre <span className="rounded-[0.3em] bg-brand-100 px-[0.25em] font-semibold text-brand-600">Constructora Robles</span> y Robles Servicios…
                    </span>
                  ) : (
                    <>
                      <span className="block h-[0.42em] w-full rounded-full bg-ink-200" />
                      <span className={`block h-[0.42em] rounded-full bg-ink-200 ${l === 2 ? "w-[60%]" : "w-[82%]"}`} />
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Approval and signature */}
            <div className="mt-auto flex items-end gap-[0.8em] pt-[0.9em]">
              <span
                data-on={s.approved ? "" : undefined}
                className="ap-tick flex items-center gap-[0.35em] rounded-full bg-ok-50 px-[0.6em] py-[0.25em] text-[0.72em] font-medium text-ok-600"
              >
                <Tick className="h-[1em] w-[1em]" /> Aprobó Dirección
              </span>
              <span className="ml-auto w-[7.5em]">
                <svg viewBox="0 0 120 34" className="w-full" aria-hidden="true">
                  <path
                    data-on={s.signed ? "" : undefined}
                    pathLength={1}
                    className="ap-sign"
                    d="M10 24c6-12 10-16 13-16 4 0-3 16 2 16 4 0 6-10 10-10 3 0 2 8 6 8 3 0 5-6 9-6 3 0 1 5 5 5s10-3 16-6 14-4 22-2"
                    stroke="#061938"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path d="M8 30h104" stroke="#c9d3e6" strokeWidth="1.4" />
                </svg>
                <span className="block text-center text-[0.66em] text-ink-400">Firma del cliente</span>
              </span>
            </div>
          </div>
        </div>

        {/* What the system books on its own */}
        <div data-on={s.reminder ? "" : undefined} className="ai-in mx-[1.2em] mb-[1.2em] flex items-center gap-[0.6em] rounded-[0.8em] bg-ink-900 px-[0.9em] py-[0.6em] text-white">
          <svg viewBox="0 0 24 24" className="h-[1.3em] w-[1.3em] text-[#8fd6ff]" aria-hidden="true">
            <rect x="3.5" y="5" width="17" height="15.5" rx="3" stroke="currentColor" strokeWidth="1.9" fill="none" />
            <path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
          <span>
            <span className="block text-[0.8em] font-semibold">Aviso de renovación programado</span>
            <span className="block text-[0.7em] text-white/60">1 nov 2027 · a ventas y al cliente</span>
          </span>
        </div>
      </div>
    </div>
  );
}
