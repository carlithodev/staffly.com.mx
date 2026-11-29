"use client";

import { useState } from "react";
import { OutlookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

type NodeId = "pay" | "wa" | "mail" | "erp";
/** Where each service sits around the system, in em of the hub (22 × 17). */
const NODES: { id: NodeId; name: string; x: number; y: number }[] = [
  { id: "pay", name: "Pasarela", x: 3.6, y: 3.2 },
  { id: "wa", name: "WhatsApp", x: 18.4, y: 3.2 },
  { id: "mail", name: "Correo", x: 18.4, y: 13.6 },
  { id: "erp", name: "Tu ERP", x: 3.6, y: 13.6 },
];
const CENTER = { x: 11, y: 8.4 };

type Line = { t: string; s: "ok" | "retry" | "info"; text: string };
type S = { at: NodeId | null; back: boolean; done: NodeId[]; warn: boolean; log: Line[]; order: boolean };
const LOG_END: Line[] = [
  { t: "12:01:02", s: "info", text: "pedido #1044 creado" },
  { t: "12:01:03", s: "ok", text: "POST /pagos → pasarela 200" },
  { t: "12:01:04", s: "ok", text: "webhook pago.aprobado" },
  { t: "12:01:04", s: "ok", text: "PUT /inventario → erp 200" },
  { t: "12:01:05", s: "retry", text: "whatsapp 503 · reintento 1/3" },
  { t: "12:01:09", s: "ok", text: "whatsapp 200" },
  { t: "12:01:09", s: "ok", text: "correo confirmación 200" },
];
/** First paint, no JS and reduced motion: the order told to everyone. */
const END: S = { at: null, back: false, done: ["pay", "erp", "wa", "mail"], warn: false, log: LOG_END, order: true };

function NodeIcon({ id }: { id: NodeId }) {
  if (id === "wa") return <WhatsAppIcon className="h-[1.5em] w-[1.5em]" />;
  if (id === "mail") return <OutlookIcon className="h-[1.5em] w-[1.5em]" />;
  if (id === "pay")
    return (
      <svg viewBox="0 0 20 20" className="h-[1.4em] w-[1.4em] text-brand-600" aria-hidden="true">
        <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" stroke="currentColor" strokeWidth="1.8" fill="none" />
        <path d="M2.5 8.2h15M5.5 12.4h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  return <MethodIcon icon="db" className="h-[1.4em] w-[1.4em] text-brand-600" />;
}

/**
 * "Así viaja un dato" (/methodology/integration, Ian 2026-11-27): an order
 * comes into the system and every connected tool hears about it: the charge
 * goes to the payment gateway and its webhook comes back, the ERP's stock is
 * updated, WhatsApp fails once and is retried until it answers, and the
 * confirmation goes out by mail; the log beside it tells it line by line.
 * Generic, no character.
 *
 * React state + CSS (the request moves by transform), everything in em.
 */
export function IntegrationHub() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const log = (l: Line) => setS((x) => ({ ...x, log: [...x.log, l].slice(-7) }));
    const done = (id: NodeId) => setS((x) => ({ ...x, done: [...x.done, id] }));
    await wait(1500);
    for (;;) {
      setS({ at: null, back: false, done: [], warn: false, log: [], order: false });
      await wait(700);
      up({ order: true });
      log(LOG_END[0]);
      await wait(900);
      up({ at: "pay" });
      log(LOG_END[1]);
      await wait(1100);
      up({ back: true });
      log(LOG_END[2]);
      await wait(900);
      done("pay");
      up({ at: "erp", back: false });
      log(LOG_END[3]);
      await wait(1000);
      done("erp");
      up({ at: "wa" });
      await wait(800);
      up({ warn: true });
      log(LOG_END[4]);
      await wait(1300);
      up({ warn: false });
      log(LOG_END[5]);
      done("wa");
      await wait(700);
      up({ at: "mail" });
      await wait(900);
      done("mail");
      log(LOG_END[6]);
      up({ at: null });
      await wait(3600);
    }
  });

  const target = s.at ? NODES.find((n) => n.id === s.at)! : null;
  const dot = target && !s.back ? { x: target.x - CENTER.x, y: target.y - CENTER.y } : { x: 0, y: 0 };

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="grid grid-cols-[22em_minmax(0,1fr)] items-center gap-[1.2em] text-[calc(100cqw/40)]">
        {/* The system and the tools around it */}
        <div className="relative h-[17em] w-[22em]">
          <svg viewBox="0 0 22 17" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {NODES.map((n) => (
              <line
                key={n.id}
                x1={CENTER.x}
                y1={CENTER.y}
                x2={n.x}
                y2={n.y}
                strokeWidth="0.12"
                strokeDasharray="0.35 0.35"
                className={`transition-[stroke] duration-300 ${s.at === n.id ? "stroke-brand-500" : s.done.includes(n.id) ? "stroke-ok-600" : "stroke-ink-200"}`}
              />
            ))}
          </svg>

          {/* The request, travelling */}
          <span
            className={`absolute left-0 top-0 h-[0.8em] w-[0.8em] rounded-full bg-brand-500 shadow-[0_0_0_0.3em_var(--color-brand-100)] transition-[transform,opacity] duration-700 ease-in-out ${s.at ? "opacity-100" : "opacity-0"}`}
            style={{ transform: `translate(${CENTER.x + dot.x - 0.4}em, ${CENTER.y + dot.y - 0.4}em)` }}
          />

          {/* Your system */}
          <span
            className="absolute grid h-[4.6em] w-[6.4em] place-items-center rounded-[1.1em] bg-ink-900 text-center shadow-window"
            style={{ left: `${CENTER.x - 3.2}em`, top: `${CENTER.y - 2.3}em` }}
          >
            <span>
              <span className="block text-[0.78em] font-semibold text-white">Tu sistema</span>
              <span key={String(s.order)} className={`ai-swap block font-mono text-[0.6em] ${s.order ? "text-[#8fd6ff]" : "text-white/40"}`}>
                {s.order ? "pedido #1044" : "esperando…"}
              </span>
            </span>
          </span>

          {NODES.map((n) => {
            const ok = s.done.includes(n.id);
            const warn = s.warn && n.id === "wa";
            return (
              <span key={n.id} className="absolute flex w-[6em] flex-col items-center" style={{ left: `${n.x - 3}em`, top: `${n.y - 1.6}em` }}>
                <span data-on={s.at === n.id ? "" : undefined} className="ap-phone relative grid h-[3.2em] w-[3.2em] place-items-center rounded-[0.9em] bg-white shadow-card">
                  <NodeIcon id={n.id} />
                  {(ok || warn) && (
                    <span
                      className={`ai-tick absolute -right-[0.4em] -top-[0.4em] grid h-[1.3em] w-[1.3em] place-items-center rounded-full text-white ${warn ? "bg-warn-600" : "bg-ok-600"}`}
                    >
                      {warn ? <span className="text-[0.7em] font-bold">!</span> : <MethodIcon icon="check" className="h-[0.8em] w-[0.8em]" />}
                    </span>
                  )}
                </span>
                <span className="mt-[0.35em] text-[0.7em] font-medium text-ink-700">{n.name}</span>
              </span>
            );
          })}
        </div>

        {/* The log */}
        <div className="h-[17em] overflow-hidden rounded-[1.2em] bg-ink-900 px-[0.9em] py-[0.8em] shadow-window">
          <span className="block font-mono text-[0.62em] text-white/40">conexiones.log</span>
          <ul className="mt-[0.6em] space-y-[0.55em]">
            {s.log.map((l, i) => (
              <li key={`${l.t}${l.text}`} className={`font-mono text-[0.6em] leading-[1.4] ${i === s.log.length - 1 && s.at ? "ap-entry" : ""}`}>
                <span className="text-white/35">{l.t} </span>
                <span className={l.s === "ok" ? "text-[#5fe890]" : l.s === "retry" ? "text-[#ffcf5c]" : "text-[#8fd6ff]"}>{l.s === "info" ? "info" : l.s} </span>
                <span className="text-white/85">{l.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
