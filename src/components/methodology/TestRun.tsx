"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { MethodIcon } from "./MethodIcon";

type Screen = "cart" | "pay" | "done";
type Step = "idle" | "run" | "pass" | "fail";
type S = { run: 1 | 2; screen: Screen; steps: Step[]; typed: number; total: "wrong" | "right" | null; cursor: boolean; press: boolean; bug: "none" | "open" | "fixed" };

const STEPS: [string, string][] = [
  ["Dado", "hay 2 productos en el carrito"],
  ["Cuando", "paga con tarjeta"],
  ["Entonces", "el total incluye el envío"],
  ["Y", "ve su pedido confirmado"],
];
const ITEMS = [
  { name: "Tenis Kora", price: "$890" },
  { name: "Gorra", price: "$250" },
];
const CARD = ["••••", "••••", "••••", "4242"];

/** First paint, no JS and reduced motion: the second run, everything passed. */
const END: S = { run: 2, screen: "done", steps: ["pass", "pass", "pass", "pass"], typed: 4, total: "right", cursor: false, press: false, bug: "fixed" };

const show = (on: boolean) => `transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`;

function StepMark({ step }: { step: Step }) {
  if (step === "pass")
    return (
      <span className="ai-tick grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full bg-ok-600 text-white">
        <MethodIcon icon="check" className="h-[0.75em] w-[0.75em] [&_path]:stroke-[2.8]" />
      </span>
    );
  if (step === "fail")
    return (
      <span className="ai-tick grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full bg-err-600 text-white">
        <MethodIcon icon="cross" className="h-[0.7em] w-[0.7em] [&_path]:stroke-[2.8]" />
      </span>
    );
  return (
    <span className={`grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full ${step === "run" ? "bg-brand-100" : "border-[0.12em] border-ink-200"}`}>
      {step === "run" && <span className="h-[0.42em] w-[0.42em] rounded-full bg-brand-500" />}
    </span>
  );
}

/**
 * "Así se escribe una prueba" (/methodology/testing, Ian 2026-11-27): the
 * first scenario of the block, run by an automatic test in a little store.
 * The first run fails (the total doesn't add the shipping), the error is
 * reported and fixed, and the second run passes from start to end. Told to
 * explain: found, reported, fixed, tested again. Generic, no character.
 *
 * React state + CSS (opacity and transform only), everything in em.
 */
export function TestRun() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const step = (i: number, v: Step) => setS((x) => ({ ...x, steps: x.steps.map((o, k) => (k === i ? v : o)) }));
    const tap = async () => {
      up({ press: true });
      await wait(220);
      up({ press: false });
    };
    await wait(1500);
    for (;;) {
      for (const run of [1, 2] as const) {
        setS({ run, screen: "cart", steps: ["idle", "idle", "idle", "idle"], typed: 0, total: null, cursor: false, press: false, bug: run === 1 ? "none" : "fixed" });
        await wait(800);
        step(0, "run");
        await wait(700);
        step(0, "pass");
        step(1, "run");
        up({ cursor: true });
        await wait(700);
        await tap();
        up({ screen: "pay" });
        await wait(400);
        for (let k = 1; k <= 4; k++) {
          up({ typed: k });
          await wait(260);
        }
        await wait(300);
        await tap();
        step(1, "pass");
        step(2, "run");
        up({ cursor: false });
        await wait(600);
        if (run === 1) {
          up({ total: "wrong" });
          step(2, "fail");
          await wait(700);
          up({ bug: "open" });
          await wait(1900);
          up({ bug: "fixed" });
          await wait(1500);
          continue;
        }
        up({ total: "right" });
        step(2, "pass");
        step(3, "run");
        await wait(700);
        up({ screen: "done" });
        await wait(500);
        step(3, "pass");
        await wait(3800);
      }
    }
  });

  const wrong = s.total === "wrong";
  const total = s.run === 1 ? "$1,140" : "$1,240";
  const failed = s.steps.includes("fail");
  const passed = s.steps.every((x) => x === "pass");

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="grid grid-cols-[24em_minmax(0,1fr)] gap-[1em] text-[calc(100cqw/40)]">
        {/* The store, used by the test */}
        <div className="relative h-[19em] overflow-hidden rounded-[1.1em] bg-white shadow-window">
          <div className="flex h-[2em] items-center gap-[0.4em] border-b border-ink-100 px-[0.9em]">
            {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
              <span key={d} className={`h-[0.55em] w-[0.55em] rounded-full ${d}`} />
            ))}
            <span className="ml-[0.5em] rounded-full bg-ink-50 px-[0.7em] py-[0.15em] font-mono text-[0.56em] text-ink-500">
              kora.mx/{s.screen === "cart" ? "carrito" : s.screen === "pay" ? "pago" : "pedido"}
            </span>
          </div>

          <div className="relative h-[17em]">
            {/* Cart */}
            <div className={`absolute inset-0 p-[1em] ${show(s.screen === "cart")}`}>
              <p className="text-[0.8em] font-semibold text-ink-900">Tu carrito</p>
              <ul className="mt-[0.7em] space-y-[0.6em]">
                {ITEMS.map((it, i) => (
                  <li key={it.name} className="flex items-center gap-[0.7em]">
                    <span className={`h-[2.4em] w-[2.4em] shrink-0 rounded-[0.6em] ${i === 0 ? "bg-brand-100" : "bg-ink-100"}`} />
                    <span className="flex-1 text-[0.68em] font-medium text-ink-900">{it.name}</span>
                    <span className="font-mono text-[0.66em] text-ink-700">{it.price}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-[0.9em] flex justify-between text-[0.66em] text-ink-500">
                <span>Subtotal</span>
                <span className="font-mono">$1,140</span>
              </p>
            </div>

            {/* Payment */}
            <div className={`absolute inset-0 p-[1em] ${show(s.screen === "pay")}`}>
              <p className="text-[0.8em] font-semibold text-ink-900">Pago</p>
              <p className="mt-[0.6em] text-[0.56em] text-ink-500">Tarjeta</p>
              <p className="mt-[0.2em] flex h-[1.9em] items-center gap-[0.5em] rounded-[0.5em] bg-ink-50 px-[0.7em] font-mono text-[0.66em] text-ink-900">
                {CARD.map((g, i) => (
                  <span key={i} className={show(s.typed > i)}>
                    {g}
                  </span>
                ))}
              </p>
              <div className="mt-[0.8em] space-y-[0.3em] text-[0.62em] text-ink-500">
                <p className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono">$1,140</span>
                </p>
                <p className="flex justify-between">
                  <span>Envío</span>
                  <span className="font-mono">$100</span>
                </p>
              </div>
              <p
                className={`mt-[0.45em] flex items-center justify-between rounded-[0.45em] px-[0.5em] py-[0.25em] text-[0.7em] font-semibold transition-colors duration-300 ${wrong ? "bg-err-600/10 text-err-600" : s.total === "right" ? "bg-ok-50 text-ok-600" : "text-ink-900"}`}
              >
                <span>Total</span>
                <span className="font-mono">{total}</span>
              </p>
            </div>

            {/* Confirmed */}
            <div className={`absolute inset-0 grid place-items-center p-[1em] ${show(s.screen === "done")}`}>
              <span className="text-center">
                <span className="mx-auto grid h-[3em] w-[3em] place-items-center rounded-full bg-ok-600 text-white">
                  <MethodIcon icon="check" className="h-[1.7em] w-[1.7em] [&_path]:stroke-[2.6]" />
                </span>
                <span className="mt-[0.7em] block text-[0.8em] font-semibold text-ink-900">¡Pedido confirmado!</span>
                <span className="mt-[0.2em] block font-mono text-[0.6em] text-ink-500">#1045 · $1,240</span>
              </span>
            </div>

            {/* The button both screens share, and the test's pointer */}
            <span
              data-press={s.press ? "" : undefined}
              className={`ap-tap absolute bottom-[1em] left-[1em] right-[1em] grid h-[2.1em] place-items-center rounded-[0.6em] bg-brand-500 text-[0.7em] font-semibold text-white ${show(s.screen !== "done")}`}
            >
              {s.screen === "pay" ? `Pagar ${total}` : "Pagar"}
            </span>
            <svg
              viewBox="0 0 20 20"
              className={`absolute left-0 top-0 h-[1.4em] w-[1.4em] text-ink-900 transition-[transform,opacity] duration-500 ease-in-out ${s.cursor ? "opacity-100" : "opacity-0"}`}
              style={{ transform: s.cursor ? "translate(12.5em, 14.9em)" : "translate(19em, 8em)" }}
              aria-hidden="true"
            >
              <path d="M4 2.5l11 6.2-4.7 1.4 3 4.6-2 1.3-3-4.6-3.6 3.2z" fill="currentColor" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* The scenario, step by step */}
        <div className="flex h-[19em] flex-col rounded-[1.1em] bg-white px-[0.9em] py-[0.85em] shadow-window">
          <span className="font-mono text-[0.56em] text-ink-400">escenario</span>
          <span className="mt-[0.1em] text-[0.76em] font-semibold text-ink-900">Pagar con tarjeta</span>
          <span
            key={`${s.run}${failed}${passed}`}
            className={`ai-swap mt-[0.35em] font-mono text-[0.56em] font-semibold ${failed ? "text-err-600" : passed ? "text-ok-600" : "text-brand-600"}`}
          >
            corrida {s.run} · {failed ? "1 falla" : passed ? "todo pasó" : "probando…"}
          </span>
          <ul className="mt-[0.8em] space-y-[0.6em]">
            {STEPS.map(([k, t], i) => (
              <li key={k} className="flex items-start gap-[0.5em]">
                <StepMark key={s.steps[i]} step={s.steps[i]} />
                <span className="text-[0.6em] leading-[1.35] text-ink-700">
                  <span className="block font-semibold text-brand-600">{k}</span>
                  {t}
                </span>
              </li>
            ))}
          </ul>

          {/* The error, reported and fixed */}
          <div className={`mt-auto ${s.bug === "none" ? "opacity-0" : s.bug === "open" ? "ap-entry" : ""}`}>
            <span className="flex items-center gap-[0.4em]">
              <span className={`font-mono text-[0.56em] font-semibold ${s.bug === "fixed" ? "text-ok-600" : "text-err-600"}`}>error #12</span>
              <span
                key={s.bug}
                className={`ai-swap rounded-full px-[0.5em] text-[0.52em] font-semibold ${s.bug === "fixed" ? "bg-ok-50 text-ok-600" : "bg-err-600/10 text-err-600"}`}
              >
                {s.bug === "fixed" ? "corregido" : "abierto"}
              </span>
            </span>
            <span className="mt-[0.15em] block text-[0.58em] leading-[1.35] text-ink-700">El total no incluía el envío.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
