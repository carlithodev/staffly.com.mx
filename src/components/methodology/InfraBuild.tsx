"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

type Item = "net" | "servers" | "db" | "storage" | "domain" | "https";
const PLAN: { id: Item; name: string }[] = [
  { id: "net", name: "red privada" },
  { id: "servers", name: "servidores ×2" },
  { id: "db", name: "base de datos" },
  { id: "storage", name: "almacenamiento" },
  { id: "domain", name: "dominio" },
  { id: "https", name: "certificado HTTPS" },
];

/** Where each piece sits on the console's canvas, in em (40 × 16.5). */
type Node = "lb" | "app1" | "app2" | "db" | "storage";
const AT: Record<Node, { x: number; y: number; icon: "split" | "server" | "db" | "archive"; name: string; needs: Item; delay?: number }> = {
  lb: { x: 16.3, y: 8.25, icon: "split", name: "balanceador", needs: "servers" },
  app1: { x: 22.6, y: 4.6, icon: "server", name: "app 1", needs: "servers", delay: 120 },
  app2: { x: 22.6, y: 11.9, icon: "server", name: "app 2", needs: "servers", delay: 240 },
  db: { x: 32.4, y: 4.6, icon: "db", name: "base de datos", needs: "db" },
  storage: { x: 32.4, y: 11.9, icon: "archive", name: "almacenamiento", needs: "storage" },
};
const DOMAIN = { x: 5.6, y: 8.25 };
/** The lines between pieces: [from, to, the item that draws it, on the request's path]. */
const LINKS: [number, number, number, number, Item, boolean][] = [
  [10.2, 8.25, 14.85, 8.25, "domain", true],
  [17.75, 8.25, 21.05, 4.6, "servers", true],
  [17.75, 8.25, 21.05, 11.9, "servers", false],
  [24.15, 4.6, 30.85, 4.6, "db", true],
  [24.15, 11.9, 30.85, 4.6, "db", false],
  [24.15, 11.9, 30.85, 11.9, "storage", false],
  [32.4, 7.7, 32.4, 10.35, "storage", false],
];
/** The request's stops: domain, balancer, app 1, database. */
const HOPS = [DOMAIN, AT.lb, AT.app1, AT.db];
const HOP_NODE: (Node | null)[] = [null, "lb", "app1", "db"];

type S = { built: Item[]; busy: Item | null; online: boolean; hop: number; ok: boolean };
/** First paint, no JS and reduced motion: everything up and answering. */
const END: S = { built: PLAN.map((p) => p.id), busy: null, online: true, hop: -1, ok: true };

const pop = (on: boolean) => `transition-[opacity,scale] duration-500 ease-out ${on ? "opacity-100 scale-100" : "opacity-0 scale-75"}`;

/**
 * "De cero a en línea" (/methodology/infrastructure, Ian 2026-11-27): the
 * plan of the infrastructure is applied piece by piece (the private network,
 * the balancer and two servers, the database, the storage, the domain and its
 * HTTPS certificate) and each one appears in the cloud's console; when it's
 * all up, the first visit goes through domain → balancer → server → database
 * and back with a 200. Generic, no character.
 *
 * React state + CSS (only opacity, scale and transform), everything in em.
 */
export function InfraBuild() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ built: [], busy: null, online: false, hop: -1, ok: false });
      await wait(900);
      for (const { id } of PLAN) {
        up({ busy: id });
        await wait(650);
        setS((x) => ({ ...x, busy: null, built: [...x.built, id] }));
        await wait(550);
      }
      up({ online: true });
      await wait(800);
      for (const h of [0, 1, 2, 3, 2, 1, 0]) {
        up({ hop: h });
        await wait(620);
      }
      up({ hop: -1, ok: true });
      await wait(3800);
    }
  });

  const has = (i: Item) => s.built.includes(i);
  const dot = HOPS[Math.max(s.hop, 0)];
  const done = s.built.length;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="text-[calc(100cqw/40)]">
        {/* The cloud's console */}
        <div className="overflow-hidden rounded-[1.2em] bg-white shadow-window">
          <div className="flex h-[2.2em] items-center gap-[0.4em] border-b border-ink-100 px-[1em]">
            {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
              <span key={d} className={`h-[0.6em] w-[0.6em] rounded-full ${d}`} />
            ))}
            <span className="ml-[0.5em] font-mono text-[0.62em] text-ink-400">nube · tuproyecto</span>
            <span
              key={s.online ? "on" : s.busy ? "busy" : "idle"}
              className={`ai-swap ml-auto flex items-center gap-[0.4em] font-mono text-[0.62em] font-semibold ${s.online ? "text-ok-600" : "text-brand-600"}`}
            >
              {s.online && <span className="h-[0.6em] w-[0.6em] rounded-full bg-ok-600" />}
              {s.online ? "En línea" : `creando… ${done}/${PLAN.length}`}
            </span>
          </div>

          <div className="relative h-[16.5em] w-[40em]">
            {/* The private network */}
            <span
              className={`absolute left-[12.2em] top-[0.9em] h-[14.7em] w-[26.9em] rounded-[1em] border-[0.12em] border-dashed border-brand-200 bg-brand-50/50 ${pop(has("net"))}`}
            >
              <span className="absolute left-[0.8em] top-[0.4em] font-mono text-[0.55em] text-brand-600">red privada</span>
            </span>

            <svg viewBox="0 0 40 16.5" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {LINKS.map(([x1, y1, x2, y2, need, path], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth="0.12"
                  strokeDasharray="0.35 0.35"
                  className={`transition-[opacity,stroke] duration-500 ${has(need) ? "opacity-100" : "opacity-0"} ${path && s.hop >= 0 ? "stroke-brand-500" : "stroke-ink-200"}`}
                />
              ))}
            </svg>

            {/* The visit, travelling */}
            <span
              className={`absolute left-0 top-0 h-[0.8em] w-[0.8em] rounded-full bg-brand-500 shadow-[0_0_0_0.3em_var(--color-brand-100)] transition-[transform,opacity] duration-500 ease-in-out ${s.hop >= 0 ? "opacity-100" : "opacity-0"}`}
              style={{ transform: `translate(${dot.x - 0.4}em, ${dot.y - 0.4}em)` }}
            />

            {/* The domain, with its lock */}
            <span className={`absolute left-[1em] top-[7.1em] w-[9.2em] ${pop(has("domain"))}`}>
              <span className="flex h-[2.3em] items-center gap-[0.4em] rounded-full bg-white px-[0.8em] shadow-card">
                <MethodIcon icon="lock" className={`h-[1em] w-[1em] shrink-0 transition-colors duration-500 ${has("https") ? "text-ok-600" : "text-ink-300"}`} />
                <span className="font-mono text-[0.62em] text-ink-900">tuproyecto.com</span>
              </span>
              <span key={String(s.ok)} className={`mt-[0.45em] block text-center font-mono text-[0.55em] text-ok-600 ${s.ok ? "ai-swap" : "opacity-0"}`}>
                GET / → 200
              </span>
            </span>

            {(Object.keys(AT) as Node[]).map((k) => {
              const n = AT[k];
              const on = has(n.needs);
              return (
                <span
                  key={k}
                  className={`absolute flex w-[6em] flex-col items-center ${pop(on)}`}
                  style={{ left: `${n.x - 3}em`, top: `${n.y - 1.55}em`, transitionDelay: on && n.delay ? `${n.delay}ms` : undefined }}
                >
                  <span data-on={HOP_NODE[s.hop] === k ? "" : undefined} className="ap-phone grid h-[3.1em] w-[3.1em] place-items-center rounded-[0.8em] bg-white shadow-card">
                    <MethodIcon icon={n.icon} className="h-[1.5em] w-[1.5em] text-brand-600" />
                  </span>
                  <span className="mt-[0.65em] whitespace-nowrap font-mono text-[0.55em] text-ink-500">{n.name}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* The plan, applied */}
        <ul className="mt-[1em] grid grid-cols-3 gap-x-[1em] gap-y-[0.6em] px-[0.4em]">
          {PLAN.map((p) => {
            const ok = has(p.id);
            const busy = s.busy === p.id;
            return (
              <li key={p.id} className="flex items-center gap-[0.5em]">
                <span
                  className={`grid h-[1.2em] w-[1.2em] shrink-0 place-items-center rounded-full transition-colors duration-300 ${ok ? "bg-ok-600 text-white" : busy ? "bg-brand-100" : "border-[0.12em] border-ink-200"}`}
                >
                  {ok && <MethodIcon icon="check" className="ai-tick h-[0.8em] w-[0.8em] [&_path]:stroke-[2.6]" />}
                  {busy && <span className="h-[0.45em] w-[0.45em] rounded-full bg-brand-500" />}
                </span>
                <span className={`truncate font-mono text-[0.68em] transition-colors duration-300 ${ok ? "text-ink-900" : busy ? "text-brand-600" : "text-ink-400"}`}>
                  {p.name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
