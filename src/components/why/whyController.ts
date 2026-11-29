import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { stageLoops } from "./whyMotion";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

const STEPS = 3;

/**
 * Everything that moves on home page 2: reading the scroll, swapping the
 * stages, filling the connector line, the stage loops and the first-arrival
 * entrance.
 *
 * Its own chunk on purpose: WhyStory imports it right after hydration, so
 * ScrollTrigger, MotionPath and DrawSVG (~30 KB gz) stay out of the first
 * load. The section sits below the fold, so it's in place long before
 * anyone scrolls to it. Until then the server HTML shows stage one, still.
 *
 * Returns the cleanup: one gsap.context scoped to the section, reverted as a
 * whole.
 */
export function mountWhy(root: HTMLElement, setActive: (step: number) => void) {
  const ctx = gsap.context(() => {
    const q = gsap.utils.selector(root);
    const groups = q<HTMLElement>("[data-why-group]");
    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        still: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const motion = Boolean(ctx.conditions?.motion);

        // Looping micro-motion per stage, built paused; only the stage on
        // screen runs, and nothing runs while the section is out of view.
        const loops = motion ? groups.map((g) => stageLoops(g)) : groups.map(() => []);
        const orbitDots = q<SVGGElement>('[data-a="orbit-dot"]');
        const orbitPath = q<SVGPathElement>('[data-a="orbit"]')[0];
        const ambient: gsap.core.Animation[] = motion
          ? orbitDots.map((dot, i) =>
              gsap
                .to(dot, {
                  motionPath: { path: orbitPath, align: orbitPath, alignOrigin: [0.5, 0.5] },
                  duration: 18,
                  ease: "none",
                  repeat: -1,
                  paused: true,
                })
                // Spread round the ring with progress, not delay: a delayed
                // tween would park the dot at the svg origin until it starts.
                .progress(0.62 + i * 0.27),
            )
          : [];

        let current = -1;
        let inView = false;
        let introDone = !motion;
        let swap: gsap.core.Timeline | null = null;

        const syncLoops = () => {
          loops.forEach((list, i) =>
            list.forEach((a) => (inView && i === current ? a.play() : a.pause())),
          );
          ambient.forEach((a) => (inView ? a.play() : a.pause()));
        };

        /** Bring stage `next` on, send whatever is showing off. */
        const show = (next: number) => {
          if (next === current) return;
          const prev = current;
          current = next;
          swap?.kill();

          const nextGroup = groups[next];
          if (!motion) {
            gsap.set(groups, { autoAlpha: 0 });
            gsap.set(nextGroup, { autoAlpha: 1 });
            syncLoops();
            return;
          }

          const tl = gsap.timeline();
          swap = tl;
          groups.forEach((g, i) => {
            if (i === next) return;
            if (i === prev) {
              tl.to(
                g.querySelector("[data-why-char]"),
                { y: 14, scale: 0.95, autoAlpha: 0, duration: 0.32, ease: "power2.in" },
                0,
              ).to(
                g.querySelectorAll("[data-pop]"),
                { y: 10, scale: 0.9, autoAlpha: 0, duration: 0.28, ease: "power2.in", stagger: 0.04 },
                0,
              );
              tl.set(g, { autoAlpha: 0 });
            } else {
              tl.set(g, { autoAlpha: 0 }, 0);
            }
          });

          const char = nextGroup.querySelector("[data-why-char]");
          const pops = nextGroup.querySelectorAll("[data-pop]");
          const at = prev === -1 ? 0 : 0.26;
          tl.set(nextGroup, { autoAlpha: 1 }, at)
            .fromTo(
              char,
              { y: -46, scale: 0.94, autoAlpha: 0 },
              { y: 0, scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(1.5)" },
              at,
            )
            // The block gives a little under the landing.
            .fromTo(
              q('[data-a="pedestal"]'),
              { scaleY: 1 },
              {
                scaleY: 0.965,
                transformOrigin: "50% 100%",
                duration: 0.12,
                ease: "power2.out",
                yoyo: true,
                repeat: 1,
              },
              at + 0.34,
            )
            .fromTo(
              pops,
              { y: 16, scale: 0.82, autoAlpha: 0 },
              {
                y: 0,
                scale: 1,
                autoAlpha: 1,
                duration: 0.7,
                ease: "back.out(1.7)",
                stagger: 0.08,
              },
              at + 0.12,
            );
          // Loops start from their first frame each time a stage comes on.
          loops[next].forEach((a) => a.progress(0));
          syncLoops();
        };

        // How much of each connector is filled: the line into card k is
        // full the moment card k takes focus (k = 1, 2), the first is
        // always full. Same numbers drive the mobile progress bar.
        const fills = q<HTMLElement>("[data-why-fill]");
        const bars = q<HTMLElement>("[data-why-bar]");
        const fillTo = [...fills, ...bars].map((el) =>
          motion
            ? gsap.quickTo(el, "scaleX", { duration: 0.45, ease: "power3.out" })
            : (v: number) => gsap.set(el, { scaleX: v }),
        );
        const fillTargets = [
          ...fills.map((el) => Number(el.dataset.whyFill) + 1),
          ...bars.map((el) => Number(el.dataset.whyBar)),
        ];

        const update = (p: number) => {
          const step = Math.min(STEPS - 1, Math.floor(p * STEPS));
          fillTargets.forEach((k, i) =>
            fillTo[i](gsap.utils.clamp(0, 1, p * STEPS - (k - 1))),
          );
          setActive(step);
          if (introDone) show(step);
        };

        const header = () => document.querySelector("header")?.offsetHeight ?? 0;

        const progress = ScrollTrigger.create({
          trigger: root,
          start: () => `top ${header()}`,
          end: "bottom bottom",
          invalidateOnRefresh: true,
          onUpdate: (self) => update(self.progress),
          onRefresh: (self) => update(self.progress),
        });

        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            inView = self.isActive;
            syncLoops();
          },
        });

        if (!motion) {
          show(Math.min(STEPS - 1, Math.floor(progress.progress * STEPS)));
          return;
        }

        // First arrival: copy, stage and cards come in once. Until then the
        // stages are parked (the section starts below the fold, so this is
        // never seen); on a reload mid-page the trigger is already past its
        // start and plays at once.
        const introEls = q("[data-why-intro]");
        const cards = q("[data-why-card]");
        gsap.set(groups, { autoAlpha: 0 });
        gsap.set([...introEls, ...cards], { autoAlpha: 0, y: 26 });

        ScrollTrigger.create({
          trigger: root,
          start: "top 78%",
          end: "max",
          once: true,
          onEnter: () => {
            gsap.to(introEls, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.1,
              clearProps: "transform,opacity,visibility",
            });
            gsap.to(cards, {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.1,
              delay: 0.35,
              clearProps: "transform,opacity,visibility",
            });
            introDone = true;
            show(Math.min(STEPS - 1, Math.floor(progress.progress * STEPS)));
          },
        });
      },
    );
  }, root);

  // HomeRhythm moves the sections (margins) after measuring them: re-read
  // where this one starts and ends.
  const relayout = () => ScrollTrigger.refresh();
  window.addEventListener("staffly:layout", relayout);

  return () => {
    window.removeEventListener("staffly:layout", relayout);
    ctx.revert();
  };
}
