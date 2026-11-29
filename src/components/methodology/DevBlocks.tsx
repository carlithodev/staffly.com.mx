import Link from "next/link";
import { type GlyphKind, SolutionGlyph } from "@/components/layout/SolutionGlyph";
import type { TechKey } from "@/components/solutions/techLogos";
import { SCALE } from "./scale";
import { TechMark } from "./TechMark";

/**
 * The information blocks of /methodology/development (Ian, 2026-11-27: "una
 * estructura de información más tecnológica"): laid out the way a developer
 * sees it (a version history, an environment file, a config file, a project
 * tree, a diff) in monospace and code colours, but written for the client.
 * No boxes, no lines around anything, no numbered sections. All in em of SCALE.
 */

const MONO = "font-mono tracking-[-0.01em]";

/** The versions the system grows through, as a git log: hash, tag, what it already does. */
export function CommitLog({ commits }: { commits: { hash: string; tag: string; title: string; text: string }[] }) {
  return (
    <ol className={`relative ${SCALE}`}>
      {commits.map((c, i) => {
        const last = i === commits.length - 1;
        return (
          <li
            key={c.hash}
            className="relative grid grid-cols-[1.5em_minmax(0,1fr)] gap-x-[1em] pb-[1.6em] last:pb-0 desk:grid-cols-[1.5em_minmax(0,11em)_minmax(0,1fr)] desk:gap-x-[1.5em]"
          >
            {/* The branch: a dot per version, joined */}
            {!last && <span aria-hidden="true" className="absolute bottom-0 left-[0.69em] top-[1.1em] w-[0.12em] bg-brand-200" />}
            <span
              aria-hidden="true"
              className={`relative mt-[0.3em] h-[1.5em] w-[1.5em] rounded-full ${last ? "bg-brand-500" : "bg-white ring-[0.2em] ring-inset ring-brand-500"}`}
            />
            <p className={`${MONO} text-[0.875em] leading-[1.9]`}>
              <span className="text-ink-400">{c.hash}</span> <span className={last ? "font-semibold text-brand-600" : "text-brand-600"}>({c.tag})</span>
            </p>
            <div className="col-start-2 desk:col-start-3">
              <p className="text-[1.0625em] font-semibold leading-[1.35] text-ink-900">{c.title}</p>
              <p className="mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{c.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** The three environments, as the lines of an environment file. */
export function EnvList({ envs }: { envs: { key: string; value: string }[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}># entornos</p>
      <dl className="mt-[0.9em] space-y-[1em]">
        {envs.map((e) => (
          <div key={e.key}>
            <dt className={`${MONO} text-[0.9375em] font-semibold text-brand-600`}>
              {e.key}
              <span className="text-ink-400">=</span>
            </dt>
            <dd className="mt-[0.15em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700">{e.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Good practices, as a config file with its line numbers: key, value and what it means. */
export function PracticeFile({ file, rows }: { file: string; rows: { key: string; value: string; text: string }[] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>{file}</p>
      <ol className="mt-[1em] space-y-[1.15em]">
        {rows.map((r, i) => (
          <li key={r.key} className="grid grid-cols-[1.6em_minmax(0,1fr)] gap-x-[0.9em] desk:grid-cols-[1.6em_minmax(0,24em)_minmax(0,1fr)] desk:gap-x-[2em]">
            <span aria-hidden="true" className={`${MONO} pt-[0.15em] text-right text-[0.8125em] text-ink-300`}>
              {i + 1}
            </span>
            <p className={`${MONO} text-[0.9375em] leading-[1.5]`}>
              <span className="text-brand-600">{r.key}</span>
              <span className="text-ink-400">: </span>
              <span className="text-ok-600">{r.value}</span>
            </p>
            <p className="col-start-2 mt-[0.2em] text-[0.9375em] leading-[1.5] text-pretty text-ink-700 desk:col-start-3 desk:mt-0">
              <span aria-hidden="true" className={`${MONO} text-ink-300`}>
                {"// "}
              </span>
              {r.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Each solution's stack, as the folders of a project: its tree branch, its name and its logos. */
export function StackTree({ root, rows }: { root: string; rows: { dir: string; glyph: GlyphKind; href: string; label: string; tech: TechKey[] }[] }) {
  const names: Partial<Record<TechKey, string>> = {
    nextjs: "Next.js",
    react: "React",
    tailwind: "Tailwind CSS",
    nestjs: "NestJS",
    postgresql: "PostgreSQL",
    reactnative: "React Native",
    expo: "Expo",
    firebase: "Firebase",
    redis: "Redis",
    typescript: "TypeScript",
    laravel: "Laravel",
    tauri: "Tauri",
    fastapi: "FastAPI",
    docker: "Docker",
    python: "Python",
    claude: "Claude",
  };
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.9375em] font-semibold text-ink-900`}>{root}</p>
      <ul className="mt-[0.6em]">
        {rows.map((r, i) => (
          <li
            key={r.dir}
            className="grid grid-cols-[2em_minmax(0,1fr)] items-center gap-x-[0.5em] py-[0.55em] desk:grid-cols-[2em_minmax(0,19em)_minmax(0,1fr)_auto] desk:gap-x-[1.5em]"
          >
            <span aria-hidden="true" className={`${MONO} text-[0.9375em] text-ink-300`}>
              {i === rows.length - 1 ? "└─" : "├─"}
            </span>
            <Link href={r.href} className="group flex min-h-11 items-center gap-[0.6em]">
              <SolutionGlyph kind={r.glyph} className="h-[1.9em] w-auto shrink-0" />
              <span className={`${MONO} text-[0.9375em] font-semibold text-brand-600 group-hover:underline`}>{r.dir}/</span>
            </Link>
            <span className="col-start-2 text-[0.875em] text-ink-500 desk:col-start-auto">{r.label}</span>
            <span className="col-start-2 flex items-center gap-[0.9em] pb-[0.3em] desk:col-start-auto desk:pb-0">
              {r.tech.map((k) => (
                <TechMark key={k} k={k} name={names[k] ?? k} className="h-[1.6em] w-[1.6em]" />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Building at the end against building in parts, as a diff: what goes (−) and what comes in (+). */
export function DiffList({ file, pairs }: { file: string; pairs: [string, string][] }) {
  return (
    <div className={SCALE}>
      <p className={`${MONO} text-[0.8125em] text-ink-400`}>
        diff <span className="text-ink-500">{file}</span>
      </p>
      <div className="mt-[1em] grid gap-y-[1.4em] desk:grid-cols-2 desk:gap-x-[3em]">
        {pairs.map(([old, now]) => (
          <div key={old} className="space-y-[0.3em]">
            <p className="flex gap-[0.6em] text-[0.9375em] leading-[1.5] text-ink-400">
              <span aria-hidden="true" className={`${MONO} font-semibold text-err-600`}>
                −
              </span>
              <span className="line-through decoration-err-600/40">{old}</span>
            </p>
            <p className="flex gap-[0.6em] text-[0.9375em] font-medium leading-[1.5] text-ink-900">
              <span aria-hidden="true" className={`${MONO} font-semibold text-ok-600`}>
                +
              </span>
              {now}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
