"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { WindowBar } from "./sceneKit";
import { Avatar, PlatIcon } from "./platformKit";

const EMAIL = "carlos@cliente.com";
const ROLES = ["Lector", "Editor"] as const;
const TEAM: { ch: string; name: string; role: string; color: string }[] = [
  { ch: "A", name: "Ana", role: "Admin", color: "#1d2a55" },
  { ch: "L", name: "Luis", role: "Editor", color: "#0f74fd" },
  { ch: "M", name: "Marta", role: "Lector", color: "#8fb2ea" },
];
/** What the new member sees: the menu, with what his role can't open locked. */
const MENU: { name: string; icon: "home" | "list" | "chart" | "users" | "card"; locked?: boolean }[] = [
  { name: "Inicio", icon: "home" },
  { name: "Registros", icon: "list" },
  { name: "Reportes", icon: "chart" },
  { name: "Usuarios", icon: "users", locked: true },
  { name: "Pagos", icon: "card", locked: true },
];

type Press = "role" | "invite" | "pay" | null;
type S = { typed: number; role: 0 | 1; invited: boolean; active: boolean; denied: boolean; press: Press };
/** First paint, no JS and reduced motion: Carlos in, and stopped at what isn't his. */
const END: S = { typed: EMAIL.length, role: 1, invited: true, active: true, denied: true, press: null };

/**
 * "Cada quien, con su acceso" (/solutions/saas-platforms, Ian 2026-11-26): a
 * client's admin invites someone to the team with a role; once in, his menu
 * only opens what his role allows, and when he tries the rest, the server says
 * no (403), not just the screen.
 *
 * Generic: a platform, a client, its people. React state + CSS, all in em.
 */
export function TeamRoles() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({ typed: 0, role: 0, invited: false, active: false, denied: false, press: null });
      await wait(900);
      for (let i = 1; i <= EMAIL.length; i++) {
        up({ typed: i });
        await wait(50);
      }
      await wait(400);
      up({ press: "role" });
      await wait(320);
      up({ press: null, role: 1 });
      await wait(700);
      up({ press: "invite" });
      await wait(320);
      up({ press: null, invited: true });
      await wait(1500);
      up({ active: true });
      await wait(1500);
      up({ press: "pay" });
      await wait(320);
      up({ press: null, denied: true });
      await wait(3800);
    }
  });

  const typing = !s.invited && s.typed < EMAIL.length;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="tuplataforma.com/equipo" />

        <div className="grid h-[17.5em] grid-cols-[minmax(0,22fr)_minmax(0,15fr)] gap-[1.2em] px-[1.3em] pt-[1em]">
          {/* The client's team */}
          <div className="min-w-0">
            <span className="block text-[1.1em] font-semibold tracking-[-0.01em] text-ink-900">Equipo</span>

            <span className="mt-[0.6em] flex gap-[0.4em]">
              <span data-on={typing ? "" : undefined} className="ec-row flex h-[2.1em] min-w-0 flex-1 items-center rounded-[0.55em] px-[0.6em]">
                <span className="truncate text-[0.76em] text-ink-900">{s.invited ? <span className="text-ink-400">Correo de la persona</span> : EMAIL.slice(0, s.typed)}</span>
              </span>
              <span
                data-press={s.press === "role" ? "" : undefined}
                className="ap-tap flex h-[2.1em] items-center gap-[0.3em] rounded-[0.55em] bg-ink-50 px-[0.6em] text-[0.74em] font-medium text-ink-700"
              >
                <span key={s.role} className="ai-swap">
                  {ROLES[s.role]}
                </span>
                <svg viewBox="0 0 10 10" className="h-[0.7em] w-[0.7em]" aria-hidden="true">
                  <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              <span
                data-press={s.press === "invite" ? "" : undefined}
                className="ap-tap grid h-[2.1em] place-items-center rounded-full bg-brand-500 px-[0.9em] text-[0.74em] font-semibold text-white"
              >
                Invitar
              </span>
            </span>

            <ul className="mt-[0.8em] space-y-[0.35em]">
              {TEAM.map((m) => (
                <li key={m.name} className="flex items-center gap-[0.55em] rounded-[0.55em] px-[0.4em] py-[0.3em]">
                  <Avatar ch={m.ch} color={m.color} className="h-[1.9em] w-[1.9em] text-[0.74em]" />
                  <span className="flex-1 text-[0.8em] font-medium text-ink-900">{m.name}</span>
                  <span className="text-[0.72em] text-ink-500">{m.role}</span>
                </li>
              ))}
              {s.invited && (
                <li data-on={s.active ? undefined : ""} className="ec-row ap-entry flex items-center gap-[0.55em] rounded-[0.55em] px-[0.4em] py-[0.3em]">
                  <Avatar ch="C" color="#24b36b" className="h-[1.9em] w-[1.9em] text-[0.74em]" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.8em] font-medium text-ink-900">Carlos</span>
                    <span key={String(s.active)} className="ai-swap block truncate text-[0.64em] text-ink-500">
                      {s.active ? "Activo · entró hoy" : "Invitación enviada por correo"}
                    </span>
                  </span>
                  <span className="text-[0.72em] text-ink-500">Editor</span>
                </li>
              )}
            </ul>
          </div>

          {/* What Carlos sees */}
          <div className="min-w-0">
            <span className="block text-[0.72em] font-medium text-ink-400">Así lo ve Carlos</span>
            <div data-on={s.active ? "" : undefined} className="ap-phone relative mt-[0.4em] overflow-hidden rounded-[0.9em] bg-white px-[0.6em] py-[0.6em] shadow-card">
              <ul className={`space-y-[0.2em] transition-opacity duration-300 ${s.active ? "opacity-100" : "opacity-40"}`}>
                {MENU.map((m) => (
                  <li
                    key={m.name}
                    data-press={m.name === "Pagos" && s.press === "pay" ? "" : undefined}
                    className={`ap-tap flex items-center gap-[0.5em] rounded-[0.5em] px-[0.45em] py-[0.38em] text-[0.76em] ${m.locked ? "text-ink-300" : "text-ink-700"} ${m.name === "Registros" ? "bg-brand-50 font-medium text-brand-600" : ""}`}
                  >
                    <PlatIcon icon={m.icon} className="h-[1.15em] w-[1.15em] shrink-0" />
                    <span className="flex-1">{m.name}</span>
                    {m.locked && <PlatIcon icon="lock" className="h-[1em] w-[1em] shrink-0" />}
                  </li>
                ))}
              </ul>
            </div>

            {/* The server says no */}
            <div data-on={s.denied ? "" : undefined} className="ap-push mt-[0.7em] rounded-[0.8em] bg-white p-[0.6em] shadow-window">
              <span className="flex items-center gap-[0.4em] text-[0.74em] font-semibold text-ink-900">
                <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full bg-[#ffe9ec] text-[#e2566a]">
                  <PlatIcon icon="lock" className="h-[0.95em] w-[0.95em]" />
                </span>
                Sin acceso a Pagos
              </span>
              <span className="mt-[0.3em] block font-mono text-[0.62em] text-ink-500">GET /pagos → 403</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
