import { Fragment } from "react";
import { PlatIcon } from "./platformKit";

/**
 * What goes under the text of each section of /solutions/saas-platforms.
 * Each one its own arrangement, none like the other Soluciones pages, and no
 * grey boxes or lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
const TINY = "text-[length:calc(var(--text-story-body)*0.8)] desk:text-[0.8rem]";
const CLIENT = ["#0f74fd", "#ff7a8a", "#24b36b", "#f5a524", "#1d2a55"];

/** One platform, many clients, each in its account (intro). */
export function OneToMany({ one, many, clients }: { one: string; many: string; clients: string[] }) {
  return (
    <div className={`flex items-center gap-[calc(var(--text-story-body)*1.1)] desk:gap-5 ${SMALL}`}>
      <div className="flex flex-col items-center text-center">
        <span aria-hidden="true" className="grid h-[2.6em] w-[2.6em] place-items-center rounded-full bg-brand-500 text-white">
          <PlatIcon icon="cloud" className="h-[1.45em] w-[1.45em]" />
        </span>
        <span className={`mt-1.5 font-medium leading-[1.3] text-ink-900 ${TINY}`}>{one}</span>
      </div>
      <svg viewBox="0 0 40 12" className="h-[0.9em] w-[2.6em] shrink-0 text-ink-300" aria-hidden="true">
        <path d="M2 6h34M30 1.5L36.5 6 30 10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="flex flex-col items-start">
        <span aria-hidden="true" className="flex -space-x-[0.5em]">
          {clients.map((c, i) => (
            <span
              key={c}
              className="grid h-[2.3em] w-[2.3em] place-items-center rounded-full font-bold text-white ring-[0.15em] ring-background"
              style={{ backgroundColor: CLIENT[i % CLIENT.length] }}
            >
              {c}
            </span>
          ))}
          <span className="grid h-[2.3em] w-[2.3em] place-items-center rounded-full bg-brand-50 font-semibold text-brand-600 ring-[0.15em] ring-background">+</span>
        </span>
        <span className={`mt-1.5 font-medium leading-[1.3] text-ink-900 ${TINY}`}>{many}</span>
      </div>
    </div>
  );
}

/** Who may do what, as dots: filled where the role can (users and roles). */
export function PermissionDots({ actions, roles }: { actions: string[]; roles: { name: string; can: boolean[] }[] }) {
  return (
    <div className={`grid w-fit grid-cols-[auto_repeat(4,minmax(0,1fr))] items-center gap-x-[calc(var(--text-story-body)*1.1)] gap-y-3 desk:gap-x-6 ${SMALL}`}>
      <span />
      {actions.map((a) => (
        <span key={a} className={`text-center text-ink-400 ${TINY}`}>
          {a}
        </span>
      ))}
      {roles.map((r) => (
        <Fragment key={r.name}>
          <span className="font-semibold text-ink-900">{r.name}</span>
          {r.can.map((c, i) => (
            <span key={i} className="flex justify-center">
              <span aria-hidden="true" className={`h-[0.85em] w-[0.85em] rounded-full ${c ? "bg-brand-500" : "bg-ink-100"}`} />
              <span className="sr-only">{c ? "sí" : "no"}</span>
            </span>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

/** A one-time code, the way the phone shows it (getting in safely). */
export function CodeDigits({ digits, text }: { digits: string; text: string }) {
  return (
    <div>
      <p className="flex items-center gap-3">
        <span aria-hidden="true" className={`grid h-[2.2em] w-[2.2em] shrink-0 place-items-center rounded-full bg-brand-500 text-white ${SMALL}`}>
          <PlatIcon icon="shield" className="h-[1.25em] w-[1.25em]" />
        </span>
        <span className="font-mono text-[length:calc(var(--text-story-body)*1.55)] font-semibold tracking-[0.12em] text-ink-900 tabular-nums desk:text-[1.6rem]">{digits}</span>
      </p>
      <p className={`mt-2 leading-[1.4] text-pretty text-muted ${SMALL}`}>{text}</p>
    </div>
  );
}

/** The plans as steps going up: what grows from one to the next (plans). */
export function PlanLadder({ items }: { items: { name: string; text: string }[] }) {
  return (
    <ol className={`flex items-end gap-x-[calc(var(--text-story-body)*1.1)] desk:gap-x-6 ${SMALL}`}>
      {items.map(({ name, text }, i) => (
        <li key={name} className="flex flex-col items-start">
          <span aria-hidden="true" className="flex items-end gap-[0.2em]">
            {Array.from({ length: i + 1 }, (_, k) => (
              <span key={k} className={`w-[0.55em] rounded-full ${k === i ? "bg-brand-500" : "bg-brand-200"}`} style={{ height: `${0.9 + k * 0.55}em` }} />
            ))}
          </span>
          <span className="mt-2 font-semibold leading-[1.3] text-ink-900">{name}</span>
          <span className={`leading-[1.4] text-muted ${TINY}`}>{text}</span>
        </li>
      ))}
    </ol>
  );
}

/** The states an account goes through, as the panel's legend (admin panel). */
export function StateLegend({ items, note }: { items: { name: string; tone: "amber" | "green" | "blue" | "grey" }[]; note: string }) {
  const dot = { amber: "#f5a524", green: "#24b36b", blue: "#0f74fd", grey: "#c3cad8" };
  return (
    <div>
      <p className={`flex flex-wrap gap-x-[1.1em] gap-y-1.5 font-medium text-ink-900 ${SMALL}`}>
        {items.map(({ name, tone }) => (
          <span key={name} className="flex items-center gap-[0.45em] whitespace-nowrap">
            <span aria-hidden="true" className="h-[0.7em] w-[0.7em] rounded-full" style={{ backgroundColor: dot[tone] }} />
            {name}
          </span>
        ))}
      </p>
      <p className={`mt-2 leading-[1.4] text-pretty text-muted ${TINY}`}>{note}</p>
    </div>
  );
}

/** Each watched service with its last days as little bars (growing in the cloud). */
export function HealthBars({ items, note }: { items: { name: string }[]; note: string }) {
  return (
    <div>
      <ul className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[calc(var(--text-story-body)*1.1)] gap-y-2.5 desk:gap-x-5 ${SMALL}`}>
        {items.map(({ name }) => (
          <li key={name} className="contents">
            <span className="font-medium text-ink-900">{name}</span>
            <span aria-hidden="true" className="flex h-[1.2em] items-stretch gap-[0.18em]">
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i} className="w-[0.38em] rounded-full bg-ok-600" style={{ opacity: 0.55 + (i / 17) * 0.45 }} />
              ))}
            </span>
          </li>
        ))}
      </ul>
      <p className={`mt-3 leading-[1.4] text-pretty text-muted ${TINY}`}>{note}</p>
    </div>
  );
}

/** A call to the platform's API, and the notice it sends after (API). */
export function CodeSnippet({ method, path, lines }: { method: string; path: string; lines: [string, string][] }) {
  return (
    <div className={`font-mono leading-[1.55] ${TINY}`}>
      <p className="text-[1.08em]">
        <span className="font-semibold text-brand-600">{method}</span> <span className="text-ink-900">{path}</span>
      </p>
      <dl className="mt-1.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4">
        {lines.map(([k, v]) => (
          <Fragment key={k}>
            <dt className="text-ink-400">{k}</dt>
            <dd className={/^2\d\d/.test(v) ? "font-semibold text-ok-600" : "text-ink-700"}>{v}</dd>
          </Fragment>
        ))}
      </dl>
    </div>
  );
}
