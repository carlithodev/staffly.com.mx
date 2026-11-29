import type { ReactNode } from "react";
import type { Story } from "@/lib/story";
import { keep } from "./keep";

type Props = {
  story: Story;
  /** What goes under the text: each section has its own (StoryDetails). */
  detail: ReactNode;
  /** Its animation or illustration. */
  children: ReactNode;
  /** Visual on the left, text on the right. */
  flip?: boolean;
  /** The visual takes most of the width (a whole screen). */
  wide?: boolean;
};

/**
 * One idea of a Soluciones page (Ian, 2026-11-26, arrangement from
 * deska.dev/es/parallel-tasks): two-tone title, text and its own detail on one
 * side, its animation or illustration on the other. Stacked it's always text
 * first.
 */
export function FeatureStory({ story, detail, children, flip = false, wide = false }: Props) {
  const { title, text } = story;
  const cols = wide
    ? "desk:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]"
    : flip
      ? "desk:grid-cols-[minmax(0,57fr)_minmax(0,43fr)]"
      : "desk:grid-cols-[minmax(0,43fr)_minmax(0,57fr)]";
  return (
    <section className="bg-background pt-[var(--intro-gap,var(--story-gap))]">
      <div className={`container-page grid gap-y-[clamp(2.25rem,5.5svh,3.5rem)] desk:items-center desk:gap-x-16 ${cols}`}>
        <div className={flip ? "desk:order-2" : ""}>
          <h2 data-reveal="" className="text-story font-semibold text-ink-900 desk:text-story-split">
            {keep(title[0])} <span className="block text-brand-500">{keep(title[1])}</span>
          </h2>
          <p data-reveal="" className="mt-5 text-story-body text-pretty text-muted desk:text-[1.0625rem]">
            {keep(text)}
          </p>
          <div className="mt-7">{detail}</div>
        </div>
        <div className={`flex w-full justify-center ${flip ? "desk:order-1 desk:justify-start" : "desk:justify-end"}`}>{children}</div>
      </div>
    </section>
  );
}
