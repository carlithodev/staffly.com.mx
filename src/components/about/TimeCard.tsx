import { EFFECTIVE_HOURS, WORKING } from "@/lib/about";

/** One of the dial's five arcs: 72 degrees each, with a small gap. */
function arc(i: number) {
  const R = 38;
  const a0 = ((i * 72 + 5 - 90) * Math.PI) / 180;
  const a1 = ((i * 72 + 67 - 90) * Math.PI) / 180;
  const p = (a: number) => `${(50 + R * Math.cos(a)).toFixed(2)} ${(50 + R * Math.sin(a)).toFixed(2)}`;
  return `M${p(a0)}A${R} ${R} 0 0 1 ${p(a1)}`;
}

/**
 * Effective time with clients (Ian, 2026-11-24: this instead of years of
 * experience). The dial goes round the five stages of the work; the word at
 * the end of the line says which one. With EFFECTIVE_HOURS set it opens with
 * the number.
 */
export function TimeCard() {
  return (
    <div data-rhythm="" className="flex items-center gap-4 rounded-[1.5rem] bg-surface-raised p-4 text-left md:gap-5 md:p-5 shadow-card ring-1 ring-ink-100">
      <svg viewBox="0 0 100 100" className="h-[4.75rem] w-[4.75rem] shrink-0 md:h-[5.75rem] md:w-[5.75rem]" aria-hidden="true">
        <circle cx="50" cy="50" r="48" className="fill-brand-50" />
        <g fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-brand-500">
          {WORKING.map((w, i) => (
            <path key={w} d={arc(i)} className="about-arc" style={{ "--n": i } as React.CSSProperties} />
          ))}
        </g>
        <g className="about-hand">
          <path d="M50 50V27" strokeWidth="5" strokeLinecap="round" className="stroke-ink-900" />
        </g>
        <circle cx="50" cy="50" r="5.5" className="fill-ink-900" />
      </svg>
      <div className="min-w-0">
        {EFFECTIVE_HOURS !== null && (
          <span className="block text-[2rem] font-semibold leading-none tracking-[-0.03em] tabular-nums text-brand-500">
            {EFFECTIVE_HOURS.toLocaleString("es-MX")} h
          </span>
        )}
        <h3 data-reveal="" className="text-[1.05rem] font-semibold leading-[1.2] md:text-[1.2rem] tracking-[-0.02em] text-ink-900">
          Tiempo efectivo <span className="block text-brand-500">trabajando con clientes</span>
        </h3>
        <p data-reveal="" className="mt-1.5 text-[0.95rem] leading-[1.5] text-muted">
          Las horas que cuentan son las que pasamos contigo,{" "}
          <span className="sr-only">{WORKING.join(", ")}.</span>
          {/* Phones: the word always has its own line (three lines on all of them). */}
          <span className="about-words grid align-bottom md:inline-grid font-medium text-ink-900" aria-hidden="true">
            {WORKING.map((w, i) => (
              <span key={w} className="about-word whitespace-nowrap" style={{ "--n": i } as React.CSSProperties}>
                {w}.
              </span>
            ))}
          </span>
        </p>
      </div>
    </div>
  );
}
