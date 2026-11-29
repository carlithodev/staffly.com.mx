/** FaceSync's own icon set (thin stroke), taken from the app's source. */
const ICONS = {
  photo: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <circle cx="8.5" cy="10" r="1.4" />
      <path d="M5 17.5 9.5 13l3 3 3-3 3.5 3.5" />
    </>
  ),
  chart: <path d="M4 20h16M7 20v-6M12 20v-11M17 20v-4" />,
  export: <path d="M12 15V4M8.500 7.500 12 4l3.500 3.500M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />,
  logout: <path d="M14 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2M18 12H9M15 9l3 3-3 3" />,
  refresh: <path d="M21 12a9 9 0 1 1-2.640-6.360M21 4v5h-5" />,
  check: <path d="M5 12l4 4L19 7" />,
  chevron: <path d="M6 9l6 6 6-6" />,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  folderOpen: (
    <path d="M5 19a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.500l2 2H19a2 2 0 0 1 2 2M3.400 19l2.300-7a1 1 0 0 1 1-.700H21l-2.300 7a1 1 0 0 1-1 .700z" />
  ),
  folderPlus: (
    <path d="M3 7a2 2 0 0 1 2-2h3.500l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 11.500v5M9.500 14h5" />
  ),
  filePlus: <path d="M14 3v5h5M5 3h9l5 5v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1zM12 12v5M9.500 14.500h5" />,
  file: <path d="M6 3h8l4 4v14H6zM14 3v5h4" />,
  sheet: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 8l6 8M15 8l-6 8" />
    </>
  ),
  zoomIn: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M21 21l-5-5M10.500 8v5M8 10.500h5" />
    </>
  ),
  zoomOut: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M21 21l-5-5M8 10.500h5" />
    </>
  ),
  hand: (
    <path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11m0-1.500a1.500 1.500 0 0 1 3 0V11m0-1a1.500 1.500 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-5.200-3l-1.600-2.800a1.500 1.500 0 0 1 2.600-1.500L8 14" />
  ),
  rotate: <path d="M21 12a9 9 0 1 1-2.640-6.360M21 4v5h-5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  send: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  home: <path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z" />,
  screen: <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM9 20h6M12 17v3" />,
  down: <path d="M12 4v11M8 11l4 4 4-4M5 20h14" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
};

export type FaceIconName = keyof typeof ICONS;

export function FaceIcon({ name, className }: { name: FaceIconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-[1em] w-[1em] shrink-0 ${className ?? ""}`}
    >
      {ICONS[name]}
    </svg>
  );
}
