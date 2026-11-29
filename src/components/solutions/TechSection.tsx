import Image from "next/image";
import { LOGOS, type TechKey } from "./techLogos";

export type { TechKey };

type Props = {
  title: [string, string];
  text: string;
  groups: { name: string; items: { key: TechKey; name: string }[] }[];
};

/**
 * The technologies a Soluciones page is built with, as logos (Ian,
 * 2026-11-26: "qué tecnologías … en iconos"). Only ones from the site's own
 * list (lib/tech). Logos alone on the white page (Ian took the names off,
 * 2026-11-26; each logo carries its name as alt): no boxes, no lines.
 */
export function TechSection({ title, text, groups }: Props) {
  return (
    <section className="bg-background pt-[var(--story-gap)]">
      <div className="container-page">
        <div className="mx-auto max-w-[40rem] text-center">
          <h2 data-reveal="" className="text-story font-semibold text-ink-900 desk:text-story-split">
            {title[0]} <span className="block text-brand-500">{title[1]}</span>
          </h2>
          <p data-reveal="" className="mt-5 text-story-body text-pretty text-muted desk:text-[1.0625rem]">
            {text}
          </p>
        </div>
        <div className="mt-[clamp(2.25rem,5.5svh,3.5rem)] grid gap-y-9 desk:grid-cols-3 desk:gap-x-12">
          {groups.map((g) => (
            <div key={g.name}>
              <p className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-ink-400">{g.name}</p>
              <ul className="mt-5 grid grid-cols-5 gap-x-2 gap-y-4 text-[length:calc(var(--text-story-body)*0.74)] desk:text-[0.78rem]">
                {g.items.map((t) => (
                  <li key={t.key} className="flex justify-center">
                    <Image src={LOGOS[t.key]} alt={t.name} className="h-[2.9em] w-[2.9em] object-contain desk:h-9 desk:w-9" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
