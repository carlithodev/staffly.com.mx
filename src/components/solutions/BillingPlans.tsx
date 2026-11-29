"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";
import { PlatIcon } from "./platformKit";

type Plan = 0 | 1 | 2;
const PLANS: { name: string; users: string; seats: number; perks: string[] }[] = [
  { name: "Básico", users: "Hasta 3 usuarios", seats: 3, perks: ["Lo esencial", "Soporte por correo"] },
  { name: "Pro", users: "Hasta 10 usuarios", seats: 10, perks: ["Reportes", "Integraciones"] },
  { name: "Empresa", users: "Sin límite", seats: 0, perks: ["Todo lo de Pro", "Roles a la medida"] },
];
/** Charges already made: [month, plan]. */
const PAST: [string, string][] = [
  ["1 may", "Básico"],
  ["1 jun", "Básico"],
];

type Press = "pro" | "pay" | null;
type S = { plan: Plan; sheet: boolean; card: boolean; julyPaid: boolean; seats: number; press: Press };
/** First paint, no JS and reduced motion: on Pro, and July charged by itself. */
const END: S = { plan: 1, sheet: false, card: true, julyPaid: true, seats: 4, press: null };

/**
 * "Tus planes, cobrados solos" (/solutions/saas-platforms, Ian 2026-11-26): a
 * client of the platform reaches the limit of its plan, moves up to Pro and
 * pays by card; then the month turns and the platform charges it by itself.
 * No prices: they're each platform's own.
 *
 * Generic. React state + CSS, everything in em.
 */
export function BillingPlans() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ plan: 0, sheet: false, card: false, julyPaid: false, seats: 3, press: null });
      await wait(2200);
      up({ press: "pro" });
      await wait(320);
      up({ press: null, sheet: true });
      await wait(900);
      up({ card: true });
      await wait(700);
      up({ press: "pay" });
      await wait(320);
      up({ press: null, sheet: false, plan: 1 });
      await wait(1200);
      up({ seats: 4 });
      await wait(1600);
      up({ julyPaid: true });
      await wait(3800);
    }
  });

  const limit = PLANS[s.plan].seats;
  const full = limit > 0 && s.seats >= limit;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="relative flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="tuplataforma.com/cuenta/plan" />

        <div className="px-[1.3em] pb-[1.2em] pt-[1em]">
          {/* Its usage, against its plan */}
          <span className="flex items-center gap-[0.6em]">
            <PlatIcon icon="users" className="h-[1.2em] w-[1.2em] shrink-0 text-ink-500" />
            <span className="text-[0.78em] text-ink-700">
              Usuarios:{" "}
              <span key={`${s.seats}${limit}`} className="ai-swap inline-block font-semibold tabular-nums text-ink-900">
                {s.seats} de {limit || "∞"}
              </span>
            </span>
            <span className="h-[0.45em] min-w-0 flex-1 overflow-hidden rounded-full bg-ink-100">
              <span
                className={`block h-full origin-left rounded-full transition-transform duration-700 ${full ? "bg-[#e2566a]" : "bg-brand-500"}`}
                style={{ transform: `scaleX(${limit ? s.seats / limit : 0.1})` }}
              />
            </span>
            <span key={String(full)} className={`ai-swap text-[0.7em] font-medium ${full ? "text-[#e2566a]" : "text-ok-600"}`}>
              {full ? "Llegaste al límite" : "Con espacio"}
            </span>
          </span>

          {/* The plans */}
          <div className="mt-[0.9em] grid grid-cols-3 gap-[0.7em]">
            {PLANS.map((p, i) => {
              const mine = s.plan === i;
              return (
                <div key={p.name} data-on={mine ? "" : undefined} className="ec-row flex flex-col rounded-[0.9em] p-[0.75em]">
                  <span className="flex items-center">
                    <span className="flex-1 text-[0.9em] font-semibold text-ink-900">{p.name}</span>
                    {i === 1 && <span className="rounded-full bg-brand-500 px-[0.45em] py-[0.05em] text-[0.56em] font-semibold text-white">Popular</span>}
                  </span>
                  <span className="mt-[0.15em] text-[0.68em] text-ink-500">{p.users}</span>
                  <ul className="mt-[0.5em] space-y-[0.25em]">
                    {p.perks.map((k) => (
                      <li key={k} className="flex items-center gap-[0.35em] text-[0.66em] text-ink-700">
                        <Tick className="h-[1em] w-[1em] shrink-0 text-ok-600" />
                        <span className="truncate">{k}</span>
                      </li>
                    ))}
                  </ul>
                  <span
                    data-press={i === 1 && s.press === "pro" ? "" : undefined}
                    className={`ap-tap mt-[0.7em] block rounded-full py-[0.35em] text-center text-[0.7em] font-semibold ${mine ? "bg-white text-brand-600" : "bg-brand-500 text-white"}`}
                  >
                    {mine ? "Tu plan" : i < s.plan ? "Bajar" : "Subir"}
                  </span>
                </div>
              );
            })}
          </div>

          {/* The subscription, charging itself */}
          <div className="mt-[0.9em] grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-[0.9em]">
            <span className="block">
              <span className="block text-[0.7em] font-medium text-ink-500">Suscripción</span>
              <span key={s.plan} className="ai-swap mt-[0.15em] block text-[0.86em] font-semibold text-ink-900">
                {PLANS[s.plan].name} · mensual
              </span>
              <span className="mt-[0.2em] flex items-center gap-[0.35em] text-[0.68em] text-ink-500">
                <PlatIcon icon="card" className="h-[1.1em] w-[1.1em] shrink-0" />
                •••• 4242 · se renueva sola
              </span>
            </span>
            <ul className="space-y-[0.25em]">
              {s.julyPaid && (
                <li data-on="" className="ec-row ap-entry flex items-center gap-[0.45em] rounded-[0.5em] px-[0.5em] py-[0.25em] text-[0.68em]">
                  <span className="w-[3em] tabular-nums text-ink-500">1 jul</span>
                  <span className="flex-1 font-medium text-ink-900">Pro</span>
                  <span className="flex items-center gap-[0.2em] font-medium text-ok-600">
                    <Tick className="h-[1em] w-[1em]" />
                    Cobrado solo
                  </span>
                </li>
              )}
              {[...PAST].reverse().map(([m, p]) => (
                <li key={m} className="flex items-center gap-[0.45em] px-[0.5em] py-[0.25em] text-[0.68em]">
                  <span className="w-[3em] tabular-nums text-ink-500">{m}</span>
                  <span className="flex-1 text-ink-700">{p}</span>
                  <span className="text-ink-500">Pagado</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Paying the new plan */}
        <div data-on={s.sheet ? "" : undefined} className="ap-push absolute inset-x-[1.3em] bottom-[1em] rounded-[1em] bg-white p-[0.9em] shadow-window">
          <span className="flex items-center">
            <span className="flex-1 text-[0.9em] font-semibold text-ink-900">Cambiar a Pro</span>
            <span className="text-[0.7em] text-ink-500">Cobro mensual</span>
          </span>
          <span className="mt-[0.5em] flex gap-[0.5em]">
            <span data-on={s.sheet && !s.card ? "" : undefined} className="ec-row flex h-[2.1em] min-w-0 flex-1 items-center gap-[0.5em] rounded-[0.55em] px-[0.6em]">
              <PlatIcon icon="card" className="h-[1.1em] w-[1.1em] shrink-0 text-ink-400" />
              <span className="font-mono text-[0.72em] text-ink-900">{s.card ? "•••• •••• •••• 4242" : ""}</span>
            </span>
            <span
              data-press={s.press === "pay" ? "" : undefined}
              className="ap-tap grid place-items-center rounded-full bg-brand-500 px-[1em] text-[0.74em] font-semibold text-white"
            >
              Suscribirme
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
