"use client";

import Image from "next/image";
import { useState } from "react";
import face from "@/assets/effly-page6/face.webp";
import { FLOW_IN, FLOW_KINDS, FLOW_OUT, FLOWS } from "@/lib/aiAgents";
import { useScene } from "@/lib/useScene";
import { Engine, Tick, UiIcon, WindowBar } from "./sceneKit";

/** Where things are on the canvas, in % of it: the same wide or narrow. */
const ROW = [19, 50, 81];
const HUB = [30, 70];
const IN_X = [27, 37.5];
const OUT_X = [62.5, 73];
/** Half a hub's height, for the line that joins the two. */
const HUB_H = 12.5;

const curve = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`;

const EDGES = {
  in: (from: number, hub: number) => curve(IN_X[0], ROW[from], IN_X[1], HUB[hub]),
  out: (hub: number, to: number) => curve(OUT_X[0], HUB[hub], OUT_X[1], ROW[to]),
  down: `M50 ${HUB[0] + HUB_H}V${HUB[1] - HUB_H}`,
};

/** Every line any of the flows goes through, once. */
const REST = [...new Set(FLOWS.flatMap((f) => [EDGES.in(f.from, f.hubs[0]), ...(f.hubs.length > 1 ? [EDGES.down] : []), EDGES.out(f.hubs[f.hubs.length - 1], f.to)]))];

/** 1 it arrives · 2 in · 3 hub · 4 (both) across to the engine · 5 out · 6 done. */
const HOLD = [250, 650, 450, 950, 0, 450, 1700];
const LAST = HOLD.length - 1;

function Edge({ d, on, axis, from, to }: { d: string; on: boolean; axis: "x" | "y"; from: number; to: number }) {
  // Uncovered in the direction it runs (the box is the whole canvas).
  const inset = (end: number) => (axis === "x" ? `inset(0 ${100 - end}% 0 0)` : `inset(0 0 ${100 - end}% 0)`);
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      className="fc-edge absolute inset-0 h-full w-full"
      style={{ clipPath: inset(on ? to + 0.6 : from - 0.6), opacity: on ? 1 : 0 }}
      data-on={on ? "" : undefined}
    >
      <path d={d} vectorEffect="non-scaling-stroke" className="stroke-brand-500" strokeWidth="2.25" />
    </svg>
  );
}

/**
 * Intro of /solutions/ai-agents (Ian, 2026-11-26): the business's flows on one
 * web page. What comes in goes through E-ffly, through the engine or through
 * both, and comes out done.
 *
 * Narrow (phones) it's the same canvas with taller nodes: positions are in %.
 * First paint, no JS and reduced motion = the last flow finished.
 */
export function FlowCanvas() {
  const [{ flow, phase }, setS] = useState({ flow: FLOWS.length - 1, phase: LAST });

  const ref = useScene(async (wait) => {
    await wait(1400);
    for (let i = 0; ; i++) {
      const next = i % FLOWS.length;
      for (let p = 0; p <= LAST; p++) {
        setS({ flow: next, phase: p });
        await wait(p === 4 && FLOWS[next].hubs.length > 1 ? 1150 : HOLD[p]);
      }
    }
  });

  const f = FLOWS[flow];
  const both = f.hubs.length > 1;
  const end = f.hubs[f.hubs.length - 1];
  const inOn = (i: number) => f.from === i && phase >= 1;
  const outOn = (i: number) => f.to === i && phase >= 6;
  const hubOn = (h: number) => (h === f.hubs[0] && phase >= 3) || (both && h === end && phase >= 4);
  const hubBusy = (h: number) => hubOn(h) && phase < 6;

  const node = "fc-node absolute flex -translate-y-1/2 items-center rounded-[1em] bg-surface-raised";

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(46rem,calc((100svh-var(--header-h))*1.5))] select-none">
      <div className="flex h-[35em] flex-col overflow-hidden rounded-[1.2em] bg-surface-raised text-[calc(100cqw/38)] shadow-window @min-[30rem]:h-[42em] @min-[30rem]:text-[calc(100cqw/64)]">
        <WindowBar url="tunegocio.mx/flujos" />
        <div className="flex h-[3.4em] shrink-0 items-center gap-[0.6em] border-b border-ink-100 px-[1.1em]">
          <span className="mr-auto text-[1.25em] font-semibold tracking-[-0.01em] text-ink-900">Flujos</span>
          {FLOW_KINDS.map(({ kind, label }) => (
            <span key={kind} data-on={kind === f.kind ? "" : undefined} className="ai-kind rounded-full px-[0.85em] py-[0.35em] font-medium">
              {label}
            </span>
          ))}
        </div>

        <div className="fc-canvas relative flex-1">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 h-full w-full">
            {REST.map((d) => (
              <path key={d} d={d} vectorEffect="non-scaling-stroke" className="stroke-ink-200" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 6" />
            ))}
          </svg>
          <Edge key={`in-${flow}`} d={EDGES.in(f.from, f.hubs[0])} on={phase >= 2} axis="x" from={IN_X[0]} to={IN_X[1]} />
          {both && <Edge key={`down-${flow}`} d={EDGES.down} on={phase >= 4} axis="y" from={HUB[0] + HUB_H} to={HUB[1] - HUB_H} />}
          <Edge key={`out-${flow}`} d={EDGES.out(end, f.to)} on={phase >= 5} axis="x" from={OUT_X[0]} to={OUT_X[1]} />

          {FLOW_IN.map((n, i) => (
            <div
              key={n.title}
              data-on={inOn(i) ? "" : undefined}
              className={`${node} left-[2%] h-[6.6em] w-[25%] flex-col justify-center gap-[0.45em] px-[0.5em] text-center text-balance @min-[30rem]:h-[5.6em] @min-[30rem]:flex-row @min-[30rem]:justify-start @min-[30rem]:gap-[0.8em] @min-[30rem]:px-[1em] @min-[30rem]:text-left`}
              style={{ top: `${ROW[i]}%` }}
            >
              <span className="h-[2.1em] w-[2.1em] shrink-0 @min-[30rem]:h-[2.5em] @min-[30rem]:w-[2.5em]">
                <UiIcon icon={n.icon} />
              </span>
              <span className="text-[1.06em] font-medium leading-[1.2] text-ink-800 @min-[30rem]:text-[1.18em]">{n.title}</span>
            </div>
          ))}

          {[
            { title: "E-ffly", note: "Agente IA" },
            { title: "Motor", note: "Automatización" },
          ].map((h, i) => (
            <div
              key={h.title}
              data-on={hubOn(i) ? "" : undefined}
              className={`${node} left-[37.5%] h-[25%] w-[25%] flex-col justify-center gap-[0.3em] text-center @min-[30rem]:flex-row @min-[30rem]:gap-[0.8em] @min-[30rem]:text-left`}
              style={{ top: `${HUB[i]}%` }}
            >
              <span className="grid h-[3.1em] w-[3.1em] shrink-0 place-items-center @min-[30rem]:h-[4.6em] @min-[30rem]:w-[4.6em]">
                {i === 0 ? <Image src={face} alt="" sizes="(min-width: 64rem) 100px, 40px" className="h-auto w-full" /> : <Engine on={hubBusy(1)} />}
              </span>
              <span>
                <span className="block text-[1.15em] font-semibold leading-[1.2] text-ink-900 @min-[30rem]:text-[1.45em]">{h.title}</span>
                <span className="block text-[0.95em] leading-[1.25] text-ink-500 @min-[30rem]:text-[1.06em]">{h.note}</span>
              </span>
            </div>
          ))}

          {FLOW_OUT.map((n, i) => (
            <div
              key={n.title}
              data-on={outOn(i) ? "" : undefined}
              className={`${node} right-[2%] h-[6.6em] w-[25%] flex-col justify-center gap-[0.45em] px-[0.5em] text-center text-balance @min-[30rem]:h-[5.6em] @min-[30rem]:flex-row @min-[30rem]:justify-start @min-[30rem]:gap-[0.8em] @min-[30rem]:px-[1em] @min-[30rem]:text-left`}
              style={{ top: `${ROW[i]}%` }}
            >
              <span className="h-[2.1em] w-[2.1em] shrink-0 @min-[30rem]:h-[2.5em] @min-[30rem]:w-[2.5em]">
                <UiIcon icon={n.icon} />
              </span>
              <span className="text-[1.06em] font-medium leading-[1.2] text-ink-800 @min-[30rem]:text-[1.18em]">{n.title}</span>
              <span className="fc-done absolute -right-[0.7em] -top-[0.7em] grid h-[1.9em] w-[1.9em] place-items-center rounded-full bg-brand-500 text-white" data-on={outOn(i) ? "" : undefined}>
                <Tick className="h-[1.2em] w-[1.2em]" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
