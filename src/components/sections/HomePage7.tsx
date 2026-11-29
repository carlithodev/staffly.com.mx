import Image from "next/image";
import logo from "@/assets/page7/staffly-logo.svg";
import { SocialLinks } from "@/components/about/SocialLinks";
import { TimeCard } from "@/components/about/TimeCard";
import { PauseOffscreen } from "@/components/tech/PauseOffscreen";

/**
 * The home's seventh section, "Nosotros" (Ian, 2026-11-24): the full logo,
 * big, plain and still, on the right; on the left who we are, where to find
 * us and the effective time with clients. Same ice blue as page 6, one
 * surface. No position/z-index on the section (see HomeRhythm).
 *
 * Stacked: padding = gap + space-evenly, so the air outside equals the air
 * between the blocks. HomeRhythm measures the title and the card, not the
 * grid, which is as tall as the screen.
 */
export function HomePage7() {
  return (
    <section
      data-section="/about"
      aria-labelledby="about-title"
      className="flex min-h-[calc(100svh-var(--header-h))] flex-col overflow-x-clip bg-brand-50 py-[var(--hero-gap)] desk:py-[clamp(2.5rem,7svh,5rem)]"
    >
      <div className="container-page flex flex-1 flex-col">
        <div className="grid flex-1 content-evenly justify-items-center gap-y-[var(--hero-gap)] text-center desk:grid-cols-[minmax(0,44fr)_minmax(0,56fr)] desk:grid-rows-[1fr_auto_auto_auto_auto_1fr] desk:justify-items-stretch desk:gap-x-12 desk:gap-y-0 desk:text-left">
          <h2 id="about-title" data-reveal="" className="text-section font-semibold text-ink-900 desk:col-start-1 desk:row-start-2">
            Tu operación, <span className="block text-brand-500">hecha software.</span>
          </h2>

          <Image
            src={logo}
            alt="Staffly"
            className="h-auto w-full max-w-[34rem] desk:col-start-2 desk:row-span-6 desk:row-start-1 desk:w-[92.5%] desk:max-w-none desk:self-center desk:justify-self-end"
          />

          <p data-reveal="" className="max-w-[30em] text-about-lead text-pretty text-muted desk:col-start-1 desk:row-start-3 desk:mt-5 desk:text-lead">
            Somos Staffly, una agencia de software. Escuchamos cómo trabajas y construimos el sistema que se
            adapta a ti, no al revés.
          </p>

          <SocialLinks className="desk:col-start-1 desk:row-start-4 desk:mt-7" />

          <PauseOffscreen className="w-full max-w-[34rem] desk:col-start-1 desk:row-start-5 desk:mt-8 desk:max-w-none">
            <TimeCard />
          </PauseOffscreen>
        </div>
      </div>
    </section>
  );
}
