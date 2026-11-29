import Image from "next/image";
import { SectionLink } from "@/components/ui/SectionLink";
import thinking from "@/assets/effly-page6/thinking.webp";

/**
 * Last cell of the Soluciones and Metodología panels: E-ffly wondering, leaning
 * behind a question that goes to the form on the home. The box is only as big
 * as its text (Ian, 2026-11-24), and it sits on the same line as the titles of
 * the other cards.
 */
export function MenuCta({ question, onNavigate }: { question: string; onNavigate: () => void }) {
  return (
    <SectionLink
      href="/contact"
      onClick={onNavigate}
      className="group flex flex-col items-center self-start justify-self-center pt-3"
    >
      <span className="flex h-[7.125rem] items-end">
        {/* Drawn at 91px; the file covers it at 2x from 1.25 DPR up. */}
        <Image
          src={thinking}
          alt=""
          sizes="180px"
          loading="eager"
          className="h-[6.75rem] w-auto translate-y-2.5 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-y-1.5"
        />
      </span>
      <span className="relative flex items-center gap-1.5 whitespace-nowrap rounded-[0.8rem] bg-surface px-3 py-2.5 text-[0.95rem] font-medium leading-snug text-ink-800 ring-1 ring-inset ring-line transition-colors duration-200 group-hover:bg-brand-50 group-hover:ring-brand-200">
        {question}
        <svg
          viewBox="0 0 14 14"
          width="13"
          height="13"
          aria-hidden="true"
          className="shrink-0 text-brand-600 transition-transform duration-200 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5"
        >
          <path
            d="M2 7h10M8 3l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </SectionLink>
  );
}
