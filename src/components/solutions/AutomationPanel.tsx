"use client";

import { useState } from "react";
import { AUTOMATIONS, RULE_LABELS } from "@/lib/aiAgents";
import { useScene } from "@/lib/useScene";
import { Engine, Tick, UiIcon } from "./sceneKit";

type Entry = { id: number; run: number };

/** How many lines of the log show. */
const LOG = 3;
/** 0 waiting · 1–3 the rule's parts · 4 done. */
const DONE = 4;

const START = {
  run: AUTOMATIONS.length - 1,
  step: DONE,
  log: [
    { id: -1, run: 3 },
    { id: -2, run: 2 },
    { id: -3, run: 1 },
  ] as Entry[],
};

function Toggle() {
  return (
    <span className="flex h-[1.5em] w-[2.6em] shrink-0 items-center justify-end rounded-full bg-brand-500 p-[0.2em]">
      <span className="h-[1.1em] w-[1.1em] rounded-full bg-white" />
    </span>
  );
}

/**
 * The engine's own screen, for the automations' section of
 * /solutions/ai-agents (Ian, 2026-11-26): its rules, the one running (when ·
 * checks · does) and the log of what it's done. There's no agent in it: it's
 * the engine working on its own.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced motion =
 * the last rule just run.
 */
export function AutomationPanel() {
  const [{ run, step, log }, setS] = useState(START);

  const ref = useScene(async (wait) => {
    await wait(1600);
    for (let i = 0; ; i++) {
      const next = i % AUTOMATIONS.length;
      setS((x) => ({ ...x, run: next, step: 0 }));
      await wait(900);
      for (let p = 1; p < DONE; p++) {
        setS((x) => ({ ...x, step: p }));
        await wait(1150);
      }
      // The id follows the newest entry, not the loop's count: if the script
      // starts over (Fast Refresh keeps the state), the keys stay unique.
      setS((x) => ({ run: next, step: DONE, log: [{ id: x.log[0].id + 1, run: next }, ...x.log].slice(0, LOG) }));
      await wait(2300);
    }
  });

  const now = AUTOMATIONS[run];
  const busy = step > 0 && step < DONE;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(40rem,calc((100svh-var(--header-h))*1.6))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/36)] shadow-window @min-[30rem]:text-[calc(100cqw/54)]">
        <div className="flex h-[4.6em] items-center gap-[0.9em] border-b border-ink-100 px-[1.4em]">
          <span className="h-[2.7em] w-[2.7em] shrink-0">
            <Engine on={busy} />
          </span>
          <span className="text-[1.4em] font-semibold tracking-[-0.015em] text-ink-900">Motor interno</span>
          <span
            data-on={busy ? "" : undefined}
            className="ai-kind ml-auto flex w-[9.4em] items-center justify-center gap-[0.5em] rounded-full py-[0.42em] text-[1.05em] font-medium"
          >
            <span className="ai-kind-dot h-[0.55em] w-[0.55em] rounded-full" />
            {busy ? "Trabajando" : "En espera"}
          </span>
        </div>

        <div className="flex flex-col @min-[30rem]:flex-row">
          {/* Its rules. */}
          <ul className="flex gap-[0.7em] border-b border-ink-100 p-[1.1em] @min-[30rem]:w-[21em] @min-[30rem]:shrink-0 @min-[30rem]:flex-col @min-[30rem]:border-b-0 @min-[30rem]:border-r">
            {AUTOMATIONS.map((a, i) => (
              <li
                key={a.name}
                data-on={i === run ? "" : undefined}
                className="ap-rule flex h-[4.4em] flex-1 items-center justify-center gap-[0.8em] rounded-[1em] @min-[30rem]:h-auto @min-[30rem]:justify-start @min-[30rem]:px-[0.9em]"
              >
                <span className="h-[2.2em] w-[2.2em] shrink-0">
                  <UiIcon icon={a.icon} />
                </span>
                <span className="hidden min-w-0 flex-1 text-[1.12em] font-medium leading-[1.2] text-ink-800 @min-[30rem]:block">{a.name}</span>
                <span className="hidden @min-[30rem]:block">
                  <Toggle />
                </span>
              </li>
            ))}
          </ul>

          <div className="flex min-w-0 flex-1 flex-col">
            {/* The one running. */}
            <div className="px-[1.5em] pb-[1.3em] pt-[1.3em]">
              <p key={run} className="ai-swap text-[1.35em] font-semibold tracking-[-0.015em] text-ink-900">
                {now.name}
              </p>
              <ol className="mt-[0.9em]">
                {now.rule.map((text, i) => {
                  const done = step > i + 1;
                  const on = step === i + 1;
                  return (
                    <li key={i} className="relative flex h-[4.1em] items-start gap-[1em]">
                      {i < 2 && (
                        <span className="absolute left-[0.98em] top-[2.3em] h-[1.5em] w-[0.14em] overflow-hidden rounded-full bg-ink-100">
                          <span className="ap-line absolute inset-0 bg-brand-500" data-on={done ? "" : undefined} />
                        </span>
                      )}
                      <span className="relative mt-[0.05em] grid h-[2.1em] w-[2.1em] shrink-0 place-items-center rounded-full ring-[0.16em] ring-inset ring-ink-200">
                        <span className="ap-spin absolute inset-0 rounded-full" data-on={on ? "" : undefined} />
                        <span className="ap-tick absolute inset-0 grid place-items-center rounded-full bg-brand-500 text-white" data-on={done ? "" : undefined}>
                          <Tick className="h-[1.3em] w-[1.3em]" />
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.95em] font-medium leading-[1.25] text-brand-600">{RULE_LABELS[i]}</span>
                        <span key={`${run}-${i}`} className="ai-swap block whitespace-nowrap text-[1.14em] leading-[1.35] text-ink-800">
                          {text}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* What it's done. */}
            <div className="flex-1 border-t border-ink-100 bg-ink-50/70 px-[1.5em] pb-[1.2em] pt-[1em]">
              <p className="text-[0.98em] font-medium text-ink-500">Bitácora</p>
              <ul className="mt-[0.5em] h-[6.6em] overflow-hidden">
                {log.map((e) => {
                  const { at, text } = AUTOMATIONS[e.run].log;
                  return (
                    <li key={e.id} className="ap-entry flex h-[2.2em] items-center gap-[0.8em] text-[1em] text-ink-700">
                      <span className="w-[2.9em] tabular-nums text-ink-400">{at}</span>
                      <span className="min-w-0 flex-1 truncate">{text}</span>
                      <span className="text-ok-600">
                        <Tick className="h-[1.2em] w-[1.2em]" />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
