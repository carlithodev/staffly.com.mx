import Link from "next/link";
import { MenuCta } from "@/components/layout/MenuCta";
import { SolutionGlyph } from "@/components/layout/SolutionGlyph";
import { SOLUTIONS } from "@/lib/solutions";

/**
 * The panel under "Soluciones". Seven solution cards plus a closing question,
 * so the grid lands on two clean rows of four instead of an orphan.
 */
export function SolutionsMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="container-page py-8">
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {SOLUTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            onClick={onNavigate}
            className="group flex flex-col gap-3 rounded-card p-3 transition-colors duration-200 hover:bg-brand-50"
          >
            {/* The character stands on the left and the schematic for their
                service sits to the right, joined by a dashed run — the same
                node-and-connector grammar as the hero scene, shrunk down. */}
            {/* No box: the drawing sits straight on the card. */}
            <span className="flex h-28 w-full items-center justify-center">
              <SolutionGlyph
                kind={s.glyph}
                className="h-[5.5rem] w-[8rem] transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:-translate-y-1"
              />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.95rem] font-medium leading-snug text-ink-800 transition-colors group-hover:text-brand-700">
                {s.title}
              </span>
              <span className="mt-1 block text-[0.82rem] leading-snug text-subtle">
                {s.blurb}
              </span>
            </span>
          </Link>
        ))}

        <MenuCta question="¿No sabes cuál necesitas?" onNavigate={onNavigate} />
      </div>
    </div>
  );
}
