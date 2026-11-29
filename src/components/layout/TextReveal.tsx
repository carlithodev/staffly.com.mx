"use client";

import { useEffect } from "react";

/** Between texts that come into view together, in reading order. */
const STAGGER_MS = 110;

/**
 * Makes the sections' text appear as it's scrolled to (Ian, 2026-11-24): the
 * same rise and fade page 2's title has. Only elements marked `data-reveal`,
 * which are only texts: illustrations, cards, buttons and logos stay as they
 * are.
 *
 * Nothing is hidden in the HTML. On mount, the texts still below the screen
 * are set to "wait" (see globals.css) and each one plays once, the first time
 * it comes into view. Without JS, with reduced motion, or if it was already
 * on screen, a text is simply there.
 */
export function TextReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const below = [...document.querySelectorAll<HTMLElement>("main [data-reveal]")].filter(
      // A hair's width of leeway: one can sit exactly on the bottom edge.
      (el) => el.getBoundingClientRect().top > window.innerHeight - 8,
    );
    if (!below.length) return;

    const order = new Map(below.map((el, i) => [el as Element, i]));
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (order.get(a.target) ?? 0) - (order.get(b.target) ?? 0))
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            io.unobserve(el);
            el.style.setProperty("--reveal-delay", `${i * STAGGER_MS}ms`);
            el.dataset.reveal = "in";
          });
      },
      // Not under the sticky header, and a bit above the bottom edge.
      { rootMargin: "-64px 0px -12% 0px" },
    );
    for (const el of below) {
      el.dataset.reveal = "wait";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of below) el.dataset.reveal = "";
    };
  }, []);

  return null;
}
