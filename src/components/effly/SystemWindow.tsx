import { TRADES, type EfflyState, type TradeKey } from "@/lib/effly";
import { EfflyIcon, type EfflyIconName } from "./efflyIcons";
import { BakeryView, ShoesView, WorkshopView } from "./tradeViews";

const BADGE: Record<TradeKey, EfflyIconName> = { shoes: "shoe", workshop: "wrench", bakery: "bread" };

const MODULE_ICONS: Record<TradeKey, EfflyIconName[]> = {
  shoes: ["box", "cart", "users"],
  workshop: ["list", "calendar", "gear"],
  bakery: ["flame", "book", "box"],
};

/**
 * The client's own system, made by Staffly: a different one for each
 * business (its colours, its modules, its screen). While E-ffly adapts, a
 * band of light reads it from top to bottom.
 */
export function SystemWindow({ s }: { s: EfflyState }) {
  const t = TRADES[s.trade];
  return (
    <div data-trade={t.key} className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.2em] bg-white text-ink-800 shadow-window">
      <div className="flex h-[2.5em] shrink-0 items-center gap-[0.5em] border-b border-ink-100 px-[1em]">
        <span className="h-[0.68em] w-[0.68em] rounded-full bg-mac-red" />
        <span className="h-[0.68em] w-[0.68em] rounded-full bg-mac-yellow" />
        <span className="h-[0.68em] w-[0.68em] rounded-full bg-mac-green" />
        <span className="ml-[0.8em] rounded-[0.6em] bg-ink-50 px-[1em] py-[0.25em] text-[0.68em] text-ink-500">{t.url}</span>
      </div>

      <div key={t.key} className="effly-swap flex min-h-0 flex-1">
        <div className="flex w-[8.8em] shrink-0 flex-col border-r border-ink-100 px-[0.7em] pt-[0.9em] @max-[40rem]:w-[8.2em]">
          <div className="flex items-center gap-[0.55em] px-[0.2em]">
            <span className="grid h-[2em] w-[2em] place-items-center rounded-[0.65em] bg-trade text-white">
              <EfflyIcon name={BADGE[t.key]} className="text-[1.15em]" />
            </span>
            <span className="text-[0.82em] font-semibold tracking-[-0.01em] text-ink-900">{t.name}</span>
          </div>
          <div className="mt-[1em] flex flex-col gap-[0.2em]">
            {t.modules.map((m, i) => (
              <span
                key={m}
                className={`flex items-center gap-[0.6em] rounded-[0.6em] px-[0.6em] py-[0.5em] text-[0.7em] ${
                  i === 0 ? "bg-trade-soft font-medium text-trade" : "text-ink-500"
                }`}
              >
                <EfflyIcon name={MODULE_ICONS[t.key][i]} className="text-[1.15em]" />
                {m}
              </span>
            ))}
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col px-[1.2em] pb-[1em] pt-[0.9em] @min-[40rem]:pr-[4.2em]">
          {t.key === "shoes" && <ShoesView done={s.done} />}
          {t.key === "workshop" && <WorkshopView done={s.done} />}
          {t.key === "bakery" && <BakeryView done={s.done} />}
        </div>
      </div>

      {s.phase === 1 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="effly-sweep absolute inset-x-0 top-0 h-[38%]" />
        </div>
      )}
    </div>
  );
}
