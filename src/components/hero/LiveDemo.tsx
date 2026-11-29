"use client";

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import {
  CONVERSATIONS,
  INITIAL,
  WALK_INS,
  advanceOrder,
  clockText,
  money,
  payPending,
  placeOrder,
  restock,
  withLog,
  type DemoState,
  type Msg,
} from "./demoData";
import { DemoDashboard } from "./DemoDashboard";
import { DemoChat } from "./DemoChat";
import { DemoPhone } from "./DemoPhone";

type Step = { wait: number; apply: (s: DemoState) => DemoState };

/**
 * The chat, forever: a customer writes, E-ffly types and answers, and
 * when there's a sale the order is placed with its last message. Timings
 * follow how people actually chat — the agent "types" for a time that grows
 * with the length of its reply.
 */
function* chatScript(): Generator<Step, never> {
  let id = 100;
  let clock = INITIAL.clock;

  while (true) {
    for (const conv of CONVERSATIONS) {
      clock += 1;
      const time = clockText(clock);
      const msg = (from: Msg["from"]): Msg => ({ id: ++id, from, text: "", time });
      const ctxFor = (s: DemoState) => {
        const p = s.products.find((x) => x.sku === conv.sale?.sku);
        return {
          order: s.lastOrder + 1,
          stock: p?.stock ?? 0,
          total: money((p?.price ?? 0) * (conv.sale?.qty ?? 1)),
        };
      };
      type Text = (typeof conv.lines)[number]["text"];
      const textOf = (s: DemoState, t: Text) => (typeof t === "function" ? t(ctxFor(s)) : t);
      // Reading/typing time grows with the message; templated lines count
      // as a typical reply.
      const lenOf = (t: Text) => (typeof t === "string" ? t.length : 60);

      for (let i = 0; i < conv.lines.length; i++) {
        const line = conv.lines[i];
        const last = i === conv.lines.length - 1;
        const m = msg(line.from);
        if (i === 0) {
          // A new chat comes in: the inbox switches to it.
          const c = clock;
          yield {
            wait: 2600,
            apply: (s) => ({
              ...s,
              contact: conv.contact,
              messages: [{ ...m, text: textOf(s, line.text) }],
              typing: false,
              clock: c,
            }),
          };
        } else if (line.from === "client") {
          yield {
            wait: 1400 + lenOf(line.text) * 12,
            apply: (s) => ({ ...s, messages: [...s.messages, { ...m, text: textOf(s, line.text) }] }),
          };
        } else {
          yield { wait: 650, apply: (s) => ({ ...s, typing: true }) };
          yield {
            wait: 1000 + 14 * lenOf(line.text),
            apply: (s) => {
              const said = {
                ...s,
                typing: false,
                messages: [...s.messages, { ...m, text: textOf(s, line.text) }],
              };
              return last && conv.sale
                ? placeOrder(said, conv.sale.sku, conv.sale.qty, "WhatsApp")
                : said;
            },
          };
        }
      }
    }
  }
}

/**
 * The rest of the store, in parallel with the chat: orders from the online
 * shop and the counter, payments confirming, orders shipping and arriving,
 * stock being received, and the API calls behind all of it.
 */
function* storeScript(): Generator<Step, never> {
  let n = 0;
  const walkIn = () => {
    const w = WALK_INS[n++ % WALK_INS.length];
    return (s: DemoState) => placeOrder(s, w.sku, w.qty, w.channel);
  };
  const beat = 2300;
  while (true) {
    yield { wait: beat, apply: (s) => withLog(s, "GET /api/ventas/hoy → 200 · 38 ms") };
    yield { wait: beat, apply: advanceOrder };
    yield { wait: beat, apply: walkIn() };
    yield { wait: beat, apply: payPending };
    yield { wait: beat, apply: restock };
    yield { wait: beat, apply: advanceOrder };
    yield { wait: beat, apply: walkIn() };
    yield { wait: beat, apply: (s) => withLog(s, "GET /api/clientes → 200 · 29 ms") };
  }
}

/** Plays a script step by step; can stop and pick up where it left off. */
function player(steps: Generator<Step, never>, set: Dispatch<SetStateAction<DemoState>>) {
  let pending: Step | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tick = () => {
    pending ??= steps.next().value;
    timer = setTimeout(() => {
      const step = pending;
      pending = null;
      if (step) set(step.apply);
      tick();
    }, pending.wait);
  };
  return {
    start: tick,
    stop: () => clearTimeout(timer),
  };
}

/**
 * The hero's live demo: the store's back office, E-ffly's inbox and the
 * store's phone app, all running on their own. Built in real HTML (crisp at
 * any size, nothing to download) and sized in em from the box's width, so
 * the whole composition scales as one piece.
 *
 * Runs only while it's on screen and the tab is visible. With reduced
 * motion it stays on its first frame, which is already a complete scene.
 */
export function LiveDemo() {
  const [s, setS] = useState<DemoState>(INITIAL);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const players = [player(chatScript(), setS), player(storeScript(), setS)];
    let running = false;
    let onScreen = false;

    const sync = () => {
      const next = onScreen && !document.hidden;
      if (next === running) return;
      running = next;
      players.forEach((p) => (next ? p.start() : p.stop()));
      // The CSS loops (live dot, typing dots) stop with the script.
      root.toggleAttribute("data-paused", !next);
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      players.forEach((p) => p.stop());
    };
  }, []);

  // A phone notification stays ~3.4s, then slides away (a newer one simply
  // replaces it).
  const noticeId = s.notice?.id;
  const leaving = s.notice?.leaving;
  useEffect(() => {
    if (noticeId === undefined) return;
    const t = setTimeout(
      () =>
        setS((x) => {
          if (!x.notice || x.notice.id !== noticeId) return x;
          return leaving ? { ...x, notice: null } : { ...x, notice: { ...x.notice, leaving: true } };
        }),
      leaving ? 380 : 3400,
    );
    return () => clearTimeout(t);
  }, [noticeId, leaving]);

  return (
    <div ref={rootRef} aria-hidden="true" className="@container w-full select-none">
      {/* Same composition on every screen (Ian, 2026-11-20: phones get the
          whole diagram too): back office, chat and phone. 1em = 1/40 of the
          box's width. */}
      <div className="relative aspect-[40/31] w-full text-[calc(100cqw/40)]">
        <div className="absolute left-[5em] top-0 h-[20em] w-[31em]">
          <DemoDashboard s={s} />
        </div>
        <div className="absolute left-[30em] top-[9em] z-10 h-[21em] w-[10em]">
          <DemoPhone s={s} />
        </div>
        <div className="absolute left-0 top-[14em] z-20 h-[17em] w-[13.5em]">
          <DemoChat s={s} />
        </div>
      </div>
    </div>
  );
}
