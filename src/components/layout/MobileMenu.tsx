"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Button } from "@/components/ui/Button";
import { Chevron } from "@/components/ui/Chevron";
import { SectionLink } from "@/components/ui/SectionLink";
import { SolutionGlyph } from "@/components/layout/SolutionGlyph";
import { MethodGlyph } from "@/components/layout/MethodGlyph";
import { SOLUTIONS } from "@/lib/solutions";
import { STAGES } from "@/lib/method";

const EASE = [0.22, 1, 0.36, 1] as const;

type GroupId = "soluciones" | "metodologia";

type SubItem = { key: string; href: string; title: string; icon: ReactNode };

const TOP_CLASS =
  "flex w-full items-center justify-between gap-3 rounded-[0.8rem] px-3 py-3 " +
  "text-[0.95rem] font-medium text-ink-800 transition-colors duration-200";

const ICON_CLASS = "h-8 w-11 shrink-0";

const GROUPS: Record<GroupId, { label: string; items: SubItem[] }> = {
  soluciones: {
    label: "Soluciones",
    items: SOLUTIONS.map((s) => ({
      key: s.href,
      href: s.href,
      title: s.title,
      icon: <SolutionGlyph kind={s.glyph} className={ICON_CLASS} />,
    })),
  },
  metodologia: {
    label: "Metodología",
    items: STAGES.map((s) => ({
      key: s.id,
      href: `/methodology/${s.id}`,
      title: s.title,
      icon: <MethodGlyph id={s.id} className={ICON_CLASS} />,
    })),
  },
};

/**
 * The menu under the hamburger (< lg). Five top-level entries, same as the
 * desktop nav; Soluciones and Metodología open in place as accordions, each
 * child carrying the same illustration it has in the desktop panel. One group
 * open at a time keeps the list short enough to scan with a thumb.
 */
export function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState<GroupId | null>(null);

  const group = (id: GroupId) => {
    const g = GROUPS[id];
    const isOpen = open === id;
    return (
      <div>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`mm-${id}`}
          onClick={() => setOpen(isOpen ? null : id)}
          className={`${TOP_CLASS} ${
            isOpen
              ? "bg-brand-50 text-ink-900 ring-1 ring-inset ring-brand-200"
              : "hover:bg-brand-50"
          }`}
        >
          {g.label}
          <Chevron open={isOpen} />
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <m.ul
              id={`mm-${id}`}
              key={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="ml-5 overflow-hidden border-l border-line pl-3"
            >
              {g.items.map((it, i) => (
                <li key={it.key} className={i === 0 ? "pt-2" : ""}>
                  <Link
                    href={it.href}
                    onClick={onNavigate}
                    className="flex items-center gap-3 rounded-[0.6rem] px-2 py-1.5 text-[0.92rem] text-ink-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {it.icon}
                    {it.title}
                  </Link>
                </li>
              ))}
              <li aria-hidden="true" className="h-2" />
            </m.ul>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const link = (label: string, href: string) => (
    <SectionLink href={href} onClick={onNavigate} className={`${TOP_CLASS} hover:bg-brand-50`}>
      {label}
    </SectionLink>
  );

  return (
    // Scrolls on its own: with a group open it can be taller than the screen,
    // and the header it lives in is sticky.
    <nav
      aria-label="Menú"
      data-menu=""
      className="container-page flex max-h-[calc(100svh-var(--header-h))] flex-col gap-1 overflow-y-auto overscroll-contain py-4"
    >
      {group("soluciones")}
      {link("Casos de éxito", "/work")}
      {link("E-ffly", "/e-ffly")}
      {group("metodologia")}
      {link("Nosotros", "/about")}

      <Button href="/contact" prefetch={false} onClick={onNavigate} className="mt-4 w-full shrink-0">
        Solicitar Demo
      </Button>
    </nav>
  );
}
