/**
 * What goes under the text of each section of /solutions/web-development.
 * Each one its own arrangement, none like the other Soluciones pages, and no
 * grey boxes or lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
const TINY = "text-[length:calc(var(--text-story-body)*0.8)] desk:text-[0.8rem]";

/** One night of a site at work, by the clock (intro). */
export function DayHours({ items }: { items: { time: string; text: string }[] }) {
  return (
    <ol className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-[calc(var(--text-story-body)*1.1)] gap-y-2.5 leading-[1.4] desk:gap-x-5 ${SMALL}`}>
      {items.map(({ time, text }, i) => {
        const last = i === items.length - 1;
        return (
          <li key={time} className="contents">
            <span className={`font-mono tabular-nums ${last ? "text-brand-600" : "text-ink-400"} ${TINY} self-baseline`}>{time}</span>
            <span className={`self-baseline ${last ? "font-semibold text-brand-600" : "text-ink-900"}`}>{text}</span>
          </li>
        );
      })}
    </ol>
  );
}

/** The pages of a site, as the tree of its addresses (a whole site). */
export function SiteTree({ domain, items }: { domain: string; items: { path: string; text: string }[] }) {
  return (
    <div className={`leading-[1.4] ${SMALL}`}>
      <p className="flex items-center gap-2 font-semibold text-ink-900">
        <svg viewBox="0 0 20 20" className="h-[1.05em] w-[1.05em] text-brand-500" aria-hidden="true">
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.8" fill="none" />
          <path d="M2 10h16M10 2c2.6 2.4 2.6 13.6 0 16M10 2c-2.6 2.4-2.6 13.6 0 16" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
        {domain}
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map(({ path, text }, i) => (
          <li key={path} className="flex items-baseline gap-2.5">
            <span aria-hidden="true" className="font-mono text-ink-300">
              {i === items.length - 1 ? "└" : "├"}
            </span>
            <span className="w-[6.6em] shrink-0 font-mono text-brand-600">{path}</span>
            <span className="text-pretty text-muted">{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BrandToken({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 32 32" className="h-[2.1em] w-[2.1em]" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#ffb547" />
        <path d="M10 22c0-7 5-12 13-12.5 0 8-5 13-12 13" fill="#ffffff" />
      </svg>
    );
  if (i === 1)
    return (
      <span aria-hidden="true" className="flex h-[2.1em] items-center">
        {["#0f74fd", "#1d2a55", "#ffb547", "#ff7a8a"].map((c, k) => (
          <span key={c} className={`h-[1.5em] w-[1.5em] rounded-full ring-2 ring-background ${k ? "-ml-[0.55em]" : ""}`} style={{ backgroundColor: c }} />
        ))}
      </span>
    );
  if (i === 2)
    return (
      <span aria-hidden="true" className="flex h-[2.1em] items-center text-[1.55em] font-bold leading-none tracking-[-0.04em] text-ink-900">
        Aa
      </span>
    );
  return (
    <svg viewBox="0 0 32 32" className="h-[2.1em] w-[2.1em]" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#ffe2c2" />
      <circle cx="22" cy="11" r="3.2" fill="#ff9a52" />
      <path d="M0 21l9-8 6 5 5-4 12 9a9 9 0 0 1-9 9H9a9 9 0 0 1-9-9z" fill="#ffb877" />
    </svg>
  );
}

/** What your brand brings, each with a sample of itself (with your brand). */
export function BrandKit({ items }: { items: string[] }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-4 desk:gap-x-8 ${SMALL}`}>
      {items.map((name, i) => (
        <li key={name} className="flex items-center gap-3 font-medium text-ink-900">
          <span className="flex w-[3.4em] shrink-0 justify-center">
            <BrandToken i={i} />
          </span>
          {name}
        </li>
      ))}
    </ul>
  );
}

/** What a landing page is for, as the tags of a campaign (landing pages). */
export function HashTags({ items }: { items: string[] }) {
  const tag = (t: string) => t.split(" ").map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("");
  return (
    <p className="flex flex-wrap gap-x-[0.7em] gap-y-1.5 text-[length:calc(var(--text-story-body)*1.05)] font-semibold leading-[1.4] tracking-[-0.01em] text-ink-900 desk:text-[1.06rem]">
      {items.map((t) => (
        <span key={t} className="whitespace-nowrap">
          <span className="text-brand-400">#</span>
          {tag(t)}
        </span>
      ))}
    </p>
  );
}

/** The parts of a landing page, lettered as in the illustration (made to be written to). */
export function Anatomy({ items }: { items: { letter: string; name: string; text: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-4 desk:gap-x-8">
      {items.map(({ letter, name, text }) => (
        <div key={letter} className="flex gap-3">
          <span aria-hidden="true" className={`grid h-[1.75em] w-[1.75em] shrink-0 place-items-center rounded-full bg-ink-900 font-bold text-white ${TINY}`}>
            {letter}
          </span>
          <div>
            <dt className={`font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{name}</dt>
            <dd className={`mt-0.5 leading-[1.4] text-pretty text-muted ${TINY}`}>{text}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

function DeviceOutline({ device }: { device: "phone" | "tablet" | "laptop" }) {
  const common = { stroke: "currentColor", strokeWidth: 2.2, fill: "none", strokeLinejoin: "round" as const };
  if (device === "phone")
    return (
      <svg viewBox="0 0 24 44" className="h-[2.75em] w-auto" aria-hidden="true">
        <rect x="1.5" y="1.5" width="21" height="41" rx="5" {...common} />
        <path d="M9 6h6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  if (device === "tablet")
    return (
      <svg viewBox="0 0 40 52" className="h-[3.25em] w-auto" aria-hidden="true">
        <rect x="1.5" y="1.5" width="37" height="49" rx="6" {...common} />
        <circle cx="20" cy="45" r="1.6" fill="currentColor" />
      </svg>
    );
  return (
    <svg viewBox="0 0 76 48" className="h-[3em] w-auto" aria-hidden="true">
      <rect x="9" y="1.5" width="58" height="38" rx="4" {...common} />
      <path d="M1.5 44.5h73" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** The same site at three widths, each device drawn to scale (any screen). */
export function Breakpoints({ items }: { items: { device: "phone" | "tablet" | "laptop"; name: string; width: string }[] }) {
  return (
    <ul className={`flex items-end gap-x-[calc(var(--text-story-body)*1.6)] desk:gap-x-10 ${SMALL}`}>
      {items.map(({ device, name, width }, i) => (
        <li key={device} className="flex flex-col items-start">
          <span className={i === 0 ? "text-brand-500" : "text-ink-300"}>
            <DeviceOutline device={device} />
          </span>
          <span className="mt-2 font-semibold leading-[1.3] text-ink-900">{name}</span>
          <span className={`font-mono leading-[1.4] text-ink-400 ${TINY}`}>{width}</span>
        </li>
      ))}
    </ul>
  );
}

/** How one page reads in a search engine (fast and easy to find). */
export function SearchSnippet({ url, title, text, note }: { url: string; title: string; text: string; note: string }) {
  return (
    <div>
      <p className={`flex items-center gap-2 text-ink-500 ${TINY}`}>
        <span aria-hidden="true" className="h-[1.3em] w-[1.3em] shrink-0 rounded-full bg-[#ffb547]" />
        {url}
      </p>
      <p className="mt-1 text-[length:calc(var(--text-story-body)*1.06)] font-medium leading-[1.3] text-pretty text-brand-600 desk:text-[1.1rem]">{title}</p>
      <p className={`mt-1 leading-[1.45] text-pretty text-muted ${SMALL}`}>{text}</p>
      <p className={`mt-3 flex items-center gap-1.5 font-medium text-ink-900 ${TINY}`}>
        <svg viewBox="0 0 14 14" className="h-[1em] w-[1em] text-brand-500" aria-hidden="true">
          <path d="M12 7H2M6 3L2 7l4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="rotate(90 7 7)" />
        </svg>
        {note}
      </p>
    </div>
  );
}
