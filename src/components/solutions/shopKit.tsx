/**
 * Pieces of the /solutions/ecommerce scenes, all in em: the products of a
 * made-up store, drawn (no photos), and a few small icons.
 */

export type ItemKind = "sneaker" | "hoodie" | "cap" | "bag";
/** The colours a product comes in: its body, and a darker edge. */
export const SHADE = {
  negro: ["#2a3457", "#1b2342"],
  blanco: ["#f6f8fc", "#d6deec"],
  azul: ["#0f74fd", "#0552c4"],
  arena: ["#d8b994", "#b48e66"],
  coral: ["#ff7a8a", "#e2566a"],
} as const;
export type Shade = keyof typeof SHADE;

const BG: Record<ItemKind, string> = {
  sneaker: "#eef3ff",
  hoodie: "#f6efe7",
  cap: "#e9f6ef",
  bag: "#fff1e6",
};

/** A product, drawn on its soft background. Fills its box (keep it 10:7 or wider). */
export function Item({ kind, shade = "negro", className = "" }: { kind: ItemKind; shade?: Shade; className?: string }) {
  const [c, edge] = SHADE[shade];
  const light = shade === "blanco";
  const mark = light ? "#0f74fd" : "#ffffff";
  return (
    <span className={`block overflow-hidden ${className}`} style={{ backgroundColor: BG[kind] }}>
      <svg viewBox="0 0 100 70" preserveAspectRatio="xMidYMid meet" className="h-full w-full" aria-hidden="true">
        <ellipse cx="50" cy="60" rx="34" ry="4" fill="#1b2342" fillOpacity="0.08" />
        {kind === "sneaker" && (
          <g>
            <path d="M15 47c-1-8 1-15 5-19h12c4 2 8 1 12-5l6-2c6 9 17 15 29 17 5 1 8 5 8 9z" fill={c} />
            <path d="M20 28h12c4 2 8 1 12-5" stroke={edge} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <path d="M30 42c12-2 26-3 40-3" stroke={mark} strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" fill="none" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${47 + i * 5} ${26 + i * 3}l4 2.4`} stroke={light ? "#8fa1c7" : "#ffffff"} strokeWidth="2" strokeLinecap="round" />
            ))}
            <rect x="13" y="46" width="76" height="9" rx="4.5" fill="#ffffff" />
            <rect x="13" y="51" width="76" height="4" rx="2" fill="#d6deec" />
          </g>
        )}
        {kind === "hoodie" && (
          <g>
            <path d="M33 22l9-5c3 4 13 4 16 0l9 5 11 21-8 4-5-9v20H35V38l-5 9-8-4z" fill={c} />
            <path d="M42 17c1 6 4 9 8 9s7-3 8-9" fill={edge} />
            <path d="M47 26v8M53 26v8" stroke={light ? "#8fa1c7" : "#ffffff"} strokeWidth="1.6" strokeLinecap="round" />
            <rect x="40" y="46" width="20" height="9" rx="3" fill={edge} fillOpacity="0.55" />
            <path d="M35 22h6" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
        {kind === "cap" && (
          <g>
            <path d="M24 47c0-15 11-24 26-24s25 9 26 22z" fill={c} />
            <path d="M50 23v23" stroke={edge} strokeWidth="1.6" />
            <path d="M58 44c12-3 24-1 31 6-10 3-23 2-33-1z" fill={edge} />
            <circle cx="50" cy="23" r="2.6" fill={edge} />
            <path d="M31 36c2-5 6-8 11-9" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </g>
        )}
        {kind === "bag" && (
          <g>
            <path d="M43 20v-3a7 7 0 0 1 14 0v3" stroke={edge} strokeWidth="3" fill="none" />
            <rect x="33" y="19" width="34" height="40" rx="10" fill={c} />
            <rect x="38" y="38" width="24" height="15" rx="5" fill={edge} />
            <path d="M42 42h16" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M38 24h8" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </span>
  );
}

/** Small UI icons of the store (stroke in currentColor). */
export function ShopIcon({ icon, className = "" }: { icon: "cart" | "card" | "box" | "truck" | "home" | "bank" | "store" | "search" | "lock"; className?: string }) {
  const p = {
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      {icon === "cart" && (
        <>
          <path d="M2.5 3.5h2.2l2 9.5h8.6l1.7-6.6H5.6" {...p} />
          <circle cx="8" cy="16.2" r="1.3" fill="currentColor" />
          <circle cx="14.2" cy="16.2" r="1.3" fill="currentColor" />
        </>
      )}
      {icon === "card" && (
        <>
          <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" {...p} />
          <path d="M2.5 8.2h15M5.5 12.4h3" {...p} />
        </>
      )}
      {icon === "box" && (
        <>
          <path d="M10 2.8l7 3.4v7.6l-7 3.4-7-3.4V6.2z" {...p} />
          <path d="M3 6.2l7 3.4 7-3.4M10 9.6v7.6" {...p} />
        </>
      )}
      {icon === "truck" && (
        <>
          <path d="M2.5 5h9v8.5h-9zM11.5 8h3.4l2.6 3v2.5h-6" {...p} />
          <circle cx="6" cy="14.8" r="1.6" {...p} />
          <circle cx="14.2" cy="14.8" r="1.6" {...p} />
        </>
      )}
      {icon === "home" && (
        <>
          <path d="M3 9l7-5.6L17 9v7.5H3z" {...p} />
          <path d="M8 16.5v-4.5h4v4.5" {...p} />
        </>
      )}
      {icon === "bank" && (
        <>
          <path d="M2.5 7.5L10 3l7.5 4.5zM3.5 16.5h13M5 9.5v5M8.3 9.5v5M11.7 9.5v5M15 9.5v5" {...p} />
        </>
      )}
      {icon === "store" && (
        <>
          <path d="M3.5 8.5v8h13v-8M2.5 4h15l-1 4.5h-13z" {...p} />
          <path d="M8 16.5v-4h4v4" {...p} />
        </>
      )}
      {icon === "search" && (
        <>
          <circle cx="8.5" cy="8.5" r="5.5" {...p} />
          <path d="M13 13l4 4" {...p} />
        </>
      )}
      {icon === "lock" && (
        <>
          <rect x="4" y="9" width="12" height="8.5" rx="2.2" {...p} />
          <path d="M6.8 9V6.6a3.2 3.2 0 0 1 6.4 0V9" {...p} />
        </>
      )}
    </svg>
  );
}
