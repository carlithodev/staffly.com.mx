"use client";

import Image from "next/image";
import { useState } from "react";
import face from "@/assets/effly-page6/face.webp";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";

type Row = { id: string; car: string; owner: string; st: "En taller" | "Listo" | "Avisado" | "Nueva" };
type Msg = { id: number; from: "me" | "effly"; text: string };

const ROWS: Row[] = [
  { id: "1045", car: "Ranger 2021", owner: "Pedro L.", st: "Listo" },
  { id: "1044", car: "Aveo 2017", owner: "Sofía R.", st: "En taller" },
  { id: "1043", car: "Jetta 2018", owner: "Marta G.", st: "Listo" },
  { id: "1042", car: "March 2020", owner: "Luis A.", st: "En taller" },
];
const NEW: Row = { id: "1046", car: "Versa 2019", owner: "Carlos M.", st: "Nueva" };

/** The conversation: what the team asks and what E-ffly answers and does. */
const TALK = [
  { ask: "¿Qué autos están listos?", reply: "Hay 2 listos: la Ranger y el Jetta." },
  { ask: "Avísales a sus dueños.", reply: "Listo, les mandé un WhatsApp." },
  { ask: "Abre una orden para el Versa de Carlos.", reply: "Creada: orden 1046." },
];

type S = { rows: Row[]; msgs: Msg[]; typing: boolean; lit: string[] };

const done = (): S => ({
  rows: [NEW, ...ROWS.map((r) => (r.st === "Listo" ? { ...r, st: "Avisado" as const } : r))],
  msgs: TALK.flatMap((t, i) => [
    { id: i * 2, from: "me" as const, text: t.ask },
    { id: i * 2 + 1, from: "effly" as const, text: t.reply },
  ]).slice(-4),
  typing: false,
  lit: ["1046"],
});
/** First paint, no JS and reduced motion: the whole conversation done. */
const END = done();

const PILL: Record<Row["st"], string> = {
  "En taller": "bg-brand-50 text-brand-600",
  Listo: "bg-ok-50 text-ok-600",
  Avisado: "bg-ok-600 text-white",
  Nueva: "bg-warn-50 text-warn-600",
};

/**
 * "E-ffly se adapta a tu sistema" (/solutions/custom-software, Ian
 * 2026-11-26): E-ffly inside the workshop's own system. The team asks which
 * cars are ready and it marks them in the table, tells their owners and
 * opens a new order: it knows the system's modules and data and works there.
 *
 * React state + CSS, everything in em.
 */
export function EfflyInSystem() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    let id = 100;
    const say = (from: Msg["from"], text: string) => setS((x) => ({ ...x, typing: false, msgs: [...x.msgs, { id: ++id, from, text }].slice(-4) }));
    await wait(1800);
    for (;;) {
      setS({ rows: ROWS, msgs: [], typing: false, lit: [] });
      await wait(900);
      // Which cars are ready?
      say("me", TALK[0].ask);
      await wait(500);
      setS((x) => ({ ...x, typing: true }));
      await wait(1000);
      say("effly", TALK[0].reply);
      setS((x) => ({ ...x, lit: ["1045", "1043"] }));
      await wait(2000);
      // Tell their owners.
      say("me", TALK[1].ask);
      await wait(500);
      setS((x) => ({ ...x, typing: true }));
      await wait(1000);
      say("effly", TALK[1].reply);
      setS((x) => ({ ...x, rows: x.rows.map((r) => (r.st === "Listo" ? { ...r, st: "Avisado" } : r)) }));
      await wait(2000);
      // Open a new order.
      say("me", TALK[2].ask);
      await wait(500);
      setS((x) => ({ ...x, typing: true, lit: [] }));
      await wait(1100);
      say("effly", TALK[2].reply);
      setS((x) => ({ ...x, rows: [NEW, ...x.rows], lit: ["1046"] }));
      await wait(3200);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="taller-rios.app/ordenes" />
        <div className="flex h-[25em]">
          {/* The workshop's system */}
          <div className="min-w-0 flex-1 p-[1.1em]">
            <span className="flex gap-[0.3em]">
              {["Órdenes", "Presupuestos", "Refacciones"].map((t, i) => (
                <span key={t} className={`rounded-full px-[0.65em] py-[0.2em] text-[0.74em] font-medium ${i === 0 ? "bg-brand-50 text-brand-600" : "text-ink-400"}`}>
                  {t}
                </span>
              ))}
            </span>
            <span className="mt-[0.8em] block text-[1.05em] font-semibold text-ink-900">Órdenes de servicio</span>
            <ul className="mt-[0.6em] space-y-[0.4em]">
              {s.rows.slice(0, 5).map((r) => (
                <li
                  key={r.id}
                  data-on={s.lit.includes(r.id) ? "" : undefined}
                  className={`ec-row flex items-center gap-[0.5em] rounded-[0.6em] px-[0.65em] py-[0.45em] ${r.id === NEW.id ? "ap-entry" : ""}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.86em] font-medium text-ink-900">{r.car}</span>
                    <span className="block truncate text-[0.72em] text-ink-400">
                      #{r.id} · {r.owner}
                    </span>
                  </span>
                  <span key={r.st} className={`ai-swap flex items-center gap-[0.25em] whitespace-nowrap rounded-full px-[0.55em] py-[0.15em] text-[0.72em] font-medium ${PILL[r.st]}`}>
                    {r.st === "Avisado" && <Tick className="h-[0.9em] w-[0.9em]" />}
                    {r.st}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* E-ffly, docked in the system */}
          <div className="flex w-[15em] shrink-0 flex-col border-l border-ink-100 bg-ink-50/70">
            <span className="flex items-center gap-[0.55em] border-b border-ink-100 px-[0.8em] py-[0.6em]">
              <Image src={face} alt="" sizes="(min-width: 64rem) 72px, 5vw" className="h-[2em] w-auto" />
              <span>
                <span className="block text-[0.88em] font-semibold text-ink-900">E-ffly</span>
                <span className="block text-[0.68em] text-ok-600">Conoce tu sistema</span>
              </span>
            </span>
            <div className="flex flex-1 flex-col justify-end gap-[0.5em] overflow-hidden p-[0.7em]">
              {s.msgs.map((m) => (
                <span
                  key={m.id}
                  className={`ap-entry max-w-[90%] rounded-[0.9em] px-[0.7em] py-[0.45em] text-[0.76em] leading-[1.35] ${
                    m.from === "me" ? "self-end rounded-br-[0.3em] bg-brand-500 text-white" : "self-start rounded-bl-[0.3em] bg-white text-ink-900 shadow-card"
                  }`}
                >
                  {m.text}
                </span>
              ))}
              {s.typing && (
                <span className="ap-entry flex gap-[0.25em] self-start rounded-[0.9em] bg-white px-[0.7em] py-[0.6em] shadow-card">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-[0.4em] w-[0.4em] rounded-full bg-ink-300" />
                  ))}
                </span>
              )}
            </div>
            <span className="mx-[0.7em] mb-[0.7em] rounded-full bg-white px-[0.8em] py-[0.45em] text-[0.72em] text-ink-400 shadow-card">Pregúntale a E-ffly…</span>
          </div>
        </div>
      </div>
    </div>
  );
}
