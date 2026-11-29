"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Wraps a block whose CSS loops (the logo marquee) should only run while
 * it's on screen: off screen it carries `data-paused`, which the CSS uses to
 * hold the animations where they are.
 *
 * It also preloads the block's images one screen before it arrives. They're
 * lazy, so nothing loads with the first screen, but a lazy image clipped by
 * its row (the part of the marquee that hasn't slid in yet) only loads once
 * it's inside the row: logos would arrive one by one as they enter, and on a
 * slow connection a pill could slide in empty. Switching them to eager loads
 * the whole set (the same ~50 files a single lap would load anyway) before
 * the visitor gets there.
 */
export function PauseOffscreen({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) delete el.dataset.paused;
      else el.dataset.paused = "";
    });
    io.observe(el);

    // A display:none copy (the other layout's rows) never intersects, so
    // only the rows actually shown request their images.
    const ahead = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        for (const img of el.querySelectorAll("img")) img.loading = "eager";
        ahead.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    ahead.observe(el);

    return () => {
      io.disconnect();
      ahead.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
