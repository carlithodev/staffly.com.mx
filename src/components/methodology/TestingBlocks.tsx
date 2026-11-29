import Link from "next/link";
import { Fragment } from "react";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { Weight } from "@/lib/methodTesting";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

/**
 * The information blocks of /methodology/testing (Ian, 2026-11-27: the one
 * stage told to explain): dictionary entries, a pyramid, tests written as
 * sentences, a checklist per solution and a scale of how much an error
 * weighs. Plain type, no code look. No boxes, no numbered sections. All in em
 * of SCALE.
 */

type Entry = { word: string[]; question: string; meaning: string; who: string; example: string };

/** Two words as a dictionary has them: the word split in syllables, the question it answers, what it means, who does it and an example. */
export function DictionaryPair({ entries, labels }: { entries: Entry[]; labels: { kind: string; who: string; example: string } }) {
  return (
    <div className={`grid gap-y-[2.75em] desk:grid-cols-2 desk:gap-x-[4em] ${SCALE}`}>
      {entries.map((e) => (
        <div key={e.word.join("")}>
          <p className="flex items-baseline gap-[0.6em]">
            <span className="sr-only">{e.word.join("")}</span>
            <span aria-hidden="true" className="text-[2.6em] font-semibold leading-none tracking-[-0.03em] text-ink-900">
              {e.word.map((s, i) => (
                <Fragment key={i}>
                  {i > 0 && <span className="text-brand-300">·</span>}
                  {s}
                </Fragment>
              ))}
            </span>
            <span className="text-[0.9375em] italic text-ink-400">{labels.kind}</span>
          </p>
          <p className="mt-[0.75em] text-[1.25em] font-semibold leading-[1.3] text-brand-600">{e.question}</p>
          <p className="mt-[0.45em] text-[1em] leading-[1.55] text-pretty text-ink-700">{e.meaning}</p>
          <dl className="mt-[1.1em] space-y-[0.45em] text-[0.9375em] leading-[1.5]">
            <div>
              <dt className="inline font-semibold text-ink-900">{labels.who}: </dt>
              <dd className="inline text-ink-700">{e.who}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-ink-900">{labels.example}: </dt>
              <dd className="inline italic text-ink-700">“{e.example}”</dd>
            </div>
          </dl>
        </div>
      ))}
    </div>
  );
}

/** Top width and bottom width of each tier, top first: together they draw the pyramid. */
const TIER = [
  [14, 36],
  [36, 58],
  [58, 79],
  [79, 100],
];
const TIER_TONE = ["bg-brand-500", "bg-brand-300", "bg-brand-200", "bg-brand-100"];

/** The tests from the smallest to the most complete: the pyramid drawn once, and beside it (under it on phones) what each level is, marked with its colour. */
export function TestPyramid({ axis, tiers }: { axis: [string, string]; tiers: { name: string; how: string; text: string }[] }) {
  return (
    <div className={`grid gap-y-[2em] desk:grid-cols-[minmax(0,20em)_minmax(0,1fr)] desk:items-center desk:gap-x-[3.5em] ${SCALE}`}>
      <div aria-hidden="true" className="mx-auto w-full max-w-[15em] desk:max-w-none">
        <p className="text-center text-[0.75em] font-medium text-ink-400">↑ {axis[0]}</p>
        <div className="mt-[0.6em] space-y-[0.3em]">
          {tiers.map((t, i) => {
            const [top, bottom] = TIER[i];
            return (
              <span
                key={t.name}
                className={`block h-[2.4em] desk:h-[3.4em] ${TIER_TONE[i]}`}
                style={{ clipPath: `polygon(${(100 - top) / 2}% 0, ${(100 + top) / 2}% 0, ${(100 + bottom) / 2}% 100%, ${(100 - bottom) / 2}% 100%)` }}
              />
            );
          })}
        </div>
        <p className="mt-[0.6em] text-center text-[0.75em] font-medium text-ink-400">↓ {axis[1]}</p>
      </div>
      <ol className="space-y-[1.3em]">
        {tiers.map((t, i) => (
          <li key={t.name} className="grid grid-cols-[0.8em_minmax(0,1fr)] gap-x-[0.7em]">
            <span aria-hidden="true" className={`mt-[0.35em] h-[0.8em] w-[0.8em] rounded-[0.2em] ${TIER_TONE[i]}`} />
            <div>
              <p className="flex flex-wrap items-baseline gap-x-[0.6em]">
                <span className="text-[1.0625em] font-semibold text-ink-900">{t.name}</span>
                <span className={`text-[0.75em] font-medium ${i === 0 ? "text-brand-600" : "text-ink-400"}`}>{t.how}</span>
              </p>
              <p className="mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Tests written as one plain sentence each: "Dado… cuando… entonces…", with the solution it belongs to. */
export function ScenarioProse({ keys, items }: { keys: [string, string, string]; items: { glyph: GlyphKind; name: string; href: string; parts: [string, string, string] }[] }) {
  return (
    <ul className={`space-y-[1.6em] ${SCALE}`}>
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="group inline-flex min-h-11 items-center gap-[0.55em]">
            <SolutionGlyph kind={s.glyph} className="h-[1.7em] w-auto shrink-0" />
            <span className="text-[0.875em] font-semibold text-ink-900 group-hover:text-brand-600">{s.name}</span>
          </Link>
          <p className="mt-[0.1em] text-[1.0625em] leading-[1.6] text-pretty text-ink-700">
            <span className="font-semibold text-brand-600">{keys[0]}</span> que {s.parts[0]} <span className="font-semibold text-brand-600">{keys[1]}</span> {s.parts[1]}{" "}
            <span className="font-semibold text-ok-600">{keys[2]}</span> {s.parts[2]}
          </p>
        </li>
      ))}
    </ul>
  );
}

/** What is always checked in each solution, as a short checklist under its drawing, and one more for what's only yours. */
export function SolutionChecks({
  items,
  more,
}: {
  items: { glyph: GlyphKind; name: string; href: string; checks: string[] }[];
  more: { name: string; text: string; href: string };
}) {
  return (
    <ul className={`grid grid-cols-2 gap-x-[1.5em] gap-y-[2em] desk:grid-cols-4 desk:gap-x-[2.5em] desk:gap-y-[2.75em] ${SCALE}`}>
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="group flex min-h-11 flex-col items-start justify-end gap-[0.5em]">
            <SolutionGlyph kind={s.glyph} className="h-[2.4em] w-auto" />
            <span className="text-[1em] font-semibold leading-[1.25] text-ink-900 group-hover:text-brand-600">{s.name}</span>
          </Link>
          <ul className="mt-[0.6em] space-y-[0.45em]">
            {s.checks.map((c) => (
              <li key={c} className="flex gap-[0.45em]">
                <MethodIcon icon="check" className="mt-[0.15em] h-[1.1em] w-[1.1em] shrink-0 text-ok-600 [&_path]:stroke-[2.4]" />
                <span className="text-[0.9375em] leading-[1.4] text-ink-700">{c}</span>
              </li>
            ))}
          </ul>
        </li>
      ))}
      <li>
        <Link href={more.href} className="group flex min-h-11 flex-col items-start justify-end gap-[0.5em]">
          <MethodIcon icon="plus" className="h-[2.4em] w-[2.4em] text-brand-500" />
          <span className="text-[1em] font-semibold leading-[1.25] text-ink-900 group-hover:text-brand-600">{more.name}</span>
        </Link>
        <p className="mt-[0.6em] text-[0.9375em] leading-[1.45] text-pretty text-ink-700">{more.text}</p>
      </li>
    </ul>
  );
}

const WEIGHT: Record<Weight, string> = { block: "bg-err-600", high: "bg-warn-600", low: "bg-ink-500", detail: "bg-ink-300" };
const WEIGHT_TEXT: Record<Weight, string> = { block: "text-err-600", high: "text-warn-600", low: "text-ink-700", detail: "text-ink-500" };

/** How much an error weighs: a scale from what affects most to least, and under it each weight with an example and what's done. */
export function WeightScale({ scale, items, after }: { scale: [string, string]; items: { weight: Weight; name: string; example: string; then: string }[]; after: string }) {
  return (
    <div className={SCALE}>
      <div aria-hidden="true" className="flex justify-between text-[0.75em] font-medium text-ink-400">
        <span>{scale[0]}</span>
        <span>{scale[1]}</span>
      </div>
      <div aria-hidden="true" className="mt-[0.5em] h-[0.45em] rounded-full bg-linear-to-r from-err-600 via-warn-600 to-ink-200" />
      <ul className="mt-[1.6em] grid grid-cols-2 gap-x-[1.5em] gap-y-[2em] desk:grid-cols-4 desk:gap-x-[2.5em]">
        {items.map((w) => (
          <li key={w.weight}>
            <p className="flex items-center gap-[0.5em]">
              <span aria-hidden="true" className={`h-[0.7em] w-[0.7em] shrink-0 rounded-full ${WEIGHT[w.weight]}`} />
              <span className={`text-[1.0625em] font-semibold ${WEIGHT_TEXT[w.weight]}`}>{w.name}</span>
            </p>
            <p className="mt-[0.4em] text-[0.9375em] italic leading-[1.45] text-pretty text-ink-700">“{w.example}”</p>
            <p className="mt-[0.35em] text-[0.9375em] font-medium leading-[1.45] text-pretty text-ink-900">{w.then}</p>
          </li>
        ))}
      </ul>
      <p className="mt-[2em] flex items-start gap-[0.5em] text-[0.9375em] leading-[1.5] text-ink-700">
        <MethodIcon icon="check" className="mt-[0.15em] h-[1.1em] w-[1.1em] shrink-0 text-ok-600 [&_path]:stroke-[2.4]" />
        {after}
      </p>
    </div>
  );
}
