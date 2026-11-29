"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Photo, Tick, WindowBar } from "./sceneKit";

const QUERY = "pastelería cerca de mí";
const MESSAGE = "Pastel de chocolate para 20, el sábado.";
const FIELDS = [
  ["Nombre", "Ana López"],
  ["Correo", "ana@correo.com"],
];
const CAKES: [string, "warm" | "sand" | "navy"][] = [
  ["Chocolate", "navy"],
  ["Tres leches", "sand"],
  ["Frutos rojos", "warm"],
];
/** The minute of each step: the same night as the hours under the text. */
const CLOCK = [40, 41, 41, 43, 43];
const STEPS = ["Alguien busca lo que vendes", "Encuentra tu sitio", "Ve tu trabajo", "Te deja sus datos", "Te llega a ti"];

type Press = "go" | "result" | "cta" | "send" | null;
type S = { step: number; typed: number; fields: number; msg: number; sent: boolean; press: Press };
/** First paint, no JS and reduced motion: the order sent and the message on the owner's phone. */
const END: S = { step: 4, typed: QUERY.length, fields: FIELDS.length, msg: MESSAGE.length, sent: true, press: null };

function MailIcon() {
  return (
    <span className="grid h-[2.1em] w-[2.1em] shrink-0 place-items-center rounded-[0.6em] bg-brand-500 text-white">
      <svg viewBox="0 0 20 20" className="h-[1.15em] w-[1.15em]" aria-hidden="true">
        <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.7" fill="none" />
        <path d="M3.5 6l6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </span>
  );
}

/** What reaches the owner: the order, from the site's form. */
function Message({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`flex gap-[0.6em] rounded-[1em] bg-white/95 p-[0.7em] shadow-window ${compact ? "items-center" : ""}`}>
      <MailIcon />
      <span className="min-w-0 flex-1">
        <span className="flex text-[0.72em] text-ink-400">
          <span className="flex-1">Correo · tu sitio</span>ahora
        </span>
        <span className="block text-[0.86em] font-semibold leading-[1.25] text-ink-900">Nuevo pedido desde tu sitio</span>
        <span className="block text-[0.78em] leading-[1.3] text-ink-500">Ana López: {MESSAGE}</span>
      </span>
    </span>
  );
}

/**
 * Intro of /solutions/web-development (Ian, 2026-11-26): from a search to a
 * new client. Someone looks for a cake shop at night, finds its site, looks
 * at its cakes and leaves an order in the form; the owner gets it on the phone.
 *
 * React state + CSS, everything in em. Narrow, the message lands inside the
 * browser instead of on a phone. Made-up business.
 */
export function WebJourney() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1400);
    for (;;) {
      setS({ step: 0, typed: 0, fields: 0, msg: 0, sent: false, press: null });
      await wait(700);
      for (let i = 1; i <= QUERY.length; i++) {
        up({ typed: i });
        await wait(55);
      }
      await wait(350);
      up({ press: "go" });
      await wait(300);
      up({ press: null, step: 1 });
      await wait(1700);
      up({ press: "result" });
      await wait(350);
      up({ press: null, step: 2 });
      await wait(2300);
      up({ press: "cta" });
      await wait(350);
      up({ press: null, step: 3 });
      await wait(550);
      for (let f = 1; f <= FIELDS.length; f++) {
        up({ fields: f });
        await wait(420);
      }
      for (let i = 2; i <= MESSAGE.length; i += 2) {
        up({ msg: i });
        await wait(45);
      }
      up({ msg: MESSAGE.length });
      await wait(450);
      up({ press: "send" });
      await wait(350);
      up({ press: null, sent: true });
      await wait(1300);
      up({ step: 4 });
      await wait(3600);
    }
  });

  const url = s.step <= 1 ? (s.step === 0 ? "buscador.com" : "buscador.com/?q=pasteleria") : s.step === 2 ? "alma-pasteleria.mx" : "alma-pasteleria.mx/pedidos";
  const view = s.step <= 1 ? "search" : s.step === 2 ? "site" : "order";

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(48rem,calc((100svh-var(--header-h))*1.55))] select-none">
      <div className="relative text-[calc(100cqw/38)] @min-[30rem]:text-[calc(100cqw/62)]">
        {/* Where we are in the story */}
        <div className="mb-[1.2em] flex justify-center">
          <span key={s.step} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.45em] text-[1.02em] font-medium text-white">
            <span className="font-mono text-[0.85em] tabular-nums text-white/55">11:{CLOCK[s.step]} p. m.</span>
            {STEPS[s.step]}
          </span>
        </div>

        <div className="flex items-end gap-[1.5em]">
          {/* The visitor's browser */}
          <div className="relative flex h-[24em] min-w-0 flex-1 flex-col overflow-hidden rounded-[1.2em] bg-surface-raised shadow-window @min-[30rem]:h-[27em]">
            <WindowBar url={url} />
            <div key={view} className="ai-swap min-h-0 flex-1">
              {view === "search" && (
                <div className="px-[1.6em] pt-[1.3em]">
                  <div className="flex items-center gap-[0.7em] rounded-full bg-white px-[1em] py-[0.6em] shadow-card ring-1 ring-ink-100">
                    <svg viewBox="0 0 20 20" className="h-[1.1em] w-[1.1em] text-ink-400" aria-hidden="true">
                      <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="2" fill="none" />
                      <path d="M13 13l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span className="flex-1 truncate text-[0.98em] text-ink-900">
                      {QUERY.slice(0, s.typed)}
                      {s.step === 0 && <span className="ml-[0.05em] inline-block h-[1.05em] w-[0.1em] translate-y-[0.15em] bg-brand-500" />}
                    </span>
                    <span data-press={s.press === "go" ? "" : undefined} className="ap-tap grid h-[1.9em] w-[1.9em] place-items-center rounded-full bg-brand-500 text-white">
                      <svg viewBox="0 0 14 14" className="h-[0.9em] w-[0.9em]" aria-hidden="true">
                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                      </svg>
                    </span>
                  </div>
                  {s.step === 1 && (
                    <ul className="mt-[1.3em] space-y-[1.2em]">
                      <li className="ap-entry">
                        <span className="flex items-center gap-[0.5em] text-[0.78em] text-ink-500">
                          <span className="h-[1.4em] w-[1.4em] rounded-full bg-[#ffb547]" />
                          <span>
                            <span className="block font-medium text-ink-900">Pastelería Alma</span>
                            alma-pasteleria.mx
                          </span>
                        </span>
                        <span
                          data-press={s.press === "result" ? "" : undefined}
                          className="ap-tap mt-[0.3em] block w-fit origin-left text-[1.1em] font-medium text-brand-600 underline decoration-brand-200 underline-offset-[0.2em]"
                        >
                          Pasteles para cada ocasión | Pastelería Alma
                        </span>
                        <span className="mt-[0.2em] block text-[0.84em] leading-[1.4] text-ink-500">Pasteles de chocolate, tres leches y frutos rojos, hechos el mismo día. Pide el tuyo en línea.</span>
                      </li>
                      {[0, 1].map((i) => (
                        <li key={i} className="ap-entry space-y-[0.45em]" style={{ animationDelay: `${(i + 1) * 120}ms` }}>
                          <span className="block h-[0.7em] w-[9em] rounded-full bg-ink-100" />
                          <span className="block h-[0.95em] w-[22em] max-w-full rounded-full bg-brand-100" />
                          <span className="block h-[0.65em] w-[28em] max-w-full rounded-full bg-ink-100" />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {view === "site" && (
                <div className="px-[1.6em] pt-[1em]">
                  <div className="flex items-center gap-[0.6em]">
                    <span className="h-[1.3em] w-[1.3em] rounded-full bg-[#ffb547]" />
                    <span className="flex-1 text-[0.95em] font-semibold text-ink-900">Pastelería Alma</span>
                    <span className="hidden gap-[1.2em] text-[0.8em] text-ink-500 @min-[30rem]:flex">
                      <span>Pasteles</span>
                      <span>Nosotros</span>
                      <span>Contacto</span>
                    </span>
                  </div>
                  <div className="mt-[1.1em] grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] items-center gap-[1.4em]">
                    <div>
                      <span className="block text-[1.75em] font-semibold leading-[1.05] tracking-[-0.02em] text-ink-900">Pasteles para cada ocasión</span>
                      <span className="mt-[0.5em] block text-[0.86em] leading-[1.4] text-ink-500">Hechos el mismo día, con lo que tú elijas.</span>
                      <span
                        data-press={s.press === "cta" ? "" : undefined}
                        className="ap-tap mt-[0.9em] inline-block rounded-full bg-brand-500 px-[1.1em] py-[0.45em] text-[0.86em] font-semibold text-white"
                      >
                        Pide el tuyo
                      </span>
                    </div>
                    <Photo tone="warm" className="aspect-[16/10] rounded-[0.9em]" />
                  </div>
                  <div className="mt-[1.1em] grid grid-cols-3 gap-[0.9em]">
                    {CAKES.map(([name, tone], i) => (
                      <span key={name} className="ap-entry" style={{ animationDelay: `${200 + i * 110}ms` }}>
                        <Photo tone={tone} className="aspect-[5/2] rounded-[0.7em]" />
                        <span className="mt-[0.4em] block text-[0.8em] font-medium text-ink-900">{name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {view === "order" && (
                <div className="px-[1.6em] pt-[1.2em]">
                  <span className="block text-[1.4em] font-semibold tracking-[-0.01em] text-ink-900">Haz tu pedido</span>
                  {s.sent ? (
                    <span key="sent" className="ai-swap mt-[1.4em] flex flex-col items-center rounded-[1em] bg-ok-50 px-[1.2em] py-[1.6em] text-center">
                      <span className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-ok-600 text-white">
                        <Tick className="h-[1.4em] w-[1.4em]" />
                      </span>
                      <span className="mt-[0.7em] text-[1.1em] font-semibold text-ink-900">¡Gracias, Ana!</span>
                      <span className="text-[0.86em] text-ink-500">Te escribimos para confirmar tu pedido.</span>
                    </span>
                  ) : (
                    <div className="mt-[0.9em] space-y-[0.7em]">
                      {FIELDS.map(([label, value], i) => (
                        <span key={label} className="block">
                          <span className="block text-[0.74em] font-medium text-ink-500">{label}</span>
                          <span
                            data-on={s.fields === i ? "" : undefined}
                            className="ec-row mt-[0.2em] block h-[2.1em] rounded-[0.55em] px-[0.7em] text-[0.9em] leading-[2.1em] text-ink-900"
                          >
                            {s.fields > i ? value : ""}
                          </span>
                        </span>
                      ))}
                      <span className="block">
                        <span className="block text-[0.74em] font-medium text-ink-500">¿Qué pastel quieres?</span>
                        <span
                          data-on={s.fields >= FIELDS.length && s.msg < MESSAGE.length ? "" : undefined}
                          className="ec-row mt-[0.2em] block h-[3.6em] rounded-[0.55em] px-[0.7em] py-[0.45em] text-[0.9em] leading-[1.35] text-ink-900"
                        >
                          {MESSAGE.slice(0, s.msg)}
                        </span>
                      </span>
                      <span
                        data-press={s.press === "send" ? "" : undefined}
                        className="ap-tap inline-block rounded-full bg-brand-500 px-[1.2em] py-[0.5em] text-[0.88em] font-semibold text-white"
                      >
                        Enviar pedido
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Narrow: the message lands here */}
            <div data-on={s.step === 4 ? "" : undefined} className="ap-push absolute inset-x-[1.2em] bottom-[1.2em] @min-[30rem]:hidden">
              <Message compact />
            </div>
          </div>

          {/* The owner's phone, locked */}
          <PhoneFrame lit={s.step === 4} className="hidden h-[26em] w-[13em] shrink-0 @min-[30rem]:block">
            <div className="flex flex-1 flex-col bg-gradient-to-b from-ink-800 to-brand-700 px-[0.7em] text-white">
              <span className="mt-[1.6em] block text-center text-[0.78em] text-white/70">martes 14</span>
              <span className="block text-center text-[3.1em] font-semibold leading-[1.05] tracking-[-0.03em] tabular-nums">11:43</span>
              <div data-on={s.step === 4 ? "" : undefined} className="ap-push mt-[1.4em] text-[0.9em]">
                <Message />
              </div>
            </div>
          </PhoneFrame>
        </div>
      </div>
    </div>
  );
}
