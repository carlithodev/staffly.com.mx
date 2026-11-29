"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { SectionLink } from "@/components/ui/SectionLink";
import { SolutionsMenu } from "@/components/layout/SolutionsMenu";
import { MethodMenu } from "@/components/layout/MethodMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { Chevron } from "@/components/ui/Chevron";

// Each nav item is a soft rounded box that fills in on hover (and stays
// filled while its panel is open). The padding lives inside the box, so the
// nav's gap is 32px minus the 2 × 12px padding: text-to-text stays at 32px.
const LINK_CLASS =
  "whitespace-nowrap rounded-[0.6rem] px-3 py-1.5 text-[0.95rem] text-ink-600 " +
  "transition-colors duration-200 hover:bg-ink-100/55 hover:text-ink-900";

const PANEL_EASE = [0.22, 1, 0.36, 1] as const;

// The animation engine arrives as its own chunk right after hydration (see
// lib/motionFeatures). `strict` makes a stray `motion.*` a hard error, since it
// would pull the whole library back into the first load.
const loadMotionFeatures = () =>
  import("@/lib/motionFeatures").then((mod) => mod.default);

type Panel = "soluciones" | "metodologia";

/** A pointer just passing over the nav shouldn't pop a panel open. */
const HOVER_OPEN_MS = 80;
/** Time to travel from a trigger down into its panel without it closing. */
const HOVER_CLOSE_MS = 180;

export function Header() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  // The panels span the whole header, so the outside-click test is the
  // header itself rather than any one trigger.
  const headerRef = useRef<HTMLElement>(null);
  // One pending hover action at a time: a new one always replaces the last.
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // How the last press on a trigger started; a mouse click only ever opens
  // (the hover already did), keyboard and touch keep toggling.
  const lastPointer = useRef("");

  const cancelHover = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const scheduleHover = (fn: () => void, ms: number) => {
    cancelHover();
    hoverTimer.current = setTimeout(fn, ms);
  };
  const closeSoon = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse")
      scheduleHover(() => setPanel(null), HOVER_CLOSE_MS);
  };

  useEffect(() => cancelHover, []);

  // The hairline under the bar only shows once the page has scrolled: at the
  // top the header sits flush on the hero, once content slides under it the
  // line separates the two. Checked on mount too, for reloads mid-page.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setPanel(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPanel(null);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [panel]);

  const toggle = (next: Panel) => {
    setPanel((cur) => (cur === next ? null : next));
    setMenuOpen(false);
  };

  const trigger = (id: Panel, label: string) => (
    <button
      type="button"
      className={`flex items-center gap-1.5 ${LINK_CLASS} ${
        panel === id ? "bg-ink-100/55 text-ink-900" : ""
      }`}
      aria-expanded={panel === id}
      aria-controls="header-panel"
      // Desktop opens on hover (mouse only, so touch laptops and tablets
      // keep plain tap-to-toggle). Moving from one trigger to the other
      // swaps panels at once instead of waiting out the delay.
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        scheduleHover(
          () => {
            setPanel(id);
            setMenuOpen(false);
          },
          panel ? 0 : HOVER_OPEN_MS,
        );
      }}
      onPointerLeave={closeSoon}
      onPointerDown={(e) => {
        lastPointer.current = e.pointerType;
      }}
      onClick={() => {
        const viaMouse = lastPointer.current === "mouse";
        lastPointer.current = "";
        if (viaMouse) {
          cancelHover();
          setPanel(id);
          setMenuOpen(false);
        } else {
          toggle(id);
        }
      }}
    >
      {label}
      <Chevron open={panel === id} />
    </button>
  );

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 bg-background/80 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-hairline" : ""
        }`}
      >
        {/* Equal side columns: the nav sits on the page's center line even
            though the logo and the CTA aren't the same width. */}
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Staffly — inicio"
            className="shrink-0 justify-self-start"
            onClick={() => {
              cancelHover();
              setPanel(null);
              setMenuOpen(false);
            }}
          >
            <Logo priority />
          </Link>

          <nav
            aria-label="Principal"
            className="hidden items-center gap-2 lg:flex"
          >
            {trigger("soluciones", "Soluciones")}
            <SectionLink href="/work" className={LINK_CLASS}>
              Casos de éxito
            </SectionLink>
            <SectionLink href="/e-ffly" className={LINK_CLASS}>
              E-ffly
            </SectionLink>
            {trigger("metodologia", "Metodología")}
            <SectionLink href="/about" className={LINK_CLASS}>
              Nosotros
            </SectionLink>
          </nav>

          <div className="hidden justify-self-end lg:block">
            <Button href="/contact" prefetch={false} size="sm">
              Solicitar Demo
            </Button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen((v) => !v);
              setPanel(null);
            }}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-inset ring-line text-ink-700 lg:hidden"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path
                d={
                  menuOpen ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"
                }
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* One slot for both panels: they never show at the same time, and
          swapping content inside it keeps the open/close animation shared.
          Absolute so the panel overlays the page instead of pushing it. */}
        <AnimatePresence>
          {panel && (
            <m.div
              id="header-panel"
              data-menu=""
              key="header-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: PANEL_EASE }}
              // Arriving in the panel cancels the close the trigger scheduled.
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") cancelHover();
              }}
              onPointerLeave={closeSoon}
              className="absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-surface-raised shadow-lift lg:block"
            >
              {panel === "soluciones" ? (
                <SolutionsMenu onNavigate={() => setPanel(null)} />
              ) : (
                <MethodMenu onNavigate={() => setPanel(null)} />
              )}
            </m.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {menuOpen && (
            <m.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: PANEL_EASE }}
              className="overflow-hidden border-t border-line bg-surface-raised lg:hidden"
            >
              <MobileMenu onNavigate={() => setMenuOpen(false)} />
            </m.div>
          )}
        </AnimatePresence>
      </header>
    </LazyMotion>
  );
}
