"use client";

import { useState } from "react";
import { DEALS, PIPELINE } from "@/lib/erpCrm";
import { useScene } from "@/lib/useScene";
import { Tick } from "./sceneKit";

type Board = Record<string, number>;

/** Where each deal is, and what changes, move by move. */
const START: Board = { d4: 0, d5: 0, d2: 1, d1: 2, d3: 2 };
const MOVES: { id: string; to: number }[] = [
  { id: "d1", to: 3 },
  { id: "d2", to: 2 },
  { id: "d4", to: 1 },
  { id: "d6", to: 0 },
];
const NEW_DEAL = { id: "d6", name: "Gym Sur", what: "Nuevo · WhatsApp", amount: "$4,100" };
const ALL = [...DEALS, NEW_DEAL];

const initials = (n: string) =>
  n
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/**
 * The CRM's section of /solutions/erp-crm (Ian, 2026-11-26): the sales funnel
 * as a board. Deals move to their next stage, one is won and a new lead
 * comes in.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced motion =
 * every move done.
 */
export function CrmPipeline() {
  const final = MOVES.reduce<Board>((b, m) => ({ ...b, [m.id]: m.to }), START);
  const [{ board, moved }, setS] = useState<{ board: Board; moved: string }>({ board: final, moved: "" });

  const ref = useScene(async (wait) => {
    await wait(2400);
    for (;;) {
      setS({ board: START, moved: "" });
      await wait(1400);
      for (const m of MOVES) {
        setS((x) => ({ board: { ...x.board, [m.id]: m.to }, moved: m.id }));
        await wait(1500);
      }
      await wait(2200);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <div className="flex h-[4.2em] items-center gap-[0.8em] border-b border-ink-100 px-[1.4em]">
          <span className="flex-1 text-[1.2em] font-semibold text-ink-900">Embudo de ventas</span>
          <span className="rounded-full bg-ink-50 px-[0.8em] py-[0.25em] text-[0.92em] text-ink-500 ring-1 ring-inset ring-ink-100">Este mes</span>
        </div>
        <div className="grid h-[24em] grid-cols-4 gap-[0.7em] bg-ink-50/70 p-[1em]">
          {PIPELINE.map((stage, col) => {
            const deals = ALL.filter((d) => board[d.id] === col);
            return (
              <div key={stage} className="flex min-w-0 flex-col gap-[0.6em]">
                <div className="flex items-center gap-[0.4em] px-[0.2em]">
                  <span className={`h-[0.55em] w-[0.55em] rounded-full ${col === 3 ? "bg-ok-600" : "bg-brand-500"}`} style={{ opacity: 0.4 + col * 0.2 }} />
                  <span className="min-w-0 flex-1 truncate text-[0.95em] font-semibold text-ink-700">{stage}</span>
                  <span key={deals.length} className="ai-swap text-[0.9em] tabular-nums text-ink-400">{deals.length}</span>
                </div>
                {deals.map((d) => (
                  <div
                    key={`${d.id}-${col}`}
                    className={`rounded-[0.8em] bg-surface-raised p-[0.7em] shadow-card ring-1 ring-ink-100 ${moved === d.id ? "ec-card-in" : ""}`}
                  >
                    <div className="flex items-center gap-[0.45em]">
                      <span className={`grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-full text-[0.78em] font-semibold text-white ${col === 3 ? "bg-ok-600" : "bg-brand-500"}`}>
                        {col === 3 ? <Tick className="h-[1.1em] w-[1.1em]" /> : initials(d.name)}
                      </span>
                      <span className="min-w-0 truncate text-[0.98em] font-semibold text-ink-900">{d.name}</span>
                    </div>
                    <p className="mt-[0.35em] truncate text-[0.88em] text-ink-500">{d.what}</p>
                    <p className="mt-[0.15em] text-[0.98em] font-semibold tabular-nums text-ink-800">{d.amount}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
