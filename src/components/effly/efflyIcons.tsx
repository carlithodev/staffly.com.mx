/** UI icons of the E-ffly demo: one 24-unit grid, 1.8 stroke. */
const ICONS = {
  box: <path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8" />,
  list: <path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01" />,
  users: <path d="M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2.500 20a6.500 6.500 0 0 1 13 0M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.200a6.500 6.500 0 0 1 3.500 5.800" />,
  chart: <path d="M4 20h16M7 20v-6M12 20V8M17 20v-9" />,
  calendar: <path d="M5 6h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zM4 10.500h16M8 3.500V7M16 3.500V7" />,
  gear: <path d="M12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM12 2.500v3M12 18.500v3M4.200 7l2.600 1.500M17.200 15.500l2.600 1.500M4.200 17l2.600-1.500M17.200 8.500l2.600-1.500" />,
  book: <path d="M5 4.500h10a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM5 16.500a3 3 0 0 1 3-3h10" />,
  flame: <path d="M12 3c.500 3.500 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 .900-3.300 2-4.500.300 1.600 1 2.400 2 2.800C11.500 9 11 6 12 3z" />,
  cart: <path d="M3 4.500h2.500l2 11h10l2-8H6.500M9 20h.01M16.500 20h.01" />,
  wrench: <path d="M14.500 6.500a4.500 4.500 0 0 1 5.700-1.300l-2.900 2.900 1 2.600 2.600 1 .300-.300a4.500 4.500 0 0 1-6 4.700L8.500 22.500a2.100 2.100 0 0 1-3-3l6.700-6.700a4.500 4.500 0 0 1 2.300-6.300z" />,
  shoe: <path d="M3 8l2-2c1 2 3 3 5 3l7 4c2 1 4 1.200 4 4v1H3zM3 15.500h18M10 9l-1 2M12.500 10.500l-1 2" />,
  bread: <path d="M4 12c-1.500-1-1-5 3-5h10c4 0 4.500 4 3 5v6.500H4zM9 8.500l-1 3M13 8.500l-1 3M17 8.500l-1 3" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  send: <path d="M5 12h14M13 6l6 6-6 6" />,
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 20.500a2.200 2.200 0 0 0 4 0" />,
  truck: <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  plug: <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4" />,
};

export type EfflyIconName = keyof typeof ICONS;

export function EfflyIcon({ name, className }: { name: EfflyIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-[1em] w-[1em] shrink-0 ${className ?? ""}`}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
