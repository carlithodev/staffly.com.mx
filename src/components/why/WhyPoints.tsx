import type { ReactNode } from "react";
import { WHY_POINTS, type WhyId } from "@/lib/why";

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  width: 26,
  height: 26,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const ICONS: Record<WhyId, ReactNode> = {
  // Speed gauge
  eficiencia: (
    <svg {...ICON_PROPS}>
      <circle cx="12" cy="13" r="8.5" />
      <path d="M12 13l4-4" />
      <path d="M10 2.5h4" />
    </svg>
  ),
  // Rising bars
  crecimiento: (
    <svg {...ICON_PROPS} stroke="none" fill="currentColor">
      <rect x="4" y="13" width="4" height="7" rx="1.4" />
      <rect x="10" y="8.5" width="4" height="11.5" rx="1.4" />
      <rect x="16" y="4" width="4" height="16" rx="1.4" />
    </svg>
  ),
  // Sparkles
  inteligente: (
    <svg {...ICON_PROPS}>
      <path d="M11 3.5c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z" />
      <path d="M18.5 15.5c.2 1.5.8 2.1 2.3 2.3-1.5.2-2.1.8-2.3 2.3-.2-1.5-.8-2.1-2.3-2.3 1.5-.2 2.1-.8 2.3-2.3z" />
    </svg>
  ),
};

/**
 * The three benefit cards under home page 2's stage, joined by a line that
 * fills in as the reader scrolls (WhyStory drives the [data-why-fill] parts).
 *
 * Desktop (`desk`): the three cards side by side, the one in focus marked.
 * Everything else: one slot that shows only the card in focus, with a
 * three-segment progress bar under it.
 */
export function WhyPoints({ active }: { active: number }) {
  return (
    <div className="mx-auto w-full max-w-md desk:max-w-none">
      <ol className="grid desk:grid-cols-3 desk:gap-x-[var(--why-gap)]">
        {WHY_POINTS.map((p, i) => {
          const on = i === active;
          return (
            <li
              key={p.id}
              aria-current={on ? "step" : undefined}
              className={`relative col-start-1 row-start-1 transition-[opacity,visibility] duration-500 desk:visible desk:col-auto desk:row-auto desk:opacity-100 ${
                on ? "opacity-100" : "invisible opacity-0"
              }`}
            >
              {/* Connector into this card: a lead-in from the page margin
                  for the first, a line from the previous card for the rest. */}
              {i === 0 ? (
                <span
                  aria-hidden="true"
                  className="why-lead-in absolute right-full top-1/2 hidden -translate-y-1/2 items-center desk:flex"
                >
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-500" />
                  <span className="h-0.5 flex-1 bg-brand-500" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute right-full top-1/2 hidden w-[var(--why-gap)] -translate-y-1/2 items-center gap-0 pr-3 desk:flex"
                >
                  <span className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-brand-100">
                    <span
                      data-why-fill={i - 1}
                      className="absolute inset-0 origin-left scale-x-0 bg-brand-500"
                    />
                  </span>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-300 ${
                      i <= active ? "bg-brand-500" : "bg-brand-200"
                    }`}
                  />
                </span>
              )}

              <div
                data-why-card
                className={`flex h-full items-start gap-4 rounded-[1.1rem] bg-surface-raised p-5 ring-1 transition-[box-shadow,--tw-ring-color] duration-500 desk:gap-5 desk:p-6 ${
                  on ? "shadow-why-active ring-brand-200" : "shadow-card ring-line"
                }`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[0.9rem] ring-1 ring-inset transition-colors duration-500 desk:h-14 desk:w-14 ${
                    on
                      ? "bg-brand-500 text-brand-fg ring-brand-500 shadow-brand"
                      : "bg-brand-50 text-brand-500 ring-brand-100"
                  }`}
                >
                  {ICONS[p.id]}
                </span>
                <span className="min-w-0 pt-0.5 text-left">
                  <span className="block text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink-900 desk:text-[1.125rem]">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-muted">
                    {p.text}
                  </span>
                </span>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Stacked layout: which of the three you're on, and how far along. */}
      <div aria-hidden="true" className="mt-4 flex justify-center gap-1.5 desk:hidden">
        {WHY_POINTS.map((p, i) => (
          <span key={p.id} className="relative h-1 w-8 overflow-hidden rounded-full bg-brand-100">
            <span
              data-why-bar={i}
              className="absolute inset-0 origin-left scale-x-0 bg-brand-500"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
