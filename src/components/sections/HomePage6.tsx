import { EfflyDemoSlot } from "@/components/effly/EfflyDemoSlot";
import { EfflyHero } from "@/components/effly/EfflyHero";
import { EfflySteps } from "@/components/effly/EfflySteps";

/**
 * The home's sixth section: E-ffly, Staffly's own AI agent, shown as a
 * product (Ian, 2026-11-24). First him, big, with his name; then how he
 * works, as a live demo: one agent that adapts to each business.
 *
 * Page 4's ice blue, rising out of page 5's white (bg-ice-fade). No
 * position/z-index on the section (see HomeRhythm).
 */
export function HomePage6() {
  return (
    <section
      data-section="/e-ffly"
      aria-labelledby="effly-title"
      className="bg-ice-fade overflow-x-clip pb-[clamp(4rem,9svh,7rem)] pt-[clamp(4rem,9svh,7rem)]"
    >
      <div className="container-page">
        <div
          data-rhythm=""
          className="grid justify-items-center gap-y-[clamp(0.75rem,2.4svh,1.75rem)] text-center desk:grid-cols-2 desk:grid-rows-[1fr_auto_auto_1fr] desk:justify-items-stretch desk:gap-x-12 desk:gap-y-6 desk:text-left"
        >
          <h2 id="effly-title" className="font-semibold desk:col-start-2 desk:row-start-2">
            <span data-reveal="" className="block text-section text-ink-900">Te presentamos a</span>
            <span data-reveal="" className="effly-name block text-effly desk:-ml-[0.11em] desk:text-effly-split">E-ffly</span>
          </h2>
          <div className="w-full desk:col-start-1 desk:row-span-4 desk:row-start-1">
            <EfflyHero />
          </div>
          <p data-reveal="" className="max-w-[30em] text-effly-lead text-balance text-muted desk:col-start-2 desk:row-start-3 desk:max-w-[26em] desk:text-pretty desk:text-lead">
            El agente de IA de Staffly. Vive dentro del sistema que hacemos para ti, aprende cómo trabaja
            tu negocio y se adapta a él por sí solo.
          </p>
        </div>

        <div data-section="/e-ffly/how-it-adapts" className="mt-[clamp(4rem,11svh,8rem)]">
          <h3 data-reveal="" className="mx-auto max-w-[11em] text-center text-section font-semibold text-ink-900 desk:max-w-none">
            Cambia el negocio. <span className="whitespace-nowrap text-brand-500">E-ffly se adapta.</span>
          </h3>
        </div>
        <div data-phase="2" className="mt-[clamp(1.5rem,4svh,2.5rem)]">
          <EfflyDemoSlot />
          <EfflySteps />
        </div>
      </div>
    </section>
  );
}
