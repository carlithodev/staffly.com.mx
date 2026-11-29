import Image from "next/image";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { GitHubIcon } from "@/components/ui/SocialIcons";
import type { WorkCaseData } from "@/lib/work";

function IconWindows() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="h-[0.95em] w-[0.95em]" fill="currentColor">
      <path d="M0 0h7.6v7.6H0zM8.4 0H16v7.6H8.4zM0 8.4h7.6V16H0zM8.4 8.4H16V16H8.4z" />
    </svg>
  );
}

function IconArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="order-last h-[1.1em] w-[1.1em]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/**
 * One case of home page 5 (Ian's sketch, 2026-11-23): the logo where the name
 * goes, what it is, the technologies as bare icons, and its links, next to
 * its illustration.
 */
export function WorkCase({
  data,
  lift,
  children,
}: {
  data: WorkCaseData;
  /** Desktop: the illustration starts at the section title's line. */
  lift?: boolean;
  children: ReactNode;
}) {
  const { action } = data;
  const inner = (
    <>
      {action.icon === "windows" ? <IconWindows /> : <IconArrow />}
      {action.label}
    </>
  );
  const main = buttonClass("primary", "md");

  return (
    <article
      data-section={`/work/${data.key}`}
      aria-labelledby={`work-${data.key}`}
      className="grid items-center gap-[clamp(1.75rem,4.2svh,2.75rem)] desk:grid-cols-[minmax(17.1rem,27fr)_minmax(0,73fr)] desk:gap-10"
    >
      <div className="text-center desk:text-left">
        <h3 id={`work-${data.key}`}>
          <Image src={data.logo} alt={data.name} sizes="(min-width: 64rem) 320px, 200px" className={`${data.logoClass} mx-auto w-auto desk:mx-0`} />
        </h3>
        <p className="mt-[clamp(0.9rem,2.1svh,1.35rem)] mx-auto max-w-[36em] text-[clamp(0.95rem,1.85svh,1.15rem)] leading-[1.6] text-pretty text-muted desk:mx-0 desk:max-w-none desk:text-[clamp(0.95rem,1.85svh,1.0625rem)]">
          {data.text}
        </p>
        <ul
          aria-label={`Tecnologías de ${data.name}`}
          className="mt-[clamp(1rem,2.4svh,1.5rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-3 desk:justify-start desk:gap-x-[0.58rem] desk:min-[77.5rem]:gap-x-[0.85rem]"
        >
          {data.tech.map((t) => (
            <li key={t.name}>
              <Image src={t.icon} alt={t.name} className="h-[1.6rem] w-[1.6rem] object-contain" />
            </li>
          ))}
        </ul>
        <div className="mt-[clamp(1.1rem,2.6svh,1.65rem)] flex items-center justify-center gap-3 desk:justify-start">
          {action.href ? (
            <a href={action.href} target="_blank" rel="noopener noreferrer" className={main}>
              {inner}
            </a>
          ) : (
            // No link yet (href: null in lib/work.ts): same look, no action.
            <span className={`${main} cursor-default`}>{inner}</span>
          )}
          <a
            href={data.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Código de ${data.name} en GitHub`}
            className={buttonClass("ghost", "icon")}
          >
            <GitHubIcon className="h-[1.35rem] w-[1.35rem]" />
          </a>
        </div>
      </div>
      <div className={lift ? "desk:-mt-[calc(var(--text-section)*1.08+clamp(1rem,2.6svh,2rem))]" : undefined}>
        {children}
      </div>
    </article>
  );
}
