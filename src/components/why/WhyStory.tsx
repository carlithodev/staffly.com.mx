"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { WhyStage } from "./WhyStage";
import { WhyPoints } from "./WhyPoints";

gsap.registerPlugin(useGSAP);

/**
 * Home page 2 ("¿Por qué Staffly?"). The section is three screens tall and
 * its content stays pinned (CSS sticky) for the whole run; scrolling through
 * it walks the three benefits:
 *   - the stage swaps character and floating cards,
 *   - the matching card below takes focus,
 *   - the line between the cards fills with the scroll.
 *
 * Sticky does the pinning (no JS layout, no pin spacer); ScrollTrigger only
 * reads how far through the section the reader is.
 */
export function WhyStory({ intro }: { intro: ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // The frame is one screen tall, but on a phone on its side (~390px) the
  // content is taller than the screen. Pinned under the header it would cut
  // the benefit cards off for good (a pinned frame can't scroll), so when it
  // doesn't fit it pins lower instead: its bottom edge on the screen's bottom.
  // Stacked layout only: on desktop the frame stays exactly as approved
  // (one screen, pinned under the header).
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const desk = window.matchMedia(
      "(min-width: 64rem) and (orientation: landscape), (min-width: 64rem) and (pointer: fine)",
    );
    const place = () => {
      if (desk.matches) {
        frame.style.top = "";
        return;
      }
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      const overflow = frame.offsetHeight - (window.innerHeight - header);
      frame.style.top = overflow > 0 ? `${header - overflow}px` : "";
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(frame);
    window.addEventListener("resize", place);
    desk.addEventListener("change", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", place);
      desk.removeEventListener("change", place);
    };
  }, []);

  // The scroll story's engine loads as its own chunk right after hydration
  // (see whyController): it stays out of the first load, and the section is
  // below the fold, so it's ready long before anyone gets there.
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      let cleanup: (() => void) | undefined;
      let gone = false;
      import("./whyController").then(({ mountWhy }) => {
        if (!gone) cleanup = mountWhy(root, setActive);
      });
      return () => {
        gone = true;
        cleanup?.();
      };
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      data-section="/why-staffly"
      aria-labelledby="why-title"
      className="relative h-[calc((100svh-var(--header-h))*3)]"
    >
      {/* Stacked: min-h, not h — the frame is exactly one screen unless its
          content needs more (phone on its side), and then it grows instead
          of clipping. Desktop: exactly one screen, as approved. The inner
          block is flex-1 so its spacing spreads over the full frame. */}
      <div
        ref={frameRef}
        className="sticky top-[var(--header-h)] isolate flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-hidden desk:h-[calc(100svh-var(--header-h))]"
      >
        {/* Blue shading from the sketch: a big pale disc top-right, a soft
            wash bottom-left. Both fade before the frame's top edge, so the
            section rolls in under the hero without a line. */}
        {/* why-decor-fade: the shading dies out over the frame's last stretch,
            so page 3's fade (from white) meets white instead of a line. */}
        <div aria-hidden="true" className="why-decor-fade pointer-events-none absolute inset-0 -z-10">
          <div className="why-disc absolute" />
          <div className="why-wash absolute" />
        </div>

        <div className="container-page flex flex-1 flex-col justify-evenly desk:min-h-0 gap-[var(--why-stack-gap)] py-[var(--why-stack-gap)] desk:grid desk:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] desk:grid-rows-[auto_auto] desk:content-center desk:items-center desk:justify-normal desk:gap-x-6 desk:gap-y-[clamp(2.5rem,10svh,6.75rem)] desk:py-10">
          {intro}

          {/* 88 % of the room it had (Ian, 2026-11-20: "un poquito grandes").
              Desktop keeps it on the right edge, the header CTA's line. */}
          <div className="relative mx-auto w-full max-w-[min(88%,51svh)] desk:mr-0 desk:max-w-[88%]">
            <WhyStage />
          </div>

          <div className="desk:col-span-2">
            <WhyPoints active={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
