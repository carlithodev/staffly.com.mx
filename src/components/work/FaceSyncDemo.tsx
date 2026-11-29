"use client";

import { useEffect, useRef, useState } from "react";
import { STOP, pausableClock } from "@/lib/pausableClock";
import { FaceSyncApp } from "./FaceSyncApp";
import { FileExplorer } from "./FileExplorer";
import { ANSWER, ASK, DONE, END, EXCEL, PHASES, START, type DemoState } from "./faceData";

/**
 * The FaceSync case's live demo (Ian's script, 2026-11-23). A cursor works
 * the real interface on its own: quick actions (Excel, then folders), asks
 * the assistant to classify, opens the folders in the app's own explorer and
 * previews a photo; then, in Windows' file explorer, the folders and their
 * photos show up on disk. About 35 seconds, then it starts over.
 *
 * Real HTML, sized in em from its column (FaceSyncDemoSlot), so it's crisp and
 * scales as one piece. Runs only while it's on screen and the tab is visible; without JS or
 * with reduced motion it stays on the finished scene.
 */
export function FaceSyncDemo() {
  const [s, setS] = useState<DemoState>(END);
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const cursor = cursorRef.current;
    if (!root || !cursor) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clock = pausableClock();
    const { wait } = clock;
    const set = (patch: Partial<DemoState>) => setS((x) => ({ ...x, ...patch }));
    const setExp = (patch: Partial<DemoState["exp"]>) => setS((x) => ({ ...x, exp: { ...x.exp, ...patch } }));

    let hot: Element | null = null;
    const heat = (el: Element | null) => {
      hot?.removeAttribute("data-hot");
      el?.setAttribute("data-hot", "");
      hot = el;
    };
    const find = (t: string) => root.querySelector(`[data-t="${t}"]`);

    /** Moves the cursor onto a target; it takes as long as the trip deserves. */
    const move = async (t: string) => {
      const el = find(t);
      if (!el) return;
      const a = root.getBoundingClientRect();
      const b = el.getBoundingClientRect();
      const x = b.left - a.left + b.width * 0.5;
      const y = b.top - a.top + b.height * 0.55;
      const from = { x: Number(cursor.dataset.x ?? 0), y: Number(cursor.dataset.y ?? 0) };
      const far = Math.hypot(x - from.x, y - from.y) / a.width;
      const ms = Math.round(340 + Math.min(1, far * 1.5) * 420);
      cursor.dataset.x = String(x);
      cursor.dataset.y = String(y);
      cursor.style.transitionDuration = `${ms}ms`;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      await wait(ms - 60);
      heat(el);
      await wait(150);
    };
    const press = async (t: string) => {
      const el = find(t);
      el?.setAttribute("data-press", "");
      cursor.setAttribute("data-press", "");
      await wait(130);
      el?.removeAttribute("data-press");
      cursor.removeAttribute("data-press");
    };
    const click = async (t: string) => {
      await move(t);
      await press(t);
      await wait(60);
    };
    const doubleClick = async (t: string) => {
      await click(t);
      await press(t);
    };
    const type = async (text: string, ms: number, put: (v: string) => void) => {
      for (let i = 1; i <= text.length; i++) {
        put(text.slice(0, i));
        await wait(ms);
      }
    };

    const play = async () => {
      // Back to the start: a short dip, then the cursor comes in.
      root.setAttribute("data-fade", "");
      await wait(380);
      heat(null);
      setS(START);
      await wait(120);
      root.removeAttribute("data-fade");
      // The cursor shows up resting on the app, then gets to work.
      const a = root.getBoundingClientRect();
      cursor.dataset.x = String(a.width * 0.36);
      cursor.dataset.y = String(a.height * 0.5);
      cursor.style.transitionDuration = "0ms";
      cursor.style.transform = `translate3d(${cursor.dataset.x}px, ${cursor.dataset.y}px, 0)`;
      await wait(400);
      cursor.setAttribute("data-on", "");
      await wait(350);

      // 1. Quick action: the Excel.
      await click("qa-excel");
      heat(null);
      set({ modal: { kind: "excel", stage: "form", typed: "" } });
      await wait(420);
      await type(EXCEL, 110, (typed) => set({ modal: { kind: "excel", stage: "form", typed } }));
      await click("modal-ok");
      set({ modal: { kind: "excel", stage: "busy", typed: EXCEL } });
      await wait(450);
      set({ modal: { kind: "excel", stage: "done", typed: EXCEL }, excel: true, proc: "501M.xlsx creado" });
      await wait(850);
      await click("modal-ok");
      set({ modal: null });
      await wait(450);

      // 2. Quick action: the folders.
      await click("qa-folders");
      heat(null);
      set({ modal: { kind: "folders", stage: "form", typed: "" } });
      await wait(900);
      await click("modal-ok");
      set({ modal: { kind: "folders", stage: "busy", typed: "" } });
      await wait(500);
      set({ modal: { kind: "folders", stage: "done", typed: "" }, folders: true, proc: "3 carpetas creadas" });
      await wait(700);
      await click("modal-x");
      set({ modal: null });
      await wait(350);

      // 3. The assistant classifies.
      await click("chat-input");
      await type(ASK, 30, (draft) => set({ draft }));
      await wait(160);
      await click("chat-send");
      setS((x) => ({ ...x, draft: "", typing: true, chat: [...x.chat, { id: 2, from: "user", text: ASK }] }));
      heat(null);
      await wait(1000);
      setS((x) => ({ ...x, typing: false, chat: [...x.chat, ANSWER] }));
      await wait(650);
      for (const phase of PHASES) {
        for (const pct of phase.to) {
          set({ engine: { text: phase.text, pct } });
          await wait(360);
        }
      }
      set({ engine: { text: PHASES[PHASES.length - 1].text, pct: 100 } });
      await wait(420);
      setS((x) => ({ ...x, engine: null, proc: "Clasificación completada.", chat: [...x.chat, DONE] }));
      await wait(750);

      // 4. The app's own explorer and its viewer.
      await click("n-dest");
      set({ openDest: true });
      await wait(520);
      await click("n-person");
      set({ openPerson: true });
      await wait(560);
      await click("n-photo");
      set({ picked: true, viewer: "loading" });
      await wait(520);
      set({ viewer: "photo" });
      heat(null);
      await wait(900);
      await click("zoom");
      set({ zoomed: true });
      await wait(1400);
      set({ zoomed: false });

      // 5. On disk: the group's folder, each person's, and their photos.
      await move("x-dest");
      set({ front: "exp" });
      setExp({ sel: "dest" });
      await doubleClick("x-dest");
      heat(null);
      setExp({ view: "dest", sel: null });
      await wait(280);
      for (let i = 1; i <= 3; i++) {
        setExp({ folders: i });
        await wait(340);
      }
      await wait(160);
      for (let i = 1; i <= 3; i++) {
        setExp({ filled: i });
        await wait(380);
      }
      await wait(350);
      await move("x-person");
      setExp({ sel: "person" });
      await doubleClick("x-person");
      heat(null);
      setExp({ view: "person", sel: null });
      await wait(220);
      for (let i = 1; i <= 6; i++) {
        setExp({ photos: i });
        await wait(210);
      }
      setExp({ sel: "photo" });
      cursor.removeAttribute("data-on");
      await wait(4200);
    };

    let started = false;
    const loop = async () => {
      try {
        await wait(900);
        while (true) await play();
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
      { threshold: 0.2 },
    );
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clock.stop();
      heat(null);
      cursor.removeAttribute("data-on");
      root.removeAttribute("data-fade");
    };
  }, []);

  return (
    // Ian's sketch: the app and, higher up to its right, the explorer. The app
    // is a wide PC window (2026-11-23), so the two overlap a little and the
    // one in use comes to the front. Upright phones: the same arrangement, with
    // a narrower app that takes the whole width (Ian, 2026-11-24: explorer on
    // top there too).
    <div ref={rootRef} className="work-demo absolute inset-0">
      <div
        className={`absolute bottom-0 left-0 h-[28.5em] w-[39.4em] @min-[26rem]:bottom-auto @min-[26rem]:top-[14em] @min-[26rem]:h-[31em] @min-[26rem]:w-[52em] desk:left-[3.4em] ${s.front === "app" ? "z-20" : "z-10"}`}
      >
        <FaceSyncApp s={s} />
      </div>
      <div
        className={`absolute right-0 top-0 h-[17.4em] w-[27em] @min-[26rem]:h-[19.2em] @min-[26rem]:w-[30em] ${s.front === "exp" ? "z-20" : "z-10"}`}
      >
        <FileExplorer s={s} />
      </div>
      <div ref={cursorRef} className="fs-cursor">
        <svg viewBox="0 0 24 24" className="h-[1.5em] w-[1.5em]">
          <path d="M4.500 2.500 19 12.300l-6.500 1.100 3.600 6.700-2.700 1.400-3.500-6.800-4.700 4.400z" fill="#fff" stroke="#061938" strokeWidth="1.300" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
