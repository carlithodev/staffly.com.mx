import type { ModuleIcon } from "@/lib/erpCrm";

/**
 * What goes under the text of each section of /solutions/erp-crm. Different
 * from the ones of the AI page and from each other, and with no grey boxes
 * and no lines (Ian, 2026-11-26): only type, colour and icons.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";
const CAPS = "text-[0.72rem] font-semibold uppercase tracking-[0.1em]";

/** ERP and CRM, side by side (the intro). */
export function DuoColumns({ items }: { items: { name: string; what: string; items: string[] }[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-8">
      {items.map((col, i) => (
        <div key={col.name}>
          <p className={`text-[1.75rem] font-semibold leading-none tracking-[-0.03em] ${i === 0 ? "text-brand-500" : "text-ink-900"}`}>{col.name}</p>
          <p className={`mt-2 text-ink-400 ${CAPS}`}>{col.what}</p>
          <ul className="mt-4 space-y-2.5">
            {col.items.map((it) => (
              <li key={it} className={`flex gap-2.5 leading-[1.4] text-ink-700 ${SMALL}`}>
                <span className={`mt-[0.5em] h-1.5 w-1.5 shrink-0 rounded-full ${i === 0 ? "bg-brand-500" : "bg-ink-900"}`} />
                {it}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function ModuleGlyph({ icon }: { icon: ModuleIcon }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-[1.35em] w-[1.35em] shrink-0" aria-hidden="true">
      {icon === "sales" && <path d="M4 5h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h7.6a1.5 1.5 0 0 0 1.5-1.1L20.5 9H7M10 20.5h.01M17 20.5h.01" {...s} />}
      {icon === "stock" && (
        <>
          <path d="M12 3l8 4v10l-8 4-8-4V7z" {...s} />
          <path d="M4 7l8 4 8-4M12 11v10" {...s} />
        </>
      )}
      {icon === "buy" && (
        <>
          <rect x="5" y="3.5" width="14" height="17" rx="2.5" {...s} />
          <path d="M9 8h6M9 12h6M9 16h3" {...s} />
        </>
      )}
      {icon === "money" && (
        <>
          <rect x="3" y="6" width="18" height="12" rx="3" {...s} />
          <circle cx="12" cy="12" r="2.6" {...s} />
        </>
      )}
      {icon === "reports" && <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" {...s} />}
      {icon === "people" && (
        <>
          <circle cx="9" cy="8" r="3.2" {...s} />
          <path d="M3 19.5a6 6 0 0 1 12 0M16 4.8a3.2 3.2 0 0 1 0 6.2M18 13.6a6 6 0 0 1 3.5 5.9" {...s} />
        </>
      )}
    </svg>
  );
}

/** The ERP's modules, two by two (the ERP). */
export function ModuleGrid({ items }: { items: { icon: ModuleIcon; name: string; text: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-5">
      {items.map(({ icon, name, text }) => (
        <li key={name}>
          <span className={`flex items-center gap-2 font-semibold text-ink-900 ${SMALL}`}>
            <span className="text-brand-500">
              <ModuleGlyph icon={icon} />
            </span>
            {name}
          </span>
          <span className={`mt-1 block leading-[1.45] text-pretty text-muted ${SMALL}`}>{text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Technical terms, as a developer would name them, and what they mean (the ERP, second section). */
export function SpecList({ items }: { items: { term: string; text: string }[] }) {
  return (
    <dl className="space-y-4">
      {items.map(({ term, text }) => (
        <div key={term}>
          <dt className="font-mono text-[0.84rem] font-semibold text-brand-600">
            <span className="text-brand-300">{"// "}</span>
            {term}
          </dt>
          <dd className={`mt-1 leading-[1.5] text-pretty text-ink-700 ${SMALL}`}>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The way to a sale, numbered (the CRM). */
export function StageSteps({ items }: { items: { n: string; name: string; text: string }[] }) {
  return (
    <ol className="space-y-4">
      {items.map(({ n, name, text }) => (
        <li key={n} className="flex gap-4">
          <span className="w-[1.6em] shrink-0 text-[1.55rem] font-semibold leading-[1.1] tracking-[-0.03em] text-brand-500 tabular-nums">{n}</span>
          <span className="min-w-0 pt-0.5">
            <span className={`block font-semibold leading-[1.35] text-ink-900 ${SMALL}`}>{name}</span>
            <span className={`mt-0.5 block leading-[1.45] text-pretty text-muted ${SMALL}`}>{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** What the CRM does with each client: a word on the left, the detail on the right (the CRM, second section). */
export function FactRows({ items }: { items: { label: string; text: string }[] }) {
  return (
    <dl className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-4">
      {items.map(({ label, text }) => (
        <div key={label} className="contents">
          <dt className={`pt-[0.2em] text-brand-500 ${CAPS}`}>{label}</dt>
          <dd className={`leading-[1.5] text-pretty text-ink-700 ${SMALL}`}>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
