"use client";

import { useEffect } from "react";
import { isSection } from "@/lib/sections";

/** Home mounts so far: the first one can be the page the browser loaded. */
let mounts = 0;

/** Longer than the header's panels and phone menu take to close. */
const MENU_CLOSE_MAX_MS = 800;

const sectionOf = (path: string) =>
  isSection(path) ? document.querySelector(`[data-section="${path}"]`) : null;

/**
 * Lands on the section in the URL ("/about", from the footer or from another
 * page). Getting there once isn't enough here: HomeRhythm and page 2's
 * ScrollTrigger still move the sections after it, and either one cuts a smooth
 * scroll halfway. So for a moment after mounting, the section is kept where it
 * belongs, until it stays put or the visitor does anything.
 *
 * It also handles those links on the home itself (second effect).
 *
 * A reload keeps the visitor's place (the browser restores it). Goes after
 * HomeRhythm, whose margins have to be on already.
 */
export function SectionLanding() {
  useEffect(() => {
    const first = mounts++ === 0;
    const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const loadedHere = first && !!nav && new URL(nav.name).pathname === location.pathname;
    if (loadedHere && nav.type !== "navigate") return;
    const el = sectionOf(location.pathname);
    if (!el) return;

    let raf = 0;
    let last = 0;
    const end = performance.now() + 3000;
    const stop = () => cancelAnimationFrame(raf);
    const hold = () => {
      const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
      if (top !== last || Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 0.5) {
        last = top;
        el.scrollIntoView({ behavior: "instant", block: "start" });
      }
      if (performance.now() < end) raf = requestAnimationFrame(hold);
    };
    raf = requestAnimationFrame(hold);

    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const e of inputs) window.addEventListener(e, stop, { passive: true, once: true });
    return () => {
      stop();
      for (const e of inputs) window.removeEventListener(e, stop);
    };
  }, []);

  // Links to a section of this same page, or to its top (the logo): scroll
  // there and change only the path. Through the router they'd load the same
  // page again.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href^="/"]');
      const path = a?.getAttribute("href");
      if (!path || a?.target === "_blank") return;
      const el = sectionOf(path);
      if (!el && path !== "/") return;
      e.preventDefault();
      if (path !== location.pathname) history.pushState(null, "", path + location.search);
      // An open panel or phone menu closes on the click, and motion puts the
      // scroll back where it was after measuring it (plus, the phone menu pushes
      // the page): either would cut the scroll, so it starts once it's gone.
      const giveUp = performance.now() + MENU_CLOSE_MAX_MS;
      const go = () => {
        if (document.querySelector("[data-menu]") && performance.now() < giveUp) requestAnimationFrame(go);
        else if (el) el.scrollIntoView();
        else window.scrollTo({ top: 0 });
      };
      go();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
