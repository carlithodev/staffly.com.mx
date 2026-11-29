"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Tick } from "./sceneKit";

type Line = { id: number; method: string; path: string; code: string };

const ITEMS = ["Tenis blancos", "Botas café", "Sandalias", "Mochilas"];
const START = [8, 12, 5, 9];
const END = [7, 36, 5, 9];

const LOGIN: Line = { id: 0, method: "POST", path: "/auth/login", code: "200" };
const LINES: Omit<Line, "id">[] = [
  { method: "PATCH", path: "/api/stock/tenis", code: "200" },
  { method: "PUSH", path: "Pedido 1053 → Luis", code: "201" },
  { method: "WS", path: "stock.updated · botas", code: "+24" },
];

type S = { stock: number[]; log: Line[]; press: boolean; push: boolean; flash: number | null };

const FIRST: S = {
  stock: END,
  log: LINES.map((l, i) => ({ ...l, id: i + 1 }))
    .reverse()
    .concat(LOGIN),
  press: false,
  push: false,
  flash: null,
};

const METHOD: Record<string, string> = {
  POST: "text-[#8fd6ff]",
  PATCH: "text-[#ffd36b]",
  PUSH: "text-[#c7a8ff]",
  WS: "text-[#58e0a6]",
};

function Stock({ stock, flash, className = "" }: { stock: number[]; flash: number | null; className?: string }) {
  return (
    <ul className={`space-y-[0.45em] ${className}`}>
      {ITEMS.map((name, i) => (
        <li key={name} data-on={flash === i ? "" : undefined} className="ec-row flex items-center rounded-[0.6em] px-[0.7em] py-[0.5em]">
          <span className="min-w-0 flex-1 truncate text-[0.95em] font-medium text-ink-900">{name}</span>
          <span key={stock[i]} className={`${flash === i ? "ai-swap" : ""} text-[1em] font-semibold tabular-nums text-ink-900`}>{stock[i]}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * "Conectada a tus sistemas" (/solutions/apps, Ian 2026-11-26): the phone
 * app and the system talk through the API. The seller logs in, takes one
 * pair out on the phone and the system changes; the system assigns an order
 * and a push arrives; a restock in the office reaches the phone without
 * reloading (WebSocket). The API's log on the side says what went by.
 *
 * React state + CSS, everything in em. First paint, no JS and reduced
 * motion = after the last event.
 */
export function SyncPhone() {
  const [s, setS] = useState<S>(FIRST);

  const ref = useScene(async (wait) => {
    let id = 10;
    const add = (l: Omit<Line, "id">) => (x: S) => ({ ...x, log: [{ ...l, id: ++id }, ...x.log].slice(0, 5) });
    const up = (f: (x: S) => S) => setS((x) => f(x));
    await wait(1400);
    for (;;) {
      setS({ stock: START, log: [{ ...LOGIN, id: ++id }], press: false, push: false, flash: null });
      await wait(1500);
      // The phone takes one pair out.
      up((x) => ({ ...x, press: true }));
      await wait(380);
      up((x) => add(LINES[0])({ ...x, press: false, stock: x.stock.map((n, i) => (i === 0 ? START[0] - 1 : n)), flash: 0 }));
      await wait(1900);
      // The system assigns an order: push.
      up((x) => add(LINES[1])({ ...x, flash: null }));
      await wait(450);
      up((x) => ({ ...x, push: true }));
      await wait(2300);
      up((x) => ({ ...x, push: false }));
      await wait(500);
      // A restock in the office, live on the phone.
      up((x) => add(LINES[2])({ ...x, stock: x.stock.map((n, i) => (i === 1 ? START[1] + 24 : n)), flash: 1 }));
      await wait(2800);
      up((x) => ({ ...x, flash: null }));
      await wait(700);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex items-stretch gap-[1.4em] text-[calc(100cqw/40)]">
        <PhoneFrame className="h-[29em] w-[15em] shrink-0">
          {/* Push notification */}
          <div
            data-on={s.push ? "" : undefined}
            className="ap-push absolute inset-x-[0.6em] top-[2.2em] z-10 flex items-center gap-[0.6em] rounded-[0.9em] bg-white p-[0.8em] shadow-window"
          >
            <span className="grid h-[2em] w-[2em] shrink-0 place-items-center rounded-[0.55em] bg-brand-500 text-[0.8em] font-bold text-white">V</span>
            <span className="min-w-0">
              <span className="block text-[0.78em] font-semibold text-ink-900">Pedido 1053 asignado</span>
              <span className="block truncate text-[0.72em] text-ink-500">Café Norte · entrega hoy</span>
            </span>
          </div>

          <div className="flex items-center gap-[0.55em] px-[0.9em] pt-[0.8em]">
            <span className="grid h-[1.9em] w-[1.9em] place-items-center rounded-full bg-brand-100 text-[0.8em] font-semibold text-brand-600">LR</span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.72em] text-ink-400">Hola, Luis</span>
              <span className="block text-[1.1em] font-semibold leading-[1.15] text-ink-900">Inventario</span>
            </span>
          </div>
          <span className="mx-[0.9em] mt-[0.7em] flex items-center gap-[0.4em] text-[0.72em] font-medium text-ok-600">
            <span className="h-[0.6em] w-[0.6em] rounded-full bg-[#2fd46c]" /> En línea con tu sistema
          </span>

          <ul className="mt-[0.7em] space-y-[0.5em] px-[0.7em]">
            {ITEMS.map((name, i) => (
              <li key={name} data-on={s.flash === i ? "" : undefined} className="ec-row rounded-[0.8em] p-[0.65em]">
                <span className="block truncate text-[0.88em] font-medium text-ink-900">{name}</span>
                <span className="mt-[0.35em] flex items-center gap-[0.5em]">
                  <span className="flex-1 text-[0.72em] text-ink-400">Existencia</span>
                  <span
                    data-on={i === 0 && s.press ? "" : undefined}
                    className="ap-key grid h-[1.6em] w-[1.6em] place-items-center rounded-full bg-ink-100 text-[0.85em] font-semibold text-ink-700"
                  >
                    −
                  </span>
                  <span key={s.stock[i]} className={`${s.flash === i ? "ai-swap" : ""} w-[1.6em] text-center text-[1em] font-semibold tabular-nums text-ink-900`}>
                    {s.stock[i]}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <span className="mx-auto mb-[0.6em] mt-auto h-[0.3em] w-[5em] rounded-full bg-ink-200" />
        </PhoneFrame>

        <div className="flex min-w-0 flex-1 flex-col gap-[1.1em]">
          {/* The system, in the office */}
          <div className="rounded-[1.1em] bg-surface-raised p-[0.9em] shadow-window">
            <span className="flex items-center gap-[0.5em]">
              <span className="h-[1.1em] w-[1.1em] rounded-[0.3em] bg-brand-500" />
              <span className="flex-1 text-[0.92em] font-semibold text-ink-900">Tu sistema</span>
              <span className="text-[0.72em] text-ink-400">Inventario</span>
            </span>
            <Stock stock={s.stock} flash={s.flash} className="mt-[0.75em]" />
          </div>

          {/* What went through the API */}
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.1em] bg-ink-900 p-[0.9em] text-white">
            <span className="flex items-center gap-[0.5em] text-[0.78em] text-white/60">
              <span className="h-[0.55em] w-[0.55em] rounded-full bg-[#58e0a6]" />
              API · ventas.mx
            </span>
            <ul className="mt-[0.6em] space-y-[0.45em] font-mono">
              {s.log.map((l) => (
                <li key={l.id} className="ap-entry flex items-center gap-[0.6em] text-[0.74em]">
                  <span className={`w-[3.4em] shrink-0 font-semibold ${METHOD[l.method]}`}>{l.method}</span>
                  <span className="min-w-0 flex-1 truncate text-white/85">{l.path}</span>
                  <span className="shrink-0 tabular-nums text-white/55">{l.code}</span>
                </li>
              ))}
            </ul>
            <span className="mt-auto flex items-center gap-[0.4em] pt-[0.6em] text-[0.72em] text-white/55">
              <Tick className="h-[1em] w-[1em] text-[#58e0a6]" /> Sesión con token · Luis R.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
