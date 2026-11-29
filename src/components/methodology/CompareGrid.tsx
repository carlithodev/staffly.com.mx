import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

type Props = {
  columns: [string, string] | string[];
  rows: { label: string; cells: string[] }[];
  /** "Without / with": the first column crossed, the second ticked and in blue. */
  versus?: boolean;
};

/**
 * A comparative table (Ian, 2026-11-27: "tablas comparativas"). Desktop: a
 * column of labels and two to compare. Stacked: each row's label on top and
 * its two cells side by side, so it still reads as a comparison. All in em of
 * SCALE.
 */
export function CompareGrid({ columns, rows, versus = false }: Props) {
  const cols = "grid grid-cols-2 gap-x-[1em] desk:grid-cols-[minmax(0,15em)_minmax(0,1fr)_minmax(0,1fr)] desk:gap-x-[2em]";
  return (
    <div role="table" className={`rounded-[1.5em] bg-white px-[1.25em] py-[0.5em] shadow-card ring-1 ring-ink-100 desk:px-[2em] ${SCALE}`}>
      <div role="row" className={`${cols} border-b border-line py-[1em]`}>
        <span role="columnheader" className="sr-only desk:not-sr-only desk:text-[0.8125em] desk:font-medium desk:text-ink-400">
          Aspecto
        </span>
        {columns.map((c, i) => (
          <span
            key={c}
            role="columnheader"
            className={`flex items-center gap-[0.5em] text-[0.9375em] font-semibold desk:text-[1.0625em] ${versus && i === 1 ? "text-brand-600" : "text-ink-900"}`}
          >
            {versus && (
              <span className={`grid h-[1.5em] w-[1.5em] shrink-0 place-items-center rounded-full ${i === 1 ? "bg-brand-500 text-white" : "bg-ink-100 text-ink-500"}`}>
                <MethodIcon icon={i === 1 ? "check" : "cross"} className="h-[0.9em] w-[0.9em]" />
              </span>
            )}
            {c}
          </span>
        ))}
      </div>
      {rows.map((r) => (
        <div key={r.label} role="row" className={`${cols} gap-y-[0.5em] border-b border-line py-[1em] last:border-b-0`}>
          <span role="rowheader" className="col-span-2 text-[0.8125em] font-semibold text-ink-500 desk:col-span-1 desk:pt-[0.13em] desk:text-[0.9375em]">
            {r.label}
          </span>
          {r.cells.map((c, i) => (
            <span
              key={i}
              role="cell"
              className={`text-[0.9375em] leading-[1.5] text-pretty desk:text-[1em] ${versus ? (i === 1 ? "font-medium text-ink-900" : "text-ink-500") : "text-ink-800"}`}
            >
              {c}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
