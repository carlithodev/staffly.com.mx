/** Thrown by a pending wait when its demo stops (unmount, or a restart). */
export const STOP = Symbol("stop");

/**
 * Waits for scripted demos: they hold their remaining time while the demo is
 * off screen, and all of them reject with STOP when it stops.
 */
export function pausableClock() {
  type Wait = { go: () => void; hold: () => void; stop: () => void };
  const waits = new Set<Wait>();
  let running = false;
  return {
    wait: (ms: number) =>
      new Promise<void>((resolve, reject) => {
        let left = ms;
        let from = 0;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const w: Wait = {
          go: () => {
            from = performance.now();
            timer = setTimeout(() => {
              waits.delete(w);
              resolve();
            }, left);
          },
          hold: () => {
            clearTimeout(timer);
            left = Math.max(0, left - (performance.now() - from));
          },
          stop: () => {
            clearTimeout(timer);
            reject(STOP);
          },
        };
        waits.add(w);
        if (running) w.go();
      }),
    run: (next: boolean) => {
      if (next === running) return;
      running = next;
      waits.forEach((w) => (next ? w.go() : w.hold()));
    },
    stop: () => {
      waits.forEach((w) => w.stop());
      waits.clear();
    },
  };
}
