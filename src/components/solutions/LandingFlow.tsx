"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Photo, Tick } from "./sceneKit";

const PERKS = ["Grupos pequeños", "Juegos y proyectos", "Lunes a viernes"];
const FIELDS = [
  ["Nombre del alumno", "Mateo Ruiz"],
  ["WhatsApp", "55 •••• 2841"],
];
type Row = { name: string; from: string; when: string };
const ROWS: Row[] = [
  { name: "Sofía Treviño", from: "Búsqueda", when: "12 min" },
  { name: "Diego Carmona", from: "Anuncio en redes", when: "40 min" },
  { name: "Valeria Sosa", from: "WhatsApp", when: "1 h" },
];
const NEW: Row = { name: "Mateo Ruiz", from: "Anuncio en redes", when: "ahora" };
/** Sign-ups by where they came from, before and after the new one. */
const SOURCES: [string, number, number][] = [
  ["Anuncio en redes", 21, 22],
  ["Búsqueda", 11, 11],
  ["WhatsApp", 5, 5],
];

type Press = "more" | "cta" | "send" | null;
type S = { step: 0 | 1 | 2 | 3; fields: number; press: Press };
/** First paint, no JS and reduced motion: the place booked and counted. */
const END: S = { step: 3, fields: FIELDS.length, press: null };

/**
 * "Una página, un solo objetivo" (/solutions/web-development, Ian
 * 2026-11-26): a made-up school's summer course. An ad on social media leads
 * to its landing page, one button, a short form, and the sign-up shows up in
 * the school's panel, with where it came from.
 *
 * React state + CSS, everything in em.
 */
export function LandingFlow() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ step: 0, fields: 0, press: null });
      await wait(1900);
      up({ press: "more" });
      await wait(320);
      up({ press: null, step: 1 });
      await wait(2500);
      up({ press: "cta" });
      await wait(320);
      up({ press: null, step: 2 });
      await wait(500);
      for (let f = 1; f <= FIELDS.length; f++) {
        up({ fields: f });
        await wait(480);
      }
      await wait(250);
      up({ press: "send" });
      await wait(320);
      up({ press: null, step: 3 });
      await wait(3600);
    }
  });

  const done = s.step === 3;
  const rows = done ? [NEW, ...ROWS] : ROWS;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex items-center gap-[1.4em] text-[calc(100cqw/40)]">
        {/* The visitor's phone */}
        <PhoneFrame lit={s.step === 1 || s.step === 2} className="h-[29em] w-[15.5em] shrink-0">
          <div key={s.step === 0 ? "feed" : "page"} className="ai-swap relative flex min-h-0 flex-1 flex-col">
            {s.step === 0 ? (
              <div className="px-[0.8em] pt-[0.6em]">
                <span className="flex items-center gap-[0.5em]">
                  <span className="grid h-[1.9em] w-[1.9em] place-items-center rounded-full bg-brand-500 text-[0.8em] font-bold text-white">F</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.82em] font-semibold leading-[1.2] text-ink-900">Escuela Faro</span>
                    <span className="block text-[0.68em] text-ink-400">Publicidad</span>
                  </span>
                </span>
                <span className="relative mt-[0.6em] block">
                  <Photo tone="sky" className="aspect-square rounded-[0.7em]" />
                  <span className="absolute inset-x-[0.7em] bottom-[0.7em] text-[1.35em] font-bold leading-[1.05] tracking-[-0.02em] text-ink-900">Curso de verano</span>
                </span>
                <span className="mt-[0.55em] block text-[0.76em] leading-[1.35] text-ink-700">Inscripciones abiertas. Aparta su lugar.</span>
                <span
                  data-press={s.press === "more" ? "" : undefined}
                  className="ap-tap mt-[0.6em] block rounded-[0.6em] bg-brand-500 py-[0.5em] text-center text-[0.8em] font-semibold text-white"
                >
                  Más información
                </span>
                {/* The next post, peeking */}
                <span className="mt-[1em] flex items-center gap-[0.5em]">
                  <span className="h-[1.9em] w-[1.9em] rounded-full bg-ink-100" />
                  <span className="h-[0.6em] w-[6em] rounded-full bg-ink-100" />
                </span>
                <Photo tone="green" className="mt-[0.6em] aspect-[2/1] rounded-[0.7em]" />
              </div>
            ) : (
              <>
                <span className="mx-[0.7em] mt-[0.45em] block truncate rounded-full bg-ink-50 px-[0.7em] py-[0.2em] font-mono text-[0.62em] text-ink-500">
                  escuelafaro.mx/verano?utm_source=redes
                </span>
                <div className="px-[0.9em] pt-[0.8em]">
                  <span className="inline-block rounded-full bg-brand-50 px-[0.6em] py-[0.15em] text-[0.68em] font-semibold text-brand-600">Curso de verano</span>
                  <span className="mt-[0.45em] block text-[1.3em] font-bold leading-[1.08] tracking-[-0.02em] text-ink-900">Un verano para aprender inglés jugando</span>
                  <ul className="mt-[0.7em] space-y-[0.4em]">
                    {PERKS.map((p) => (
                      <li key={p} className="flex items-center gap-[0.45em] text-[0.78em] text-ink-700">
                        <span className="grid h-[1.25em] w-[1.25em] place-items-center rounded-full bg-ok-50 text-ok-600">
                          <Tick className="h-[0.8em] w-[0.8em]" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <span
                    data-press={s.press === "cta" ? "" : undefined}
                    className="ap-tap mt-[0.9em] block rounded-full bg-brand-500 py-[0.6em] text-center text-[0.84em] font-semibold text-white"
                  >
                    Apartar su lugar
                  </span>
                  <span className="mt-[0.9em] flex items-center gap-[0.6em]">
                    <Photo tone="sand" className="h-[3.2em] w-[4.4em] shrink-0 rounded-[0.6em]" />
                    <span className="text-[0.72em] leading-[1.35] text-ink-500">Del 7 de julio al 15 de agosto, de 9:00 a 13:00.</span>
                  </span>
                </div>

                {/* The short form, as a sheet */}
                <div data-on={s.step >= 2 ? "" : undefined} className="ap-push absolute inset-x-0 bottom-0 rounded-t-[1.2em] bg-white px-[0.9em] pb-[1em] pt-[0.9em] shadow-window">
                  {done ? (
                    <span key="done" className="ai-swap flex flex-col items-center py-[0.6em] text-center">
                      <span className="grid h-[2.4em] w-[2.4em] place-items-center rounded-full bg-ok-600 text-white">
                        <Tick className="h-[1.3em] w-[1.3em]" />
                      </span>
                      <span className="mt-[0.5em] text-[0.95em] font-semibold text-ink-900">¡Lugar apartado!</span>
                      <span className="text-[0.74em] text-ink-500">Te escribimos por WhatsApp.</span>
                    </span>
                  ) : (
                    <span className="block space-y-[0.5em]">
                      <span className="block text-[0.92em] font-semibold text-ink-900">Aparta su lugar</span>
                      {FIELDS.map(([label, value], i) => (
                        <span key={label} className="block">
                          <span className="block text-[0.64em] font-medium text-ink-500">{label}</span>
                          <span data-on={s.fields === i ? "" : undefined} className="ec-row mt-[0.15em] block h-[1.9em] rounded-[0.5em] px-[0.6em] text-[0.78em] leading-[1.9em] text-ink-900">
                            {s.fields > i ? value : ""}
                          </span>
                        </span>
                      ))}
                      <span data-press={s.press === "send" ? "" : undefined} className="ap-tap block rounded-full bg-brand-500 py-[0.5em] text-center text-[0.8em] font-semibold text-white">
                        Apartar
                      </span>
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        </PhoneFrame>

        {/* The school's panel */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-[1.2em] bg-surface-raised p-[1.1em] shadow-window">
          <span className="block text-[0.74em] font-medium text-ink-400">Curso de verano</span>
          <span className="flex items-baseline gap-[0.4em]">
            <span key={done ? 38 : 37} className="ai-swap text-[2.3em] font-semibold tabular-nums tracking-[-0.02em] text-ink-900">
              {done ? 38 : 37}
            </span>
            <span className="text-[0.82em] text-ink-500">registros</span>
          </span>

          <span className="mt-[0.9em] block text-[0.74em] font-medium text-ink-700">De dónde llegan</span>
          <ul className="mt-[0.45em] space-y-[0.45em]">
            {SOURCES.map(([name, before, after], i) => {
              const n = done ? after : before;
              return (
                <li key={name}>
                  <span className="flex text-[0.7em] text-ink-500">
                    <span className="flex-1 truncate">{name}</span>
                    <span key={n} className="ai-swap tabular-nums">
                      {n}
                    </span>
                  </span>
                  <span className="mt-[0.2em] block h-[0.45em] rounded-full bg-ink-100">
                    <span
                      className={`block h-full origin-left rounded-full transition-transform duration-700 ${i === 0 ? "bg-brand-500" : "bg-brand-200"}`}
                      style={{ transform: `scaleX(${n / 24})` }}
                    />
                  </span>
                </li>
              );
            })}
          </ul>

          <span className="mt-[1em] block text-[0.74em] font-medium text-ink-700">Últimos</span>
          <ul className="mt-[0.4em] space-y-[0.35em]">
            {rows.slice(0, 3).map((r) => (
              <li
                key={r.name}
                data-on={r === NEW ? "" : undefined}
                className={`ec-row flex items-center gap-[0.5em] rounded-[0.55em] px-[0.55em] py-[0.35em] ${r === NEW ? "ap-entry" : ""}`}
              >
                <span className="grid h-[1.6em] w-[1.6em] shrink-0 place-items-center rounded-full bg-brand-50 text-[0.7em] font-semibold text-brand-600">{r.name[0]}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.76em] font-medium text-ink-900">{r.name}</span>
                  <span className="block truncate text-[0.64em] text-ink-400">{r.from}</span>
                </span>
                <span className="text-[0.62em] text-ink-400">{r.when}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
