"use client";

import { useEffect } from "react";

/**
 * Same space between every pair of sections of a Soluciones page. They're all
 * `--story-gap` apart, but the hero is a whole screen with its content centred,
 * so the air under it was added to the next section's. This takes that air off
 * the second section's padding (`--intro-gap`): the gap there is the same as
 * the others, or the hero's own air where that's bigger, so the next title
 * never shows in the first screen.
 *
 * Paints nothing. Without JS the sections keep the plain padding.
 */
export function StoryRhythm() {
  useEffect(() => {
    const [hero, intro, story] = document.querySelectorAll<HTMLElement>("main > section");
    const blocks = [...(hero?.firstElementChild?.children ?? [])];
    if (!story || !blocks.length) return;

    const measure = () => {
      const bottom = Math.max(...blocks.map((b) => b.getBoundingClientRect().bottom));
      const air = hero.getBoundingClientRect().bottom - bottom;
      const gap = parseFloat(getComputedStyle(story).paddingTop);
      intro.style.setProperty("--intro-gap", `${Math.max(0, Math.round(gap - air))}px`);
    };
    const ro = new ResizeObserver(measure);
    for (const el of [hero, ...blocks]) ro.observe(el);
    return () => {
      ro.disconnect();
      intro.style.removeProperty("--intro-gap");
    };
  }, []);

  return null;
}
