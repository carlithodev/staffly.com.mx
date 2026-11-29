import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import type { Act, HopIcon, Rig } from "@/lib/methodInfrastructure";
import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";
import { TechMark } from "./TechMark";

/**
 * The information blocks of /methodology/infrastructure (Ian, 2026-11-27:
 * technical, technological and to sell, arranged unlike the other pages):
 * a click's route, the container's file, the steps of growth, the crontab
 * and the firewall's doors. No boxes, no numbered sections. All in em of
 * SCALE.
 */

const MONO = "font-mono tracking-[-0.01em]";
type Logo = { key: TechKey; name: string };

/** What a request goes through, hop by hop: across on desktop, down on phones. */
export function RoutePath({ command, hops }: { command: string; hops: { icon: HopIcon; host: string; name: string; text: string; logos?: Logo[] }[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>$ {command}</p>
      <ol className="mt-[1.5em] space-y-[1.6em] desk:grid desk:grid-cols-6 desk:gap-x-[1.75em] desk:space-y-0">
        {hops.map((h, i) => (
          <li key={h.host} className="relative grid grid-cols-[2em_minmax(0,1fr)] gap-x-[1em] desk:block">
            {i < hops.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute bottom-[-1.2em] left-[0.95em] top-[2.5em] border-l-[0.12em] border-dashed border-brand-200 desk:bottom-auto desk:left-[2.75em] desk:right-[-1.25em] desk:top-[0.95em] desk:border-l-0 desk:border-t-[0.12em]"
              />
            )}
            <MethodIcon icon={h.icon} className="h-[2em] w-[2em] text-brand-500" />
            <div className="desk:mt-[0.9em]">
              <p className={`${MONO} text-[0.8125em] text-brand-600`}>{h.host}</p>
              <p className="mt-[0.1em] text-[1.0625em] font-semibold text-ink-900">{h.name}</p>
              <p className="mt-[0.25em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{h.text}</p>
              {h.logos && (
                <span className="mt-[0.7em] flex flex-wrap gap-[0.7em]">
                  {h.logos.map((l) => (
                    <TechMark key={l.key} k={l.key} name={l.name} className="h-[1.6em] w-[1.6em]" />
                  ))}
                </span>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The container's recipe, instruction by instruction, each with what it means right under it. */
export function ContainerFile({ file, lines, runsOn, clouds }: { file: string; lines: { op: string; arg: string; text: string }[]; runsOn: string; clouds: Logo[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>{file}</p>
      <ul className="mt-[1em] space-y-[0.9em]">
        {lines.map((l) => (
          <li key={l.op} className="grid grid-cols-[7.4em_minmax(0,1fr)]">
            <span className={`${MONO} text-[0.9375em] font-semibold text-brand-600`}>{l.op}</span>
            <span className={`${MONO} text-[0.9375em] text-ink-900`}>{l.arg}</span>
            <span className="col-start-2 mt-[0.1em] text-[0.9375em] leading-[1.45] text-pretty text-ink-700">{l.text}</span>
          </li>
        ))}
      </ul>
      <div className="mt-[1.8em] flex flex-wrap items-center gap-x-[1.5em] gap-y-[0.8em]">
        <span className={`${MONO} text-[0.8125em] text-ink-400`}>{runsOn}</span>
        {clouds.map((c) => (
          <TechMark key={c.key} k={c.key} name={c.name} className="h-[2em] w-[2em]" />
        ))}
      </div>
    </div>
  );
}

function RigIcon({ rig }: { rig: Rig }) {
  if (rig === "ghost")
    return (
      <span className="grid h-[1.8em] w-[1.8em] place-items-center rounded-[0.45em] border-[0.1em] border-dashed border-brand-300 text-brand-300 desk:h-[2.1em] desk:w-[2.1em]">
        <MethodIcon icon="plus" className="h-[1.1em] w-[1.1em]" />
      </span>
    );
  return <MethodIcon icon={rig} className="h-[1.8em] w-[1.8em] text-brand-500 desk:h-[2.1em] desk:w-[2.1em]" />;
}

/** Four steps of growth: the rig gets bigger at each one, and they climb like stairs on desktop. */
export function GrowthSteps({ label, steps }: { label: string; steps: { name: string; rig: Rig[]; text: string; fits: { glyph: GlyphKind; name: string; href: string }[] }[] }) {
  const climb = ["desk:mt-[4.5em]", "desk:mt-[3em]", "desk:mt-[1.5em]", "desk:mt-0"];
  return (
    <ol className={`grid grid-cols-2 gap-x-[1.5em] gap-y-[2.4em] desk:grid-cols-4 desk:items-start desk:gap-x-[2.5em] ${SCALE}`}>
      {steps.map((s, i) => (
        <li key={s.name} className={climb[i]}>
          <span aria-hidden="true" className="flex h-[1.8em] items-end gap-[0.25em] desk:h-[2.1em] desk:gap-[0.3em]">
            {s.rig.map((r, k) => (
              <RigIcon key={k} rig={r} />
            ))}
          </span>
          <p className="mt-[0.9em] text-[1.0625em] font-semibold leading-[1.3] text-ink-900">{s.name}</p>
          <p className="mt-[0.25em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{s.text}</p>
          <p className={`${MONO} mt-[0.9em] text-[0.75em] text-ink-400`}>{label}</p>
          <ul className="mt-[0.2em]">
            {s.fits.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="group flex min-h-11 items-center gap-[0.55em]">
                  <SolutionGlyph kind={f.glyph} className="h-[1.7em] w-auto shrink-0" />
                  <span className="text-[0.875em] font-semibold leading-[1.25] text-ink-900 group-hover:text-brand-600">{f.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

/** The jobs as a crontab: its five fields under their names, the script, and what it does. */
export function CronTab({ fields, jobs }: { fields: string[]; jobs: { cron: string[]; task: string; when: string; text: string }[] }) {
  const cols = "grid grid-cols-[repeat(5,2.5em)_minmax(0,1fr)] items-baseline desk:grid-cols-[repeat(5,2.9em)_9.5em_minmax(0,1fr)]";
  return (
    <div className={`${MONO} ${SCALE}`}>
      <div aria-hidden="true" className={`${cols} text-ink-400`}>
        {[...fields, "tarea"].map((f) => (
          <span key={f} className="text-[0.75em]">
            {f}
          </span>
        ))}
      </div>
      <ul className="mt-[0.8em] space-y-[1.15em]">
        {jobs.map((j) => (
          <li key={j.task} className={cols}>
            {j.cron.map((c, i) => (
              <span key={i} className={`text-[0.9375em] ${c === "*" ? "text-ink-300" : "font-semibold text-brand-600"}`}>
                {c}
              </span>
            ))}
            <span className="text-[0.9375em] text-ink-900">{j.task}.sh</span>
            <p className="col-span-6 mt-[0.25em] font-sans text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:col-span-1 desk:mt-0">
              <span className="font-semibold text-ink-900">{j.when}.</span> {j.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const ACT: Record<Act, { port: string; label: string }> = {
  allow: { port: "text-ok-600", label: "text-ok-600" },
  redirect: { port: "text-brand-500", label: "text-brand-600" },
  deny: { port: "text-ink-300", label: "text-err-600" },
};

/** The firewall as doors: each port big, open or shut, who may come in and why. */
export function PortDoors({ name, from, rules }: { name: string; from: string; rules: { port: string; act: Act; label: string; from: string; text: string }[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>{name}</p>
      <ul className="mt-[1.2em] grid grid-cols-2 gap-x-[1.5em] gap-y-[2em] desk:grid-cols-3 desk:gap-x-[3em] desk:gap-y-[2.5em]">
        {rules.map((r) => (
          <li key={r.port}>
            <p className="flex items-baseline gap-[0.5em]">
              <span className={`${MONO} text-[2em] font-semibold leading-none ${ACT[r.act].port}`}>{r.port}</span>
              <span className={`${MONO} text-[0.8125em] font-semibold ${ACT[r.act].label}`}>{r.label}</span>
            </p>
            <p className="mt-[0.6em] text-[0.8125em] text-ink-500">
              {from} <span className="font-medium text-ink-900">{r.from}</span>
            </p>
            <p className="mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
