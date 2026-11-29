import { Fragment } from "react";
import { ShopIcon } from "./shopKit";

/**
 * What goes under the text of each section of /solutions/ecommerce. Each one
 * its own arrangement, none like the other Soluciones pages, and no grey boxes
 * or lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
const TINY = "text-[length:calc(var(--text-story-body)*0.8)] desk:text-[0.8rem]";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} aria-hidden="true">
      <path d="M2.5 6.4l2.4 2.4 4.6-5.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

/** The scene's order, added up as the store does it (intro). */
export function OrderTotal({ lines, total, status }: { lines: { name: string; note?: string; price: string }[]; total: string; status: string }) {
  return (
    <dl className={`grid max-w-[24em] grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-2.5 leading-[1.35] ${SMALL}`}>
      {lines.map(({ name, note, price }) => (
        <Fragment key={name}>
          <dt className="text-ink-900">
            {name}
            {note && <span className={`ml-2 text-ink-400 ${TINY}`}>{note}</span>}
          </dt>
          <dd className="text-right tabular-nums text-ink-700">{price}</dd>
        </Fragment>
      ))}
      <dt className="mt-1.5 font-semibold text-ink-900">
        Total
        <span className={`ml-2 inline-flex items-center gap-1 font-semibold text-ok-600 ${TINY}`}>
          <Check className="h-[1.05em] w-[1.05em]" />
          {status}
        </span>
      </dt>
      <dd className="mt-1.5 text-right text-[1.15em] font-semibold tabular-nums text-brand-600">{total}</dd>
    </dl>
  );
}

/** One product's sizes and colours, the way it's set up (catalog). */
export function VariantPicker({
  sizes,
  size,
  colors,
  color,
  sku,
  note,
}: {
  sizes: string[];
  size: number;
  colors: { name: string; hex: string }[];
  color: number;
  sku: string;
  note: string;
}) {
  return (
    <div className={SMALL}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[calc(var(--text-story-body)*1.1)] gap-y-3 desk:gap-x-5">
        <span className={`text-ink-400 ${TINY}`}>Talla</span>
        <span className="flex items-center gap-[0.35em]">
          {sizes.map((z, i) => (
            <span key={z} className={`grid h-[2em] min-w-[2em] place-items-center rounded-full px-[0.45em] font-semibold ${i === size ? "bg-ink-900 text-white" : "text-ink-500"}`}>
              {z}
            </span>
          ))}
        </span>
        <span className={`text-ink-400 ${TINY}`}>Color</span>
        <span className="flex flex-wrap items-center gap-x-[0.9em] gap-y-1">
          {colors.map((c, i) => (
            <span key={c.name} className={`flex items-center gap-[0.4em] ${i === color ? "font-semibold text-ink-900" : "text-ink-500"}`}>
              <span aria-hidden="true" className="h-[0.95em] w-[0.95em] rounded-full" style={{ backgroundColor: c.hex }} />
              {c.name}
            </span>
          ))}
        </span>
      </div>
      <p className="mt-4 font-mono text-brand-600">{sku}</p>
      <p className={`mt-1 leading-[1.4] text-pretty text-muted ${TINY}`}>{note}</p>
    </div>
  );
}

/** The store's search box, suggesting while it's typed (finding things). */
export function Autocomplete({ query, items, category }: { query: string; items: string[]; category: string }) {
  return (
    <div className={`leading-[1.4] ${SMALL}`}>
      <p className="flex items-center gap-2.5 text-[1.08em] text-ink-900">
        <ShopIcon icon="search" className="h-[1.1em] w-[1.1em] text-brand-500" />
        <span>
          {query}
          <span aria-hidden="true" className="ml-[0.05em] inline-block h-[1.05em] w-[0.09em] translate-y-[0.18em] bg-brand-500" />
        </span>
      </p>
      <ul className="mt-2.5 space-y-1.5 pl-[1.85em]">
        {items.map((t) => (
          <li key={t} className="text-ink-500">
            {t.slice(0, query.length)}
            <span className="font-semibold text-ink-900">{t.slice(query.length)}</span>
          </li>
        ))}
        <li className="flex items-center gap-1.5 font-medium text-brand-600">
          <svg viewBox="0 0 16 16" className="h-[0.95em] w-[0.95em]" aria-hidden="true">
            <path d="M2 2.5h5.5L14 9l-5 5-6.5-6.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
            <circle cx="5.3" cy="5.8" r="1.1" fill="currentColor" />
          </svg>
          Categoría: {category}
        </li>
      </ul>
    </div>
  );
}

/** How the customer can pay, as the checkout asks it (payment). */
export function PayOptions({ items, note }: { items: { name: string; text: string }[]; note: string }) {
  return (
    <div>
      <ul className="space-y-3">
        {items.map(({ name, text }, i) => (
          <li key={name} className="flex gap-3">
            <span
              aria-hidden="true"
              className={`mt-[0.2em] grid h-[1.15em] w-[1.15em] shrink-0 place-items-center rounded-full ${SMALL} ${i === 0 ? "bg-brand-500" : "ring-[0.12em] ring-ink-300 ring-inset"}`}
            >
              {i === 0 && <span className="h-[0.42em] w-[0.42em] rounded-full bg-white" />}
            </span>
            <span>
              <span className={`block font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{name}</span>
              <span className={`block leading-[1.4] text-muted ${TINY}`}>{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className={`mt-3 font-medium text-brand-600 ${TINY}`}>{note}</p>
    </div>
  );
}

/** All a store gets to see of a card (security). */
export function MaskedCard({ number, text }: { number: string; text: string }) {
  const last = number.slice(-4);
  return (
    <div>
      <p className="flex items-center gap-3 font-mono text-[length:calc(var(--text-story-body)*1.3)] tracking-[0.04em] text-ink-300 desk:text-[1.35rem]">
        <ShopIcon icon="card" className="h-[1.15em] w-[1.15em] shrink-0 text-brand-500" />
        <span>
          {number.slice(0, -4)}
          <span className="font-semibold text-ink-900">{last}</span>
        </span>
      </p>
      <p className={`mt-2 leading-[1.4] text-pretty text-muted ${SMALL}`}>{text}</p>
    </div>
  );
}

/** The life of an order, as the customer follows it (orders). */
export function StatusSteps({
  items,
  now,
}: {
  items: {
    name: string;
    text: string;
    icon: "card" | "box" | "truck" | "home";
  }[];
  now: number;
}) {
  return (
    <ol className="grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-4 desk:gap-x-8">
      {items.map(({ name, text, icon }, i) => {
        const done = i < now;
        const current = i === now;
        return (
          <li key={name} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={`relative grid h-[2.2em] w-[2.2em] shrink-0 place-items-center rounded-full ${SMALL} ${current ? "bg-brand-500 text-white" : done ? "text-brand-500" : "text-ink-300"}`}
            >
              <ShopIcon icon={icon} className="h-[1.25em] w-[1.25em]" />
              {done && (
                <span className="absolute -bottom-[0.1em] -right-[0.1em] grid h-[0.95em] w-[0.95em] place-items-center rounded-full bg-ok-600 text-white">
                  <Check className="h-[0.7em] w-[0.7em]" />
                </span>
              )}
            </span>
            <span>
              <span className={`block font-semibold leading-[1.3] ${SMALL} ${i > now ? "text-ink-400" : current ? "text-brand-600" : "text-ink-900"}`}>{name}</span>
              <span className={`block leading-[1.4] text-muted ${TINY}`}>{text}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** What the panel follows, each with its own line, no figures (coming back). */
export function Trends({ items }: { items: { name: string; points: number[] }[] }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-4 desk:gap-x-8 ${SMALL}`}>
      {items.map(({ name, points }) => {
        const max = Math.max(...points);
        const min = Math.min(...points);
        const xy = points.map((p, i) => `${(i / (points.length - 1)) * 56 + 2},${20 - ((p - min) / (max - min)) * 16}`);
        const [lx, ly] = xy[xy.length - 1].split(",");
        return (
          <li key={name}>
            <svg viewBox="0 0 64 24" className="h-[1.6em] w-[4.3em] overflow-visible text-brand-500" aria-hidden="true">
              <polyline points={xy.join(" ")} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx={lx} cy={ly} r="3.4" fill="currentColor" />
            </svg>
            <span className="mt-1.5 block font-medium leading-[1.3] text-ink-900">{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
