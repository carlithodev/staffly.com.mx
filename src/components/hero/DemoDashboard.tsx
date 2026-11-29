import { STORE, clockText, money, stockStatus, type DemoState } from "./demoData";
import { CountUp } from "./CountUp";
import {
  IconBox,
  IconChart,
  IconHome,
  IconLock,
  IconPlug,
  IconPlus,
  IconReceipt,
  IconSearch,
  IconUsers,
} from "./demoIcons";

const NAV = [
  { label: "Resumen", icon: IconHome },
  { label: "Pedidos", icon: IconReceipt },
  { label: "Inventario", icon: IconBox, active: true },
  { label: "Clientes", icon: IconUsers },
  { label: "Reportes", icon: IconChart },
  { label: "Integraciones", icon: IconPlug },
];

const STATUS_CLASS: Record<string, string> = {
  Disponible: "bg-ok-50 text-ok-600",
  Bajo: "bg-warn-50 text-warn-600",
  Agotado: "bg-bad-50 text-bad-600",
};

/**
 * The store's back office in a browser window: inventory table, today's
 * numbers and a status bar with the last API call. Sizes are in em of the
 * window's own base, so it scales with the demo.
 */
export function DemoDashboard({ s }: { s: DemoState }) {
  const low = s.products.filter((p) => p.stock <= 3).length;
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[0.9em] bg-white text-[0.72em] text-ink-800 shadow-window">
      {/* Browser chrome */}
      <div className="flex h-[2.6em] shrink-0 items-center gap-[0.5em] border-b border-ink-100 bg-ink-50 px-[1em]">
        <span className="h-[0.85em] w-[0.85em] rounded-full bg-mac-red" />
        <span className="h-[0.85em] w-[0.85em] rounded-full bg-mac-yellow" />
        <span className="h-[0.85em] w-[0.85em] rounded-full bg-mac-green" />
        <div className="mx-auto flex h-[1.75em] w-[19em] items-center justify-center gap-[0.4em] rounded-[0.5em] bg-ink-100/80 text-[0.85em] text-ink-500">
          <IconLock className="text-[0.95em]" />
          ventas.mx/panel/inventario
        </div>
        <span className="w-[2.6em]" />
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-[11em] shrink-0 flex-col gap-[0.25em] border-r border-ink-100 bg-ink-50/60 p-[0.8em]">
          <div className="mb-[0.7em] flex items-center gap-[0.55em] px-[0.3em] pt-[0.2em]">
            <span className="flex h-[1.9em] w-[1.9em] items-center justify-center rounded-[0.5em] bg-ink-900 text-[0.95em] font-semibold text-white">
              V
            </span>
            <span className="leading-tight">
              <span className="block text-[0.92em] font-semibold text-ink-900">{STORE}</span>
              <span className="block text-[0.75em] text-ink-400">Panel</span>
            </span>
          </div>
          {NAV.map(({ label, icon: I, active }) => (
            <span
              key={label}
              className={`flex h-[2.1em] items-center gap-[0.6em] rounded-[0.5em] px-[0.6em] text-[0.9em] ${
                active ? "bg-white font-medium text-ink-900 shadow-card ring-1 ring-ink-100" : "text-ink-500"
              }`}
            >
              <I className="text-[1.1em]" />
              {label}
              {label === "Pedidos" && (
                <span className="ml-auto rounded-full bg-brand-500 px-[0.5em] text-[0.78em] font-medium leading-[1.5] text-white">
                  {s.recent.filter((o) => o.status === "Pendiente").length || ""}
                </span>
              )}
            </span>
          ))}
        </aside>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 px-[1.4em] pt-[1.2em]">
            <div className="flex items-center gap-[0.8em]">
              <div>
                <div className="flex items-center gap-[0.5em]">
                  <span className="text-[1.35em] font-semibold leading-none tracking-[-0.01em] text-ink-900">
                    Inventario
                  </span>
                  <span className="flex items-center gap-[0.35em] rounded-full bg-ok-50 px-[0.55em] py-[0.15em] text-[0.72em] font-medium text-ok-600">
                    <span className="demo-live h-[0.5em] w-[0.5em] rounded-full bg-mac-green" />
                    En vivo
                  </span>
                </div>
                <div className="mt-[0.35em] text-[0.8em] text-ink-400">
                  Actualizado a las {clockText(s.clock)}
                </div>
              </div>
              <div className="ml-auto flex h-[2em] w-[10em] items-center gap-[0.45em] whitespace-nowrap rounded-[0.5em] px-[0.6em] text-[0.85em] text-ink-400 ring-1 ring-ink-200">
                <IconSearch />
                Buscar producto
              </div>
              <span className="flex h-[2em] items-center gap-[0.35em] rounded-[0.5em] bg-ink-900 px-[0.7em] text-[0.85em] font-medium text-white">
                <IconPlus />
                Nuevo
              </span>
            </div>

            {/* Today */}
            <div className="mt-[1em] grid grid-cols-3 gap-[0.7em]">
              <div className="rounded-[0.6em] p-[0.7em] ring-1 ring-ink-100">
                <div className="text-[0.78em] text-ink-400">Ventas de hoy</div>
                <div className="mt-[0.25em] flex items-baseline gap-[0.4em]">
                  <span className="text-[1.3em] font-semibold tabular-nums text-ink-900">
                    <CountUp value={s.sales} format={money} />
                  </span>
                  {s.delta && (
                    <span
                      key={s.delta.id}
                      className="demo-in rounded-full bg-ok-50 px-[0.45em] text-[0.72em] font-medium text-ok-600"
                    >
                      +{money(s.delta.amount)}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-end justify-between gap-[0.5em] rounded-[0.6em] p-[0.7em] ring-1 ring-ink-100">
                <div>
                  <div className="text-[0.78em] text-ink-400">Pedidos</div>
                  <div className="mt-[0.25em] text-[1.3em] font-semibold tabular-nums text-ink-900">
                    <CountUp value={s.orders} format={String} />
                  </div>
                </div>
                {/* Orders per hour; the last bar is now and grows with each order. */}
                <div className="flex h-[2.3em] items-end gap-[0.18em]">
                  {s.hourly.map((v, i) => (
                    <span
                      key={i}
                      className={`w-[0.38em] origin-bottom rounded-t-[0.12em] transition-transform duration-500 ease-out ${
                        i === s.hourly.length - 1 ? "bg-brand-500" : "bg-brand-200"
                      }`}
                      style={{ height: "100%", transform: `scaleY(${Math.min(1, v / Math.max(...s.hourly, 8))})` }}
                    />
                  ))}
                </div>
              </div>
              <div className="rounded-[0.6em] p-[0.7em] ring-1 ring-ink-100">
                <div className="text-[0.78em] text-ink-400">Stock bajo</div>
                <div className="mt-[0.25em] text-[1.3em] font-semibold tabular-nums text-ink-900">
                  {low} <span className="text-[0.6em] font-normal text-ink-400">productos</span>
                </div>
              </div>
            </div>

            {/* Inventory */}
            <div className="mt-[1em] text-[0.88em]">
              <div className="grid grid-cols-[minmax(0,13em)_4.5em_6.5em_5em] border-b border-ink-100 pb-[0.45em] text-[0.85em] text-ink-400">
                <span>Producto</span>
                <span>Stock</span>
                <span>Estado</span>
                <span>Precio</span>
              </div>
              {s.products.map((p) => {
                const st = stockStatus(p.stock);
                return (
                  <div
                    key={p.sku}
                    className="relative grid h-[2.45em] grid-cols-[minmax(0,13em)_4.5em_6.5em_5em] items-center border-b border-ink-100/70"
                  >
                    {s.flash?.sku === p.sku && (
                      <span
                        key={s.flash.id}
                        aria-hidden="true"
                        className={`absolute -inset-x-[0.5em] inset-y-0 rounded-[0.4em] ${
                          s.flash.tone === "restock" ? "demo-flash-ok" : "demo-flash"
                        }`}
                      />
                    )}
                    <span className="relative truncate">
                      <span className="font-medium text-ink-900">{p.name}</span>{" "}
                      <span className="text-[0.85em] text-ink-400">{p.sku}</span>
                    </span>
                    <span key={`${p.sku}-${p.stock}`} className="demo-in relative tabular-nums text-ink-900">
                      {p.stock}
                    </span>
                    <span className="relative">
                      <span
                        className={`rounded-full px-[0.6em] py-[0.15em] text-[0.85em] font-medium transition-colors duration-500 ${STATUS_CLASS[st]}`}
                      >
                        {st}
                      </span>
                    </span>
                    <span className="relative tabular-nums text-ink-600">{money(p.price)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Status bar */}
          <div className="flex h-[2.2em] shrink-0 items-center gap-[0.6em] border-t border-ink-100 bg-ink-50/60 px-[1.4em] text-[0.78em] text-ink-500">
            <span className="h-[0.55em] w-[0.55em] rounded-full bg-mac-green" />
            Sincronizado
            <span className="text-ink-300">·</span>
            <span key={s.log.id} className="demo-in truncate font-mono text-[0.95em] text-ink-600">
              {s.log.text}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
