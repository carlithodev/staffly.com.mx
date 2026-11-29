import { INITIAL, clockText, money, type DemoState, type OrderStatus } from "./demoData";
import { CountUp } from "./CountUp";
import { IconBell, IconBox, IconHome, IconReceipt, IconUsers } from "./demoIcons";

const BADGE: Record<OrderStatus, string> = {
  Pendiente: "bg-warn-50 text-warn-600",
  Pagado: "bg-ok-50 text-ok-600",
  "En camino": "bg-brand-50 text-brand-600",
  Entregado: "bg-ink-100 text-ink-500",
};

/**
 * The store's own phone app: today's orders from every channel, inserted at
 * the top as they come in and moving through their statuses, plus the
 * system notification that drops in with each new one.
 */
export function DemoPhone({ s }: { s: DemoState }) {
  return (
    <div className="h-full w-full rounded-[2.2em] bg-ink-900 p-[0.42em] text-[0.72em] shadow-window">
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.85em] bg-white text-ink-800">
        {/* Status bar + island */}
        <div className="relative flex h-[2.7em] shrink-0 items-center justify-between px-[1.15em] pt-[0.3em] text-[0.78em] font-semibold text-ink-900">
          <span className="tabular-nums">{clockText(s.clock)}</span>
          <span className="absolute left-1/2 top-[0.6em] h-[1.35em] w-[3.9em] -translate-x-1/2 rounded-full bg-ink-900" />
          <span className="flex items-center gap-[0.3em]">
            <span className="flex items-end gap-[0.12em]">
              {[0.35, 0.55, 0.75, 0.95].map((h) => (
                <span key={h} className="w-[0.2em] rounded-[0.1em] bg-ink-900" style={{ height: `${h}em` }} />
              ))}
            </span>
            <span className="relative ml-[0.2em] h-[0.85em] w-[1.6em] rounded-[0.25em] ring-1 ring-ink-400">
              <span className="absolute inset-[0.12em] right-[0.4em] rounded-[0.12em] bg-ink-900" />
            </span>
          </span>
        </div>

        {/* App */}
        <div className="flex items-end justify-between px-[1.1em] pt-[0.6em]">
          <div>
            <div className="text-[0.72em] text-ink-400">
              Hoy · <CountUp value={s.orders} format={String} /> pedidos
            </div>
            <div className="text-[1.45em] font-semibold leading-tight tracking-[-0.01em] text-ink-900">Pedidos</div>
          </div>
          <IconBell className="mb-[0.3em] text-[1.15em] text-ink-500" />
        </div>
        <div className="mx-[1.1em] mt-[0.6em] flex rounded-[0.6em] bg-ink-100 p-[0.2em] text-[0.68em] font-medium text-ink-500">
          <span className="flex-1 rounded-[0.45em] bg-white py-[0.3em] text-center text-ink-900 shadow-card">Todos</span>
          <span className="flex-1 py-[0.3em] text-center">Nuevos</span>
          <span className="flex-1 py-[0.3em] text-center">Envíos</span>
        </div>

        <div className="mt-[0.6em] flex min-h-0 flex-1 flex-col overflow-hidden px-[0.9em]">
          {s.recent.map((o) => (
            // Orders that arrive while you watch open up at the top and push
            // the list down (the first paint's orders are just there).
            <div key={o.id} className={`grid ${o.id > INITIAL.lastOrder ? "demo-insert" : ""}`}>
              <div className="min-h-0 overflow-hidden p-px pb-[0.45em]">
                <div className="rounded-[0.8em] px-[0.75em] py-[0.55em] ring-1 ring-ink-100">
                  <div className="flex items-center justify-between text-[0.75em]">
                    <span className="font-semibold text-ink-900">#{o.id}</span>
                    <span className="font-semibold tabular-nums text-ink-900">{money(o.total)}</span>
                  </div>
                  <div className="mt-[0.2em] truncate text-[0.62em] text-ink-500">
                    {o.channel} · {o.item}
                  </div>
                  <span
                    className={`mt-[0.3em] inline-block rounded-full px-[0.55em] py-[0.1em] text-[0.6em] font-medium transition-colors duration-500 ${BADGE[o.status]}`}
                  >
                    {o.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tab bar */}
        <div className="flex shrink-0 justify-around border-t border-ink-100 px-[0.8em] pb-[1.1em] pt-[0.55em] text-[1.05em] text-ink-400">
          <IconHome />
          <IconReceipt className="text-brand-500" />
          <IconBox />
          <IconUsers />
        </div>
        <span className="absolute bottom-[0.4em] left-1/2 h-[0.25em] w-[5.5em] -translate-x-1/2 rounded-full bg-ink-900" />

        {/* System notification */}
        {s.notice && (
          <div
            key={s.notice.id}
            className={`absolute inset-x-[0.45em] top-[0.45em] z-10 flex gap-[0.55em] rounded-[1.1em] bg-white/95 p-[0.6em] shadow-window ring-1 ring-ink-100 ${
              s.notice.leaving ? "demo-lift" : "demo-drop"
            }`}
          >
            <span className="flex h-[2.2em] w-[2.2em] shrink-0 items-center justify-center rounded-[0.55em] bg-ink-900 text-[0.85em] font-semibold text-white">
              V
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="flex justify-between text-[0.6em] uppercase tracking-[0.04em] text-ink-400">
                <span>Ventas</span>
                <span className="normal-case">ahora</span>
              </span>
              <span className="mt-[0.15em] block text-[0.74em] font-semibold text-ink-900">
                Nuevo pedido #{s.notice.order.id}
              </span>
              <span className="block truncate text-[0.68em] text-ink-500">
                {s.notice.order.channel} · {s.notice.order.item} · {money(s.notice.order.total)}
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
