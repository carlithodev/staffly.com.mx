import type { Faq } from "@/lib/story";
import { SectionLink } from "@/components/ui/SectionLink";
import { keep } from "./keep";

/**
 * Questions at the end of a Soluciones page (Ian, 2026-11-26): title on the
 * left, list on the right. Native <details>, so it works without JS; opening
 * one closes the other (shared `name`).
 */
export function SolutionFaq({ title, items }: { title: string; items: Faq[] }) {
  return (
    <section className="bg-background py-[var(--story-gap)]">
      <div className="container-page grid gap-y-8 desk:grid-cols-[minmax(0,32fr)_minmax(0,68fr)] desk:gap-x-16">
        <h2 data-reveal="" className="text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.02em] text-balance text-ink-900">
          {title}
        </h2>
        <div className="border-b border-line">
          {items.map(({ q, a, link }) => (
            <details key={q} name="faq" className="faq group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[1.45rem] text-story-body font-medium leading-[1.4] desk:text-[1.0625rem] text-ink-900 transition-colors duration-200 hover:text-brand-600 [&::-webkit-details-marker]:hidden">
                <span className="text-balance">{keep(q)}</span>
                <svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true" className="shrink-0 text-ink-400 transition-transform duration-300 ease-[var(--ease-out-soft)] group-open:rotate-180">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <div className="max-w-[40rem] pb-[1.6rem] text-story-body text-pretty text-muted desk:text-[1.0625rem]">
                <p>{keep(a)}</p>
                {link && (
                  <SectionLink href={link.href} className="mt-1 inline-flex min-h-11 items-center font-medium text-brand-600 underline-offset-4 hover:underline">
                    {link.label}
                  </SectionLink>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
