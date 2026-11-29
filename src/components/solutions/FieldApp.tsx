"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Tick } from "./sceneKit";

const STOPS = [
  { name: "Hotel Mar", what: "Uniformes", addr: "Blvd. Costero 88", order: "1051", time: "9:15" },
  { name: "Café Norte", what: "12 cajas", addr: "Av. Juárez 120", order: "1052", time: "10:42" },
  { name: "Gym Sur", what: "8 cajas", addr: "Calle 5 #44", order: "1053", time: "11:30" },
];

type Press = "row" | "photo" | "sign" | "done" | null;
type S = { screen: "route" | "stop"; k: number; photo: boolean; sign: boolean; done: boolean; press: Press; delivered: number[] };

/** First paint: Café Norte just delivered, with its photo and signature. */
const END: S = { screen: "stop", k: 1, photo: true, sign: true, done: true, press: null, delivered: [0, 1] };

const S_ = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Camera() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8L10 3.8h4L15.7 6h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" {...S_} />
      <circle cx="12" cy="12.4" r="3.4" {...S_} />
    </svg>
  );
}

function Pen() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path d="M15.5 4.5l4 4L9 19H5v-4z" {...S_} />
    </svg>
  );
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" {...S_} />
      <circle cx="12" cy="10" r="2.4" {...S_} />
    </svg>
  );
}

/**
 * "Apps para tu negocio" (/solutions/apps, Ian 2026-11-26): the app of the
 * person who delivers. From the route they open the stop, take the photo, the
 * client signs on the screen and it's delivered. The office sees it come in
 * with photo, signature and GPS, and the client sees their order arrive: the
 * three apps of the section (team, clients, admin) in one go.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced
 * motion = Café Norte delivered.
 */
export function FieldApp() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1600);
    for (;;) {
      setS({ screen: "route", k: 1, photo: false, sign: false, done: false, press: null, delivered: [0] });
      for (let k = 1; k < STOPS.length; k++) {
        await wait(1500);
        up({ press: "row", k });
        await wait(380);
        up({ screen: "stop", press: null, photo: false, sign: false, done: false });
        await wait(1100);
        up({ press: "photo" });
        await wait(380);
        up({ press: null, photo: true });
        await wait(1100);
        up({ press: "sign" });
        await wait(380);
        up({ press: null, sign: true });
        await wait(1500);
        up({ press: "done" });
        await wait(380);
        setS((x) => ({ ...x, press: null, done: true, delivered: [...x.delivered, k] }));
        await wait(2600);
        up({ screen: "route" });
      }
      await wait(2200);
    }
  });

  const stop = STOPS[s.k];
  const delivered = (i: number) => s.delivered.includes(i);
  const next = STOPS.findIndex((_, i) => !delivered(i));
  const clientStep = s.screen === "stop" && s.done ? 2 : 1;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex items-stretch gap-[1.4em] text-[calc(100cqw/40)]">
        <PhoneFrame className="h-[29em] w-[15em] shrink-0">
          {s.screen === "route" ? (
            <div key="route" className="ai-swap flex flex-1 flex-col px-[0.8em] pt-[0.8em]">
              <span className="text-[0.72em] text-ink-400">Repartidor · Luis R.</span>
              <span className="text-[1.15em] font-semibold text-ink-900">Ruta de hoy</span>
              {/* The route on a tiny map */}
              <svg viewBox="0 0 120 46" className="mt-[0.6em] w-full rounded-[0.7em] bg-brand-50" aria-hidden="true">
                <path d="M10 36C30 34 34 14 56 16s30 18 54 6" stroke="#a9c4ee" strokeWidth="3" strokeDasharray="5 5" strokeLinecap="round" fill="none" />
                {[
                  [10, 36],
                  [56, 16],
                  [110, 22],
                ].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="5" fill={delivered(i) ? "#1a7f43" : i === next ? "#294dfe" : "#ffffff"} stroke="#294dfe" strokeWidth={delivered(i) || i === next ? 0 : 2} />
                ))}
              </svg>
              <ul className="mt-[0.7em] space-y-[0.45em]">
                {STOPS.map((p, i) => (
                  <li
                    key={p.name}
                    data-on={i === next ? "" : undefined}
                    data-press={s.press === "row" && i === s.k ? "" : undefined}
                    className="ec-row ap-tap flex items-center gap-[0.55em] rounded-[0.75em] p-[0.55em]"
                  >
                    <span
                      className={`grid h-[1.7em] w-[1.7em] shrink-0 place-items-center rounded-full text-[0.78em] font-semibold ${delivered(i) ? "bg-ok-50 text-ok-600" : i === next ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-500"}`}
                    >
                      {delivered(i) ? <Tick className="h-[0.9em] w-[0.9em]" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.86em] font-medium text-ink-900">{p.name}</span>
                      <span className="block text-[0.7em] text-ink-400">{delivered(i) ? `Entregado · ${p.time}` : p.what}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div key={`stop-${s.k}`} className="ai-swap flex flex-1 flex-col px-[0.8em] pt-[0.8em]">
              <span className="text-[0.72em] text-ink-400">‹ Ruta · Pedido {stop.order}</span>
              <span className="text-[1.15em] font-semibold text-ink-900">{stop.name}</span>
              <span className="mt-[0.2em] flex items-center gap-[0.3em] text-[0.72em] text-ink-500">
                <span className="h-[1em] w-[1em] text-brand-500">
                  <Pin />
                </span>
                {stop.addr} · {stop.what}
              </span>

              {/* Photo */}
              <div data-press={s.press === "photo" ? "" : undefined} className="ap-tap mt-[0.8em] flex items-center gap-[0.6em] rounded-[0.75em] bg-ink-50 p-[0.5em]">
                <span className={`grid h-[2.6em] w-[2.6em] shrink-0 place-items-center overflow-hidden rounded-[0.55em] ${s.photo ? "bg-[linear-gradient(160deg,#d9c3a0,#b48d5c)]" : "bg-white text-ink-400"}`}>
                  {s.photo ? (
                    <svg viewBox="0 0 24 24" className="ai-swap h-[1.8em] w-[1.8em]" aria-hidden="true">
                      <path d="M4 9l8-4 8 4v8l-8 4-8-4z" fill="#f2e2c4" />
                      <path d="M4 9l8 4 8-4M12 13v8" stroke="#a37a46" strokeWidth="1.2" fill="none" />
                    </svg>
                  ) : (
                    <span className="h-[1.4em] w-[1.4em]">
                      <Camera />
                    </span>
                  )}
                </span>
                <span className="flex-1 text-[0.8em] font-medium text-ink-900">{s.photo ? "Foto de evidencia" : "Tomar foto"}</span>
                {s.photo && <Tick className="ai-swap h-[1em] w-[1em] text-ok-600" />}
              </div>

              {/* Signature */}
              <div data-press={s.press === "sign" ? "" : undefined} className="ap-tap mt-[0.5em] rounded-[0.75em] bg-ink-50 p-[0.5em]">
                <span className="flex items-center gap-[0.4em] text-[0.8em] font-medium text-ink-900">
                  <span className="h-[1.1em] w-[1.1em] text-ink-400">
                    <Pen />
                  </span>
                  <span className="flex-1">Firma del cliente</span>
                  {s.sign && <Tick className="ai-swap h-[1em] w-[1em] text-ok-600" />}
                </span>
                <svg viewBox="0 0 120 34" className="mt-[0.3em] w-full rounded-[0.5em] bg-white" aria-hidden="true">
                  <path
                    data-on={s.sign ? "" : undefined}
                    pathLength={1}
                    className="ap-sign"
                    d="M12 24c6-12 10-16 13-16 4 0-3 16 2 16 4 0 6-10 10-10 3 0 2 8 6 8 3 0 5-6 9-6 3 0 1 5 5 5s10-3 16-6 14-4 22-2"
                    stroke="#061938"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path d="M10 29h100" stroke="#dbe6f8" strokeWidth="1.2" />
                </svg>
              </div>

              <span
                data-press={s.press === "done" ? "" : undefined}
                className={`ap-tap mb-[0.8em] mt-auto flex items-center justify-center gap-[0.4em] rounded-full py-[0.6em] text-[0.86em] font-semibold text-white transition-colors duration-300 ${s.done ? "bg-ok-600" : "bg-brand-500"}`}
              >
                {s.done ? (
                  <>
                    <Tick className="h-[1em] w-[1em]" /> Entregado
                  </>
                ) : (
                  "Marcar entregado"
                )}
              </span>
            </div>
          )}
        </PhoneFrame>

        <div className="flex min-w-0 flex-1 flex-col gap-[1.1em]">
          {/* The office */}
          <div className="flex-1 rounded-[1.1em] bg-surface-raised p-[0.9em] shadow-window">
            <span className="flex items-center gap-[0.5em]">
              <span className="h-[1.1em] w-[1.1em] rounded-[0.3em] bg-brand-500" />
              <span className="flex-1 text-[0.92em] font-semibold text-ink-900">Oficina</span>
              <span className="text-[0.72em] text-ink-400">Entregas de hoy</span>
            </span>
            <ul className="mt-[0.7em] space-y-[0.5em]">
              {[...s.delivered].reverse().map((i) => (
                <li key={STOPS[i].name} className="ap-entry rounded-[0.7em] bg-ink-50 px-[0.7em] py-[0.55em]">
                  <span className="flex items-center gap-[0.5em]">
                    <span className="min-w-0 flex-1 truncate text-[0.88em] font-medium text-ink-900">{STOPS[i].name}</span>
                    <span className="text-[0.72em] tabular-nums text-ink-400">{STOPS[i].time}</span>
                  </span>
                  <span className="mt-[0.3em] flex gap-[0.8em] text-[0.7em] text-ok-600">
                    {["Foto", "Firma", "GPS"].map((t) => (
                      <span key={t} className="flex items-center gap-[0.25em]">
                        <Tick className="h-[1em] w-[1em]" />
                        {t}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The client */}
          <div className="rounded-[1.1em] bg-surface-raised p-[0.9em] shadow-window">
            <span className="flex items-center gap-[0.5em]">
              <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full bg-brand-100 text-[0.7em] font-semibold text-brand-600">C</span>
              <span className="flex-1 truncate text-[0.88em] font-semibold text-ink-900">Tu cliente · {stop.name}</span>
            </span>
            <div className="mt-[0.8em] flex items-center">
              {["Preparando", "En camino", "Entregado"].map((t, i) => (
                <span key={t} className="flex flex-1 flex-col items-center gap-[0.35em] text-center">
                  <span
                    className={`grid h-[1.5em] w-[1.5em] place-items-center rounded-full transition-colors duration-300 ${i <= clientStep ? (i === 2 ? "bg-ok-600 text-white" : "bg-brand-500 text-white") : "bg-ink-100 text-ink-400"}`}
                  >
                    {i <= clientStep && <Tick className="h-[0.9em] w-[0.9em]" />}
                  </span>
                  <span className={`text-[0.66em] ${i === clientStep ? "font-semibold text-ink-900" : "text-ink-400"}`}>{t}</span>
                </span>
              ))}
            </div>
            <span key={clientStep} className="ai-swap mt-[0.7em] block text-center text-[0.74em] text-ink-500">
              {clientStep === 2 ? "Tu pedido llegó. ¡Gracias!" : "Tu pedido va en camino"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
