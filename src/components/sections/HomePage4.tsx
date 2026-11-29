import { TechMarquee } from "@/components/tech/TechMarquee";
import { TECH } from "@/lib/tech";

/**
 * The home's fourth screen ("page 4"): the technologies Staffly works with,
 * as a logo marquee (Ian, 2026-11-21), on page 3's ice blue so the two read
 * as one continuous surface. (A row of area chips under it was tried and
 * removed by Ian.)
 *
 * One centred block on every screen. Stacked, the text and the rows keep a
 * gap of their own: with space-evenly the leftover height opened a hole
 * between them, bigger than the space to the next section (Ian, 2026-11-24).
 */
export function HomePage4() {
  return (
    <section
      data-section="/technologies"
      aria-labelledby="tech-title"
      className="flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center gap-[clamp(2.25rem,5.6svh,3.5rem)] overflow-x-clip bg-brand-50 py-[var(--hero-gap)] desk:gap-0 desk:py-[clamp(2.5rem,7svh,5rem)]"
    >
      <div className="container-page text-center">
        {/* Phones: max 10em always breaks "Las herramientas con / las que
            construimos." (9.68em / 9.30em measured). Desktop: one line. */}
        <h2 id="tech-title" data-reveal="" className="mx-auto max-w-[10em] text-section font-semibold text-ink-900 desk:max-w-none">
          Las herramientas con las que <span className="text-brand-500">construimos</span>.
        </h2>
        <p data-reveal="" className="mx-auto mt-3 max-w-[30em] text-[clamp(0.95rem,1.9svh,1.15rem)] leading-relaxed text-pretty text-muted desk:mt-4 desk:max-w-none desk:text-lead">
          Más de {Math.floor(TECH.length / 10) * 10} tecnologías. En cada proyecto usamos las que tu
          operación necesita.
        </p>
      </div>

      <div className="desk:mt-[clamp(2rem,6svh,3.5rem)]">
        <TechMarquee />
      </div>
    </section>
  );
}
