import Image from "next/image";
import mark from "@/assets/brand/logo-mark.webp";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

type List = { name: string; items: string[] };

/**
 * Who brings what to the stage, side by side, and what's clear when it ends
 * (Ian, 2026-11-27). Three columns on desktop; stacked one under the other.
 * No boxes and no lines, only the page's background; a person (no background)
 * for the client and the Staffly "S" for us (Ian, 2026-11-27).
 */
export function TeamSplit({ you, us, clear }: { you: List; us: List; clear: List }) {
  return (
    <div className={`grid gap-y-[2.25em] desk:grid-cols-3 desk:gap-x-[3em] ${SCALE}`}>
      {[you, us].map((l, k) => (
        <div key={l.name}>
          <p className="flex h-[1.88em] items-center gap-[0.59em] text-[1.0625em] font-semibold text-ink-900">
            {k ? (
              <Image src={mark} alt="" sizes="(min-width: 64rem) 44px, 22px" className="h-[1.53em] w-auto shrink-0" />
            ) : (
              <MethodIcon icon="user" className="h-[1.65em] w-[1.65em] shrink-0 text-ink-900" />
            )}
            {l.name}
          </p>
          <ul className="mt-[1em] space-y-[0.625em]">
            {l.items.map((t) => (
              <li key={t} className="flex gap-[0.67em] text-[0.9375em] leading-[1.5] text-ink-700">
                <span aria-hidden="true" className="mt-[0.55em] h-[0.4em] w-[0.4em] shrink-0 rounded-full bg-brand-300" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div>
        <p className="flex h-[1.88em] items-center text-[1.0625em] font-semibold text-ink-900">{clear.name}</p>
        <ul className="mt-[1em] space-y-[0.625em]">
          {clear.items.map((t) => (
            <li key={t} className="flex gap-[0.67em] text-[0.9375em] leading-[1.5] text-ink-800">
              <span className="mt-[0.13em] grid h-[1.33em] w-[1.33em] shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                <MethodIcon icon="check" className="h-[0.8em] w-[0.8em]" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
