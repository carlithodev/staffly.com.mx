import type { ReactNode } from "react";
import { SCALE } from "./scale";

type Props = {
  title: [string, string];
  lead: string;
  facts: { term: string; text: string }[];
  /** The stage's still illustration. */
  children: ReactNode;
};

/**
 * Opening of a Metodología page (Ian, 2026-11-27): the stage's name in two
 * tones, what it's about and the stage in three short facts; its
 * illustration on the right. Not a whole screen like Soluciones: these pages
 * are about the information below, so it starts sooner.
 */
export function MethodHero({ title, lead, facts, children }: Props) {
  return (
    <section className="bg-background pt-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="container-page grid gap-y-[clamp(2.25rem,5.5svh,3.5rem)] desk:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] desk:items-center desk:gap-x-14">
        <div>
          <h1 className="text-method font-semibold text-ink-900">
            <span className="hero-lift block" style={{ animationDelay: "0.05s" }}>
              {title[0]}
            </span>
            <span className="hero-lift block text-brand-500" style={{ animationDelay: "0.13s" }}>
              {title[1]}
            </span>
          </h1>
          <p className="hero-lift mt-5 max-w-[34rem] text-story-body text-pretty text-muted desk:text-lead" style={{ animationDelay: "0.24s" }}>
            {lead}
          </p>
          <dl className={`hero-lift mt-8 grid gap-x-[2em] gap-y-[1em] desk:grid-cols-3 ${SCALE}`} style={{ animationDelay: "0.34s" }}>
            {facts.map(({ term, text }) => (
              <div key={term}>
                <dt className="text-[0.8125em] font-semibold text-brand-600">{term}</dt>
                <dd className="mt-[0.27em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="flex justify-center desk:justify-end">{children}</div>
      </div>
    </section>
  );
}
