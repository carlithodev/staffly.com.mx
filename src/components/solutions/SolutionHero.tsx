import type { ReactNode } from "react";

type Props = {
  /** The headline's two sentences, already broken into lines. */
  title: [string[], string[]];
  lead: string;
  /** What shows on the right: the service's own animation. */
  children: ReactNode;
};

/**
 * Opening of a Soluciones page (Ian, 2026-11-25): title and description on
 * the left, the service's animation on the right, centred in the first screen.
 * Stacked (everything that isn't `desk`) it's the home hero's block: padding =
 * gap + space-evenly. On a portrait monitor it stops at 64rem: a whole screen
 * would be two huge empty strips. Plain white: its background covers the site's dots.
 */
export function SolutionHero({ title, lead, children }: Props) {
  const lines = title.flatMap((sentence, s) => sentence.map((text) => ({ text, brand: s === 1 })));
  return (
    <section className="solution-hero overflow-x-clip bg-background">
      <div className="container-page flex min-h-[calc(100svh-var(--header-h))] flex-col justify-evenly gap-[var(--hero-gap)] py-[var(--hero-gap)] desk:grid desk:min-h-[min(calc(100svh-var(--header-h)),64rem)] desk:grid-cols-[minmax(0,47fr)_minmax(0,53fr)] desk:content-center desk:items-center desk:justify-normal desk:gap-12 desk:py-8">
        <div className="text-center desk:text-left">
          <h1 className="text-solution font-semibold text-ink-900 desk:text-solution-split">
            {lines.map(({ text, brand }, i) => (
              <span
                key={text}
                className={`hero-lift block ${brand ? "text-brand-500" : ""}`}
                style={{ animationDelay: `${0.05 + i * 0.08}s` }}
              >
                {text}{" "}
              </span>
            ))}
          </h1>
          <p
            className="hero-lift mx-auto mt-[calc(var(--text-solution)*0.6)] max-w-[30em] text-hero-lead text-pretty text-muted desk:mx-0 desk:mt-7 desk:max-w-lg desk:text-balance desk:text-lead"
            style={{ animationDelay: "0.42s" }}
          >
            {lead}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
