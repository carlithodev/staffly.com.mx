"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { PhoneFrame, Photo, type PhotoTone, WindowBar } from "./sceneKit";

type Mode = "desk" | "tablet" | "phone";
const MODES: Record<Mode, { name: string; width: string }> = {
  desk: { name: "Computadora", width: "1440 px" },
  tablet: { name: "Tableta", width: "768 px" },
  phone: { name: "Celular", width: "390 px" },
};
const LINKS = ["Ramos", "Plantas", "Eventos", "Contacto"];
const ITEMS: [string, PhotoTone][] = [
  ["Ramo Lila", "warm"],
  ["Suculentas", "green"],
  ["Ramo Sol", "sand"],
  ["Orquídea", "sky"],
];

/** The same made-up flower shop, laid out for each width. */
function Shop({ mode, menu, press }: { mode: Mode; menu: boolean; press: boolean }) {
  const desk = mode === "desk";
  const phone = mode === "phone";
  const cols = desk ? "grid-cols-4" : phone ? "grid-cols-2" : "grid-cols-3";
  return (
    <div className="relative min-h-0 flex-1 overflow-hidden">
      <div className={phone ? "px-[0.9em] pt-[0.5em]" : "px-[1.3em] pt-[0.9em]"}>
        {/* Menu: links on wide screens, a button on the phone */}
        <div className="flex items-center gap-[0.5em]">
          <span className="h-[1.2em] w-[1.2em] rounded-full bg-[#ff7a8a]" />
          <span className="flex-1 text-[0.92em] font-semibold tracking-[-0.01em] text-ink-900">Amaranta</span>
          {phone ? (
            <span data-press={press ? "" : undefined} className="ap-tap grid h-[2.2em] w-[2.2em] place-items-center rounded-full bg-ink-50">
              <svg viewBox="0 0 16 16" className="h-[1em] w-[1em] text-ink-900" aria-hidden="true">
                <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          ) : (
            LINKS.slice(0, desk ? 4 : 3).map((l) => (
              <span key={l} className="text-[0.74em] text-ink-500">
                {l}
              </span>
            ))
          )}
        </div>

        {/* Front: side by side on the computer, stacked below */}
        <div className={`mt-[1em] ${desk ? "grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[1.2em]" : ""}`}>
          {!desk && <Photo tone="warm" className="aspect-[16/8] rounded-[0.8em]" />}
          <div className={desk ? "" : "mt-[0.8em]"}>
            <span className={`block font-semibold leading-[1.08] tracking-[-0.02em] text-ink-900 ${phone ? "text-[1.35em]" : "text-[1.55em]"}`}>Flores para decirlo todo</span>
            <span className="mt-[0.4em] block text-[0.8em] leading-[1.4] text-ink-500">Ramos y arreglos, a domicilio el mismo día.</span>
            <span className={`mt-[0.7em] rounded-full bg-brand-500 py-[0.45em] text-center text-[0.8em] font-semibold text-white ${phone ? "block" : "inline-block px-[1em]"}`}>
              Ver ramos
            </span>
          </div>
          {desk && <Photo tone="warm" className="aspect-[16/9] rounded-[0.8em]" />}
        </div>

        {/* Products: 4, 3 or 2 across */}
        <div className={`mt-[1.1em] grid gap-[0.7em] ${cols}`}>
          {ITEMS.map(([name, tone]) => (
            <span key={name}>
              <Photo tone={tone} className="aspect-[4/3] rounded-[0.6em]" />
              <span className="mt-[0.25em] block truncate text-[0.72em] font-medium text-ink-900">{name}</span>
            </span>
          ))}
        </div>
      </div>

      {/* The phone's menu, big enough for a finger */}
      {phone && (
        <div data-on={menu ? "" : undefined} className="ap-push absolute inset-0 bg-white px-[0.9em] pt-[0.6em]">
          <span className="flex items-center gap-[0.5em]">
            <span className="h-[1.2em] w-[1.2em] rounded-full bg-[#ff7a8a]" />
            <span className="flex-1 text-[0.92em] font-semibold tracking-[-0.01em] text-ink-900">Amaranta</span>
            <span className="grid h-[2.2em] w-[2.2em] place-items-center rounded-full bg-ink-50 text-ink-900">
              <svg viewBox="0 0 16 16" className="h-[0.9em] w-[0.9em]" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </span>
          </span>
          <ul className="mt-[0.6em]">
            {LINKS.map((l) => (
              <li key={l} className="flex h-[3em] items-center border-b border-ink-100 text-[1.05em] font-semibold text-ink-900">
                {l}
              </li>
            ))}
          </ul>
          <span className="mt-[1em] block rounded-full bg-brand-500 py-[0.6em] text-center text-[0.85em] font-semibold text-white">Pedir por WhatsApp</span>
        </div>
      )}
    </div>
  );
}

type S = { mode: Mode; menu: boolean; press: boolean };
/** First paint, no JS and reduced motion: the computer. */
const END: S = { mode: "desk", menu: false, press: false };

/**
 * "Cualquier pantalla, el mismo sitio" (/solutions/web-development, Ian
 * 2026-11-26): one site at three widths. The text stays the same size; what
 * changes is the layout: columns stack, the products go 4 → 3 → 2 across and
 * on the phone the menu folds into a button.
 *
 * React state + CSS, everything in em.
 */
export function ResponsiveSite() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS(END);
      await wait(2600);
      up({ mode: "tablet" });
      await wait(2400);
      up({ mode: "phone" });
      await wait(1500);
      up({ press: true });
      await wait(320);
      up({ press: false, menu: true });
      await wait(1800);
      up({ menu: false });
      await wait(900);
    }
  });

  const m = MODES[s.mode];

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.26))] select-none">
      <div className="text-[calc(100cqw/40)]">
        <div className="mb-[1em] flex justify-center">
          <span key={s.mode} className="ai-swap flex items-center gap-[0.6em] rounded-full bg-ink-900 px-[1.1em] py-[0.42em] text-[0.95em] font-medium text-white">
            {m.name}
            <span className="font-mono text-[0.85em] text-white/55">{m.width}</span>
          </span>
        </div>

        <div className="flex h-[28em] items-center justify-center">
          <div key={s.mode} className="ai-swap flex h-full w-full items-center justify-center">
            {s.mode === "desk" && (
              <div className="flex h-[26em] w-full flex-col overflow-hidden rounded-[1.3em] bg-surface-raised shadow-window">
                <WindowBar url="floreria-amaranta.mx" />
                <Shop mode="desk" menu={false} press={false} />
              </div>
            )}
            {s.mode === "tablet" && (
              <div className="flex h-full w-[23em] flex-col rounded-[1.7em] bg-ink-800 p-[0.75em] shadow-window">
                <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.1em] bg-surface-raised">
                  <Shop mode="tablet" menu={false} press={false} />
                </div>
              </div>
            )}
            {s.mode === "phone" && (
              <PhoneFrame className="h-full w-[14.5em]">
                <Shop mode="phone" menu={s.menu} press={s.press} />
              </PhoneFrame>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
