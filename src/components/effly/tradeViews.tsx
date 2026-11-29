import { CountUp } from "@/components/hero/CountUp";
import { EfflyIcon, type EfflyIconName } from "./efflyIcons";

// The three businesses' systems, each with its own screen: what a shoe shop,
// a workshop and a bakery actually look at. `done` is E-ffly's task carried
// out, so the screen changes with it. Every size is in em.

function Head({ title, sub, stats }: { title: string; sub: string; stats: { label: string; value: number }[] }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <div className="text-[1.2em] font-semibold leading-tight tracking-[-0.02em] text-ink-900">{title}</div>
        <div className="mt-[0.15em] text-[0.68em] text-ink-400">{sub}</div>
      </div>
      <div className="flex gap-[0.6em]">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[0.8em] bg-trade-soft px-[0.9em] py-[0.4em] text-right">
            <div className="text-[0.56em] text-ink-500">{s.label}</div>
            <div className="text-[1em] font-semibold leading-tight tabular-nums text-trade">
              <CountUp value={s.value} format={String} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- shoe shop */

const SIZES = ["24", "25", "26", "27", "28"];
const MODELS: { name: string; color: string; stock: number[] }[] = [
  { name: "Oxford café", color: "#9a5a2e", stock: [8, 5, 1, 2, 6] },
  { name: "Bota de piel", color: "#5d3a22", stock: [4, 7, 9, 6, 5] },
  { name: "Mocasín negro", color: "#23262f", stock: [6, 8, 7, 5, 4] },
  { name: "Tenis blanco", color: "#aebad2", stock: [9, 12, 10, 8, 7] },
];

function ShoeThumb({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 26" className="h-[1.5em] w-[2.3em] shrink-0">
      <path d="M3 5c4 3 8 3 11 1l13 8c4 2 10 2 10 6v2H3z" fill={color} />
      <path d="M3 20h34v2.500a1.500 1.500 0 0 1-1.500 1.500h-31A1.500 1.500 0 0 1 3 22.500z" fill="#1b2342" opacity=".85" />
      <path d="M15 8l-3 4M19 10.500l-3 4M23 13l-3 4" stroke="#fff" strokeWidth="1.500" strokeLinecap="round" opacity=".8" />
    </svg>
  );
}

export function ShoesView({ done }: { done: boolean }) {
  return (
    <>
      <Head
        title="Inventario"
        sub="Pares por modelo y talla"
        stats={[
          { label: "En bodega", value: 129 },
          { label: "Por llegar", value: done ? 12 : 0 },
        ]}
      />
      <div className="mt-[0.9em] grid grid-cols-[minmax(0,2.5fr)_repeat(5,minmax(0,1fr))] gap-x-[0.4em] px-[0.2em] text-[0.6em] font-medium text-ink-400">
        <span>Modelo</span>
        {SIZES.map((n) => (
          <span key={n} className="text-center">
            {n}
          </span>
        ))}
      </div>
      <div className="mt-[0.4em] flex flex-col gap-[0.4em]">
        {MODELS.map((m, r) => (
          <div
            key={m.name}
            className={`grid grid-cols-[minmax(0,2.5fr)_repeat(5,minmax(0,1fr))] items-center gap-x-[0.25em] rounded-[0.8em] px-[0.4em] py-[0.42em] ring-1 ring-ink-100 ${
              r === 0 && done ? "demo-flash" : ""
            }`}
          >
            <span className="flex min-w-0 items-center gap-[0.5em]">
              <ShoeThumb color={m.color} />
              <span className="truncate text-[0.72em] font-medium text-ink-800">{m.name}</span>
            </span>
            {m.stock.map((n, i) => {
              const low = n <= 2;
              const coming = low && done;
              return (
                <span key={i} className="relative grid place-items-center">
                  <span
                    className={`grid h-[2.1em] w-full place-items-center rounded-[0.55em] transition-colors duration-500 ${
                      coming ? "bg-brand-50 text-brand-600" : low ? "bg-bad-50 text-bad-600" : "bg-ink-50 text-ink-700"
                    }`}
                  >
                    <span className="text-[0.74em] font-semibold tabular-nums">{n}</span>
                  </span>
                  {coming && (
                    <span className="effly-pop absolute -right-[0.25em] -top-[0.5em] rounded-full bg-brand-500 px-[0.45em] text-[0.58em] font-semibold leading-[1.55] text-white">
                      +6
                    </span>
                  )}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <div className="mt-[0.75em] min-h-0 flex-1 overflow-hidden rounded-[1em] bg-ink-50 p-[0.65em]">
        <div className="px-[0.2em] text-[0.62em] font-medium text-ink-500">Pedidos a proveedor</div>
        {done && <Order name="Oxford café" detail="26 y 27 · 12 pares" tag="Por E-ffly" fresh />}
        <Order name="Bota de piel" detail="24 y 28 · 8 pares" tag="En camino" />
      </div>
    </>
  );
}

function Order({ name, detail, tag, fresh }: { name: string; detail: string; tag: string; fresh?: boolean }) {
  return (
    <div className={`grid ${fresh ? "demo-insert" : ""}`}>
      <div className="min-h-0 overflow-hidden p-px pt-[0.4em]">
        <div className={`flex items-center gap-[0.6em] rounded-[0.7em] bg-white px-[0.6em] py-[0.4em] ring-1 ring-ink-100 ${fresh ? "demo-flash" : ""}`}>
          <EfflyIcon name="truck" className={`text-[1em] ${fresh ? "text-brand-500" : "text-trade"}`} />
          <span className="text-[0.68em] font-medium text-ink-800">{name}</span>
          <span className="truncate text-[0.6em] text-ink-400">{detail}</span>
          <span
            className={`ml-auto shrink-0 rounded-full px-[0.7em] text-[0.56em] font-medium leading-[1.8] ${
              fresh ? "bg-brand-50 text-brand-600" : "bg-trade-soft text-trade"
            }`}
          >
            {tag}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- workshop */

type Job = { key: string; name: string; work: string; icon: EfflyIconName };
const JOBS: Record<string, Job> = {
  moto: { key: "moto", name: "Moto roja", work: "Afinación", icon: "gear" },
  van: { key: "van", name: "Camioneta azul", work: "Suspensión", icon: "wrench" },
  sedan: { key: "sedan", name: "Sedán gris", work: "Frenos", icon: "wrench" },
  pump: { key: "pump", name: "Bomba de agua", work: "Sello y balero", icon: "gear" },
  pickup: { key: "pickup", name: "Pickup blanca", work: "Cambio de aceite", icon: "wrench" },
  mower: { key: "mower", name: "Podadora", work: "Carburador", icon: "gear" },
  truck: { key: "truck", name: "Camión de reparto", work: "Clutch", icon: "truck" },
  hatch: { key: "hatch", name: "Compacto rojo", work: "Batería", icon: "wrench" },
};

function JobCard({ job, ready, moved }: { job: Job; ready?: boolean; moved?: boolean }) {
  return (
    <div className={`grid ${moved ? "demo-insert" : ""}`}>
      <div className="min-h-0 overflow-hidden p-px pb-[0.5em]">
        <div className={`rounded-[0.8em] bg-white p-[0.65em] ring-1 ring-ink-100 ${moved ? "demo-flash-ok" : ""}`}>
          <div className="flex items-center gap-[0.5em]">
            {/* Phones: no icon, so the names fit whole. */}
            <span className={`grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-[0.55em] @max-[40rem]:hidden ${ready ? "bg-ok-50 text-ok-600" : "bg-trade-soft text-trade"}`}>
              <EfflyIcon name={ready ? "check" : job.icon} className="text-[0.95em]" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[0.72em] font-semibold text-ink-800">{job.name}</span>
              <span className="block truncate text-[0.6em] text-ink-400">{job.work}</span>
            </span>
          </div>
          {moved && (
            <span className="effly-pop mt-[0.45em] inline-flex items-center gap-[0.3em] rounded-full bg-ok-50 px-[0.6em] text-[0.56em] font-medium leading-[1.8] text-ok-600">
              <EfflyIcon name="bell" /> Cliente avisado
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function WorkshopView({ done }: { done: boolean }) {
  const cols: { title: string; jobs: Job[]; dot: string }[] = [
    { title: "Por revisar", jobs: [JOBS.moto, JOBS.pump, JOBS.mower], dot: "bg-ink-300" },
    { title: "En reparación", jobs: done ? [JOBS.van, JOBS.truck] : [JOBS.sedan, JOBS.van, JOBS.truck], dot: "bg-trade-warm" },
    { title: "Listo", jobs: done ? [JOBS.sedan, JOBS.pickup, JOBS.hatch] : [JOBS.pickup, JOBS.hatch], dot: "bg-ok-600" },
  ];
  return (
    <>
      <Head
        title="Órdenes de trabajo"
        sub="Todo lo que está en el taller"
        stats={[
          { label: "En proceso", value: done ? 5 : 6 },
          { label: "Listas", value: done ? 3 : 2 },
        ]}
      />
      <div className="mt-[0.9em] grid min-h-0 flex-1 grid-cols-3 gap-[0.6em]">
        {cols.map((c) => (
          <div key={c.title} className="rounded-[1em] bg-ink-50 p-[0.6em]">
            <div className="mb-[0.6em] flex items-center gap-[0.5em] px-[0.2em] text-[0.64em] font-medium text-ink-600">
              <span className={`h-[0.6em] w-[0.6em] rounded-full ${c.dot}`} />
              {c.title}
              <span className="ml-auto tabular-nums text-ink-400">{c.jobs.length}</span>
            </div>
            {c.jobs.map((j) => (
              <JobCard key={j.key} job={j} ready={c.title === "Listo"} moved={done && j.key === "sedan"} />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- bakery */

const BREADS: { name: string; qty: number; next?: number; art: React.ReactNode }[] = [
  {
    name: "Conchas",
    qty: 120,
    next: 180,
    art: (
      <>
        <circle cx="16" cy="16" r="12" fill="#e7a552" />
        <path d="M8 22a12 12 0 0 1 2-13M14 27a14 14 0 0 1 .500-22M20 27a14 14 0 0 0-.500-22M25 21a12 12 0 0 0-3-12" stroke="#fff3dd" strokeWidth="2" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Bolillos",
    qty: 200,
    art: (
      <>
        <ellipse cx="16" cy="17" rx="14" ry="8" fill="#d98f3f" />
        <path d="M7 16c5-4 13-4 18 0" stroke="#fbe3bd" strokeWidth="2.600" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Baguettes",
    qty: 60,
    art: (
      <>
        <rect x="2" y="11" width="28" height="10" rx="5" fill="#c97f33" />
        <path d="M8 19l3-6M14 19l3-6M20 19l3-6" stroke="#f7d9a8" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Cuernitos",
    qty: 90,
    art: <path d="M4 20c2-10 22-10 24 0-4-3-6 1-8-2-2 2-6 2-8 0-2 3-4-1-8 2z" fill="#e0a04e" />,
  },
];

const INPUTS = [
  { name: "Harina", kg: 42, next: 48 },
  { name: "Azúcar", kg: 7, next: 9 },
  { name: "Mantequilla", kg: 5, next: 7 },
];

const MAX = 220;

export function BakeryView({ done }: { done: boolean }) {
  return (
    <>
      <Head
        title="Producción de mañana"
        sub="Sábado"
        stats={[
          { label: "Piezas", value: done ? 530 : 470 },
          { label: "Harina (kg)", value: done ? 48 : 42 },
        ]}
      />
      <div className="mt-[0.9em] flex flex-col gap-[0.45em]">
        {BREADS.map((b) => {
          const qty = done && b.next ? b.next : b.qty;
          return (
            <div
              key={b.name}
              className={`flex items-center gap-[0.7em] rounded-[0.8em] px-[0.6em] py-[0.4em] ring-1 ring-ink-100 ${done && b.next ? "demo-flash" : ""}`}
            >
              <svg viewBox="0 0 32 32" className="h-[1.8em] w-[1.8em] shrink-0">
                {b.art}
              </svg>
              <span className="w-[5em] shrink-0 text-[0.72em] font-medium text-ink-800">{b.name}</span>
              <span className="h-[0.75em] min-w-0 flex-1 overflow-hidden rounded-full bg-ink-50">
                <span
                  className="block h-full w-full origin-left rounded-full bg-trade transition-transform duration-700 ease-[var(--ease-out-soft)]"
                  style={{ transform: `scaleX(${qty / MAX})` }}
                />
              </span>
              <span className="w-[2.6em] shrink-0 text-right text-[0.78em] font-semibold tabular-nums text-ink-800">
                <CountUp value={qty} format={String} />
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-[0.7em] rounded-[1em] bg-ink-50 p-[0.65em]">
        {["Horno 1", "Horno 2"].map((h, i) => (
          <div key={h} className={`flex items-center gap-[0.6em] ${i ? "mt-[0.4em]" : ""}`}>
            <span className="w-[4.6em] shrink-0 text-[0.6em] font-medium text-ink-500">{h}</span>
            <span className="relative h-[1.5em] flex-1 overflow-hidden rounded-[0.5em] bg-white">
              <span
                className="absolute inset-y-0 left-0 w-[62%] origin-left rounded-[0.5em] bg-trade-soft transition-transform duration-700 ease-[var(--ease-out-soft)]"
                style={{ transform: `scaleX(${i === 0 ? (done ? 1 : 0.66) : 0.82})` }}
              />
              <span className="absolute inset-y-0 left-[0.8em] flex items-center text-[0.58em] font-medium text-trade">
                {i === 0 ? "Conchas · 5:00" : "Bolillos · 4:30"}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-[0.6em] grid min-h-0 flex-1 grid-cols-3 gap-[0.5em]">
        {INPUTS.map((x) => (
          <div key={x.name} className="flex min-h-0 items-center justify-between rounded-[0.8em] px-[0.8em] ring-1 ring-ink-100">
            <span>
              <span className="block text-[0.58em] text-ink-400">{x.name}</span>
              <span className="block text-[0.82em] font-semibold tabular-nums text-ink-800">
                <CountUp value={done ? x.next : x.kg} format={(n) => `${n} kg`} />
              </span>
            </span>
            <span className="grid h-[1.5em] w-[1.5em] place-items-center rounded-full bg-ok-50 text-ok-600">
              <EfflyIcon name="check" className="text-[0.85em]" />
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
