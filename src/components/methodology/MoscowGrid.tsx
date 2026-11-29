import { SCALE } from "./scale";

/** The four MoSCoW boxes, strongest to weakest: a bar that fills less each time. */
const FILL = [1, 0.66, 0.36, 0.12];

/**
 * A classification in four boxes (Ian, 2026-11-27: "clasificación de
 * información"): each with its name, what it means and an example. Two
 * across when stacked, four on desktop. All in em of SCALE.
 */
export function MoscowGrid({ items }: { items: { key: string; en: string; text: string; example: string }[] }) {
  return (
    <ol className={`grid grid-cols-2 gap-[0.75em] desk:grid-cols-4 desk:gap-[1.25em] ${SCALE}`}>
      {items.map((m, i) => (
        <li key={m.key} className="flex flex-col rounded-[1.25em] bg-white p-[1.25em] shadow-card ring-1 ring-ink-100">
          <span aria-hidden="true" className="block h-[0.375em] overflow-hidden rounded-full bg-brand-50">
            <span className="block h-full rounded-full bg-brand-500" style={{ width: `${FILL[i] * 100}%` }} />
          </span>
          <p className="mt-[0.89em] text-[1.125em] font-semibold leading-[1.2] text-ink-900 desk:text-[1.25em]">{m.key}</p>
          <p className="font-mono text-[0.75em] text-ink-400">{m.en}</p>
          <p className="mt-[0.8em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{m.text}</p>
          <p className="mt-auto pt-[0.86em] text-[0.875em] leading-[1.45] text-brand-600">Ej.: {m.example}</p>
        </li>
      ))}
    </ol>
  );
}
