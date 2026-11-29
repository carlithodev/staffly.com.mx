"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { Tick, WindowBar } from "./sceneKit";
import { PlatIcon } from "./platformKit";

type Server = { v: 4 | 5; updating?: boolean; fresh?: boolean };
type S = { bars: number[]; servers: Server[]; note: string; backup: boolean };

const N = 16;
const calm = [3, 4, 3, 4, 4, 3, 4, 5, 4, 4, 5, 4, 5, 5, 4, 5];
/** First paint, no JS and reduced motion: busy hour, three servers on the new version, backup done. */
const END: S = {
  bars: [4, 5, 5, 6, 7, 7, 8, 9, 9, 10, 9, 10, 11, 10, 11, 11],
  servers: [{ v: 5 }, { v: 5 }, { v: 5 }],
  note: "v2.5 en todos los servidores, sin cortes",
  backup: true,
};

/**
 * "Más usuarios, el mismo servicio" (/solutions/saas-platforms, Ian
 * 2026-11-26): the platform's monitor. Use goes up and servers are added by
 * themselves; a new version goes out one server at a time without switching
 * anything off; use goes down and the extra servers go away; the nightly
 * backup is done. Made-up figures of a made-up platform.
 *
 * React state + CSS (bars and servers by transform and opacity), all in em.
 */
export function ScaleOps() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    const push = (v: number) => setS((x) => ({ ...x, bars: [...x.bars.slice(1), v] }));
    await wait(1500);
    for (;;) {
      setS({ bars: calm, servers: [{ v: 4 }, { v: 4 }], note: "Todo en orden", backup: false });
      await wait(1000);
      // Use goes up: servers are added
      for (const [i, v] of [6, 7, 8, 9, 10, 11, 11, 12].entries()) {
        push(v);
        if (i === 3) setS((x) => ({ ...x, servers: [...x.servers, { v: 4, fresh: true }], note: "Más uso: se suma un servidor" }));
        if (i === 6) setS((x) => ({ ...x, servers: [...x.servers.map((k) => ({ ...k, fresh: false })), { v: 4, fresh: true }], note: "Más uso: se suma otro servidor" }));
        await wait(450);
      }
      up({ servers: s4(4), note: "Desplegando v2.5, uno por uno" });
      await wait(400);
      // A new version, one server at a time
      for (let k = 0; k < 4; k++) {
        setS((x) => ({ ...x, servers: x.servers.map((v, i) => (i === k ? { v: 4, updating: true } : { ...v, fresh: false })) }));
        push([12, 11, 12, 11][k]);
        await wait(650);
        setS((x) => ({ ...x, servers: x.servers.map((v, i) => (i === k ? { v: 5 } : v)) }));
        await wait(250);
      }
      up({ note: "v2.5 en todos los servidores, sin cortes" });
      await wait(1200);
      // Use goes down: the extra servers go away
      for (const [i, v] of [10, 9, 8, 7, 6, 5, 4, 4].entries()) {
        push(v);
        if (i === 3) setS((x) => ({ ...x, servers: x.servers.slice(0, 3), note: "Menos uso: sobra un servidor" }));
        if (i === 6) setS((x) => ({ ...x, servers: x.servers.slice(0, 2), note: "Todo en orden" }));
        await wait(450);
      }
      up({ backup: true, note: "Respaldo de la noche listo" });
      await wait(3200);
    }
  });

  const live = s.bars[N - 1];
  const users = (live * 118 + 36).toLocaleString("en-US");

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="tuplataforma.com/monitoreo" />

        <div className="px-[1.3em] pb-[1.2em] pt-[1em]">
          {/* Now */}
          <div className="grid grid-cols-3 gap-[0.7em]">
            {[
              ["Conectados ahora", users, "text-ink-900"],
              ["Respuesta", "120 ms", "text-ok-600"],
              ["Errores", "0", "text-ok-600"],
            ].map(([label, value, tone]) => (
              <span key={label} className="ec-row block rounded-[0.8em] px-[0.75em] py-[0.55em]">
                <span className="block truncate text-[0.66em] text-ink-500">{label}</span>
                <span key={value} className={`ai-swap block text-[1.2em] font-semibold tabular-nums tracking-[-0.02em] ${tone}`}>
                  {value}
                </span>
              </span>
            ))}
          </div>

          {/* Use, minute by minute */}
          <div className="mt-[0.9em] flex h-[5.5em] items-end gap-[0.3em]">
            {s.bars.map((v, i) => (
              <span
                key={i}
                className={`block h-full flex-1 origin-bottom rounded-t-[0.3em] transition-transform duration-500 ${i === N - 1 ? "bg-brand-500" : "bg-brand-200"}`}
                style={{ transform: `scaleY(${v / 13})` }}
              />
            ))}
          </div>

          {/* The servers */}
          <span className="mt-[0.9em] block text-[0.74em] font-medium text-ink-700">Servidores</span>
          <div className="mt-[0.4em] grid grid-cols-4 gap-[0.5em]">
            {[0, 1, 2, 3].map((i) => {
              const k = s.servers[i];
              if (!k)
                return (
                  <span key={`empty${i}`} className="grid h-[3.4em] place-items-center rounded-[0.7em] border-[0.12em] border-dashed border-ink-200 text-[0.62em] text-ink-300">
                    En espera
                  </span>
                );
              return (
                <span
                  key={`s${i}`}
                  data-on={k.fresh || k.updating ? "" : undefined}
                  className={`ec-row block h-[3.4em] rounded-[0.7em] px-[0.55em] py-[0.45em] ${k.fresh ? "ap-entry" : ""}`}
                >
                  <span className="flex items-center gap-[0.35em]">
                    <PlatIcon icon="server" className="h-[1.1em] w-[1.1em] shrink-0 text-ink-500" />
                    <span className="flex-1 truncate text-[0.68em] font-medium text-ink-900">Servidor {i + 1}</span>
                    <span className={`h-[0.55em] w-[0.55em] shrink-0 rounded-full ${k.updating ? "bg-[#f5a524]" : "bg-ok-600"}`} />
                  </span>
                  <span key={`${k.v}${k.updating}`} className="ai-swap mt-[0.2em] block truncate font-mono text-[0.62em] text-ink-500">
                    {k.updating ? "actualizando…" : k.fresh ? "nuevo · v2." + k.v : "v2." + k.v}
                  </span>
                </span>
              );
            })}
          </div>

          {/* What's going on, and the backup */}
          <span className="mt-[0.9em] flex items-center gap-[0.8em] text-[0.72em]">
            <span key={s.note} className="ai-swap min-w-0 flex-1 truncate text-ink-700">
              {s.note}
            </span>
            <span className={`flex shrink-0 items-center gap-[0.3em] font-medium transition-colors duration-300 ${s.backup ? "text-ok-600" : "text-ink-300"}`}>
              <Tick className="h-[1.1em] w-[1.1em]" />
              Respaldo diario
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

/** Four servers on the old version, the two new ones no longer new. */
function s4(n: number): Server[] {
  return Array.from({ length: n }, () => ({ v: 4 as const }));
}
