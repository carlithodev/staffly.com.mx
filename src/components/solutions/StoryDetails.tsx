import { AGENT_COMPARE, CHANNELS, type Channel, type FeatureIcon } from "@/lib/aiAgents";
import { keep } from "./keep";
import { UiIcon } from "./sceneKit";

/**
 * What goes under the text of each section of a Soluciones page. Every
 * section gets its own arrangement (Ian, 2026-11-26: they all looked alike):
 * points between hairlines, icon tiles, a comparison, a line of channels and
 * rule cards. All server, all in the page's text sizes.
 */

const SMALL = "text-[length:calc(var(--text-story-body)*0.92)] desk:text-[0.97rem]";

/** Points between hairlines, the head of each one in bold (the intro). */
export function PointList({ items }: { items: { head: string; text: string }[] }) {
  return (
    <ul className="border-b border-line">
      {items.map(({ head, text }) => (
        <li key={head} className={`border-t border-line py-4 leading-[1.55] text-pretty text-ink-700 ${SMALL}`}>
          <span className="font-semibold text-ink-900">{head}:</span> {text}
        </li>
      ))}
    </ul>
  );
}

function FeatureGlyph({ icon }: { icon: FeatureIcon }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
      {icon === "answer" && (
        <>
          <path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4.5 3.5V17.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" {...common} />
          <path d="M8 10.5h8M8 13.8h5" {...common} />
        </>
      )}
      {icon === "task" && (
        <>
          <rect x="4" y="4" width="16" height="16" rx="4" {...common} />
          <path d="M8.5 12.2l2.4 2.4 4.8-5.2" {...common} />
        </>
      )}
      {icon === "channels" && (
        <>
          <circle cx="12" cy="12" r="2.6" {...common} />
          <circle cx="5" cy="6" r="2" {...common} />
          <circle cx="19" cy="6" r="2" {...common} />
          <circle cx="12" cy="20.5" r="2" {...common} />
          <path d="M6.6 7.3l3.4 3M17.4 7.3l-3.4 3M12 14.6v3.9" {...common} />
        </>
      )}
    </svg>
  );
}

/** What it does, each with its icon, no tile (Ian, 2026-11-26) (the agent). */
export function FeatureTiles({ items }: { items: { icon: FeatureIcon; title: string; text: string }[] }) {
  return (
    <ul className="space-y-5">
      {items.map(({ icon, title, text }) => (
        <li key={title} className="flex gap-4">
          <span className="shrink-0 pt-px text-brand-500">
            <FeatureGlyph icon={icon} />
          </span>
          <span className="min-w-0">
            <span className={`block font-semibold leading-[1.35] text-ink-900 ${SMALL}`}>{title}</span>
            <span className={`mt-0.5 block leading-[1.5] text-pretty text-muted ${SMALL}`}>{keep(text)}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

const Cross = () => (
  <svg viewBox="0 0 12 12" className="mt-[0.3em] h-3 w-3 shrink-0" aria-hidden="true">
    <path d="M3 3l6 6M9 3L3 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);
const Tick = () => (
  <svg viewBox="0 0 12 12" className="mt-[0.3em] h-3 w-3 shrink-0" aria-hidden="true">
    <path d="M2.5 6.4l2.4 2.4 4.6-5.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/** A chatbot and the agent, side by side (the agent, second section). */
export function CompareTable() {
  const [bot, agent] = AGENT_COMPARE.heads;
  return (
    <div className="overflow-hidden rounded-[1.25rem] bg-surface-raised shadow-card ring-1 ring-ink-100">
      <div className="grid grid-cols-2 border-b border-line">
        <span className={`px-4 py-3 font-semibold text-ink-500 ${SMALL}`}>{bot}</span>
        <span className={`bg-brand-50 px-4 py-3 font-semibold text-brand-600 ${SMALL}`}>{agent}</span>
      </div>
      {AGENT_COMPARE.rows.map((r) => (
        <div key={r.label} className="grid grid-cols-2 border-b border-line last:border-b-0">
          <span className="col-span-2 px-4 pt-3 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-400">{r.label}</span>
          <span className={`flex gap-2 px-4 pb-3.5 pt-1.5 leading-[1.45] text-ink-500 ${SMALL}`}>
            <span className="text-ink-300">
              <Cross />
            </span>
            <span>{r.bot}</span>
          </span>
          <span className={`flex gap-2 bg-brand-50/60 px-4 pb-3.5 pt-1.5 leading-[1.45] font-medium text-ink-800 ${SMALL}`}>
            <span className="text-brand-500">
              <Tick />
            </span>
            <span>{keep(r.agent)}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Channel by channel, on one line like the engine's steps (the engine). */
export function ChannelLine({ items }: { items: { channel: Channel; text: string }[] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-6 left-[1.3rem] top-6 w-px bg-gradient-to-b from-brand-200 via-brand-200 to-transparent" />
      {items.map(({ channel, text }) => (
        <li key={channel} className="relative flex gap-4 pb-5 last:pb-0">
          <span className="relative grid h-[2.6rem] w-[2.6rem] shrink-0 place-items-center rounded-full bg-surface-raised shadow-card ring-1 ring-ink-100">
            <span className="h-6 w-6">
              <UiIcon icon={channel} />
            </span>
          </span>
          <span className="min-w-0 pt-1">
            <span className={`block font-semibold leading-[1.35] text-ink-900 ${SMALL}`}>{CHANNELS[channel]}</span>
            <span className={`mt-0.5 block leading-[1.5] text-pretty text-muted ${SMALL}`}>{text}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Rules as the engine reads them: when this happens → it does that (the engine, second section).
 * Plain, on the page's white: no box, no border, no business tags (Ian, 2026-11-26). */
export function RuleCards({ items }: { items: { when: string; then: string }[] }) {
  return (
    <ul className="space-y-5">
      {items.map(({ when, then }) => (
        <li key={when}>
          <span className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3">
            <span className="min-w-0">
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-ink-400">Cuando</span>
              <span className={`mt-0.5 block leading-[1.4] text-ink-800 ${SMALL}`}>{when}</span>
            </span>
            <svg viewBox="0 0 20 12" className="mt-6 h-3 w-5 text-brand-400" aria-hidden="true">
              <path d="M1 6h16M12.5 1.5L17 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <span className="min-w-0">
              <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-brand-500">Haz</span>
              <span className={`mt-0.5 block font-medium leading-[1.4] text-ink-900 ${SMALL}`}>{then}</span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
