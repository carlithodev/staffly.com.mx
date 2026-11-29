"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import laptop from "@/assets/effly-page6/laptop.webp";
import thinking from "@/assets/effly-page6/thinking.webp";
import { TRADES, finished, fresh, type EfflyState } from "@/lib/effly";
import { STOP, pausableClock } from "@/lib/pausableClock";
import { EfflyFigure } from "./EfflyFigure";
import { EfflyPanel } from "./EfflyPanel";
import { SystemWindow } from "./SystemWindow";

/**
 * How E-ffly works (Ian, 2026-11-24): the same agent in three different
 * businesses. The client's system changes, E-ffly connects to it, learns it,
 * puts on that business's clothes and helps: the owner writes, he answers,
 * does the task and the system changes. It goes round the three on its own
 * (a bar of tabs was tried and Ian took it out).
 *
 * Real HTML sized in em from its width. Runs only on screen; with reduced
 * motion it stays on the first business's finished scene.
 */
export function EfflyDemo() {
  const [s, setS] = useState<EfflyState>(finished(0));
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clock = pausableClock();
    const { wait } = clock;
    const set = (patch: Partial<EfflyState>) => setS((x) => ({ ...x, ...patch }));
    const say = (id: number, from: "user" | "effly", text: string) =>
      setS((x) => ({ ...x, draft: "", typing: false, msgs: [...x.msgs, { id, from, text }] }));
    const type = async (text: string) => {
      for (let i = 1; i <= text.length; i++) {
        set({ draft: text.slice(0, i) });
        await wait(30);
      }
      await wait(260);
    };

    const play = async (trade: number) => {
      const t = TRADES[trade];
      setS(fresh(trade));
      await wait(1150);
      // Learns the business, one thing at a time…
      set({ phase: 1 });
      for (let i = 1; i <= t.learns.length; i++) {
        await wait(620);
        set({ learned: i });
      }
      await wait(350);
      // …and dresses for it.
      set({ dressed: true });
      await wait(800);
      set({ phase: 2 });
      await wait(500);
      await type(t.ask);
      say(1, "user", t.ask);
      await wait(500);
      set({ typing: true });
      await wait(1100);
      say(2, "effly", t.answer);
      await wait(1300);
      await type(t.yes);
      say(3, "user", t.yes);
      await wait(450);
      set({ working: true });
      await wait(1500);
      set({ working: false, done: true });
      await wait(4200);
    };

    let started = false;
    const loop = async () => {
      try {
        for (let i = 0; ; i = (i + 1) % TRADES.length) await play(i);
      } catch (e) {
        if (e !== STOP) throw e;
      }
    };

    let onScreen = false;
    const sync = () => {
      const next = onScreen && !document.hidden;
      root.toggleAttribute("data-paused", !next);
      clock.run(next);
      if (next && !started) {
        started = true;
        void loop();
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clock.stop();
    };
  }, []);

  // The steps under the demo light up with it (EfflySteps).
  useEffect(() => {
    rootRef.current?.closest("[data-phase]")?.setAttribute("data-phase", String(s.phase));
  }, [s.phase]);

  return (
    <div ref={rootRef} className="effly-demo absolute inset-0">
      <div className="absolute left-0 top-0 z-10 h-[27em] w-full @min-[40rem]:left-[9.5em] @min-[40rem]:h-[31em] @min-[40rem]:w-[50em]">
        <SystemWindow s={s} />
      </div>
      <div className="absolute bottom-0 right-0 z-20 h-[28em] w-[26.5em] @min-[40rem]:h-[31em] @min-[40rem]:w-[24em]">
        <EfflyPanel s={s} />
      </div>

      {/* E-ffly on his podium. The box is as wide as the widest figure (the
          shoemaker), so it's his arm that stands on the logo's line. */}
      <div className="absolute bottom-0 left-0 z-30 h-[25em] w-[14.1em] @min-[40rem]:h-[27em] @min-[40rem]:w-[17.6em]">
        <div className="effly-podium absolute inset-x-[0.3em] bottom-0 h-[4.6em] rounded-[50%]" />
        {s.dressed && <div key={`burst-${s.trade}`} className="effly-burst absolute bottom-[6em] left-1/2 h-[12em] w-[12em] rounded-full" />}
        {[
          { key: "laptop", on: !s.dressed && s.phase === 0, img: laptop },
          { key: "thinking", on: !s.dressed && s.phase > 0, img: thinking },
        ].map((f) => (
          <span key={f.key} className="effly-actor absolute inset-x-0 bottom-[1.9em] flex justify-center" data-on={f.on ? "" : undefined}>
            <Image src={f.img} alt="" sizes="(min-width: 64rem) 312px, (min-width: 40rem) 150px, 30vw" className="h-[15em] w-auto max-w-none @max-[40rem]:h-[12.5em]" />
          </span>
        ))}
        {TRADES.map((t, i) => (
          <span
            key={t.key}
            className="effly-actor absolute inset-x-0 bottom-[1.7em] flex justify-center"
            data-on={s.dressed && i === s.trade ? "" : undefined}
            data-hop={s.dressed && i === s.trade && s.done ? "" : undefined}
          >
            <EfflyFigure figure={t.figure} sizes="(min-width: 64rem) 312px, (min-width: 40rem) 170px, 31vw" className="h-[16.8em] @min-[40rem]:h-[21em]" />
          </span>
        ))}
      </div>
    </div>
  );
}
