import Image from "next/image";
import writer from "@/assets/page8/writer.webp";
import { SectionLink } from "@/components/ui/SectionLink";
import { buttonClass } from "@/components/ui/Button";

type Props = { text: string; button: string; href: string };

/**
 * The bar that closes a Soluciones page (Ian, 2026-11-26): "Cuéntanos tu idea",
 * with the character of the home's form, and a button that goes to it. The
 * character stands on the bar's bottom edge.
 */
export function SolutionBand({ text, button, href }: Props) {
  return (
    <section className="mt-[var(--story-gap)] border-y border-line bg-surface">
      <div className="container-page grid justify-items-center gap-y-8 pt-[clamp(3rem,8svh,4.5rem)] text-center desk:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] desk:items-center desk:justify-items-start desk:gap-x-16 desk:pt-[clamp(2.5rem,6svh,4rem)] desk:text-left">
        <div className="desk:pb-[clamp(2.5rem,6svh,4rem)]">
          <h2 data-reveal="" className="text-section font-semibold text-ink-900">
            Cuéntanos tu <span className="text-brand-500">idea</span>
          </h2>
          <p data-reveal="" className="mx-auto mt-5 max-w-[34rem] text-story-body text-balance text-muted desk:mx-0 desk:text-pretty desk:text-lead">
            {text}
          </p>
          <SectionLink href={href} className={`${buttonClass()} mt-8`}>
            {button}
          </SectionLink>
        </div>
        <Image
          src={writer}
          alt="Personaje de Staffly tomando nota de tu idea en una libreta."
          sizes="(min-width: 64rem) 512px, 46vw"
          className="h-auto w-[min(50vw,13rem)] self-end desk:w-[clamp(13rem,30svh,16.5rem)] desk:justify-self-center"
        />
      </div>
    </section>
  );
}
