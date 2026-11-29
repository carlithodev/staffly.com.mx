"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { Avatar, PlatIcon, TENANT, type Tenant, TenantMark } from "./platformKit";

const ALL: Tenant[] = ["A", "B", "C", "D"];
/** Each client's own people and records: what only they see. */
const DATA: Record<Tenant, { people: string[]; count: number }> = {
  A: { people: ["M", "J", "R"], count: 128 },
  B: { people: ["L", "S"], count: 64 },
  C: { people: ["P", "E", "T"], count: 211 },
  D: { people: ["N"], count: 0 },
};
/** Each client's use by week, apart from the others. */
const CHART: Record<Tenant, number[]> = {
  A: [0.4, 0.55, 0.5, 0.7, 0.65, 0.9],
  B: [0.3, 0.35, 0.5, 0.45, 0.6, 0.7],
  C: [0.6, 0.7, 0.65, 0.8, 0.85, 1],
  D: [0.15, 0.2, 0.25, 0.3, 0.35, 0.45],
};
const STEPS = ["Cada cliente, en su espacio", "Llega un cliente nuevo", "Una mejora, para todos"];

type S = { step: number; active: Tenant | null; added: Record<Tenant, number>; d: 0 | 1 | 2; version: 4 | 5; deploying: boolean; log: string };
/** First paint, no JS and reduced motion: four clients, all on the new version. */
const END: S = { step: 2, active: null, added: { A: 1, B: 1, C: 1, D: 1 }, d: 2, version: 5, deploying: false, log: "deploy v2.5 · 4 de 4 clientes" };

/** One client's window: its mark, its people, its records. */
function Workspace({ t, s }: { t: Tenant; s: S }) {
  const [c, soft] = TENANT[t];
  const on = s.active === t;
  const n = DATA[t].count + s.added[t];
  return (
    <div
      data-on={on ? "" : undefined}
      className="ap-phone relative flex h-[15.5em] flex-col overflow-hidden rounded-[1em] bg-surface-raised shadow-window"
      style={{ outlineColor: on ? c : undefined }}
    >
      <div className="flex h-[2.1em] shrink-0 items-center gap-[0.35em] border-b border-ink-100 bg-ink-50 px-[0.7em]">
        {["bg-mac-red", "bg-mac-yellow", "bg-mac-green"].map((d) => (
          <span key={d} className={`h-[0.55em] w-[0.55em] rounded-full ${d}`} />
        ))}
        <span className="ml-[0.3em] min-w-0 flex-1 truncate text-[0.72em] text-ink-400">tuplataforma.com/{t.toLowerCase()}</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col px-[0.8em] pt-[0.6em]">
        <span className="flex items-center gap-[0.45em]">
          <TenantMark t={t} className="h-[1.5em] w-[1.5em] text-[0.8em]" />
          <span className="flex-1 text-[0.86em] font-semibold text-ink-900">Cliente {t}</span>
          <span className="flex -space-x-[0.35em]">
            {DATA[t].people.map((p) => (
              <Avatar key={p} ch={p} color={c} className="h-[1.45em] w-[1.45em] text-[0.62em]" />
            ))}
          </span>
        </span>
        <span className="mt-[0.55em] flex items-baseline gap-[0.3em]">
          <span key={n} className="ai-swap text-[1.35em] font-semibold tabular-nums tracking-[-0.02em] text-ink-900">
            {n}
          </span>
          <span className="text-[0.68em] text-ink-500">registros</span>
        </span>
        <span className="mt-[0.45em] block space-y-[0.35em]">
          {[0.9, 0.7, 0.8].map((w, i) => (
            <span key={i} className="flex items-center gap-[0.4em]">
              <span className="h-[0.75em] w-[0.75em] shrink-0 rounded-[0.2em]" style={{ backgroundColor: i === 0 && on ? c : soft }} />
              <span className="h-[0.45em] rounded-full bg-ink-100" style={{ width: `${w * 100}%` }} />
            </span>
          ))}
        </span>
        {/* Its own use, week by week */}
        <span className="mt-auto mb-[0.7em] flex h-[2.6em] items-end gap-[0.3em]">
          {CHART[t].map((v, i) => (
            <span key={i} className="block h-full flex-1 origin-bottom rounded-t-[0.25em]" style={{ transform: `scaleY(${v})`, backgroundColor: i === 5 ? c : soft }} />
          ))}
        </span>
      </div>
      {/* The improvement, for every client at once */}
      <span
        data-on={s.version === 5 && !s.deploying ? "" : undefined}
        className="ap-push absolute right-[1.1em] top-[7.7em] rounded-full bg-ink-900 px-[0.6em] py-[0.15em] text-[0.62em] font-semibold text-white"
      >
        Nuevo en v2.5
      </span>
    </div>
  );
}

/**
 * Intro of /solutions/saas-platforms (Ian, 2026-11-26): one platform, many
 * clients. Each client works in its own space and its data stays apart in the
 * same database; a new client signs up and gets its own space; an improvement
 * goes out once and reaches every client at the same time.
 *
 * Generic on purpose: clients are letters. React state + CSS, everything in em.
 */
export function TenantsCanvas() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1400);
    for (;;) {
      const added = { A: 0, B: 0, C: 0, D: 0 };
      setS({ step: 0, active: null, added, d: 0, version: 4, deploying: false, log: "" });
      await wait(900);
      for (const t of ["A", "B", "C", "A"] as Tenant[]) {
        added[t]++;
        up({ active: t, added: { ...added }, log: `GET /registros · cliente = ${t}` });
        await wait(1150);
      }
      up({ active: null, step: 1, d: 1, log: "POST /cuentas · cliente D" });
      await wait(1300);
      up({ d: 2, active: "D", log: "cuenta D creada · espacio propio" });
      await wait(1000);
      added.D++;
      up({ added: { ...added }, log: "GET /registros · cliente = D" });
      await wait(1200);
      up({ active: null, step: 2, deploying: true, log: "deploy v2.5 · desplegando…" });
      await wait(1600);
      up({ deploying: false, version: 5, log: "deploy v2.5 · 4 de 4 clientes" });
      await wait(3800);
    }
  });

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(48rem,calc((100svh-var(--header-h))*1.55))] select-none">
      <div className="relative text-[calc(100cqw/38)] @min-[30rem]:text-[calc(100cqw/62)]">
        {/* Where we are */}
        <div className="mb-[1.2em] flex justify-center">
          <span key={s.step} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.45em] text-[1.02em] font-medium text-white">
            <span className="font-mono text-[0.85em] tabular-nums text-white/55">0{s.step + 1}</span>
            {STEPS[s.step]}
          </span>
        </div>

        {/* The clients, each in its own space */}
        <div className="grid grid-cols-2 gap-[1em] @min-[30rem]:grid-cols-4 @min-[30rem]:gap-[1.2em]">
          {ALL.map((t) =>
            t === "D" && s.d < 2 ? (
              <div
                key="slot"
                className="grid h-[15.5em] place-items-center rounded-[1em] border-[0.14em] border-dashed border-ink-200 px-[1em] text-center text-[0.8em] text-ink-400"
              >
                {s.d === 1 ? "Creando la cuenta…" : "Tu próximo cliente"}
              </div>
            ) : (
              <div key={t} className={t === "D" && s.d === 2 ? "ap-entry" : ""}>
                <Workspace t={t} s={s} />
              </div>
            ),
          )}
        </div>

        {/* The one platform under all of them */}
        <div className="mt-[1.2em] flex items-center gap-[1em] rounded-[1.1em] bg-surface-raised px-[1.1em] py-[0.9em] shadow-window">
          <span className="grid h-[2.6em] w-[2.6em] shrink-0 place-items-center rounded-[0.8em] bg-brand-500 text-white">
            <PlatIcon icon="cloud" className="h-[1.5em] w-[1.5em]" />
          </span>
          <span className="min-w-0">
            <span className="block text-[0.92em] font-semibold text-ink-900">Tu plataforma</span>
            <span key={`${s.version}${s.deploying}`} className="ai-swap block font-mono text-[0.7em] text-ink-500">
              {s.deploying ? "v2.4 → v2.5" : `v2.${s.version}`}
            </span>
          </span>

          {/* One database, each client's rows apart */}
          <span className="ml-auto flex items-center gap-[0.5em]">
            <PlatIcon icon="db" className="h-[1.4em] w-[1.4em] shrink-0 text-ink-400" />
            <span className="flex gap-[0.25em]">
              {ALL.map((t) => {
                const shown = t !== "D" || s.d === 2;
                return (
                  <span
                    key={t}
                    className={`grid h-[1.9em] w-[1.9em] place-items-center rounded-[0.45em] text-[0.72em] font-bold transition-[transform,opacity] duration-300 ${shown ? "opacity-100" : "opacity-25"} ${s.active === t ? "scale-110" : ""}`}
                    style={{ backgroundColor: shown ? TENANT[t][s.active === t ? 0 : 1] : "#eef1f6", color: s.active === t ? "#ffffff" : TENANT[t][0] }}
                  >
                    {t}
                  </span>
                );
              })}
            </span>
          </span>
          <span key={s.log} className="ai-swap hidden w-[16em] shrink-0 truncate font-mono text-[0.72em] text-ink-500 @min-[30rem]:block">
            {s.log}
          </span>
        </div>
      </div>
    </div>
  );
}
