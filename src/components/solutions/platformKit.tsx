/**
 * Pieces of the /solutions/saas-platforms scenes, all in em: the clients'
 * colours, people's initials and the small icons of a platform. Generic on
 * purpose (Ian, 2026-11-26): clients are letters, not businesses.
 */

/** Each client of the platform has its own colour: [strong, soft]. */
export const TENANT = {
  A: ["#0f74fd", "#e6f0ff"],
  B: ["#ff7a8a", "#ffe9ec"],
  C: ["#24b36b", "#e3f7ec"],
  D: ["#f5a524", "#fff3dc"],
} as const;
export type Tenant = keyof typeof TENANT;

/** A person, by their initial, on a round of colour. */
export function Avatar({ ch, color = "#0f74fd", className = "" }: { ch: string; color?: string; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-semibold text-white ring-[0.12em] ring-white ${className}`} style={{ backgroundColor: color }}>
      {ch}
    </span>
  );
}

/** A client's mark: its letter on a rounded square of its colour. */
export function TenantMark({ t, className = "" }: { t: Tenant; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-[0.35em] font-bold text-white ${className}`} style={{ backgroundColor: TENANT[t][0] }}>
      {t}
    </span>
  );
}

type Icon = "home" | "list" | "chart" | "users" | "card" | "lock" | "server" | "cloud" | "db" | "shield" | "bell" | "check" | "up" | "key";

/** Small UI icons of a platform (stroke in currentColor). */
export function PlatIcon({ icon, className = "" }: { icon: Icon; className?: string }) {
  const p = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      {icon === "home" && <path d="M3 9l7-5.6L17 9v7.5H3z" {...p} />}
      {icon === "list" && <path d="M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01" {...p} />}
      {icon === "chart" && <path d="M3 16.5h14M5.5 13v-3M10 13V6M14.5 13v-5" {...p} />}
      {icon === "users" && (
        <>
          <circle cx="7.5" cy="7" r="2.8" {...p} />
          <path d="M2.5 16c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3M13 4.6a2.6 2.6 0 0 1 0 5M14.6 11.9c1.5.5 2.6 1.9 2.9 4.1" {...p} />
        </>
      )}
      {icon === "card" && (
        <>
          <rect x="2.5" y="4.5" width="15" height="11" rx="2.2" {...p} />
          <path d="M2.5 8.2h15M5.5 12.4h3" {...p} />
        </>
      )}
      {icon === "lock" && (
        <>
          <rect x="4" y="9" width="12" height="8.5" rx="2.2" {...p} />
          <path d="M6.8 9V6.6a3.2 3.2 0 0 1 6.4 0V9" {...p} />
        </>
      )}
      {icon === "server" && (
        <>
          <rect x="3" y="3" width="14" height="6" rx="1.8" {...p} />
          <rect x="3" y="11" width="14" height="6" rx="1.8" {...p} />
          <path d="M6 6h.01M6 14h.01" {...p} />
        </>
      )}
      {icon === "cloud" && <path d="M6 15.5h8.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.3 8 3.8 3.8 0 0 0 6 15.5z" {...p} />}
      {icon === "db" && (
        <>
          <ellipse cx="10" cy="5" rx="6" ry="2.3" {...p} />
          <path d="M4 5v10c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3V5M4 10c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3" {...p} />
        </>
      )}
      {icon === "shield" && <path d="M10 2.5l6 2.2v4.6c0 4-2.6 6.7-6 8.2-3.4-1.5-6-4.2-6-8.2V4.7z" {...p} />}
      {icon === "bell" && <path d="M5 13.5V9a5 5 0 0 1 10 0v4.5l1.5 1.5h-13zM8.3 17.3a1.9 1.9 0 0 0 3.4 0" {...p} />}
      {icon === "check" && <path d="M4 10.5l4 4 8-9" {...p} />}
      {icon === "up" && <path d="M10 16V4M5 9l5-5 5 5" {...p} />}
      {icon === "key" && (
        <>
          <circle cx="6.5" cy="13.5" r="3.5" {...p} />
          <path d="M9 11l7.5-7.5M14 6l2 2M12 8l1.5 1.5" {...p} />
        </>
      )}
    </svg>
  );
}
