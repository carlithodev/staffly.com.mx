"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

type Step = "idle" | "run" | "pass";
type S = { t: number; steps: Step[]; share: number; live: boolean; chart: boolean; order: boolean; playing: boolean };

const STEPS: [string, string, string][] = [
  ["T−3", "congelar", "lista de cambios cerrada"],
  ["T−2", "respaldar", "versión anterior lista"],
  ["T−1", "ensayar", "igual que el real"],
  ["T−0", "despegar", "v2.0 en tu dominio"],
  ["T+1", "vigilar", "errores, velocidad, pagos"],
];
/** The visits after going live, as a rising line (0–100 × 0–40). */
const VISITS = "M0 36L10 34L20 35L30 30L40 31L50 24L60 25L70 18L80 16L90 10L100 6";

/** First paint, no JS and reduced motion: live, all traffic on the new version, the first real order in. */
const END: S = { t: -1, steps: ["pass", "pass", "pass", "pass", "pass"], share: 100, live: true, chart: true, order: true, playing: false };

function Mark({ step }: { step: Step }) {
  if (step === "pass")
    return (
      <span className="grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full bg-ok-600 text-white">
        <MethodIcon icon="check" className="h-[0.75em] w-[0.75em] [&_path]:stroke-[2.8]" />
      </span>
    );
  return (
    <span className={`grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full ${step === "run" ? "bg-brand-100" : "border-[0.12em] border-ink-200"}`}>
      {step === "run" && <span className="h-[0.42em] w-[0.42em] rounded-full bg-brand-500" />}
    </span>
  );
}

/**
 * "Cuenta regresiva para salir" (/methodology/launch, Ian 2026-11-27): the
 * launch console runs the countdown of the block (freeze, back up, rehearse,
 * lift off, watch); at T−0 the traffic moves to the new version a part at a
 * time (10 %, 50 %, 100 %), it goes live, the visits start to rise and the
 * first real order comes in. The way back to the old version is there the
 * whole time. Generic, no character.
 *
 * React state + CSS (opacity and transform only), everything in em.
 */
export function LaunchControl() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const step = (i: number, v: Step) => setS((x) => ({ ...x, steps: x.steps.map((o, k) => (k === i ? v : o)) }));
    await wait(1500);
    for (;;) {
      setS({ t: 3, steps: ["idle", "idle", "idle", "idle", "idle"], share: 0, live: false, chart: false, order: false, playing: true });
      await wait(900);
      for (let i = 0; i < 3; i++) {
        step(i, "run");
        await wait(800);
        step(i, "pass");
        up({ t: 2 - i });
        await wait(450);
      }
      step(3, "run");
      for (const share of [10, 50, 100]) {
        await wait(900);
        up({ share });
      }
      await wait(700);
      step(3, "pass");
      up({ live: true, t: -1 });
      await wait(500);
      step(4, "run");
      up({ chart: true });
      await wait(2000);
      up({ order: true });
      await wait(900);
      step(4, "pass");
      await wait(3800);
    }
  });

  const clock = s.live ? "En vivo" : `T−${s.t}`;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="overflow-hidden rounded-[1.2em] bg-white text-[calc(100cqw/40)] shadow-window">
        {/* The console's bar, with the clock */}
        <div className="flex h-[2.4em] items-center gap-[0.4em] border-b border-ink-100 px-[1em]">
          {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
            <span key={d} className={`h-[0.6em] w-[0.6em] rounded-full ${d}`} />
          ))}
          <span className="ml-[0.5em] font-mono text-[0.62em] text-ink-400">lanzamiento · tuproyecto</span>
          <span key={clock} className={`ai-swap ml-auto flex items-center gap-[0.4em] font-mono text-[0.9em] font-semibold ${s.live ? "text-ok-600" : "text-ink-900"}`}>
            {s.live && <span className="h-[0.55em] w-[0.55em] rounded-full bg-ok-600" />}
            {clock}
          </span>
        </div>

        <div className="grid grid-cols-[19em_minmax(0,1fr)] gap-[1.4em] p-[1.1em]">
          {/* The countdown */}
          <ul className="space-y-[0.75em]">
            {STEPS.map(([t, k, line], i) => (
              <li key={t} className="flex items-start gap-[0.6em]">
                <span className={`w-[2.4em] shrink-0 font-mono text-[0.66em] font-semibold leading-[1.75] ${i === 3 ? "text-brand-500" : "text-ink-300"}`}>{t}</span>
                <Mark key={s.steps[i]} step={s.steps[i]} />
                <span className="min-w-0 leading-[1.3]">
                  <span className={`block font-mono text-[0.66em] font-semibold ${s.steps[i] === "idle" ? "text-ink-400" : "text-ink-900"}`}>{k}</span>
                  <span className="block truncate text-[0.6em] text-ink-500">{line}</span>
                </span>
              </li>
            ))}
          </ul>

          {/* Traffic, visits and the first order */}
          <div className="flex min-w-0 flex-col">
            <span className="flex justify-between font-mono text-[0.58em] text-ink-400">
              <span>tráfico</span>
              <span key={s.share} className={`ai-swap font-semibold ${s.share ? "text-brand-600" : "text-ink-400"}`}>
                v2.0 · {s.share}%
              </span>
            </span>
            <span className="relative mt-[0.4em] block h-[0.9em] overflow-hidden rounded-full bg-ink-100">
              <span
                className="absolute inset-0 origin-left rounded-full bg-brand-500 transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${s.share / 100})` }}
              />
            </span>

            <span className="mt-[1.1em] font-mono text-[0.58em] text-ink-400">visitas</span>
            <span className="relative mt-[0.4em] block h-[4.6em] overflow-hidden">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full">
                <path d={`${VISITS}V40H0Z`} className="fill-brand-50" />
                <path d={VISITS} fill="none" strokeWidth="2.2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-brand-500" />
              </svg>
              {/* A white cover that slides off to the right: the line draws itself from the left. */}
              <span
                className={`absolute inset-y-0 right-0 w-[102%] origin-right bg-white transition-transform ease-out ${s.chart ? "scale-x-0 duration-[1800ms]" : "scale-x-100 duration-0"}`}
              />
            </span>

            <span
              className={`mt-[0.9em] flex items-center gap-[0.55em] rounded-[0.8em] bg-white px-[0.7em] py-[0.55em] shadow-card ${s.order ? (s.playing ? "ap-entry" : "") : "opacity-0"}`}
            >
              <span className="grid h-[1.7em] w-[1.7em] shrink-0 place-items-center rounded-[0.5em] bg-ok-600 text-white">
                <MethodIcon icon="check" className="h-[1em] w-[1em] [&_path]:stroke-[2.6]" />
              </span>
              <span className="min-w-0 leading-[1.3]">
                <span className="block truncate text-[0.62em] font-semibold text-ink-900">Primer pedido real</span>
                <span className="block font-mono text-[0.56em] text-ink-500">#1001 · pagado</span>
              </span>
            </span>

            <span className="mt-auto flex items-center gap-[0.4em] pt-[0.8em] text-ink-400">
              <MethodIcon icon="undo" className="h-[0.9em] w-[0.9em]" />
              <span className="font-mono text-[0.56em]">regresar a v1.4</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
