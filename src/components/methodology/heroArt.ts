import type { CSSProperties } from "react";

/**
 * Size of a Metodología hero illustration (Ian, 2026-11-27: "todo como
 * Infraestructura"). On desktop every one is the same height whatever its
 * proportion: 25rem, or less when its column is narrow (1.3:1, the widest,
 * still fits). Phones fill the width as before, and a phone on its side caps
 * it by height so it fits under the header.
 *
 * Each illustration passes its own viewBox to heroArtStyle, which gives the
 * class its proportion (--art-r).
 */
export const HERO_ART =
  "h-auto w-full max-w-[min(100%,48svh)] select-none overflow-visible landscape:max-w-[min(100%,calc((100svh-var(--header-h))*var(--art-r)*0.99))] desk:max-w-[min(calc(25rem*var(--art-r)),calc(100%*var(--art-r)/1.3))]";

export function heroArtStyle(view: string): CSSProperties {
  const [, , w, h] = view.split(" ").map(Number);
  return { "--art-r": (w / h).toFixed(4) } as CSSProperties;
}
