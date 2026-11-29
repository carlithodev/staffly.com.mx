"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * The rotating half of the headline. Each phrase points at one of the four
 * services without naming it (see "Qué vende Staffly" in CLAUDE.md):
 * ventas / contratos / inventario → software a medida, plataforma → web,
 * procesos → digitalización, sistemas → integraciones.
 *
 * Keep them SHORT (≤ 13 characters). They sit on one line at display size
 * inside a fixed-height mask — a phrase that wraps breaks the slot.
 */
const PHRASES = [
  "tu negocio",
  "tus ventas",
  "tus procesos",
  "tu operación",
  "tu inventario",
  "tus empleados",
];

/** Seconds a phrase stays put before the next one slides out. */
const HOLD = 1.9;
/**
 * The exit accelerates and the entrance decelerates from that same speed, so
 * the two tweens read as one continuous glide instead of stop-swap-start.
 * The entrance is deliberately the longer half — that is the part people watch.
 */
const OUT = 0.42;
const IN = 0.82;
/** How far out of the mask the word parks. Must clear it with room to spare. */
const TRAVEL = 135;

/** The fixed half of the headline, one word per mask so it can rise in. */
const HEAD = ["Sistemas", "diseñados", "alrededor", "de"];

/**
 * A headline word inside its own clipping box. The padding/negative-margin
 * pair keeps descenders (ñ, p, y) from being shaved by `overflow-hidden`.
 */
function Word({ children, delay }: { children: string; delay: number }) {
  return (
    <span className="inline-block -mb-[0.1em] overflow-hidden pb-[0.1em] align-bottom">
      <span className="hero-rise inline-block" style={{ animationDelay: `${delay}s` }}>
        {children}
      </span>
    </span>
  );
}

export function HeroCopy() {
  const scope = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = word.current;
      if (!el) return;

      // Start from the word in place, always. Next keeps the home alive (hidden)
      // while another page is open, and when it comes back this runs again on
      // the same node: if the loop was cut with the word mid-swap, the old
      // offset (translate -135%) stayed on it, the new loop animated on top of
      // it and the phrase lived above its mask, invisible (Ian, 2026-11-26:
      // home → a Soluciones page → logo).
      gsap.set(el, { y: 0, yPercent: 0, opacity: 1 });

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ repeat: -1 });

        PHRASES.forEach((_, i) => {
          const next = PHRASES[(i + 1) % PHRASES.length];
          tl.to(el, {
            yPercent: -TRAVEL,
            opacity: 0,
            duration: OUT,
            ease: "power2.in",
            delay: HOLD,
          })
            .call(() => {
              el.textContent = next;
            })
            .set(el, { yPercent: TRAVEL })
            .to(el, { yPercent: 0, opacity: 1, duration: IN, ease: "expo.out" });
        });

        // Only while the headline is on screen: scrolled away, the loop
        // would keep the animation ticker awake for nothing. It picks up
        // where it left off.
        // Watch the whole headline, NEVER the word: the word slides out of
        // its clipping mask on every swap, the observer reads that as "off
        // screen", and the loop would freeze with the word hidden.
        const io = new IntersectionObserver(([e]) =>
          e.isIntersecting ? tl.resume() : tl.pause(),
        );
        io.observe(el.closest("h1") ?? el);

        return () => {
          io.disconnect();
          // Leave the headline on the canonical phrase, never mid-swap.
          el.textContent = PHRASES[0];
        };
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    // Below lg (phones, tablets) the copy is a centred block; from lg it is
    // the left column, its width set by the hero grid and the headline sized
    // from it (text-display-split).
    <div ref={scope} className="text-center desk:text-left">
      {/* Stacked: max-w-[7em] makes the headline break into the same four
          lines on every phone (see --text-hero). */}
      <h1 className="mx-auto max-w-[7em] text-hero font-semibold text-ink-900 desk:mx-0 desk:max-w-none desk:text-display-split">
        {HEAD.map((w, i) => (
          <Fragment key={w}>
            {i > 0 && " "}
            <Word delay={0.05 + i * 0.07}>{w}</Word>
          </Fragment>
        ))}{" "}
        {/* Screen readers get one stable headline instead of the whole loop. */}
        <span className="sr-only">{PHRASES[0]}</span>
        <span
          aria-hidden="true"
          className="hero-lift relative -mb-[0.2em] block h-[1.28em] overflow-hidden"
          style={{ animationDelay: `${0.05 + HEAD.length * 0.07}s` }}
        >
          {/* One element whose text is swapped while it is out of frame. With a
              single node there is no stack to get out of sync: if the timeline
              never runs, the first phrase simply stays on screen.
              The entrance animates this wrapper, never the word itself — a CSS
              animation outranks inline styles, so it would fight GSAP. */}
          <span
            ref={word}
            className="absolute left-0 top-[0.04em] block w-full whitespace-nowrap text-brand-500"
          >
            {PHRASES[0]}
          </span>
        </span>
      </h1>

      <p
        className="hero-lift mx-auto mt-[calc(var(--text-hero)*0.55)] max-w-[30em] text-hero-lead text-pretty text-muted desk:mx-0 desk:mt-7 desk:max-w-lg desk:text-lead"
        style={{ animationDelay: "0.46s" }}
      >
        Software a medida, webs y plataformas. Diseñamos, construimos y
        desplegamos el flujo completo.
      </p>
    </div>
  );
}
