import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/TechSection";
import type { PlaneIcon } from "@/lib/methodArchitecture";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";
import { TechMark } from "./TechMark";

/**
 * The information blocks of /methodology/architecture (Ian, 2026-11-27):
 * arranged differently from the analysis page, and with no boxes, no lines
 * and no numbers: type, colour, icons and room. All in em of SCALE.
 */

/** What we design with you in each solution, and one more for whatever else (we design it with you). */
export function CoDesignGrid({ items, more }: { items: { glyph: GlyphKind; name: string; text: string; href: string }[]; more: { name: string; text: string; href: string } }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-[1.5em] gap-y-[2em] desk:grid-cols-4 desk:gap-x-[2.5em] desk:gap-y-[2.75em] ${SCALE}`}>
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} className="group block">
            <SolutionGlyph kind={it.glyph} className="h-[3em] w-auto" />
            <span className="mt-[0.7em] flex items-center gap-[0.35em] text-[1.0625em] font-semibold leading-[1.3] text-ink-900 transition-colors group-hover:text-brand-600">
              {it.name}
              <MethodIcon
                icon="arrow"
                className="h-[0.9em] w-[0.9em] shrink-0 text-ink-300 transition-transform duration-300 group-hover:translate-x-[0.15em] group-hover:text-brand-600"
              />
            </span>
            <span className="mt-[0.35em] block text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{it.text}</span>
          </Link>
        </li>
      ))}
      <li>
        <Link href={more.href} className="group block">
          <span className="grid h-[3em] w-[3em] place-items-center rounded-full bg-brand-500 text-white">
            <MethodIcon icon="plus" className="h-[1.4em] w-[1.4em]" />
          </span>
          <span className="mt-[0.7em] flex items-center gap-[0.35em] text-[1.0625em] font-semibold leading-[1.3] text-brand-600">
            {more.name}
            <MethodIcon icon="arrow" className="h-[0.9em] w-[0.9em] shrink-0 transition-transform duration-300 group-hover:translate-x-[0.15em]" />
          </span>
          <span className="mt-[0.35em] block text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{more.text}</span>
        </Link>
      </li>
    </ul>
  );
}

type Plane = { name: string; note: string; items: { icon: PlaneIcon; name: string; text: string }[] };

/** The two planes of a system side by side: what you see (design) and what you don't (architecture). */
export function PlanesSplit({ seen, unseen }: { seen: Plane; unseen: Plane }) {
  return (
    <div className={`grid gap-y-[2.75em] desk:grid-cols-2 desk:gap-x-[5em] ${SCALE}`}>
      {[seen, unseen].map((p, k) => (
        <div key={p.name}>
          <p className="flex items-baseline gap-[0.6em]">
            <span className={`text-[1.75em] font-semibold leading-[1.1] tracking-[-0.02em] ${k ? "text-ink-900" : "text-brand-500"}`}>{p.name}</span>
            <span className="text-[0.875em] text-ink-400">{p.note}</span>
          </p>
          <ul className="mt-[1.4em] grid grid-cols-2 gap-x-[1.5em] gap-y-[1.5em]">
            {p.items.map((it) => (
              <li key={it.name}>
                <MethodIcon icon={it.icon} className={`h-[1.6em] w-[1.6em] ${k ? "text-ink-900" : "text-brand-500"}`} />
                <p className="mt-[0.5em] text-[1em] font-semibold leading-[1.3] text-ink-900">{it.name}</p>
                <p className="mt-[0.25em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** The three levels of detail of a screen, each with its dots and what it decides. */
export function FidelityRows({ levels }: { levels: { name: string; level: number; text: string; decides: string }[] }) {
  return (
    <ul className={`space-y-[1.6em] ${SCALE}`}>
      {levels.map((l) => (
        <li key={l.name}>
          <p className="flex items-center gap-[0.75em]">
            <span aria-hidden="true" className="flex gap-[0.25em]">
              {[1, 2, 3].map((d) => (
                <span key={d} className={`h-[0.55em] w-[0.55em] rounded-full ${d <= l.level ? "bg-brand-500" : "bg-brand-100"}`} />
              ))}
            </span>
            <span className="text-[1.0625em] font-semibold text-ink-900">{l.name}</span>
          </p>
          <p className="mt-[0.35em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{l.text}</p>
          <p className="mt-[0.3em] text-[0.875em] font-medium text-brand-600">Decides: {l.decides}</p>
        </li>
      ))}
    </ul>
  );
}

/** The layers of a system, top to bottom: where each one sits, what it does, what it's built with. */
export function LayerRows({ rows }: { rows: { name: string; text: string; tech: TechKey[] }[] }) {
  const names: Record<string, string> = {
    nextjs: "Next.js",
    react: "React",
    reactnative: "React Native",
    tailwind: "Tailwind CSS",
    nestjs: "NestJS",
    fastapi: "FastAPI",
    express: "Express.js",
    laravel: "Laravel",
    postgresql: "PostgreSQL",
    mysql: "MySQL",
    mongodb: "MongoDB",
    redis: "Redis",
    aws: "AWS",
    googlecloud: "Google Cloud",
    azure: "Microsoft Azure",
    docker: "Docker",
  };
  return (
    <ol className={`space-y-[2em] ${SCALE}`}>
      {rows.map((r, i) => (
        <li
          key={r.name}
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-[1.25em] gap-y-[0.9em] desk:grid-cols-[auto_minmax(0,15em)_minmax(0,1fr)_auto] desk:items-center desk:gap-x-[2.5em]"
        >
          {/* Where this layer sits in the stack */}
          <span aria-hidden="true" className="row-span-2 flex w-[2.4em] flex-col gap-[0.2em] pt-[0.3em] desk:row-span-1 desk:pt-0">
            {rows.map((_, k) => (
              <span key={k} className={`h-[0.45em] rounded-full ${k === i ? "bg-brand-500" : "bg-brand-100"}`} style={{ width: `${100 - k * 12}%` }} />
            ))}
          </span>
          <p className="text-[1.25em] font-semibold leading-[1.2] tracking-[-0.01em] text-ink-900">{r.name}</p>
          <p className="col-start-2 text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:col-start-auto">{r.text}</p>
          <span className="col-start-2 flex items-center gap-[1em] desk:col-start-auto">
            {r.tech.map((k) => (
              <TechMark key={k} k={k} name={names[k] ?? k} className="h-[1.9em] w-[1.9em]" />
            ))}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** The decisions of the stage: the question, the options and how it's decided. */
export function DecisionList({ head, rows }: { head: string[]; rows: { q: string; options: string; how: string }[] }) {
  const cols = "desk:grid desk:grid-cols-[minmax(0,17em)_minmax(0,1fr)_minmax(0,1fr)] desk:gap-x-[2.5em]";
  return (
    <div role="table" className={SCALE}>
      <div role="row" className={`hidden pb-[1em] text-[0.8125em] font-medium text-ink-400 ${cols}`}>
        {head.map((h) => (
          <span key={h} role="columnheader">
            {h}
          </span>
        ))}
      </div>
      <div className="space-y-[1.75em]">
        {rows.map((r) => (
          <div key={r.q} role="row" className={cols}>
            <span role="rowheader" className="block text-[1.125em] font-semibold leading-[1.3] text-ink-900">
              {r.q}
            </span>
            <span role="cell" className="mt-[0.4em] block text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:mt-0">
              {r.options}
            </span>
            <span role="cell" className="mt-[0.3em] block text-[0.9375em] font-medium leading-[1.5] text-pretty text-brand-600 desk:mt-0">
              {r.how}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The tools, by what they're used for: logos alone (their names are the alt). */
export function ToolGroups({ groups }: { groups: { name: string; items: { key: TechKey; name: string }[] }[] }) {
  return (
    <div className={`grid gap-y-[2em] desk:grid-cols-[auto_auto_auto] desk:justify-start desk:gap-x-[5em] ${SCALE}`}>
      {groups.map((g) => (
        <div key={g.name}>
          <p className="text-[0.875em] font-semibold text-ink-500">{g.name}</p>
          <ul className="mt-[1em] flex items-center gap-[1.75em]">
            {g.items.map((t) => (
              <li key={t.key}>
                <TechMark k={t.key} name={t.name} className="h-[2.6em] w-[2.6em]" />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** The moments you review it with us, in order. */
export function Checkpoints({ items }: { items: string[] }) {
  return (
    <ol className={`grid gap-y-[1em] desk:grid-cols-5 desk:gap-x-[2em] ${SCALE}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-[0.7em] desk:flex-col desk:gap-[0.9em]">
          <span className="grid h-[1.75em] w-[1.75em] shrink-0 place-items-center rounded-full bg-brand-500 text-white">
            <MethodIcon icon="check" className="h-[1em] w-[1em]" />
          </span>
          <span className="pt-[0.15em] text-[1.0625em] font-medium leading-[1.35] text-pretty text-ink-900 desk:pt-0">{t}</span>
        </li>
      ))}
    </ol>
  );
}
