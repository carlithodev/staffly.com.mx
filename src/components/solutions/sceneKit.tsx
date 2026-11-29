import type { ReactNode } from "react";
import { OutlookIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { AutomationIcon } from "@/lib/aiAgents";

/** Small UI pieces shared by the scenes of the Soluciones pages, all in em. */

export function SystemIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect width="24" height="24" rx="7" className="fill-brand-500" />
      <rect x="5.5" y="6" width="13" height="12" rx="2.6" className="fill-white" />
      <path d="M5.5 10h13M10 10v8" className="stroke-brand-500" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="12" className="fill-ink-700" />
      <circle cx="12" cy="12" r="8.4" className="fill-white" />
      <path d="M12 7.4V12l3 2" className="stroke-brand-500" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

function TasksIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect width="24" height="24" rx="7" className="fill-brand-100" />
      <path d="M6 8.4l1.5 1.5 2.6-3M6 15.4l1.5 1.5 2.6-3" className="stroke-brand-500" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M13 8.6h5M13 15.6h5" className="stroke-ink-700" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function UiIcon({ icon }: { icon: AutomationIcon | "tasks" }) {
  if (icon === "whatsapp") return <WhatsAppIcon className="h-full w-full" />;
  if (icon === "mail") return <OutlookIcon className="h-full w-full" />;
  if (icon === "clock") return <ClockIcon />;
  if (icon === "tasks") return <TasksIcon />;
  return <SystemIcon />;
}

export function Tick({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" aria-hidden="true">
      <path d="M2.5 6.4l2.4 2.4 4.6-5.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Cog({ cx, cy, r, teeth, className, spin }: { cx: number; cy: number; r: number; teeth: number; className: string; spin: string }) {
  return (
    <g className={`ai-gear ${spin} ${className}`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      {Array.from({ length: teeth }, (_, i) => (
        <rect
          key={i}
          x={cx - r * 0.2}
          y={cy - r * 1.32}
          width={r * 0.4}
          height={r * 0.6}
          rx={r * 0.13}
          transform={`rotate(${(i * 360) / teeth} ${cx} ${cy})`}
        />
      ))}
      <circle cx={cx} cy={cy} r={r} />
      <circle cx={cx} cy={cy} r={r * 0.4} className="fill-surface-raised" />
    </g>
  );
}

/** The automations' engine: no bot, two gears that turn while it works. */
export function Engine({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" data-on={on ? "" : undefined} aria-hidden="true">
      <Cog cx={42} cy={58} r={25} teeth={9} className="fill-brand-500" spin="ai-gear-a" />
      <Cog cx={77} cy={26} r={14} teeth={7} className="fill-brand-200" spin="ai-gear-b" />
    </svg>
  );
}

/** Title bar of a web window. */
export function WindowBar({ url, end }: { url: string; end?: ReactNode }) {
  return (
    <div className="flex h-[3em] shrink-0 items-center gap-[0.55em] border-b border-ink-100 bg-ink-50 px-[1.1em]">
      <span className="h-[0.9em] w-[0.9em] rounded-full bg-mac-red" />
      <span className="h-[0.9em] w-[0.9em] rounded-full bg-mac-yellow" />
      <span className="h-[0.9em] w-[0.9em] rounded-full bg-mac-green" />
      <span className="mx-auto rounded-[0.5em] bg-ink-100/80 px-[2.4em] py-[0.3em] text-[0.95em] text-ink-500">{url}</span>
      <span className="w-[3.8em]">{end}</span>
    </div>
  );
}

/** A phone: navy body, notch (or a camera dot on Android) and a white screen for its children. All in em. */
export function PhoneFrame({ children, className = "", lit = false, android = false }: { children: ReactNode; className?: string; lit?: boolean; android?: boolean }) {
  return (
    <div data-on={lit ? "" : undefined} className={`ap-phone relative bg-ink-800 p-[0.55em] shadow-window ${android ? "rounded-[1.7em]" : "rounded-[2.4em]"} ${className}`}>
      <div className={`relative flex h-full flex-col overflow-hidden bg-surface-raised ${android ? "rounded-[1.25em]" : "rounded-[1.9em]"}`}>
        {android ? (
          <span className="mx-auto mt-[0.55em] h-[0.65em] w-[0.65em] shrink-0 rounded-full bg-ink-800" />
        ) : (
          <span className="mx-auto mt-[0.55em] h-[0.55em] w-[4.2em] shrink-0 rounded-full bg-ink-800" />
        )}
        {children}
      </div>
    </div>
  );
}

/** A desktop window (Windows style): title and the three buttons. */
export function DesktopBar({ title }: { title: string }) {
  return (
    <div className="flex h-[2.8em] shrink-0 items-center gap-[0.6em] border-b border-ink-100 bg-ink-50 pl-[1em]">
      <span className="h-[1.1em] w-[1.1em] rounded-[0.3em] bg-brand-500" />
      <span className="flex-1 truncate text-[0.95em] font-medium text-ink-700">{title}</span>
      {["M3 7h6", "M3 3h6v6H3z", "M3 3l6 6M9 3L3 9"].map((d) => (
        <span key={d} className="grid h-full w-[3em] place-items-center text-ink-500">
          <svg viewBox="0 0 12 12" className="h-[0.8em] w-[0.8em]" aria-hidden="true">
            <path d={d} stroke="currentColor" strokeWidth="1.3" fill="none" />
          </svg>
        </span>
      ))}
    </div>
  );
}

const PHOTO = {
  warm: ["#ffe2c2", "#ffb877", "#ff9a52"],
  sky: ["#dcebff", "#8fb2ea", "#ffffff"],
  green: ["#dcf5e6", "#7fd3a0", "#ffd36b"],
  sand: ["#f1e6da", "#c9a483", "#ffffff"],
  navy: ["#2a3a6b", "#4f6bb0", "#ffd36b"],
} as const;
export type PhotoTone = keyof typeof PHOTO;

/** A photo on a made-up website: a soft block with hills and a sun. Fills its box. */
export function Photo({ tone = "sky", className = "" }: { tone?: PhotoTone; className?: string }) {
  const [bg, hill, sun] = PHOTO[tone];
  return (
    <span className={`block overflow-hidden ${className}`} style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 100 70" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        <circle cx="72" cy="22" r="8" fill={sun} />
        <path d="M0 58L30 34L50 50L66 40L100 62V70H0z" fill={hill} />
      </svg>
    </span>
  );
}
