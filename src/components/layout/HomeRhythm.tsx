"use client";

import { useEffect } from "react";

/** Layout top of an element, ignoring transforms (entrance animations). */
function docTop(el: HTMLElement) {
  let top = 0;
  let e: HTMLElement | null = el;
  while (e) {
    top += e.offsetTop;
    e = e.offsetParent as HTMLElement | null;
  }
  return top;
}

/** Top inside `frame`, ignoring transforms (frame is page 2's sticky box). */
function topIn(el: HTMLElement, frame: HTMLElement) {
  let top = 0;
  let e: HTMLElement | null = el;
  while (e && e !== frame) {
    top += e.offsetTop;
    e = e.offsetParent as HTMLElement | null;
  }
  return top;
}

const visible = (el: Element): el is HTMLElement =>
  el instanceof HTMLElement && el.offsetParent !== null && el.offsetHeight > 0;

/**
 * Same space between every pair of home sections (Ian, 2026-11-21).
 *
 * Each page is one screen with its content centred, so the gap from one
 * page's content to the next one's depends on how much content each has:
 * some junctions were cramped, others far apart. This measures the empty air
 * at the bottom of each page and the top of the next and sets the next
 * page's margin-top so every junction ends up the same gap G — negative where
 * there's air to spare (the two pages overlap only in their empty margins),
 * positive where there's too little. Nothing inside any page moves.
 *
 * Where a page is pulled up, its box overlaps the end of the page above
 * (pages 3 to 5 meet in the same ice blue). That's
 * safe because the sections are plain, non-positioned blocks: CSS paints the
 * later section's background under the earlier one's content, so page 3's
 * cards and arrows stay on top and clickable. Keep the sections without
 * position/z-index.
 *
 * G = the larger of ~13% of the screen's height (80–128px) and the air under
 * the hero's content, because the hero is never touched and its first screen
 * must stay exactly as it is. Recomputed whenever a page changes size; page
 * 2's ScrollTrigger is told to re-measure afterwards ("staffly:layout"). That
 * cuts a smooth scroll short, so it only happens for real changes: not for a
 * fraction of a pixel, nor for a phone's address bar coming and going.
 *
 * Without JS the pages keep their plain stacking: everything still works,
 * just with the old spacing.
 */
export function HomeRhythm() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section")];
    const [hero, p2, p3, p4, p5, p6, p7, p8] = sections;
    if (!hero || !p2 || !p3 || !p4 || !p5 || !p6 || !p7 || !p8) return;
    const frame = p2.firstElementChild as HTMLElement | null;
    const bar = document.querySelector<HTMLElement>("header > div");
    if (!frame || !bar) return;

    /** The screen's height in svh: page 3 is at least one screen minus the header. */
    const screenH = () => parseFloat(getComputedStyle(p3).minHeight) + bar.offsetHeight;

    let raf = 0;
    const apply = () => {
      for (const s of [p2, p3, p4, p5, p6, p7, p8]) s.style.marginTop = "";

      // Hero: its content blocks (copy, demo, and the CTA on phones).
      const heroBlocks = [...(hero.querySelector(".container-page")?.children ?? [])].filter(visible);
      const heroBottom = Math.max(...heroBlocks.map((b) => docTop(b) + b.offsetHeight));
      const heroAir = docTop(hero) + hero.offsetHeight - heroBottom;

      // Page 2's content block sits inside its sticky frame.
      const p2Content = frame.querySelector<HTMLElement>(".container-page");
      if (!p2Content) return;
      const p2Blocks = [...p2Content.children].filter(visible);
      const p2Top = Math.min(...p2Blocks.map((b) => topIn(b, frame)));
      const p2Bottom = Math.max(...p2Blocks.map((b) => topIn(b, frame) + b.offsetHeight));
      const p2AirTop = p2Top;
      const p2AirBottom = frame.offsetHeight - p2Bottom;

      const blocksOf = (s: HTMLElement) =>
        [...s.querySelectorAll<HTMLElement>("h2, #process-track, .tech-row, article, [data-rhythm], button")].filter(visible);
      const air = (s: HTMLElement) => {
        const blocks = blocksOf(s);
        const top = Math.min(...blocks.map(docTop));
        const bottom = Math.max(...blocks.map((b) => docTop(b) + b.offsetHeight));
        return { top: top - docTop(s), bottom: docTop(s) + s.offsetHeight - bottom };
      };
      const a3 = air(p3);
      const a4 = air(p4);
      const a5 = air(p5);
      const a6 = air(p6);
      const a7 = air(p7);
      const a8 = air(p8);

      const minGap = Math.min(128, Math.max(80, screenH() * 0.13));
      const G = Math.round(Math.max(minGap, heroAir));

      p2.style.marginTop = `${Math.round(G - heroAir - p2AirTop)}px`;
      p3.style.marginTop = `${Math.round(G - p2AirBottom - a3.top)}px`;
      // Pages 3 and 4 are one blue surface, and so are 6, 7 and the top of 8:
      // when they're pushed apart, the lower one's blue covers the space between them (a
      // shadow takes no layout).
      const join = (s: HTMLElement, apart: number) => {
        s.style.marginTop = `${apart}px`;
        s.style.boxShadow = apart > 0 ? `0 -${apart}px 0 0 var(--color-brand-50)` : "";
      };
      join(p4, Math.round(G - a3.bottom - a4.top));
      // Never positive: page 4's blue and page 5's fade have to touch, or the
      // white page would show between them as a line.
      p5.style.marginTop = `${Math.min(0, Math.round(G - a4.bottom - a5.top))}px`;
      p6.style.marginTop = `${Math.round(G - a5.bottom - a6.top)}px`;
      join(p7, Math.round(G - a6.bottom - a7.top));
      join(p8, Math.round(G - a7.bottom - a8.top));

      window.dispatchEvent(new Event("staffly:layout"));
    };
    let live = true;
    const schedule = () => {
      if (!live) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(apply);
    };

    apply();
    const sizes = new Map<Element, DOMRectReadOnly>();
    const ro = new ResizeObserver((entries) => {
      let changed = false;
      for (const { target, contentRect: now } of entries) {
        const was = sizes.get(target);
        if (was && Math.abs(was.width - now.width) < 0.5 && Math.abs(was.height - now.height) < 0.5) continue;
        sizes.set(target, now);
        changed = true;
      }
      if (changed) schedule();
    });
    // The sections, plus the hero's own blocks: the hero is always one screen
    // tall, so only its blocks change size when the fonts or the demo settle.
    const heroBlocks = hero.querySelector(".container-page")?.children ?? [];
    for (const el of [hero, frame, p3, p4, p5, p6, p7, p8, ...heroBlocks]) ro.observe(el);
    let screen = `${window.innerWidth}x${screenH()}`;
    const onResize = () => {
      const now = `${window.innerWidth}x${screenH()}`;
      if (now === screen) return;
      screen = now;
      schedule();
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(schedule);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      for (const s of [p2, p3, p4, p5, p6, p7, p8]) s.style.marginTop = "";
      for (const s of [p4, p7, p8]) s.style.boxShadow = "";
    };
  }, []);

  return null;
}
