import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";
import { TechMark } from "./TechMark";

/**
 * The information blocks of /methodology/integration (Ian, 2026-11-27:
 * technical, technological and to sell): an endpoint map, an event, the
 * ways to connect, a matrix and a log beside the headers, laid out the way a
 * developer sees them but written for the client. No boxes, no numbered
 * sections. All in em of SCALE.
 */

const MONO = "font-mono tracking-[-0.01em]";
const VERB: Record<string, string> = { GET: "text-brand-600", POST: "text-ok-600", PUT: "text-warn-600" };

/** What the system talks to, as the routes of an API reference. */
export function EndpointMap({ rows }: { rows: { method: string; path: string; service: string; text: string }[] }) {
  return (
    <ul className={`space-y-[1.3em] ${SCALE}`}>
      {rows.map((r) => (
        <li key={r.path} className="desk:grid desk:grid-cols-[minmax(0,15em)_minmax(0,17em)_minmax(0,1fr)] desk:items-baseline desk:gap-x-[2em]">
          <p className={`${MONO} text-[0.9375em]`}>
            <span className={`inline-block w-[3.4em] font-semibold ${VERB[r.method]}`}>{r.method}</span>
            <span className="text-ink-900">{r.path}</span>
          </p>
          <p className="mt-[0.2em] text-[1em] font-semibold leading-[1.35] text-ink-900 desk:mt-0">{r.service}</p>
          <p className="mt-[0.15em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:mt-0">{r.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** An event as it travels, field by field, each with what it says. */
export function EventAnatomy({ lines }: { lines: { key: string; value: string; text: string }[] }) {
  return (
    <div className={`${MONO} ${SCALE}`}>
      <p className="text-[0.9375em] text-ink-400">{"{"}</p>
      <ul className="space-y-[0.8em] py-[0.5em] pl-[1.25em]">
        {lines.map((l, i) => (
          <li key={l.key}>
            <p className="text-[0.9375em] leading-[1.45]">
              <span className="text-brand-600">&quot;{l.key}&quot;</span>
              <span className="text-ink-400">: </span>
              <span className="break-words text-ok-600">{l.value}</span>
              {i < lines.length - 1 && <span className="text-ink-400">,</span>}
            </p>
            <p className="font-sans text-[0.9375em] leading-[1.45] text-ink-700">
              <span aria-hidden="true" className={`${MONO} text-ink-300`}>
                {"// "}
              </span>
              {l.text}
            </p>
          </li>
        ))}
      </ul>
      <p className="text-[0.9375em] text-ink-400">{"}"}</p>
    </div>
  );
}

/** The four ways to connect, each with its direction drawn in arrows, and the tools behind them. */
export function WaysGrid({ items, tools }: { items: { name: string; flow: string; how: string; when: string; example: string }[]; tools: { key: TechKey; name: string }[] }) {
  return (
    <div className={SCALE}>
      <ul className="grid grid-cols-2 gap-x-[1.5em] gap-y-[2em] desk:grid-cols-4 desk:gap-x-[2.5em]">
        {items.map((w) => (
          <li key={w.name}>
            <p aria-hidden="true" className={`${MONO} text-[1.5em] font-semibold leading-none text-brand-500`}>
              {w.flow}
            </p>
            <p className="mt-[0.6em] text-[1.0625em] font-semibold text-ink-900">{w.name}</p>
            <p className="mt-[0.25em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{w.how}</p>
            <p className="mt-[0.5em] text-[0.875em] leading-[1.45] text-pretty text-ink-500">{w.when}</p>
            <p className="mt-[0.35em] text-[0.875em] font-medium text-brand-600">Ej.: {w.example}</p>
          </li>
        ))}
      </ul>
      <div className="mt-[2.5em] flex flex-wrap items-center gap-x-[1.75em] gap-y-[1em]">
        <span className={`${MONO} text-[0.8125em] text-ink-400`}>{"// con qué las construimos"}</span>
        {tools.map((t) => (
          <TechMark key={t.key} k={t.key} name={t.name} className="h-[2em] w-[2em]" />
        ))}
      </div>
    </div>
  );
}

/** Which connections each solution usually has: a tick where it does (Ian, 2026-11-27: ticks, not dots). Stacked, the name goes on top and its five dots under the headers. */
export function DotMatrix({ columns, rows }: { columns: string[]; rows: { glyph: GlyphKind; name: string; href: string; on: boolean[] }[] }) {
  const cols = "grid grid-cols-5 items-center gap-x-[0.25em] desk:grid-cols-[minmax(0,18em)_repeat(5,minmax(0,1fr))] desk:gap-x-[1em]";
  return (
    <div role="table" className={SCALE}>
      <div role="row" className={`${cols} pb-[0.9em]`}>
        <span role="columnheader" className="hidden desk:block">
          <span className="sr-only">Solución</span>
        </span>
        {columns.map((c) => (
          <span key={c} role="columnheader" className="text-center text-[0.75em] font-medium leading-[1.25] text-ink-500 desk:text-[0.875em]">
            {c}
          </span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.href} role="row" className={`${cols} py-[0.45em]`}>
          <span role="rowheader" className="col-span-5 desk:col-span-1">
            <Link href={r.href} className="group flex min-h-11 items-center gap-[0.6em]">
              <SolutionGlyph kind={r.glyph} className="h-[1.9em] w-auto shrink-0" />
              <span className="text-[0.9375em] font-semibold leading-[1.25] text-ink-900 group-hover:text-brand-600">{r.name}</span>
            </Link>
          </span>
          {r.on.map((on, i) => (
            <span key={i} role="cell" className="flex justify-center">
              {on && <MethodIcon icon="check" className="h-[1.3em] w-[1.3em] text-brand-500 [&_path]:stroke-[2.6]" />}
              <span className="sr-only">{on ? "sí" : "no"}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

const STATE: Record<string, string> = { ok: "text-ok-600", retry: "text-warn-600", queue: "text-brand-600", alert: "text-err-600" };

/** Reliable and safe, side by side: a connection log, and the headers every connection carries. */
export function TrustPair({
  log,
  headers,
}: {
  log: { name: string; lines: { time: string; state: string; line: string; text: string }[] };
  headers: { name: string; lines: { key: string; value: string; text: string }[] };
}) {
  return (
    <div className={`grid gap-y-[2.75em] desk:grid-cols-2 desk:gap-x-[4em] ${SCALE}`}>
      <div>
        <p className={`${MONO} text-[0.8125em] text-ink-400`}>{log.name}</p>
        <ul className="mt-[1em] space-y-[1em]">
          {log.lines.map((l) => (
            <li key={l.time}>
              <p className={`${MONO} text-[0.875em] leading-[1.45]`}>
                <span className="text-ink-400">{l.time}</span> <span className={`inline-block w-[3.6em] font-semibold ${STATE[l.state]}`}>{l.state}</span>
                <span className="text-ink-900">{l.line}</span>
              </p>
              <p className="mt-[0.1em] text-[0.9375em] leading-[1.45] text-pretty text-ink-700">{l.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={`${MONO} text-[0.8125em] text-ink-400`}>{headers.name}</p>
        <ul className="mt-[1em] space-y-[1em]">
          {headers.lines.map((h) => (
            <li key={h.key}>
              <p className={`${MONO} text-[0.875em] leading-[1.45]`}>
                <span className="font-semibold text-brand-600">{h.key}</span>
                <span className="text-ink-400">: </span>
                <span className="text-ink-900">{h.value}</span>
              </p>
              <p className="mt-[0.1em] text-[0.9375em] leading-[1.45] text-pretty text-ink-700">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
