"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import celebrate from "@/assets/effly-page6/celebrate.webp";
import laptop from "@/assets/effly-page6/laptop.webp";
import thinking from "@/assets/effly-page6/thinking.webp";
import { AGENT_SCENES, CHANNELS, type Channel, type Outcome } from "@/lib/aiAgents";
import { useScene } from "@/lib/useScene";
import { SystemIcon, Tick, UiIcon } from "./sceneKit";

/**
 * 0 nothing yet · 1 it arrives · 2 goes to E-ffly · 3–5 its steps · 6 comes
 * out · 7 and 8 the two outcomes. And how long each one stays.
 */
const HOLD = [350, 950, 650, 1050, 1150, 950, 600, 650, 3000];
const LAST = HOLD.length - 1;

/** In the scene's own units: 44 × 39.5, 1 = 1em. */
const IN = "M13 8 C13 11.4 22 9.6 22 13.3";
const OUT = ["M16 25.5 C16 28.5 10.2 27.1 10.2 30.1", "M28 25.5 C28 28.5 33.8 27.1 33.8 30.1"];

const CARD = "rounded-[1.5em] bg-surface-raised shadow-window";

function Head({ icon, title, end }: { icon: ReactNode; title: string; end?: ReactNode }) {
  return (
    <div className="flex items-center gap-[0.6em]">
      <span className="h-[1.75em] w-[1.75em] shrink-0">{icon}</span>
      <span className="text-[1.1em] font-semibold text-ink-800">{title}</span>
      {end && <span className="ml-auto">{end}</span>}
    </div>
  );
}

function OutcomeCard({ data }: { data: Outcome }) {
  if (data.type === "message") {
    return (
      <>
        <Head
          icon={<UiIcon icon={data.channel} />}
          title={CHANNELS[data.channel]}
          end={
            <span className="flex text-brand-500">
              <Tick className="h-[1.2em] w-[1.2em]" />
              <Tick className="-ml-[0.65em] h-[1.2em] w-[1.2em]" />
            </span>
          }
        />
        <p
          className={`mt-[0.75em] rounded-[0.9em] rounded-tr-[0.25em] px-[0.85em] py-[0.6em] text-[1.06em] leading-[1.35] text-balance text-ink-800 ${
            data.channel === "whatsapp" ? "bg-ok-50" : "bg-brand-50"
          }`}
        >
          {data.text}
        </p>
      </>
    );
  }
  return (
    <>
      <Head icon={<SystemIcon />} title="Tu sistema" />
      <div className="mt-[0.75em] flex items-center justify-between gap-[0.5em] rounded-[0.9em] bg-surface px-[0.85em] py-[0.7em] ring-1 ring-inset ring-line">
        <span className="min-w-0">
          <span className="block whitespace-nowrap text-[1.06em] font-semibold leading-[1.3] text-ink-800">{data.title}</span>
          <span className="block whitespace-nowrap text-[0.98em] leading-[1.35] text-ink-500">{data.note}</span>
        </span>
        <span className="whitespace-nowrap rounded-full bg-ok-50 px-[0.65em] py-[0.25em] text-[0.88em] font-medium text-ok-600">{data.status}</span>
      </div>
    </>
  );
}

/**
 * E-ffly at work, for the agent's section of /solutions/ai-agents: a message
 * comes in, it takes three steps and leaves two things done. It's the scene
 * the page's hero had first (Ian, 2026-11-25), now only with the agent.
 *
 * React state + CSS (`ai-*`), everything in em from the scene's width. First
 * paint, no JS and reduced motion = the first scene finished.
 */
export function AgentScene() {
  const [{ scene, phase, leaving }, setS] = useState({ scene: 0, phase: LAST, leaving: false });

  const ref = useScene(async (wait) => {
    await wait(1800);
    for (let i = 1; ; i++) {
      setS((x) => ({ ...x, leaving: true }));
      await wait(380);
      for (let p = 0; p <= LAST; p++) {
        setS({ scene: i % AGENT_SCENES.length, phase: p, leaving: false });
        await wait(HOLD[p]);
      }
    }
  });

  const { trigger, steps, outcomes } = AGENT_SCENES[scene];
  const step = Math.min(2, Math.max(0, phase - 3));
  const done = phase >= 6;
  const working = phase >= 3 && phase < 6;
  const pose = done ? 2 : phase >= 4 ? 1 : 0;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="ai-scene @container relative w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.1))] select-none"
      data-leaving={leaving ? "" : undefined}
    >
      <div className="relative h-[39.5em] text-[calc(100cqw/44)]">
        {/* Lines: dotted at rest; what travels through them paints them blue. */}
        <svg viewBox="0 0 44 39.5" fill="none" className="absolute inset-0 h-full w-full overflow-visible">
          {[
            { d: IN, on: phase >= 2 },
            { d: OUT[0], on: phase >= 6 },
            { d: OUT[1], on: phase >= 6 },
          ].map(({ d, on }) => (
            <g key={d} data-on={on ? "" : undefined} className="ai-line">
              <path d={d} className="stroke-ink-300" strokeWidth="0.2" strokeLinecap="round" strokeDasharray="0.02 0.62" />
              <path d={d} pathLength={1} className="ai-line-live stroke-brand-500" strokeWidth="0.24" strokeLinecap="round" />
            </g>
          ))}
        </svg>

        {/* Where it's attending. */}
        <div className="absolute right-0 top-0 flex h-[7.9em] w-[13.2em] flex-col justify-between">
          {(Object.keys(CHANNELS) as Channel[]).map((c) => (
            <span
              key={c}
              data-on={c === trigger.channel ? "" : undefined}
              className="ai-kind flex h-[2.35em] items-center gap-[0.6em] whitespace-nowrap rounded-full px-[0.75em] font-medium"
            >
              <span className="ai-kind-icon h-[1.3em] w-[1.3em] shrink-0">
                <UiIcon icon={c} />
              </span>
              <span className="text-[1.06em]">{CHANNELS[c]}</span>
            </span>
          ))}
        </div>

        {/* 1 · Someone writes. */}
        <div className={`ai-in absolute left-0 top-0 flex h-[7.9em] w-[27em] flex-col justify-center px-[1.35em] ${CARD}`} data-on={phase >= 1 ? "" : undefined}>
          <div className="flex items-center gap-[0.8em]">
            <span className="h-[2.5em] w-[2.5em] shrink-0">
              <UiIcon icon={trigger.channel} />
            </span>
            <span className="text-[1.22em] font-semibold text-ink-900">{trigger.from}</span>
            <span className="ml-auto text-[1.02em] tabular-nums text-ink-400">{trigger.when}</span>
          </div>
          <p className="mt-[0.6em] text-[1.18em] leading-[1.35] text-ink-700">{trigger.text}</p>
        </div>

        {/* 2 · E-ffly. */}
        <div className={`absolute left-[6em] top-[13.3em] flex h-[12.2em] w-[32em] items-center ${CARD}`}>
          <div className="relative ml-[0.4em] h-full w-[11.6em] shrink-0">
            {[thinking, laptop, celebrate].map((img, i) => (
              <span key={i} className="ai-pose absolute inset-x-0 bottom-[0.9em] flex justify-center" data-on={pose === i ? "" : undefined}>
                <Image src={img} alt="" sizes="(min-width: 64rem) 288px, 28vw" className={`h-auto max-w-none ${i === 2 ? "w-[11em]" : "w-[10.2em]"}`} />
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1 pl-[1.1em] pr-[1.7em]">
            <p className="text-[1.02em] text-ink-400">E-ffly, agente IA</p>
            <p className="relative mt-[0.15em] h-[1.35em] text-[1.5em] font-semibold leading-[1.35] tracking-[-0.02em] text-ink-900">
              <span key={`${scene}-${done ? "done" : phase < 3 ? "wait" : step}`} className="ai-swap absolute inset-0 whitespace-nowrap">
                {done ? "Listo" : phase < 3 ? "En espera" : steps[step]}
              </span>
            </p>
            <div className="mt-[0.9em] flex gap-[0.5em]">
              {steps.map((label, i) => (
                <span key={label} className="relative h-[0.55em] flex-1 overflow-hidden rounded-full bg-ink-100">
                  <span className="ai-bar absolute inset-0 rounded-full bg-brand-500" data-on={done || (working && i <= step) ? "" : undefined} />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 3 · It's done: two outcomes, on places that are always there. */}
        {outcomes.map((data, i) => (
          <div key={i} className={`absolute top-[30.1em] h-[9.4em] w-[20.8em] ${i === 0 ? "left-0" : "right-0"}`}>
            <div className="absolute inset-0 rounded-[1.5em] border border-dashed border-ink-300/70" />
            <div className={`ai-in absolute inset-0 px-[1.25em] py-[1.15em] ${CARD}`} data-on={phase >= 7 + i ? "" : undefined}>
              {phase >= 7 + i && <OutcomeCard data={data} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
