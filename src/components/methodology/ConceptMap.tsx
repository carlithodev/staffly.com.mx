import type { MapIcon } from "@/lib/methodAnalysis";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

type Branch = { icon: MapIcon; name: string; items: string[] };

/** Where each branch's line leaves its card and where it meets the centre, in % of the map. */
const ROWS = [100 / 6, 50, 500 / 6];

/**
 * A concept map (Ian, 2026-11-27: "mapas conceptuales"): the centre and six
 * branches, each with what it clears up. Desktop: three branches on each side,
 * joined to the centre by dashed lines. Stacked: the centre on top and the
 * branches down a guide line. Icons on their own, no blue tile (Ian,
 * 2026-11-27). All in em of SCALE.
 */
export function ConceptMap({ center, branches }: { center: string; branches: Branch[] }) {
  return (
    <div className={`relative desk:grid desk:grid-cols-[34%_32%_34%] desk:grid-rows-3 ${SCALE}`}>
      {/* The lines, desktop only */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full desk:block">
        {ROWS.map((y) => (
          <g key={y}>
            <path d={`M34 ${y}C38 ${y} 37 50 41 50`} stroke="var(--color-brand-200)" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" fill="none" />
            <path d={`M66 ${y}C62 ${y} 63 50 59 50`} stroke="var(--color-brand-200)" strokeWidth="2" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" fill="none" />
          </g>
        ))}
      </svg>

      {/* The centre */}
      <div className="relative z-10 flex justify-start desk:col-start-2 desk:row-span-3 desk:row-start-1 desk:items-center desk:justify-center">
        <p className="flex items-center gap-[0.7em] rounded-full bg-brand-500 px-[1.41em] py-[0.94em] text-[1.0625em] font-semibold text-white shadow-[0_12px_32px_-12px_rgb(41_77_254/0.6)] desk:w-[62.5%] desk:flex-col desk:gap-[0.47em] desk:rounded-[1.65em] desk:px-[0.94em] desk:py-[1.41em] desk:text-center">
          <MethodIcon icon="target" className="h-[1.41em] w-[1.41em] shrink-0" />
          {center}
        </p>
      </div>

      {/* The branches */}
      <ul className="relative mt-[1.25em] space-y-[0.75em] pl-[1.75em] before:absolute before:bottom-[1.5em] before:left-[0.6875em] before:top-[-1.25em] before:w-[0.125em] before:rounded-full before:bg-brand-100 desk:contents desk:space-y-0 desk:before:hidden">
        {branches.map((b, i) => (
          <li key={b.name} className="relative desk:py-[0.5em]" style={{ gridColumn: i < 3 ? 1 : 3, gridRow: (i % 3) + 1 }}>
            <span aria-hidden="true" className="absolute -left-[1.0625em] top-[1.75em] h-[0.125em] w-[0.875em] rounded-full bg-brand-100 desk:hidden" />
            <div className="flex h-full gap-[1em] rounded-[1.25em] bg-white p-[1.25em] shadow-card ring-1 ring-ink-100">
              <MethodIcon icon={b.icon} className="mt-[0.125em] h-[1.5em] w-[1.5em] shrink-0 text-brand-600" />
              <div className="min-w-0">
                <p className="text-[1.0625em] font-semibold leading-[1.3] text-ink-900">{b.name}</p>
                <ul className="mt-[0.5em] space-y-[0.25em]">
                  {b.items.map((t) => (
                    <li key={t} className="flex gap-[0.53em] text-[0.9375em] leading-[1.45] text-ink-700">
                      <span aria-hidden="true" className="mt-[0.55em] h-[0.4em] w-[0.4em] shrink-0 rounded-full bg-brand-300" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
