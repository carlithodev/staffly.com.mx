import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

type Row = { glyph: GlyphKind; name: string; href: string; looks: string; question: string };

/**
 * The stage, solution by solution (Ian, 2026-11-27: it has to fit what we
 * sell): what's looked at for each one and the key question, with a way to
 * its page. A table on desktop; a list of entries when stacked.
 */
export function SolutionFitTable({ rows, lookLabel = "Lo que se mira", questionLabel = "La pregunta clave" }: { rows: Row[]; lookLabel?: string; questionLabel?: string }) {
  const cols = "desk:grid desk:grid-cols-[minmax(0,17em)_minmax(0,1fr)_minmax(0,17em)] desk:items-center desk:gap-x-[2em]";
  return (
    <div role="table" className={`rounded-[1.5em] bg-white px-[1.25em] py-[0.5em] shadow-card ring-1 ring-ink-100 desk:px-[2em] ${SCALE}`}>
      <div role="row" className={`hidden border-b border-line py-[1.23em] text-[0.8125em] font-medium text-ink-400 ${cols}`}>
        <span role="columnheader">Solución</span>
        <span role="columnheader">{lookLabel}</span>
        <span role="columnheader">{questionLabel}</span>
      </div>
      {rows.map((r) => (
        <div key={r.href} role="row" className={`border-b border-line py-[1.25em] last:border-b-0 ${cols}`}>
          <span role="rowheader" className="block">
            <Link href={r.href} className="group inline-flex min-h-11 items-center gap-[0.75em] font-semibold text-ink-900 transition-colors hover:text-brand-600">
              <SolutionGlyph kind={r.glyph} className="h-[2.25em] w-auto shrink-0" />
              <span className="text-[1em] leading-[1.3]">{r.name}</span>
              <MethodIcon icon="arrow" className="h-[1em] w-[1em] shrink-0 text-ink-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </Link>
          </span>
          <span role="cell" className="mt-[0.53em] block text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:mt-0">
            {r.looks}
          </span>
          <span role="cell" className="mt-[0.53em] block text-[0.9375em] font-semibold leading-[1.4] text-brand-600 desk:mt-0">
            {r.question}
          </span>
        </div>
      ))}
    </div>
  );
}
