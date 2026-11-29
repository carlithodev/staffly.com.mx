import gsap from "gsap";

/**
 * The looping micro-motion of one stage of home page 2: the gentle float of
 * the character and its cards, and what each card "does" (tasks ticking
 * off, charts drawing, a dart hitting the bullseye…).
 *
 * Everything is returned PAUSED; WhyStory plays only the stage on screen
 * and only while the section is in view. Each piece is found by its
 * `data-a` hook from whyArt.tsx and skipped if that stage doesn't have it,
 * so one builder serves all three stages.
 *
 * Timelines that fade things out restore them in their last frame, never
 * in the first: a reset at the start would flash the finished state during
 * repeatDelay.
 */
export function stageLoops(group: HTMLElement): gsap.core.Animation[] {
  const all = (hook: string) =>
    Array.from(group.querySelectorAll<SVGElement>(`[data-a="${hook}"]`));
  const one = (hook: string) => group.querySelector<SVGElement>(`[data-a="${hook}"]`);
  const loop = (vars: gsap.TimelineVars = {}) =>
    gsap.timeline({ repeat: -1, paused: true, ...vars });
  const center = { transformOrigin: "50% 50%" };
  const out: gsap.core.Animation[] = [];

  // Idle float: the character barely breathes, the cards drift on their own
  // clocks so they never bob in unison.
  group.querySelectorAll<HTMLElement>("[data-float]").forEach((el, i) => {
    const isChar = Boolean(el.closest("[data-why-char]"));
    out.push(
      gsap.to(el, {
        y: isChar ? -5 : -7 - (i % 2) * 2,
        duration: isChar ? 2.6 : 2.7 + i * 0.37,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      }),
    );
  });

  /* ---------------- Stage 1 — Mayor eficiencia ---------------- */

  const boxes = all("box");
  const ticks = all("tick");
  if (boxes.length) {
    const tl = loop({ repeatDelay: 0.5 });
    tl.set(boxes, { scale: 0, ...center }).set(ticks, { drawSVG: "0%", opacity: 0 });
    boxes.forEach((box, i) => {
      const t = 0.35 + i * 0.5;
      tl.to(box, { scale: 1, duration: 0.42, ease: "back.out(2.4)" }, t)
        .set(ticks[i], { opacity: 1 }, t + 0.16)
        .to(ticks[i], { drawSVG: "100%", duration: 0.3, ease: "power2.out" }, t + 0.16);
    });
    tl.to({}, { duration: 1.8 })
      .to(ticks, { opacity: 0, duration: 0.22, ease: "power2.in" })
      .to(boxes, { scale: 0, duration: 0.32, ease: "power2.in", stagger: 0.06 }, "<0.05");
    out.push(tl);
  }

  const bars = all("bar");
  if (bars.length) {
    out.push(
      loop({ repeatDelay: 0.3 })
        .fromTo(
          bars,
          { scaleY: 0.3, transformOrigin: "50% 100%" },
          { scaleY: 1, duration: 0.6, ease: "back.out(2)", stagger: 0.12 },
        )
        .to({}, { duration: 1.6 })
        .to(bars, { scaleY: 0.3, duration: 0.4, ease: "power2.in", stagger: 0.06 }),
    );
  }

  const line = one("line");
  const area = one("area");
  const end = one("end");
  const ring = one("ring");
  if (line && area && end && ring) {
    out.push(
      loop({ repeatDelay: 0.35 })
        .set(line, { drawSVG: "0%", opacity: 1 })
        .set(area, { opacity: 0 })
        .set(end, { scale: 0, ...center })
        .to(line, { drawSVG: "100%", duration: 1.5, ease: "power2.inOut" }, 0.2)
        .to(area, { opacity: 1, duration: 0.9, ease: "power1.out" }, 0.9)
        .to(end, { scale: 1, duration: 0.45, ease: "back.out(3)" }, 1.55)
        .fromTo(
          ring,
          { opacity: 0.35, scale: 1, ...center },
          { opacity: 0, scale: 2.8, duration: 1.1, ease: "power2.out", repeat: 2, immediateRender: false },
          1.75,
        )
        .to(line, { drawSVG: "100% 100%", duration: 0.6, ease: "power2.in" }, "+=0.3")
        .to(area, { opacity: 0, duration: 0.5 }, "<")
        .to(end, { scale: 0, duration: 0.3, ease: "power2.in" }, "<0.3")
        .set(line, { opacity: 0 }),
    );
  }

  const bolt = one("bolt");
  const glow = one("glow");
  if (bolt && glow) {
    out.push(
      loop({ repeatDelay: 1.1 })
        .to(bolt, { scale: 1.16, duration: 0.16, ease: "power2.out", ...center })
        .to(bolt, { scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" })
        .fromTo(
          glow,
          { scale: 1, opacity: 0.24, ...center },
          { scale: 1.65, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false },
          0,
        )
        .set(glow, { scale: 1, opacity: 0.08 }),
    );
  }

  /* ---------------- Stage 2 — Crecimiento sostenible ---------------- */

  const slot = one("slot");
  const plus = one("plus");
  const fresh = one("new");
  const freshTick = one("new-tick");
  if (slot && plus && fresh && freshTick) {
    out.push(
      loop({ repeatDelay: 0.4 })
        .set(fresh, { opacity: 0, scale: 0.6, ...center })
        .set(freshTick, { opacity: 1, drawSVG: "0%" })
        .set(plus, { opacity: 1, rotation: 0, ...center })
        .to(slot, { scale: 1.06, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3, ...center }, 0.3)
        .to(plus, { rotation: 90, opacity: 0, duration: 0.35, ease: "power2.in" }, 1.5)
        .to(fresh, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.8)" }, 1.6)
        .to(freshTick, { drawSVG: "100%", duration: 0.35, ease: "power2.out" }, 1.95)
        .to({}, { duration: 1.6 })
        .to([fresh, freshTick], { opacity: 0, duration: 0.35, ease: "power2.in" })
        .to(plus, { rotation: 0, opacity: 1, duration: 0.3 }, "<0.1"),
    );
  }

  const trend = one("trend");
  const head = one("head");
  if (trend && head) {
    out.push(
      loop({ repeatDelay: 0.5 })
        .set(trend, { drawSVG: "0%", opacity: 1 })
        .set(head, { opacity: 0, x: -5, y: 5 })
        .to(trend, { drawSVG: "100%", duration: 0.8, ease: "power2.inOut" }, 0.2)
        .to(head, { opacity: 1, x: 0, y: 0, duration: 0.35, ease: "back.out(2)" }, 0.85)
        .to({}, { duration: 1.7 })
        .to([trend, head], { opacity: 0, duration: 0.3 }),
    );
  }

  const gbars = all("gbar");
  const gline = one("gline");
  const gdots = all("gdot");
  if (gbars.length && gline) {
    out.push(
      loop({ repeatDelay: 0.3 })
        .set(gbars, { scaleY: 0, transformOrigin: "50% 100%" })
        .set(gline, { drawSVG: "0%", opacity: 1 })
        .set(gdots, { scale: 0, opacity: 1, ...center })
        .to(gbars, { scaleY: 1, duration: 0.6, ease: "back.out(1.5)", stagger: 0.1 }, 0.2)
        .to(gline, { drawSVG: "100%", duration: 0.9, ease: "power2.inOut" }, 0.65)
        .to(gdots, { scale: 1, duration: 0.35, ease: "back.out(3)", stagger: 0.16 }, 0.7)
        .to({}, { duration: 1.8 })
        .to(gbars, { scaleY: 0, duration: 0.4, ease: "power2.in", stagger: 0.05 })
        .to([gline, ...gdots], { opacity: 0, duration: 0.3 }, "<"),
    );
  }

  const layers = all("layer");
  if (layers.length) {
    out.push(
      loop({ repeatDelay: 0.6 })
        .set(layers, { y: -14, opacity: 0 })
        .to(layers, { y: 0, opacity: 1, duration: 0.55, ease: "back.out(2)", stagger: 0.2 }, 0.2)
        .to({}, { duration: 1.8 })
        .to([...layers].reverse(), {
          y: -14,
          opacity: 0,
          duration: 0.35,
          ease: "power2.in",
          stagger: 0.12,
        }),
    );
  }

  /* ---------------- Stage 3 — Trabajo más inteligente ---------------- */

  const links = Array.from(group.querySelectorAll<SVGPathElement>('[data-a="link"]'));
  const packets = all("packet");
  const hub = one("hub");
  const hubRing = one("hub-ring");
  if (links.length && hub && hubRing) {
    const tl = loop({ repeatDelay: 0.5 });
    links.forEach((link, i) => {
      const p = packets[i];
      const t = i * 0.45;
      tl.set(p, { opacity: 1 }, t)
        .to(
          p,
          {
            motionPath: { path: link, align: link, alignOrigin: [0.5, 0.5] },
            duration: 0.9,
            ease: "power1.inOut",
          },
          t,
        )
        .set(p, { opacity: 0 }, t + 0.9)
        .fromTo(
          hubRing,
          { opacity: 0.5, scale: 1, ...center },
          { opacity: 0, scale: 1.8, duration: 0.7, ease: "power2.out", immediateRender: false },
          t + 0.88,
        )
        .fromTo(
          hub,
          { scale: 1.1, ...center },
          { scale: 1, duration: 0.55, ease: "elastic.out(1, 0.5)", immediateRender: false },
          t + 0.88,
        );
    });
    out.push(tl);
  }

  const star = one("star");
  const starSm = one("star-sm");
  if (star && starSm) {
    out.push(
      loop({ repeatDelay: 0.9 })
        .to(star, { scale: 0.8, rotation: -20, duration: 0.35, ease: "power2.in", ...center })
        .to(star, { scale: 1, rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.45)" })
        .fromTo(
          starSm,
          { scale: 0, rotation: -60, ...center },
          { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(2.5)", immediateRender: false },
          0.3,
        )
        .to(starSm, { scale: 0.85, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 1 }),
    );
  }

  const segs = all("seg");
  const pick = one("pick");
  const pickCheck = one("pick-check");
  if (segs.length && pick && pickCheck) {
    const tl = loop({ repeatDelay: 0.4 })
      .set(segs, { drawSVG: "0%", opacity: 1 })
      .set(pick, { scaleX: 0, opacity: 1, transformOrigin: "0% 50%" })
      .set(pickCheck, { scale: 0, opacity: 1, ...center });
    segs.forEach((s, i) =>
      tl.to(s, { drawSVG: "100%", duration: 0.5, ease: "power2.out" }, 0.2 + i * 0.42),
    );
    tl.to(pick, { scaleX: 1, duration: 0.5, ease: "power3.out" }, 1.5)
      .to(pickCheck, { scale: 1, duration: 0.4, ease: "back.out(3)" }, 1.85)
      .to({}, { duration: 1.8 })
      .to([...segs, pick, pickCheck], { opacity: 0, duration: 0.35 });
    out.push(tl);
  }

  const dart = one("dart");
  const ripple = one("ripple");
  const target = one("target");
  if (dart && ripple && target) {
    out.push(
      loop({ repeatDelay: 0.9 })
        .fromTo(
          dart,
          { x: 18, y: -18, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.38, ease: "power3.in", immediateRender: false },
          0.2,
        )
        .fromTo(
          ripple,
          { opacity: 0.6, scale: 1, ...center },
          { opacity: 0, scale: 3.4, duration: 0.8, ease: "power2.out", immediateRender: false },
          0.58,
        )
        .fromTo(
          target,
          { scale: 0.93, ...center },
          { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)", immediateRender: false },
          0.58,
        )
        .to({}, { duration: 1.3 })
        .to(dart, { opacity: 0, duration: 0.3 }),
    );
  }

  return out;
}
