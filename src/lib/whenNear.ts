/**
 * Resolves once the element is within a screen of the viewport (at once on the
 * server). Demos below the fold use it to load their code just before they're
 * reached.
 */
export function whenNear(id: string): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return new Promise((resolve) => {
    const el = document.getElementById(id);
    if (!el) return resolve();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        resolve();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
  });
}
