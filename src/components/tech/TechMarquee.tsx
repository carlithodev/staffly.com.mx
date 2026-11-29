import Image from "next/image";
import type { Tech } from "@/lib/tech";
import { techRows } from "@/lib/tech";
import { PauseOffscreen } from "./PauseOffscreen";

/** Four rows of 13/13/13/12 on every screen (Ian, 2026-11-21: phones, then PC too). */
const ROWS = techRows(4);

/**
 * Seconds per lap of each row: slow, and different so rows never sync.
 * Desktop pills are bigger (longer rows), so their laps are longer, keeping
 * the drift speed the desktop rows had with 3 rows (~31–37 px/s).
 */
const SPEEDS = [
  { phone: 52, desk: 60 },
  { phone: 61, desk: 70 },
  { phone: 56, desk: 65 },
  { phone: 64, desk: 62 },
];

/**
 * Copies of the list per row. The track slides by exactly one copy, so the
 * loop has no seam as long as the screen is no wider than (COPIES − 1)
 * copies: a desktop row of 12 pills is ~2000px, narrower than a 2560px
 * monitor, so two copies weren't enough.
 */
const COPIES = 3;

function TechPill({ tech }: { tech: Tech }) {
  return (
    // Phones: every size in em of the row's font size (--text-tech-pill), the
    // same pill as before at 15px (16px sides, 12px top/bottom, 10px gap, 28px
    // logo) that grows with tall screens. Desktop: fixed sizes.
    <li className="flex shrink-0 items-center gap-[calc(10em/15)] rounded-[calc(16em/15)] bg-surface-raised px-[calc(16em/15)] py-[calc(12em/15)] shadow-card ring-1 ring-ink-100 desk:gap-3.5 desk:rounded-[1.25rem] desk:px-5 desk:py-3.5">
      <Image src={tech.icon} alt="" className="h-[calc(28em/15)] w-[calc(28em/15)] object-contain desk:h-9 desk:w-9" />
      <span className="whitespace-nowrap font-medium tracking-[-0.005em] text-ink-800 desk:text-[1.0625rem]">
        {tech.name}
      </span>
    </li>
  );
}

/**
 * Home page 4's logo marquee: four rows of technology pills drifting in
 * alternate directions at slightly different speeds, fading out at both
 * screen edges. Pure CSS (one transform per row); a row pauses under the
 * mouse, and all of them pause off screen (PauseOffscreen) or with reduced
 * motion.
 *
 * One set of rows for every screen: only the pill sizes and the lap times
 * change on desktop. The extra copies are hidden from screen readers: they
 * get every technology once.
 */
export function TechMarquee() {
  return (
    <PauseOffscreen className="flex flex-col gap-[calc(8em/15)] text-tech-pill desk:gap-4">
      {ROWS.map((row, i) => (
        <div key={i} className="tech-row tech-fade overflow-hidden py-2">
          <div
            className="tech-track flex w-max desk:[animation-duration:var(--tech-dur-desk)]"
            data-reverse={i % 2 === 1 ? "" : undefined}
            style={
              {
                "--tech-dur": `${SPEEDS[i].phone}s`,
                "--tech-dur-desk": `${SPEEDS[i].desk}s`,
                "--tech-copies": COPIES,
              } as React.CSSProperties
            }
          >
            {Array.from({ length: COPIES }, (_, c) => (
              <ul
                key={c}
                aria-label={i === 0 && c === 0 ? "Tecnologías" : undefined}
                aria-hidden={c > 0 ? true : undefined}
                className="flex gap-3 pr-3 desk:gap-4 desk:pr-4"
              >
                {row.map((t) => (
                  <TechPill key={t.key} tech={t} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </PauseOffscreen>
  );
}
