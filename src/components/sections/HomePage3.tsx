import { ProcessCarousel } from "@/components/process/ProcessCarousel";
import { ProcessCard } from "@/components/process/ProcessCard";
import { PROCESS } from "@/lib/process";

/**
 * The home's third screen ("page 3"): how an idea becomes a working system,
 * in five Apple-style cards on a rail (Ian's sketch, 2026-11-21).
 *
 * Ice blue (brand-50) edge to edge, fading in from the white page above so
 * the change of section doesn't read as a line (bg-ice-fade). Title, rail
 * and arrows are one block, centred in the screen with equal air above and
 * below.
 */
export function HomePage3() {
  return (
    <section
      data-section="/process"
      aria-labelledby="process-title"
      // Stacked: padding = gap + space-evenly (responsivo.md 3.3), so the air
      // outside equals the air between title and rail. Desktop: one centred
      // block with equal padding above and below.
      className="bg-ice-fade flex min-h-[calc(100svh-var(--header-h))] flex-col justify-evenly gap-[var(--hero-gap)] overflow-x-clip py-[var(--hero-gap)] desk:justify-center desk:gap-0 desk:py-[clamp(1.75rem,4svh,3.5rem)]"
    >
      <div className="container-page">
        {/* Phones: max 11.5em always breaks "Todo comienza con una / idea."
            (10.52em / 12.86em measured), the same two lines on every phone.
            Desktop: one line. */}
        <h2
          id="process-title"
          data-reveal=""
          className="mx-auto max-w-[11.5em] text-center text-section font-semibold text-ink-900 desk:max-w-none"
        >
          Todo comienza con una <span className="text-brand-500">idea</span>.
        </h2>
      </div>
      <ProcessCarousel>
        {PROCESS.map((step, i) => (
          <li
            key={step.n}
            // Height = what the screen has left after the header, the title,
            // the arrows and the air, between 20rem and a cap: the whole
            // section fits one screen from the iPhone SE up. Desktop cards are
            // a size up (Ian, 2026-11-21): wider, taller cap, less air around.
            className="process-card h-[clamp(20rem,calc(100svh_-_var(--header-h)_-_16.5rem),34rem)] w-[min(80vw,22rem)] shrink-0 snap-start desk:h-[clamp(20rem,calc(100svh_-_var(--header-h)_-_13rem),38rem)] desk:w-[clamp(20rem,30vw,27.5rem)]"
            style={{ "--i": i } as React.CSSProperties}
          >
            <ProcessCard step={step} />
          </li>
        ))}
      </ProcessCarousel>
    </section>
  );
}
