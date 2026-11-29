import Image from "next/image";
import facesync from "@/assets/page5/facesync-logo.webp";
import { SectionLink } from "@/components/ui/SectionLink";
import type { DeviceFeature, Platform } from "@/lib/apps";

/**
 * What goes under the text of each section of /solutions/apps. Each one its
 * own arrangement, none like the AI or ERP & CRM pages, and no grey boxes or
 * lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
/** Second line under a name: scales like the paragraph on phones, so it breaks the same on all of them. */
const TINY = "text-[length:calc(var(--text-story-body)*0.8)] desk:text-[0.8rem]";
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function PlatformGlyph({ icon, className = "h-7 w-7" }: { icon: Platform; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {icon === "apple" && (
        <path
          fill="currentColor"
          d="M16.4 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.9-.9-3.1-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-.9-2.4-3.7zM14.2 6c.6-.8 1.1-1.8.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.8-1.3z"
        />
      )}
      {icon === "android" && (
        <>
          <path fill="currentColor" d="M4.5 17a7.5 7.5 0 0 1 15 0z" />
          <path d="M7.4 9.6L5.9 7.2M16.6 9.6l1.5-2.4" {...S} />
          <circle cx="9" cy="13.6" r="1" fill="#ffffff" />
          <circle cx="15" cy="13.6" r="1" fill="#ffffff" />
        </>
      )}
      {icon === "windows" && <path fill="currentColor" d="M3.5 5.5l7-1v7h-7zM11.5 4.4l9-1.3v8.4h-9zM3.5 12.5h7v7l-7-1zM11.5 12.5h9v8.4l-9-1.3z" />}
      {icon === "macos" && (
        <>
          <rect x="4" y="5" width="16" height="11" rx="2" {...S} />
          <path d="M2 19h20" {...S} />
        </>
      )}
    </svg>
  );
}

/** The four platforms, in a row (the intro). */
export function PlatformRow({ items }: { items: { icon: Platform; name: string; where: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-5">
      {items.map(({ icon, name, where }) => (
        <li key={name}>
          <span className="text-ink-900">
            <PlatformGlyph icon={icon} />
          </span>
          <span className={`mt-2 block font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{name}</span>
          <span className={`mt-0.5 block text-ink-400 ${TINY}`}>{where}</span>
        </li>
      ))}
    </ul>
  );
}

/** Technical points, each with a tick (linked to your systems). */
export function CheckList({ items }: { items: { term: string; text: string }[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map(({ term, text }) => (
        <li key={term} className={`flex gap-3 leading-[1.5] text-pretty text-ink-700 ${SMALL}`}>
          <svg viewBox="0 0 20 20" className="mt-[0.15em] h-[1.15em] w-[1.15em] shrink-0" aria-hidden="true">
            <circle cx="10" cy="10" r="10" className="fill-brand-500" />
            <path d="M5.8 10.2l2.8 2.8 5.6-6.2" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
          <span>
            <span className="font-semibold text-ink-900">{term}.</span> {text}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** What happens when the signal goes, step by step with arrows (offline). */
export function ArrowFlow({ steps }: { steps: string[] }) {
  return (
    <ol>
      {steps.map((s, i) => (
        <li key={s}>
          <span className={`block font-semibold leading-[1.35] ${i === steps.length - 1 ? "text-brand-600" : "text-ink-900"} ${SMALL}`}>{s}</span>
          {i < steps.length - 1 && (
            <svg viewBox="0 0 12 16" className="my-1.5 ml-1 h-4 w-3 text-brand-300" aria-hidden="true">
              <path d="M6 1v12M2 9.5L6 13.5 10 9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}

/** Who each kind of app is for, and what it does for them (apps for business). */
export function AudienceList({ items }: { items: { who: string; items: string[] }[] }) {
  return (
    <ul className="space-y-4">
      {items.map(({ who, items: it }) => (
        <li key={who} className={`leading-[1.5] ${SMALL}`}>
          <span className="block font-semibold text-brand-600">{who}</span>
          <span className="block text-pretty text-ink-700">{it.join(" · ")}</span>
        </li>
      ))}
    </ul>
  );
}

function FeatureGlyph({ icon }: { icon: DeviceFeature }) {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      {icon === "camera" && (
        <>
          <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.8L10 3.8h4L15.7 6h1.8A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z" {...S} />
          <circle cx="12" cy="12.4" r="3.4" {...S} />
        </>
      )}
      {icon === "signature" && <path d="M3 17c2.5-6 4-9 5.4-9 1.8 0-1 8 1 8 1.6 0 2.4-4 4-4 1.3 0 .8 3 2.2 3 .9 0 1.8-1 2.6-2M3 20.5h18" {...S} />}
      {icon === "location" && (
        <>
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" {...S} />
          <circle cx="12" cy="10" r="2.4" {...S} />
        </>
      )}
      {icon === "scan" && <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M7.5 8v8M10.5 8v8M13 8v8M16.5 8v8" {...S} />}
    </svg>
  );
}

/** What the phone itself brings, centred under an icon (from the street to the office). */
export function FeatureIcons({ items }: { items: { icon: DeviceFeature; name: string; text: string }[] }) {
  return (
    // Two columns on every phone, four once there's room. The gap scales like the text, so every
    // phone breaks the same lines (a fixed gap made "Lugar y hora…" wrap on the SE only).
    <ul className="grid grid-cols-2 gap-x-[var(--text-story-body)] gap-y-6 min-[600px]:grid-cols-4 desk:gap-x-4">
      {items.map(({ icon, name, text }) => (
        <li key={name} className="text-center">
          <span className="inline-block text-brand-500">
            <FeatureGlyph icon={icon} />
          </span>
          <span className={`mt-1.5 block font-semibold leading-[1.3] text-ink-900 ${SMALL}`}>{name}</span>
          <span className={`mt-0.5 block leading-[1.35] text-muted ${TINY}`}>{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Four facts, each led by a big word (desktop). */
export function BigWords({ items }: { items: { big: string; text: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
      {items.map(({ big, text }) => (
        <div key={big}>
          <dt className="text-[1.3rem] font-semibold leading-[1.15] tracking-[-0.02em] text-brand-500">{big}</dt>
          <dd className={`mt-1 leading-[1.45] text-pretty text-muted ${SMALL}`}>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Our own desktop app, as the example (desktop, second section). */
export function CaseMention({ name, text, href, link }: { name: string; text: string; href: string; link: string }) {
  return (
    <div>
      <Image src={facesync} alt={name} sizes="(min-width: 64rem) 300px, 180px" className="h-8 w-auto" />
      <p className={`mt-3 leading-[1.55] text-pretty text-ink-700 ${SMALL}`}>{text}</p>
      <SectionLink href={href} className={`mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-600 underline-offset-4 hover:underline ${SMALL}`}>
        {link}
        <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </SectionLink>
    </div>
  );
}
