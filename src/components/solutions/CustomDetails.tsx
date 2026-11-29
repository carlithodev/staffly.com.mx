import Image from "next/image";
import celebrate from "@/assets/effly-page6/celebrate.webp";
import laptop from "@/assets/effly-page6/laptop.webp";
import thinking from "@/assets/effly-page6/thinking.webp";
import type { EfflyPose } from "@/lib/customSoftware";
import { STAGES } from "@/lib/method";

/**
 * What goes under the text of each section of /solutions/custom-software.
 * Each one its own arrangement, none like the AI, ERP & CRM or Apps pages, and
 * no grey boxes or lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
const TINY = "text-[length:calc(var(--text-story-body)*0.8)] desk:text-[0.8rem]";

/** Kinds of business, as running words, ending with the reader's (intro). */
export function BusinessWords({ items, end }: { items: string[]; end: string }) {
  return (
    <p className="text-[length:calc(var(--text-story-body)*1.1)] font-semibold leading-[1.6] tracking-[-0.01em] text-ink-900 desk:text-[1.1rem]">
      {items.map((b) => (
        <span key={b} className="whitespace-nowrap">
          {b}
          <span aria-hidden="true" className="mx-[0.45em] inline-block h-[0.32em] w-[0.32em] -translate-y-[0.12em] rounded-full bg-brand-300" />
        </span>
      ))}
      <span className="whitespace-nowrap text-brand-600">{end}</span>
    </p>
  );
}

/** Before and with the system, side by side (from several programs to one system). */
export function BeforeAfter({ before, after }: { before: string[]; after: string[] }) {
  const col = (head: string, items: string[], now: boolean) => (
    <div>
      <p className={`text-[0.72rem] font-semibold uppercase tracking-[0.1em] ${now ? "text-brand-600" : "text-ink-400"}`}>{head}</p>
      <ul className="mt-3 space-y-2.5">
        {items.map((t) => (
          <li key={t} className={`flex gap-2 leading-[1.4] text-pretty ${SMALL} ${now ? "font-medium text-ink-900" : "text-ink-400"}`}>
            <span aria-hidden="true" className={`shrink-0 ${now ? "text-brand-500" : "text-ink-300"}`}>
              {now ? "→" : "×"}
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="grid grid-cols-2 gap-x-[var(--text-story-body)] desk:gap-x-8">
      {col("Antes", before, false)}
      {col("Con tu sistema", after, true)}
    </div>
  );
}

/** What we build, term and line, in two columns (everything in one place). */
export function ScopeColumns({ items }: { items: { term: string; text: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-4 desk:gap-x-8">
      {items.map(({ term, text }) => (
        <div key={term}>
          <dt className={`font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{term}</dt>
          <dd className={`mt-0.5 leading-[1.4] text-pretty text-muted ${TINY}`}>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The questions the dashboard answers, in blue (your numbers in sight). */
export function QuestionList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((q) => (
        <li key={q} className={`font-medium italic leading-[1.4] text-brand-600 ${SMALL}`}>
          {q}
        </li>
      ))}
    </ul>
  );
}

/** The layers of the system, each a shade deeper, with what it's built with (technical). */
export function LayerStack({ items }: { items: { name: string; text: string; tech: string }[] }) {
  const shades = ["bg-brand-200", "bg-brand-300", "bg-brand-500", "bg-brand-700"];
  return (
    <ol className="space-y-4">
      {items.map(({ name, text, tech }, i) => (
        <li key={name} className="flex gap-3.5">
          <span aria-hidden="true" className={`mt-[0.3em] h-[0.95em] w-[0.95em] shrink-0 rounded-[0.28em] ${shades[i]} ${SMALL}`} />
          <span className={`leading-[1.4] ${SMALL}`}>
            <span className="font-semibold text-ink-900">{name}.</span> <span className="text-pretty text-muted">{text}</span>
            <span className={`mt-0.5 block font-mono text-ink-400 ${TINY}`}>{tech}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

const POSE = { laptop, thinking, celebrate };

/** E-ffly's three steps, each with its own pose (the same three as the home's E-ffly). */
export function EfflyAdapt({ items }: { items: { pose: EfflyPose; name: string; text: string }[] }) {
  return (
    <ol className="grid grid-cols-3 gap-x-[calc(var(--text-story-body)*0.75)] desk:gap-x-6">
      {items.map(({ pose, name, text }) => (
        <li key={name} className="text-center">
          <Image src={POSE[pose]} alt="" sizes="(min-width: 64rem) 128px, 21vw" className="mx-auto h-[4.2em] w-auto object-contain text-story-body desk:h-[4.25rem]" />
          <span className={`mt-2 block font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{name}</span>
          <span className={`mt-0.5 block leading-[1.35] text-pretty text-muted ${TINY}`}>{text}</span>
        </li>
      ))}
    </ol>
  );
}

/** The seven stages of Metodología, as one running line with arrows (how we build it). */
export function StageFlow() {
  return (
    <ol className={`flex flex-wrap items-center gap-x-2 gap-y-2 font-medium leading-[1.4] text-ink-900 ${SMALL}`}>
      {STAGES.map((m, i) => (
        <li key={m.id} className="flex items-center gap-2">
          <span className={i === STAGES.length - 1 ? "text-brand-600" : ""}>{m.title}</span>
          {i < STAGES.length - 1 && (
            <svg viewBox="0 0 14 14" className="h-[0.85em] w-[0.85em] text-brand-300" aria-hidden="true">
              <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
