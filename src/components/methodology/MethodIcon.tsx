import type { MapIcon } from "@/lib/methodAnalysis";
import type { PlaneIcon } from "@/lib/methodArchitecture";
import type { HopIcon } from "@/lib/methodInfrastructure";

/** Line icons of the Metodología pages (stroke in currentColor). */
export function MethodIcon({
  icon,
  className = "",
}: {
  icon: MapIcon | PlaneIcon | HopIcon | "archive" | "rocket" | "undo" | "check" | "cross" | "tool" | "arrow" | "user" | "plus";
  className?: string;
}) {
  const p = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      {icon === "target" && (
        <>
          <circle cx="10" cy="10" r="7" {...p} />
          <circle cx="10" cy="10" r="3.6" {...p} />
          <circle cx="10" cy="10" r="0.6" fill="currentColor" />
        </>
      )}
      {icon === "users" && (
        <>
          <circle cx="7.5" cy="7" r="2.8" {...p} />
          <path d="M2.5 16c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3M13 4.6a2.6 2.6 0 0 1 0 5M14.6 11.9c1.5.5 2.6 1.9 2.9 4.1" {...p} />
        </>
      )}
      {icon === "flow" && (
        <>
          <rect x="2.5" y="3" width="5.5" height="4.5" rx="1.2" {...p} />
          <rect x="12" y="12.5" width="5.5" height="4.5" rx="1.2" {...p} />
          <path d="M5.2 7.5v3.5a2 2 0 0 0 2 2h4.8" {...p} />
        </>
      )}
      {icon === "db" && (
        <>
          <ellipse cx="10" cy="5" rx="6" ry="2.3" {...p} />
          <path d="M4 5v10c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3V5M4 10c0 1.3 2.7 2.3 6 2.3s6-1 6-2.3" {...p} />
        </>
      )}
      {icon === "list" && <path d="M7 5h10M7 10h10M7 15h10M3.5 5h.01M3.5 10h.01M3.5 15h.01" {...p} />}
      {icon === "fence" && <path d="M3 17V6l2-2 2 2v11M13 17V6l2-2 2 2v11M3 9h14M3 14h14" {...p} />}
      {icon === "check" && <path d="M4 10.5l4 4 8-9" {...p} />}
      {icon === "cross" && <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" {...p} />}
      {icon === "tool" && <path d="M12.5 3.5a3.8 3.8 0 0 0-4.6 5L3.5 13l3.5 3.5 4.5-4.4a3.8 3.8 0 0 0 5-4.6l-2.3 2.3-2.4-.5-.5-2.4z" {...p} />}
      {icon === "arrow" && <path d="M4 10h12M11 5l5 5-5 5" {...p} />}
      {icon === "layout" && (
        <>
          <rect x="2.5" y="3.5" width="15" height="13" rx="2" {...p} />
          <path d="M2.5 7.5h15M7.5 7.5v9" {...p} />
        </>
      )}
      {icon === "palette" && (
        <>
          <path d="M10 2.8a7.2 7.2 0 1 0 0 14.4c1.2 0 1.6-.9 1.1-1.8-.6-1-.1-2.2 1.2-2.2h1.8a3.1 3.1 0 0 0 3.1-3.1C17.2 6 14 2.8 10 2.8z" {...p} />
          <circle cx="6.6" cy="9" r="0.9" fill="currentColor" />
          <circle cx="9.4" cy="6" r="0.9" fill="currentColor" />
          <circle cx="13" cy="7.2" r="0.9" fill="currentColor" />
        </>
      )}
      {icon === "cursor" && <path d="M4 3l11.5 5.2-4.8 1.6 3.3 4.6-1.9 1.4-3.3-4.6L6 14.8z" {...p} />}
      {icon === "blocks" && (
        <>
          <rect x="2.5" y="2.5" width="6" height="6" rx="1.4" {...p} />
          <rect x="11.5" y="2.5" width="6" height="6" rx="1.4" {...p} />
          <rect x="2.5" y="11.5" width="6" height="6" rx="1.4" {...p} />
          <rect x="11.5" y="11.5" width="6" height="6" rx="1.4" {...p} />
        </>
      )}
      {icon === "plug" && <path d="M7 2.5v4M13 2.5v4M5 6.5h10v3a5 5 0 0 1-10 0zM10 14.5v3" {...p} />}
      {icon === "cloud" && <path d="M6 15.5h8.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.3 8 3.8 3.8 0 0 0 6 15.5z" {...p} />}
      {icon === "globe" && (
        <>
          <circle cx="10" cy="10" r="7.2" {...p} />
          <path d="M2.8 10h14.4M10 2.8c2 2 3 4.4 3 7.2s-1 5.2-3 7.2c-2-2-3-4.4-3-7.2s1-5.2 3-7.2z" {...p} />
        </>
      )}
      {icon === "bolt" && <path d="M11.2 2.5L4.5 11.2h5l-1 6.3 7-8.7h-5z" {...p} />}
      {icon === "lock" && (
        <>
          <rect x="4" y="8.8" width="12" height="8.5" rx="2.2" {...p} />
          <path d="M6.8 8.8V6.6a3.2 3.2 0 0 1 6.4 0v2.2M10 12.3v1.8" {...p} />
        </>
      )}
      {icon === "split" && <path d="M2.8 10h4.4M7.2 10c2.2 0 2.8-5 5.6-5h3.4M7.2 10c2.2 0 2.8 5 5.6 5h3.4M14.6 3l2 2-2 2M14.6 13l2 2-2 2" {...p} />}
      {icon === "server" && (
        <>
          <rect x="3" y="3" width="14" height="6" rx="1.6" {...p} />
          <rect x="3" y="11" width="14" height="6" rx="1.6" {...p} />
          <path d="M6 6h.01M6 14h.01M9.5 6h4.5M9.5 14h4.5" {...p} />
        </>
      )}
      {icon === "archive" && (
        <>
          <rect x="2.8" y="3.5" width="14.4" height="4" rx="1.2" {...p} />
          <path d="M4 7.5v7.6a1.6 1.6 0 0 0 1.6 1.6h8.8a1.6 1.6 0 0 0 1.6-1.6V7.5M8 10.8h4" {...p} />
        </>
      )}
      {icon === "rocket" && (
        <>
          <path d="M10 2.5c3 2 4.4 5.2 4.4 8.6v3.2H5.6v-3.2c0-3.4 1.4-6.6 4.4-8.6z" {...p} />
          <circle cx="10" cy="8.6" r="1.6" {...p} />
          <path d="M5.6 11.6L3 14.4v2l2.6-1.6M14.4 11.6l2.6 2.8v2l-2.6-1.6M8.4 16.8l1.6 1.4 1.6-1.4" {...p} />
        </>
      )}
      {icon === "undo" && <path d="M7 4.5L3.5 8 7 11.5M3.5 8h8.2a4.8 4.8 0 0 1 0 9.6H8" {...p} />}
      {icon === "plus" && <path d="M10 4v12M4 10h12" {...p} />}
      {icon === "user" && (
        <>
          <circle cx="10" cy="6.8" r="3.3" {...p} />
          <path d="M3.8 17c.7-3.4 3.1-5.3 6.2-5.3s5.5 1.9 6.2 5.3" {...p} />
        </>
      )}
    </svg>
  );
}
