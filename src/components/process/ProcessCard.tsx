import Image from "next/image";
import mark from "@/assets/page3/logos.png";
import type { ProcessStep } from "@/lib/process";

/**
 * One step of home page 3, Apple-card style: white, big radius, the copy on
 * top and the photo set inside the card with a nested radius (card radius
 * minus its inset), so the two curves stay parallel.
 */
export function ProcessCard({ step }: { step: ProcessStep }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] bg-surface-raised p-2 shadow-card ring-1 ring-ink-100">
      <div className="px-4 pb-4 pt-4 desk:px-5 desk:pt-5">
        <div className="flex items-center gap-2">
          <Image src={mark} alt="" sizes="16px" className="h-4 w-auto" />
          <span className="text-[0.8rem] font-semibold tabular-nums tracking-[0.04em] text-brand-500">
            {step.n}
          </span>
        </div>
        <h3 className="mt-3 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-ink-900 desk:text-[1.4rem]">
          {step.title}
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-pretty text-muted desk:text-[0.95rem]">
          {step.text}
        </p>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[1.25rem]">
        <Image
          src={step.image}
          alt={step.alt}
          fill
          // A blurred preview holds the space while the photo arrives.
          placeholder="blur"
          // The photo covers its box, cropping the sides, so it's drawn wider
          // than the card (~640px at 1440 with the larger desktop cards).
          // Asking for 62rem / 120vw gets a file that covers 2× that on
          // desktop from 1.25 DPR, and phones up to 3× (capped by the source).
          sizes="(min-width: 1024px) 62rem, 120vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
      </div>
    </article>
  );
}
