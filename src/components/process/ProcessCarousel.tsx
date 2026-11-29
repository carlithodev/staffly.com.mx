"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path
        d={dir === "prev" ? "M12 4.5 6.5 10l5.5 5.5" : "M8 4.5 13.5 10 8 15.5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Home page 3's cards as an Apple-style rail (the cards themselves are
 * server-rendered and passed in as the list items; this component only owns
 * the scrolling, the arrows and the entrance): a native horizontal scroll
 * with snap points (swipe on touch, trackpad on desktop) that runs to the
 * screen's right edge, so the next card peeks in, plus prev/next arrows.
 * The first card starts on the header logo's line and the last one ends on
 * the CTA's (see .process-track).
 *
 * The first time the rail scrolls into view, the cards rise in one after
 * another. If it's already on screen when the page loads, or the JS never
 * runs, they're simply there.
 */
export function ProcessCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLOListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sync = () => {
      setAtStart(track.scrollLeft <= 4);
      setAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 4);
    };
    sync();
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    // Entrance: only if the rail is still below the fold. Triggered by the
    // observer, with a plain scroll check as a backstop, so the cards can
    // never stay hidden.
    let io: IntersectionObserver | undefined;
    const reveal = () => {
      if (!("wait" in track.dataset)) return;
      delete track.dataset.wait;
      track.dataset.enter = "";
      io?.disconnect();
      window.removeEventListener("scroll", check);
    };
    const check = () => {
      if (track.getBoundingClientRect().top < window.innerHeight * 0.85) reveal();
    };
    if (track.getBoundingClientRect().top > window.innerHeight) {
      track.dataset.wait = "";
      io = new IntersectionObserver(([e]) => e.isIntersecting && reveal(), { threshold: 0.2 });
      io.observe(track);
      window.addEventListener("scroll", check, { passive: true });
    }

    return () => {
      track.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      window.removeEventListener("scroll", check);
      io?.disconnect();
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const button =
    // 44px on touch screens (responsivo.md 4), Apple's 36px with a mouse.
    "flex h-11 w-11 items-center justify-center rounded-full desk:h-9 desk:w-9 bg-ink-100 text-ink-700 transition-colors duration-200 hover:bg-ink-200 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-ink-100";

  return (
    <div className="desk:mt-[clamp(1.25rem,3svh,3.25rem)]">
      <ol
        ref={trackRef}
        id="process-track"
        aria-label="Cómo trabajamos, paso a paso"
        className="process-track flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 pt-1 desk:gap-5"
      >
        {children}
      </ol>

      <div className="container-page mt-4 flex justify-end gap-3">
        <button
          type="button"
          className={button}
          onClick={() => go(-1)}
          disabled={atStart}
          aria-controls="process-track"
          aria-label="Paso anterior"
        >
          <Arrow dir="prev" />
        </button>
        <button
          type="button"
          className={button}
          onClick={() => go(1)}
          disabled={atEnd}
          aria-controls="process-track"
          aria-label="Paso siguiente"
        >
          <Arrow dir="next" />
        </button>
      </div>
    </div>
  );
}
