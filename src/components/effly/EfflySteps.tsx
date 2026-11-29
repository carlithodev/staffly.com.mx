import Image from "next/image";
import { STEPS } from "@/lib/effly";

/**
 * How E-ffly works, in three steps. Plain server markup: the demo says which
 * step it's on through `data-phase` on their common wrapper (HomePage6) and
 * the CSS lights that card up.
 */
export function EfflySteps() {
  return (
    <ol data-rhythm="" className="mt-[clamp(2rem,5svh,3.5rem)] grid auto-rows-fr gap-3 desk:grid-cols-3 desk:gap-5">
      {STEPS.map((step) => (
        <li
          key={step.title}
          className="effly-step flex items-center gap-4 rounded-[1.25rem] bg-white px-4 py-3 desk:px-5 desk:py-4"
        >
          <Image src={step.image} alt="" sizes="(min-width: 64rem) 110px, 64px" className="h-14 w-16 shrink-0 object-contain desk:h-16 desk:w-[4.5rem]" />
          <span>
            <span className="effly-step-title block text-[1rem] font-semibold tracking-[-0.01em]">{step.title}</span>
            <span className="mt-0.5 block text-[0.9rem] leading-snug text-muted">{step.text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
