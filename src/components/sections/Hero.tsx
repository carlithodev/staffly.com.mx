import { Button } from "@/components/ui/Button";
import { HeroCopy } from "@/components/sections/HeroCopy";
import { LiveDemo } from "@/components/hero/LiveDemo";

export function Hero() {
  return (
    <section className="relative overflow-x-clip">
      {/* Clip sideways only: the glows reach past the screen edges (which would
          scroll horizontally) but must fade into the next section below rather
          than stop in a hard line at the hero's bottom edge. */}
      {/* Ambient background: soft brand glows. The dot grid is site-wide
          (bg-dots in the root layout), not drawn per section. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {/* Right glow sits inside the hero, like the left one: it used to hang
            off the top-right corner and the section's overflow clip cut it into
            a hard line under the header. Now it fades out before the top edge,
            so header and hero blend across the full width. */}
        <div
          className="absolute -right-[14%] top-[12%] h-[34rem] w-[34rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(41 77 254 / 0.12), transparent 68%)",
          }}
        />
        <div
          className="absolute -left-[16%] top-[42%] h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgb(127 180 255 / 0.18), transparent 70%)",
          }}
        />
      </div>

      {/* Desktop composition, symmetric on both axes:
          - Horizontal: the title starts at the container's left edge and the
            scene's art ends at its right edge (the svg box hugs the drawing),
            the same lines the logo and the header CTA sit on.
          - Vertical: the hero fills the screen under the header and the row is
            centred in it with equal padding, so the space above the content
            matches the space below.
          Columns are 44 / 56 with a 3rem gap; the headline scales with its
          column (see --text-display-split). The live demo fills the right
          column, on the dot grid.
          Everything that isn't `desk` (phones, portrait tablets) stacks into
          one block — copy, demo, demo CTA — centred in the first screen.
          Sizes and gaps follow the screen's height as well as its width
          (--text-hero, --hero-gap), so a tall phone gets bigger elements in
          the same proportions. Padding = gap + space-evenly: leftover height
          is shared equally between the outer margins and the inner gaps. */}
      <div className="container-page flex min-h-[calc(100svh-var(--header-h))] flex-col justify-evenly gap-[var(--hero-gap)] py-[var(--hero-gap)] desk:grid desk:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] desk:content-center desk:items-center desk:justify-normal desk:gap-12 desk:py-16">
        <HeroCopy />

        {/* Stacked: as wide as the screen allows but capped by its height
            (43svh keeps the iPhone SE on one screen with the CTA), so a
            portrait tablet scales it up in proportion. A phone on its side
            (~390px tall) scrolls anyway, so there it gets a 20rem width
            instead: the height cap alone would make it a thumbnail. */}
        <div className="relative mx-auto w-full max-w-[min(100%,43svh)] landscape:max-w-[min(100%,20rem)] desk:max-w-none">
          <LiveDemo />
        </div>

        {/* Stacked layout only: on desktop the header CTA is always in view. */}
        <div className="flex justify-center desk:hidden">
          <Button href="/contact" prefetch={false}>
            Solicitar Demo
          </Button>
        </div>
      </div>
    </section>
  );
}
