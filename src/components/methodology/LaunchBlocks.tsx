import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { Trend, Way } from "@/lib/methodLaunch";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

/**
 * The information blocks of /methodology/launch (Ian, 2026-11-27: technical,
 * technological and to sell, arranged unlike testing): a countdown, three
 * ways to switch drawn small, a panel of switches per solution, the page's
 * head annotated and the first hours as sparklines. No boxes, no numbered
 * sections. All in em of SCALE.
 */

const MONO = "font-mono tracking-[-0.01em]";

/** The launch as a countdown: the mark big, what's done at it beside. */
export function Countdown({ steps }: { steps: { t: string; key: string; text: string }[] }) {
  return (
    <ol className={`space-y-[1.3em] ${SCALE}`}>
      {steps.map((s) => {
        const zero = s.t === "T−0";
        return (
          <li key={s.t} className="grid grid-cols-[4.2em_minmax(0,1fr)] items-baseline gap-x-[1em]">
            <span className={`${MONO} text-[1.6em] font-semibold leading-none ${zero ? "text-brand-500" : s.t.startsWith("T+") ? "text-ok-600" : "text-ink-300"}`}>{s.t}</span>
            <div>
              <p className={`${MONO} flex items-center gap-[0.4em] text-[0.875em] font-semibold ${zero ? "text-brand-600" : "text-ink-900"}`}>
                {s.key}
                {zero && <MethodIcon icon="rocket" className="h-[1.2em] w-[1.2em] text-brand-500" />}
              </p>
              <p className="mt-[0.15em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{s.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Each way to switch, drawn small: who's on the old version and who's on the new. */
function WayDiagram({ way }: { way: Way }) {
  if (way === "canary")
    return (
      <span className="block">
        <span className="relative block h-[1.1em] overflow-hidden rounded-full bg-ink-100">
          <span className="absolute inset-y-0 left-0 w-[22%] rounded-full bg-brand-500" />
        </span>
        <span className={`${MONO} mt-[0.5em] flex justify-between text-[0.75em]`}>
          <span className="font-semibold text-brand-600">v2 · 20%</span>
          <span className="text-ink-400">v1 · 80%</span>
        </span>
      </span>
    );
  if (way === "bluegreen")
    return (
      <span className="block">
        <span className="flex items-center gap-[0.6em]">
          <span className={`${MONO} grid h-[2em] flex-1 place-items-center rounded-full bg-ink-100 text-[0.8125em] text-ink-400`}>v1</span>
          <MethodIcon icon="arrow" className="h-[1.2em] w-[1.2em] shrink-0 text-ink-400" />
          <span className={`${MONO} grid h-[2em] flex-1 place-items-center rounded-full bg-ok-600 text-[0.8125em] font-semibold text-white`}>v2</span>
        </span>
        <span className={`${MONO} mt-[0.5em] block text-center text-[0.75em] text-ink-400`}>todo de golpe</span>
      </span>
    );
  return (
    <span className="block">
      <span className="flex gap-[0.45em]">
        {[true, true, false, false].map((on, i) => (
          <span key={i} className={`grid h-[2em] flex-1 place-items-center rounded-[0.5em] ${on ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-400"}`}>
            <MethodIcon icon="server" className="h-[1.1em] w-[1.1em]" />
          </span>
        ))}
      </span>
      <span className={`${MONO} mt-[0.5em] block text-center text-[0.75em] text-ink-400`}>uno por uno</span>
    </span>
  );
}

/** The three ways to go live without turning off what works, and the way back. */
export function SwitchWays({ ways, back }: { ways: { way: Way; name: string; text: string }[]; back: string }) {
  return (
    <div className={SCALE}>
      <ul className="grid gap-y-[2.4em] desk:grid-cols-3 desk:gap-x-[3.5em]">
        {ways.map((w) => (
          <li key={w.way}>
            <span aria-hidden="true" className="block h-[3.6em]">
              <WayDiagram way={w.way} />
            </span>
            <p className="mt-[0.6em] text-[1.0625em] font-semibold text-ink-900">{w.name}</p>
            <p className="mt-[0.25em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{w.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-[2.2em] flex items-start gap-[0.5em] text-[0.9375em] font-medium leading-[1.5] text-ink-900">
        <MethodIcon icon="undo" className="mt-[0.1em] h-[1.2em] w-[1.2em] shrink-0 text-brand-500" />
        {back}
      </p>
    </div>
  );
}

/** What switches on in each solution, as a panel of switches: from test to real. */
export function GoLiveSwitches({ rows }: { rows: { glyph: GlyphKind; name: string; href: string; from: string; to: string; text: string }[] }) {
  return (
    <ul className={`space-y-[1.4em] desk:space-y-[1.1em] ${SCALE}`}>
      {rows.map((r) => (
        <li
          key={r.href}
          className="grid grid-cols-[2.8em_minmax(0,1fr)] items-center gap-x-[1em] desk:grid-cols-[2.8em_minmax(0,13em)_minmax(0,19em)_minmax(0,1fr)] desk:gap-x-[1.75em]"
        >
          <span aria-hidden="true" className="relative h-[1.5em] w-[2.6em] rounded-full bg-ok-600">
            <span className="absolute right-[0.2em] top-[0.2em] h-[1.1em] w-[1.1em] rounded-full bg-white shadow-[0_1px_2px_rgb(6_25_56/0.25)]" />
          </span>
          <Link href={r.href} className="group flex min-h-11 items-center gap-[0.55em]">
            <SolutionGlyph kind={r.glyph} className="h-[1.7em] w-auto shrink-0" />
            <span className="text-[0.9375em] font-semibold leading-[1.25] text-ink-900 group-hover:text-brand-600">{r.name}</span>
          </Link>
          <p className={`${MONO} col-start-2 text-[0.875em] leading-[1.45] desk:col-start-auto`}>
            <span className="text-ink-400 line-through decoration-ink-300">{r.from}</span>
            <span className="text-ink-400"> → </span>
            <span className="font-semibold text-ok-600">{r.to}</span>
          </p>
          <p className="col-start-2 mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:col-start-auto desk:mt-0">{r.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Colours a line of HTML the way an editor would: tags, attributes and their values. */
function Html({ code }: { code: string }) {
  if (!code.startsWith("<")) return <span className="text-brand-600">{code}</span>;
  const parts = code.split(/(<\/?[a-z]+|>|[a-z:-]+=|"[^"]*")/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const tone = /^<\/?[a-z]/.test(p) || p === ">" ? "text-brand-600" : /=$/.test(p) ? "text-ink-500" : /^"/.test(p) ? "text-ok-600" : "text-ink-900";
        return (
          <span key={i} className={tone}>
            {p}
          </span>
        );
      })}
    </>
  );
}

/** The page's head and its two files, each line with an HTML comment that says, in plain words, what it's for. */
export function HeadTags({ lines }: { lines: { code: string; text: string }[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>{"<head>"}</p>
      <ul className="mt-[0.9em] space-y-[1em] pl-[1.25em] desk:space-y-[0.8em]">
        {lines.map((l) => (
          <li key={l.code} className="desk:grid desk:grid-cols-[minmax(0,24em)_minmax(0,1fr)] desk:items-baseline desk:gap-x-[2em]">
            <p className={`${MONO} break-words text-[0.875em]`}>
              <Html code={l.code} />
            </p>
            <p className="mt-[0.15em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:mt-0">
              <span aria-hidden="true" className={`${MONO} text-ink-300`}>
                {"<!-- "}
              </span>
              {l.text}
              <span aria-hidden="true" className={`${MONO} text-ink-300`}>
                {" -->"}
              </span>
            </p>
          </li>
        ))}
      </ul>
      <p className={`${MONO} mt-[0.9em] text-[0.8125em] text-ink-400`}>{"</head>"}</p>
    </div>
  );
}

const SPARK: Record<Trend, string> = {
  flat: "M0 28L18 28L32 27L48 28L64 28L80 27L100 28",
  steady: "M0 16L12 15L25 17L38 15L50 16L62 14L75 16L88 15L100 16",
  up: "M0 28L15 25L28 26L42 19L55 20L68 13L82 11L100 4",
  steps: "M0 28H20V22H40V22H52V15H70V10H86V6H100",
};

/** What's watched in the first hours, each with the shape its line should keep, and when it warns. */
export function WatchBoard({ items }: { items: { trend: Trend; name: string; text: string; alert: string }[] }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-[1.5em] gap-y-[2.2em] desk:grid-cols-4 desk:gap-x-[3em] ${SCALE}`}>
      {items.map((w) => {
        const ok = w.trend === "flat" || w.trend === "steps";
        return (
          <li key={w.name}>
            <svg aria-hidden="true" viewBox="0 0 100 32" preserveAspectRatio="none" className="block h-[3em] w-full overflow-visible">
              <path d={`${SPARK[w.trend]}V32H0Z`} className={ok ? "fill-ok-50" : "fill-brand-50"} />
              <path
                d={SPARK[w.trend]}
                fill="none"
                strokeWidth="2.2"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                className={ok ? "stroke-ok-600" : "stroke-brand-500"}
              />
            </svg>
            <p className="mt-[0.8em] text-[1.0625em] font-semibold text-ink-900">{w.name}</p>
            <p className="mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{w.text}</p>
            <p className="mt-[0.35em] text-[0.875em] font-medium leading-[1.45] text-brand-600">{w.alert}</p>
          </li>
        );
      })}
    </ul>
  );
}
