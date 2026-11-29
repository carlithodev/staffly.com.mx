import Image from "next/image";
import writer from "@/assets/page8/writer.webp";
import { IdeaForm } from "@/components/idea/IdeaForm";

/**
 * The home's eighth section, "Cuéntanos tu idea" (Ian's sketch, 2026-11-24):
 * the character taking notes on the left, the title and the form on the
 * right. Page 2's background: white with the blue shading, out of page 7's
 * ice blue (bg-ice-out).
 *
 * The shading lives in an inner isolated, clipped box (it would spill over
 * page 7), not on the section: a section
 * has to stay without position/z-index (see HomeRhythm) and its solid
 * background would cover a -z-10 layer of its own.
 */
export function HomePage8() {
  return (
    <section data-section="/contact" aria-labelledby="idea-title" className="bg-ice-out">
      <div className="relative isolate flex min-h-[calc(100svh-var(--header-h))] flex-col justify-center overflow-x-clip py-[clamp(5rem,11svh,7rem)] desk:py-[clamp(2.5rem,7svh,5rem)]">
        <div aria-hidden="true" className="why-decor-fade pointer-events-none absolute inset-0 -z-10 overflow-clip">
          <div className="why-disc idea-disc absolute" />
          <div className="why-wash absolute" />
        </div>

        <div className="container-page">
          <div
            data-rhythm=""
            className="grid justify-items-center gap-y-[clamp(1rem,2.6svh,1.75rem)] desk:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] desk:grid-rows-[auto_1fr] desk:gap-x-14 desk:gap-y-6"
          >
            <h2 id="idea-title" data-reveal="" className="text-center text-section font-semibold text-ink-900 desk:col-start-2 desk:row-start-1">
              Cuéntanos tu <span className="text-brand-500">idea</span>
            </h2>

            <div className="relative w-[min(52vw,25svh)] landscape:w-[11.5rem] desk:col-start-1 desk:row-span-2 desk:row-start-1 desk:w-[min(100%,clamp(20rem,46svh,26.5rem))] desk:self-end desk:justify-self-start">
              <div aria-hidden="true" className="idea-floor absolute bottom-[-2.5%] left-[4%] h-[9%] w-[92%]" />
              <Image
                src={writer}
                alt="Personaje de Staffly tomando nota de tu idea en una libreta."
                sizes="(min-width: 64rem) 640px, (orientation: landscape) 184px, min(52vw, 25vh)"
                className="relative h-auto w-full"
              />
            </div>

            <div className="flex w-full max-w-[36rem] flex-col rounded-[1.75rem] bg-surface-raised p-5 shadow-idea ring-1 ring-ink-100 md:p-8 desk:col-start-2 desk:row-start-2 desk:max-w-none">
              <IdeaForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
