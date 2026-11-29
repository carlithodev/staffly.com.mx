"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useScene } from "@/lib/useScene";
import { Photo, type PhotoTone, WindowBar } from "./sceneKit";

type Page = "inicio" | "servicios" | "proyectos" | "contacto";
const NAV: [Page, string, string][] = [
  ["inicio", "Inicio", ""],
  ["servicios", "Servicios", "servicios"],
  ["proyectos", "Proyectos", "proyectos"],
  ["contacto", "Contacto", "contacto"],
];
const SERVICES = [
  ["Arquitectura", "Casas y locales, del plano a la obra."],
  ["Interiores", "Espacios que se usan como los vives."],
  ["Remodelación", "Lo que ya tienes, renovado."],
];
const PROJECTS: [string, PhotoTone][] = [
  ["Casa Encino", "sand"],
  ["Café Brote", "green"],
  ["Depa Roma", "sky"],
  ["Casa Olivo", "warm"],
  ["Oficina Lago", "navy"],
  ["Casa Pino", "sand"],
];

type S = { page: Page; press: Page | "photo" | "close" | null; open: boolean };
/** First paint, no JS and reduced motion: the front page. */
const END: S = { page: "inicio", press: null, open: false };

/**
 * "Cada página, con su trabajo" (/solutions/web-development, Ian 2026-11-26):
 * a made-up studio's whole site, visited page by page: the front page, what
 * they do, their work (a photo opens big) and how to reach them.
 *
 * React state + CSS, everything in em.
 */
export function SiteTour() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const go = async (page: Page, hold: number) => {
      up({ press: page });
      await wait(320);
      up({ press: null, page });
      await wait(hold);
    };
    await wait(1600);
    for (;;) {
      setS(END);
      await wait(2000);
      await go("servicios", 2200);
      await go("proyectos", 1300);
      up({ press: "photo" });
      await wait(320);
      up({ press: null, open: true });
      await wait(1900);
      up({ open: false });
      await wait(700);
      await go("contacto", 2600);
      await go("inicio", 400);
    }
  });

  const path = NAV.find(([p]) => p === s.page)?.[2] ?? "";

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="relative flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url={`estudionogal.mx/${path}`} />

        {/* The site's own menu */}
        <div className="flex items-center gap-[0.6em] px-[1.4em] pt-[1em]">
          <span className="grid h-[1.6em] w-[1.6em] place-items-center rounded-[0.45em] bg-ink-900 text-[0.8em] font-bold text-white">N</span>
          <span className="flex-1 text-[0.95em] font-semibold tracking-[-0.01em] text-ink-900">Estudio Nogal</span>
          {NAV.map(([p, label]) => (
            <span
              key={p}
              data-press={s.press === p ? "" : undefined}
              className={`ap-tap rounded-full px-[0.65em] py-[0.2em] text-[0.78em] font-medium transition-colors duration-300 ${s.page === p ? "bg-ink-900 text-white" : "text-ink-500"}`}
            >
              {label}
            </span>
          ))}
        </div>

        <div key={s.page} className="ai-swap h-[22em] px-[1.4em] pt-[1.2em]">
          {s.page === "inicio" && (
            <>
              <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-[1.3em]">
                <div>
                  <span className="block text-[1.65em] font-semibold leading-[1.08] tracking-[-0.02em] text-ink-900">Espacios hechos para vivirse</span>
                  <span className="mt-[0.5em] block text-[0.84em] leading-[1.4] text-ink-500">Arquitectura e interiores para casas y negocios.</span>
                  <span className="mt-[0.9em] inline-block rounded-full bg-brand-500 px-[1em] py-[0.4em] text-[0.82em] font-semibold text-white">Ver proyectos</span>
                </div>
                <Photo tone="sand" className="aspect-[5/4] rounded-[0.9em]" />
              </div>
              <div className="mt-[1.3em] grid grid-cols-3 gap-[0.8em]">
                {SERVICES.map(([name], i) => (
                  <span key={name} className="flex items-center gap-[0.5em] rounded-[0.7em] bg-ink-50 px-[0.6em] py-[0.55em]">
                    <span className={`h-[1.2em] w-[1.2em] shrink-0 rounded-[0.35em] ${i === 0 ? "bg-brand-500" : "bg-brand-200"}`} />
                    <span className="truncate text-[0.78em] font-medium text-ink-900">{name}</span>
                  </span>
                ))}
              </div>
            </>
          )}

          {s.page === "servicios" && (
            <>
              <span className="block text-[1.4em] font-semibold tracking-[-0.01em] text-ink-900">Servicios</span>
              <ul className="mt-[0.8em] space-y-[0.7em]">
                {SERVICES.map(([name, text], i) => (
                  <li key={name} className="ap-entry flex items-center gap-[0.9em]" style={{ animationDelay: `${i * 110}ms` }}>
                    <Photo tone={(["sand", "green", "sky"] as const)[i]} className="h-[3.6em] w-[5em] shrink-0 rounded-[0.6em]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.95em] font-semibold text-ink-900">{name}</span>
                      <span className="block truncate text-[0.8em] text-ink-500">{text}</span>
                    </span>
                    <span className="text-[0.78em] font-semibold text-brand-600">Cotizar →</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {s.page === "proyectos" && (
            <div className="relative">
              <span className="block text-[1.4em] font-semibold tracking-[-0.01em] text-ink-900">Proyectos</span>
              <div className="mt-[0.8em] grid grid-cols-3 gap-[0.7em]">
                {PROJECTS.map(([name, tone], i) => (
                  <span key={name} data-press={i === 0 && s.press === "photo" ? "" : undefined} className="ap-tap ap-entry block" style={{ animationDelay: `${i * 70}ms` }}>
                    <Photo tone={tone} className="aspect-[16/10] rounded-[0.6em]" />
                    <span className="mt-[0.25em] block truncate text-[0.72em] font-medium text-ink-700">{name}</span>
                  </span>
                ))}
              </div>
              {/* The photo, big */}
              <div data-on={s.open ? "" : undefined} className="ap-push absolute inset-x-0 top-[-0.4em] rounded-[1em] bg-ink-900 p-[0.6em] shadow-window">
                <Photo tone="sand" className="aspect-[16/7] rounded-[0.6em]" />
                <span className="flex items-center px-[0.3em] pt-[0.5em] text-white">
                  <span className="flex-1 text-[0.86em] font-semibold">Casa Encino</span>
                  <span className="text-[0.74em] text-white/60">1 / 12</span>
                </span>
              </div>
            </div>
          )}

          {s.page === "contacto" && (
            <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-[1.2em]">
              {/* Where they are */}
              <div className="relative overflow-hidden rounded-[0.9em] bg-[#e8f0fb]">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <path d="M0 30h100M0 68h100M28 0v100M70 0v100M0 92L100 8" stroke="#ffffff" strokeWidth="5" fill="none" />
                  <rect x="38" y="40" width="22" height="18" rx="3" fill="#d4e8d0" />
                </svg>
                <span className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-full">
                  <svg viewBox="0 0 24 30" className="ai-tick h-[2.4em] w-auto" aria-hidden="true">
                    <path d="M12 29S2 18 2 11a10 10 0 0 1 20 0c0 7-10 18-10 18z" className="fill-brand-500" />
                    <circle cx="12" cy="11" r="4" fill="#ffffff" />
                  </svg>
                </span>
                <span className="absolute inset-x-[0.6em] bottom-[0.6em] rounded-[0.6em] bg-white px-[0.6em] py-[0.4em] text-[0.72em] leading-[1.3] text-ink-700 shadow-card">Av. Nogal 120, Centro</span>
              </div>
              <div className="space-y-[0.6em]">
                <span className="block text-[1.3em] font-semibold tracking-[-0.01em] text-ink-900">Hablemos</span>
                <span className="ap-entry flex items-center justify-center gap-[0.45em] rounded-full bg-[#25d366] py-[0.5em] text-[0.82em] font-semibold text-white">
                  <span className="h-[1.2em] w-[1.2em]">
                    <WhatsAppIcon mono className="h-full w-full" />
                  </span>
                  WhatsApp
                </span>
                {["Tu nombre", "Tu correo", "Cuéntanos tu proyecto"].map((t, i) => (
                  <span key={t} className={`ec-row block rounded-[0.5em] px-[0.6em] text-[0.76em] text-ink-400 ${i === 2 ? "h-[3.4em] pt-[0.4em]" : "h-[2.1em] leading-[2.1em]"}`}>
                    {t}
                  </span>
                ))}
                <span className="block rounded-full bg-brand-500 py-[0.45em] text-center text-[0.82em] font-semibold text-white">Enviar</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
