"use client";

import { useState } from "react";
import { useScene } from "@/lib/useScene";
import { WindowBar } from "./sceneKit";
import { Item, SHADE, type Shade } from "./shopKit";

const NAME = "Sudadera Bruma";
const PRICE = "$890";
const SIZES = ["CH", "M", "G", "EG"];
const ROWS: { name: string; shade: Shade; stock: number[] }[] = [
  { name: "Arena", shade: "arena", stock: [4, 6, 3, 2] },
  { name: "Azul", shade: "azul", stock: [5, 8, 4, 0] },
  { name: "Negro", shade: "negro", stock: [2, 3, 1, 1] },
];
const CELLS = ROWS.length * SIZES.length;
/** The cell a sale takes one from: Arena · M. */
const SOLD = { row: 0, col: 1 };

type S = {
  photo: 0 | 1 | 2;
  name: number;
  price: number;
  cells: number;
  live: boolean;
  press: boolean;
  sold: boolean;
};
/** First paint, no JS and reduced motion: published and already selling. */
const END: S = {
  photo: 2,
  name: NAME.length,
  price: PRICE.length,
  cells: CELLS,
  live: true,
  press: false,
  sold: true,
};

/**
 * "Tu catálogo, en tus manos" (/solutions/ecommerce, Ian 2026-11-26): the
 * owner adds a product in the store's panel: photo, name, price and a stock
 * for each size and colour; publishes it and it shows up in the store. Then a
 * sale takes one from its stock on its own.
 *
 * React state + CSS, everything in em. Made-up store.
 */
export function ProductEditor() {
  const [s, setS] = useState<S>(END);

  const ref = useScene(async (wait) => {
    const up = (p: Partial<S>) => setS((x) => ({ ...x, ...p }));
    await wait(1500);
    for (;;) {
      setS({
        photo: 0,
        name: 0,
        price: 0,
        cells: 0,
        live: false,
        press: false,
        sold: false,
      });
      await wait(1100);
      up({ photo: 1 });
      await wait(900);
      up({ photo: 2 });
      await wait(500);
      for (let i = 1; i <= NAME.length; i++) {
        up({ name: i });
        await wait(55);
      }
      await wait(250);
      for (let i = 1; i <= PRICE.length; i++) {
        up({ price: i });
        await wait(90);
      }
      await wait(350);
      for (let i = 1; i <= CELLS; i++) {
        up({ cells: i });
        await wait(120);
      }
      await wait(600);
      up({ press: true });
      await wait(320);
      up({ press: false, live: true });
      await wait(2200);
      up({ sold: true });
      await wait(3800);
    }
  });

  const caret = <span className="ml-[0.05em] inline-block h-[1em] w-[0.1em] translate-y-[0.15em] bg-brand-500" />;

  return (
    <div ref={ref} aria-hidden="true" className="@container w-full max-w-[min(38rem,calc((100svh-var(--header-h))*1.3))] select-none">
      <div className="flex flex-col overflow-hidden rounded-[1.4em] bg-surface-raised text-[calc(100cqw/40)] shadow-window">
        <WindowBar url="kora.mx/panel/productos" />

        <div className="flex items-center gap-[0.8em] px-[1.4em] pt-[1em]">
          <span className="flex-1 text-[1.15em] font-semibold tracking-[-0.01em] text-ink-900">Nuevo producto</span>
          <span className="text-[0.76em] text-ink-500">{s.live ? "Publicado" : "Borrador"}</span>
          <span
            data-press={s.press ? "" : undefined}
            className={`ap-tap relative h-[1.5em] w-[2.7em] rounded-full transition-colors duration-300 ${s.live ? "bg-ok-600" : "bg-ink-200"}`}
          >
            <span
              className={`absolute top-[0.2em] h-[1.1em] w-[1.1em] rounded-full bg-white shadow-card transition-transform duration-300 ${s.live ? "translate-x-[1.4em]" : "translate-x-[0.2em]"}`}
            />
          </span>
        </div>

        <div className="grid h-[24em] grid-cols-[minmax(0,13fr)_minmax(0,24fr)] gap-[1.3em] px-[1.4em] pt-[1em]">
          {/* Photos, and how it looks in the store */}
          <div>
            {s.photo === 2 ? (
              <span key="photo" className="ai-swap block">
                <Item kind="hoodie" shade="arena" className="aspect-square rounded-[0.9em]" />
                <span className="mt-[0.45em] grid grid-cols-3 gap-[0.4em]">
                  {ROWS.map((r) => (
                    <Item key={r.name} kind="hoodie" shade={r.shade} className="aspect-square rounded-[0.5em]" />
                  ))}
                </span>
              </span>
            ) : (
              <span className="flex aspect-square flex-col items-center justify-center rounded-[0.9em] border-[0.12em] border-dashed border-ink-200 px-[1em] text-center">
                <span className="text-[0.76em] text-ink-500">{s.photo === 1 ? "Subiendo foto…" : "Arrastra tus fotos"}</span>
                <span className="mt-[0.6em] block h-[0.4em] w-full overflow-hidden rounded-full bg-ink-100">
                  <span className={`block h-full origin-left rounded-full bg-brand-500 transition-transform duration-700 ${s.photo === 1 ? "scale-x-100" : "scale-x-0"}`} />
                </span>
              </span>
            )}

            {s.live && (
              <span className="ap-entry mt-[0.9em] block">
                <span className="flex items-center text-[0.7em] font-medium text-ink-500">
                  <span className="flex-1">En tu tienda</span>
                  <span className="rounded-full bg-brand-50 px-[0.5em] py-[0.1em] text-[0.88em] font-semibold text-brand-600">Nuevo</span>
                </span>
                <span className="mt-[0.3em] flex items-center gap-[0.55em] rounded-[0.7em] bg-white p-[0.4em] shadow-card">
                  <Item kind="hoodie" shade="arena" className="h-[2.6em] w-[2.6em] shrink-0 rounded-[0.45em]" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.72em] font-semibold text-ink-900">{NAME}</span>
                    <span className="block text-[0.68em] text-ink-500">{PRICE}</span>
                  </span>
                </span>
              </span>
            )}
          </div>

          {/* The product's data */}
          <div className="min-w-0">
            <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-[0.7em]">
              {(
                [
                  ["Nombre", NAME, s.name, s.photo === 2 && s.name < NAME.length],
                  ["Precio", PRICE, s.price, s.name === NAME.length && s.price < PRICE.length],
                ] as const
              ).map(([label, value, n, on]) => (
                <span key={label} className="block">
                  <span className="block text-[0.68em] font-medium text-ink-500">{label}</span>
                  <span data-on={on ? "" : undefined} className="ec-row mt-[0.2em] block h-[2em] truncate rounded-[0.5em] px-[0.6em] text-[0.8em] leading-[2em] text-ink-900">
                    {value.slice(0, n)}
                    {on && caret}
                  </span>
                </span>
              ))}
            </div>

            <span className="mt-[0.9em] flex items-baseline">
              <span className="flex-1 text-[0.8em] font-semibold text-ink-900">Variantes y existencias</span>
              <span className="text-[0.66em] text-ink-400">piezas</span>
            </span>
            <div className="mt-[0.4em] grid grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] gap-[0.3em] text-center">
              <span />
              {SIZES.map((z) => (
                <span key={z} className="text-[0.68em] font-medium text-ink-500">
                  {z}
                </span>
              ))}
              {ROWS.map((r, ri) => (
                <div key={r.name} className="contents">
                  <span className="flex items-center gap-[0.4em] text-left text-[0.74em] text-ink-900">
                    <span className="h-[0.95em] w-[0.95em] shrink-0 rounded-full" style={{ backgroundColor: SHADE[r.shade][0] }} />
                    {r.name}
                  </span>
                  {r.stock.map((n, ci) => {
                    const i = ri * SIZES.length + ci;
                    const hit = s.sold && ri === SOLD.row && ci === SOLD.col;
                    const v = hit ? n - 1 : n;
                    return (
                      <span
                        key={ci}
                        data-on={s.cells === i || hit ? "" : undefined}
                        className={`ec-row grid h-[2em] place-items-center rounded-[0.45em] text-[0.74em] tabular-nums ${v === 0 ? "text-[#e2566a]" : "text-ink-900"}`}
                      >
                        {s.cells > i ? (
                          <span key={v} className={hit ? "ai-swap font-semibold text-brand-600" : ""}>
                            {v}
                          </span>
                        ) : (
                          ""
                        )}
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* A sale, on its own */}
            <span data-on={s.sold ? "" : undefined} className="ap-push mt-[0.8em] flex items-center gap-[0.5em] text-[0.7em] text-ink-500">
              <span className="grid h-[1.6em] w-[1.6em] shrink-0 place-items-center rounded-full bg-brand-50 font-semibold text-brand-600">−1</span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium text-ink-900">Venta en línea · Pedido #1043</span>
                Arena · M: quedan 5
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
