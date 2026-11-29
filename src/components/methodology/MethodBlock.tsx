import type { ReactNode } from "react";

type Props = {
  title: [string, string];
  text: string;
  children: ReactNode;
  /** Something beside the heading on desktop (a scene or an illustration). */
  aside?: ReactNode;
  /** The aside on the left on desktop. */
  flip?: boolean;
};

/**
 * One block of information of a Metodología page (Ian, 2026-11-27): a
 * two-tone title and a short paragraph, then the information itself
 * across the page (a map, a process, a table…). With `aside`, the heading and
 * the information share the left and the visual goes on the right.
 */
export function MethodBlock({ title, text, children, aside, flip = false }: Props) {
  const heading = (
    <div className="max-w-[40rem]">
      <h2 data-reveal="" className="text-story font-semibold text-ink-900 desk:text-story-split">
        {title[0]} <span className="block text-brand-500">{title[1]}</span>
      </h2>
      <p data-reveal="" className="mt-4 text-story-body text-pretty text-muted desk:text-[1.0625rem]">
        {text}
      </p>
    </div>
  );
  return (
    <section className="bg-background pt-[var(--story-gap)]">
      <div className="container-page">
        {aside ? (
          <div
            className={`grid gap-y-[clamp(2.25rem,5.5svh,3.5rem)] desk:items-center desk:gap-x-16 ${flip ? "desk:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]" : "desk:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]"}`}
          >
            <div className={flip ? "desk:order-2" : ""}>
              {heading}
              <div className="mt-8">{children}</div>
            </div>
            <div className={`flex justify-center ${flip ? "desk:order-1 desk:justify-start" : "desk:justify-end"}`}>{aside}</div>
          </div>
        ) : (
          <>
            {heading}
            <div className="mt-[clamp(2rem,5svh,3rem)]">{children}</div>
          </>
        )}
      </div>
    </section>
  );
}
