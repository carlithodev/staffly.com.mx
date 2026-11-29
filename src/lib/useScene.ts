import { useEffect, useEffectEvent, useRef } from "react";
import { STOP, pausableClock } from "./pausableClock";

type Wait = (ms: number) => Promise<void>;

/**
 * Runs a scripted UI scene on the element the returned ref is put on: it starts
 * the first time it's on screen, holds while it's off screen or the tab is
 * hidden (`data-paused`, for the CSS loops), and never starts with reduced
 * motion, where the scene stays on its first paint.
 */
export function useScene(play: (wait: Wait) => Promise<void>) {
  const ref = useRef<HTMLDivElement>(null);
  const onPlay = useEffectEvent(play);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const clock = pausableClock();
    let onScreen = false;
    let started = false;
    const run = async () => {
      try {
        await onPlay(clock.wait);
      } catch (e) {
        if (e !== STOP) throw e;
      }
    };
    const sync = () => {
      const next = onScreen && !document.hidden;
      root.toggleAttribute("data-paused", !next);
      clock.run(next);
      if (next && !started) {
        started = true;
        void run();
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

  return ref;
}
