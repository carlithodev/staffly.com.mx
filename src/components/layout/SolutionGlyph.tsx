/**
 * The illustration on each card of the Soluciones panel (and the mobile menu).
 *
 * Literal, so they read at thumbnail size, and in the same toy plastic as the
 * page illustrations and E-ffly (Ian, 2026-11-26: "que se vean caros"); the
 * pieces are in glyphKit. Raw hex is fine here: this is artwork.
 */

import { AZURE, Block, EDGE, Glint, GlyphDefs, LIGHT, Line, NAVY, PALE, Person } from "./glyphKit";

export type GlyphKind = "agent" | "erp" | "app" | "software" | "web" | "ecommerce" | "saas";

const SHAPES: Record<GlyphKind, React.ReactNode> = {
  // E-ffly next to what it runs by itself: mail, chat and tasks being ticked off.
  agent: (
    <>
      <defs>
        <linearGradient id="agent-shell" x1="0.1" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#f3f8ff" />
          <stop offset="0.5" stopColor="#dfebff" />
          <stop offset="1" stopColor="#a9c9ff" />
        </linearGradient>
        <linearGradient id="agent-visor" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor={NAVY} />
          <stop offset="1" stopColor="#0c1736" />
        </linearGradient>
      </defs>
      <path d="M15.5 4.5c.9 5.2 2.8 7.1 8 8-5.2.9-7.1 2.8-8 8-.9-5.2-2.8-7.1-8-8 5.2-.9 7.1-2.8 8-8z" fill={AZURE} />
      <circle cx="27" cy="23.5" r="2" fill={LIGHT} />

      <rect x="36" y="2" width="66" height="58" rx="10" fill="#ffffff" stroke={PALE} strokeWidth="2" />
      <rect x="43.5" y="8.5" width="13" height="13" rx="4.2" fill={AZURE} />
      <rect x="46" y="11.6" width="8" height="6.8" rx="1.5" fill="#ffffff" />
      <path d="M46.8 13l3.2 2.5 3.2-2.5" stroke={AZURE} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="43.5" y="25" width="13" height="13" rx="4.2" fill={LIGHT} />
      <path d="M47.5 28.2h5a1.6 1.6 0 0 1 1.6 1.6v2.6a1.6 1.6 0 0 1-1.6 1.6h-2.4l-2.1 1.7V34h-.5a1.6 1.6 0 0 1-1.6-1.6v-2.6a1.6 1.6 0 0 1 1.6-1.6z" fill="#ffffff" />
      <rect x="61" y="10.2" width="20" height="3.4" rx="1.7" fill={NAVY} />
      <rect x="61" y="16.6" width="13" height="2.8" rx="1.4" fill={PALE} />
      <rect x="61" y="26.7" width="16" height="3.4" rx="1.7" fill={NAVY} />
      <rect x="61" y="33.1" width="20" height="2.8" rx="1.4" fill={PALE} />
      <rect x="61" y="43.2" width="18" height="3.4" rx="1.7" fill={NAVY} />
      <rect x="61" y="49.6" width="12" height="2.8" rx="1.4" fill={PALE} />
      {[15, 31.5].map((y) => (
        <g key={y} transform={`translate(91.5 ${y})`}>
          <circle r="4.8" fill={AZURE} />
          <path d="M-2.2.1l1.6 1.6 2.9-3.2" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="91.5" cy="48" r="4" stroke={PALE} strokeWidth="2" />
      <path d="M91.5 44a4 4 0 0 1 3.5 5.9" stroke={AZURE} strokeWidth="2" strokeLinecap="round" />

      <g transform="rotate(-8 25 50)">
        <rect x="2" y="31" width="46" height="38.5" rx="18.8" fill="url(#agent-shell)" stroke="#ffffff" strokeWidth="2" />
        <rect x="8" y="37.5" width="34" height="22" rx="10.8" fill="url(#agent-visor)" />
        <path d="M12.4 45a6.4 6.4 0 0 1 5.6-4.6" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
        {[15.2, 28].map((x) => (
          <g key={x}>
            <rect x={x} y="42.2" width="7.6" height="12.6" rx="3.8" fill="#4fb4ff" opacity="0.28" />
            <rect x={x + 1.5} y="43.7" width="4.6" height="9.6" rx="2.3" fill="#8fdcff" />
          </g>
        ))}
      </g>
      <rect
        x="40.5"
        y="54"
        width="13.5"
        height="15"
        rx="6.75"
        fill="url(#agent-shell)"
        stroke="#ffffff"
        strokeWidth="2"
        transform="rotate(14 47 61)"
      />
    </>
  ),

  // The business on one board (ERP) and the people it sells to (CRM).
  erp: (
    <>
      <Block x={3} y={6} w={66} h={50} r={9} tone="board" depth={3} />
      <circle cx="10" cy="12.5" r="1.7" fill={AZURE} />
      <circle cx="15.5" cy="12.5" r="1.7" fill={LIGHT} />
      <Line x={22} y={11.2} w={20} />
      <Line x={10} y={19} w={22} c={NAVY} h={3.4} />
      {[
        { x: 10, h: 12, c: "url(#sg-sky)" },
        { x: 19, h: 20, c: "url(#sg-sky)" },
        { x: 28, h: 15, c: "url(#sg-sky)" },
        { x: 37, h: 26, c: "url(#sg-azure)" },
      ].map((b) => (
        <rect key={b.x} x={b.x} y={50 - b.h} width="6.5" height={b.h} rx="2.4" fill={b.c} />
      ))}
      <circle cx="58" cy="20" r="6.2" fill="none" stroke={PALE} strokeWidth="3.6" />
      <path d="M58 13.8a6.2 6.2 0 0 1 5.8 8.4" fill="none" stroke={AZURE} strokeWidth="3.6" strokeLinecap="round" />
      <Block x={50} y={33} w={51} h={33} r={9} tone="board" depth={3} />
      <Glint x={57} y={35.5} w={14} />
      <circle cx="62" cy="49.5" r="8" fill="url(#sg-azure)" />
      <Person cx={62} cy={50} s={1.05} />
      <Line x={74} y={42.5} w={20} c={NAVY} h={3.4} />
      <Line x={74} y={49.5} w={15} />
      <rect x="74" y="55.5" width="9" height="4.6" rx="2.3" fill="url(#sg-azure)" />
      <rect x="85" y="55.5" width="9" height="4.6" rx="2.3" fill={PALE} />
    </>
  ),

  // A phone running an actual app, and its notification.
  app: (
    <>
      <Block x={4} y={30} w={25} h={24} r={7} tone="board" depth={2.4} />
      <path d="M9 47l5-6 4 3 6-8" stroke={AZURE} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Line x={9} y={35} w={10} />
      <g transform="rotate(-7 52 35)">
        <rect x="35" y="4" width="35" height="60" rx="10" fill={EDGE.navy} transform="translate(2.2 1.6)" />
        <rect x="35" y="4" width="35" height="60" rx="10" fill="url(#sg-navy)" />
        <rect x="38.2" y="7.4" width="28.6" height="53.2" rx="7.2" fill="#f4f8ff" />
        <rect x="47.5" y="9.8" width="10" height="2.4" rx="1.2" fill={NAVY} />
        <rect x="41.2" y="15" width="22.4" height="12" rx="3.8" fill="url(#sg-azure)" />
        <Line x={44} y={18.6} w={11} c="#ffffff" h={2.3} />
        <Line x={44} y={22.8} w={7} c="#bfe0ff" h={2.1} />
        {[
          { x: 41.2, y: 30.5, c: "url(#sg-sky)" },
          { x: 53.2, y: 30.5, c: "url(#sg-navy)" },
          { x: 41.2, y: 41.5, c: "url(#sg-navy)" },
          { x: 53.2, y: 41.5, c: "url(#sg-azure)" },
        ].map((t) => (
          <rect key={`${t.x}-${t.y}`} x={t.x} y={t.y} width="10.4" height="9.4" rx="3.1" fill={t.c} />
        ))}
        <rect x="47" y="55" width="11" height="2" rx="1" fill="#b9c8e4" />
        <path d="M40 8.3c3-1 8-1.2 12-1" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g transform="rotate(5 82 14)">
        <Block x={64} y={5} w={36} h={17} r={8.5} tone="board" depth={2.4} />
        <circle cx="72.5" cy="13.5" r="4.4" fill="url(#sg-azure)" />
        <path d="M70.6 13.6l1.4 1.4 2.6-2.8" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Line x={79.5} y={10.5} w={15} c={NAVY} h={2.8} />
        <Line x={79.5} y={15.6} w={10} />
      </g>
      <circle cx="98" cy="5.5" r="3.4" fill="#ff5d5d" />
    </>
  ),

  // A screen whose layout is missing one piece: the one made to fit.
  software: (
    <>
      <rect x="37" y="53" width="16" height="9" rx="2" fill="url(#sg-sky)" />
      <rect x="28" y="60.5" width="34" height="6.5" rx="3.25" fill={EDGE.navy} transform="translate(0 1.6)" />
      <rect x="28" y="60.5" width="34" height="6.5" rx="3.25" fill="url(#sg-navy)" />
      <Block x={4} y={3} w={82} h={52} r={9} tone="navy" depth={2.8} />
      <rect x="8" y="7" width="74" height="44" rx="5.5" fill="#f4f8ff" />
      <rect x="11.5" y="10.5" width="14" height="37" rx="3.5" fill="#dfeafd" />
      <rect x="14.5" y="14" width="8" height="2.6" rx="1.3" fill={AZURE} />
      <Line x={14.5} y={20} w={8} c="#ffffff" />
      <Line x={14.5} y={26} w={6} c="#ffffff" />
      <rect x="29" y="10.5" width="23" height="15" rx="3.5" fill="url(#sg-azure)" />
      <path d="M32.5 21.5l4-4 3.5 2.5 6-6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="55" y="10.5" width="23.5" height="15" rx="3.5" fill="#ffffff" stroke={PALE} strokeWidth="1.2" />
      <Line x={59} y={15} w={14} c={NAVY} h={2.8} />
      <Line x={59} y={20} w={9} />
      <rect x="29" y="29" width="49.5" height="18.5" rx="3.5" fill="#ffffff" stroke={PALE} strokeWidth="1.2" />
      <Line x={33} y={34} w={16} c={NAVY} h={2.8} />
      <Line x={33} y={39.5} w={11} />
      <path
        d="M57 32h4.4a2.6 2.6 0 1 1 5.2 0H71a1.8 1.8 0 0 1 1.8 1.8v4.2a2.6 2.6 0 1 0 0 5.2v1.6A1.8 1.8 0 0 1 71 46.6H58.8A1.8 1.8 0 0 1 57 44.8z"
        fill="#eaf2ff"
        stroke={LIGHT}
        strokeWidth="1.1"
        strokeDasharray="2 1.6"
      />
      <g transform="translate(88 48) rotate(14) scale(1.15) translate(-65 -39)">
        <path
          d="M57 32h4.4a2.6 2.6 0 1 1 5.2 0H71a1.8 1.8 0 0 1 1.8 1.8v4.2a2.6 2.6 0 1 0 0 5.2v1.6A1.8 1.8 0 0 1 71 46.6H58.8A1.8 1.8 0 0 1 57 44.8z"
          fill={EDGE.azure}
          transform="translate(0 1.7)"
        />
        <path
          d="M57 32h4.4a2.6 2.6 0 1 1 5.2 0H71a1.8 1.8 0 0 1 1.8 1.8v4.2a2.6 2.6 0 1 0 0 5.2v1.6A1.8 1.8 0 0 1 71 46.6H58.8A1.8 1.8 0 0 1 57 44.8z"
          fill="url(#sg-azure)"
        />
        <path d="M59 34.5h3" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <path d="M92.5 30.5c2 1 3.6 2.8 4.4 5" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1 3" fill="none" />
    </>
  ),

  // A site in its browser, the same site on a phone, and the click on its button.
  web: (
    <>
      <Block x={3} y={5} w={78} h={56} r={9} tone="board" depth={3} />
      <path d="M3 14a9 9 0 0 1 9-9h60a9 9 0 0 1 9 9v2H3z" fill="url(#sg-sky)" />
      <circle cx="10" cy="10.6" r="1.7" fill={AZURE} />
      <circle cx="15.3" cy="10.6" r="1.7" fill="#ffffff" />
      <circle cx="20.6" cy="10.6" r="1.7" fill="#ffffff" />
      <rect x="28" y="8.4" width="34" height="4.4" rx="2.2" fill="#ffffff" fillOpacity="0.75" />
      <Line x={9} y={22.5} w={28} c={NAVY} h={4.2} />
      <Line x={9} y={29.5} w={20} c={NAVY} h={4.2} />
      <Line x={9} y={37} w={24} />
      <rect x="9" y="43" width="18" height="7.4" rx="3.7" fill="url(#sg-azure)" />
      <rect x="43" y="21" width="31" height="31" rx="6" fill="url(#sg-sky)" />
      <circle cx="65" cy="29" r="3.6" fill="#ffffff" />
      <path d="M43 45l9-9 7 6 5-4 10 9v1a5 5 0 0 1-5 5H49a6 6 0 0 1-6-6z" fill="url(#sg-azure)" />
      <g transform="rotate(6 90 47)">
        <rect x="79" y="27" width="22" height="41" rx="6" fill={EDGE.navy} transform="translate(1.6 1.4)" />
        <rect x="79" y="27" width="22" height="41" rx="6" fill="url(#sg-navy)" />
        <rect x="81.5" y="30" width="17" height="35" rx="3.8" fill="#f4f8ff" />
        <rect x="84" y="33.5" width="12" height="9" rx="2.4" fill="url(#sg-sky)" />
        <Line x={84} y={45.5} w={10} c={NAVY} h={2.4} />
        <Line x={84} y={50} w={7} />
        <rect x="84" y="55" width="8" height="4.2" rx="2.1" fill="url(#sg-azure)" />
      </g>
      <path d="M22 45.5l0.2 12.6 3.3-3.1 2.4 5.2 2.6-1.2-2.4-5.1 4.6-0.4z" fill={NAVY} stroke="#ffffff" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M17.5 42.5l-2-2M21.5 40.5V38M14.8 46.5H12.3" stroke={AZURE} strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),

  // A product in the store, the card it's paid with and the bag it goes in.
  ecommerce: (
    <>
      <g transform="rotate(10 84 15)">
        <Block x={67} y={4} w={33} h={21} r={4.5} tone="navy" depth={2.2} />
        <rect x="71" y="9" width="7" height="5.4" rx="1.4" fill="#ffd27a" />
        <Line x={71} y={18.5} w={22} c="#7d8fc4" h={2.2} />
      </g>
      <Block x={3} y={5} w={50} h={61} r={10} tone="board" depth={3} />
      <rect x="8" y="10" width="40" height="27" rx="7" fill="url(#sg-sky)" />
      <path
        d="M21.5 17l4.5-2.4c1 1.6 2.6 2.4 4 2.4s3-.8 4-2.4l4.5 2.4 2.5 6-4 1.6V33H23v-8.4l-4 1.6z"
        fill="url(#sg-azure)"
      />
      <path d="M26 15c1.2 1.4 2.6 2 4 2" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <Line x={8} y={42} w={26} c={NAVY} h={3.6} />
      <Line x={8} y={48.5} w={16} c={AZURE} h={4} />
      <circle cx="42" cy="54" r="6.5" fill="url(#sg-azure)" />
      <path d="M42 50.8v6.4M38.8 54h6.4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M68 33v-4a8.5 8.5 0 0 1 17 0v4" stroke={NAVY} strokeWidth="3.4" strokeLinecap="round" fill="none" />
      <path d="M58 32.5h37.5l3 30a5 5 0 0 1-5 5.5H60a5 5 0 0 1-5-5.5z" fill={EDGE.azure} transform="translate(0 2.6)" />
      <path d="M58 32.5h37.5l3 30a5 5 0 0 1-5 5.5H60a5 5 0 0 1-5-5.5z" fill="url(#sg-azure)" />
      <path d="M61 37h10" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="68" cy="36.5" r="1.6" fill={NAVY} />
      <circle cx="85" cy="36.5" r="1.6" fill={NAVY} />
      <path d="M71.5 51.5l3.4 3.4 6.6-7.4" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),

  // The platform in the cloud, with its users, their plans and the layers it runs on.
  saas: (
    <>
      <path
        d="M17 33a11 11 0 0 1 3-21.6A15 15 0 0 1 48 9a10.5 10.5 0 0 1 9 15.2A8.6 8.6 0 0 1 54 33z"
        fill={EDGE.sky}
        transform="translate(0 2.6)"
      />
      <path d="M17 33a11 11 0 0 1 3-21.6A15 15 0 0 1 48 9a10.5 10.5 0 0 1 9 15.2A8.6 8.6 0 0 1 54 33z" fill="url(#sg-sky)" />
      <path d="M22 14.5c3-3 7-4 11-3.4" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="4" y={56 - i * 7} width="26" height="9" rx="3.6" fill={i === 2 ? EDGE.azure : EDGE.sky} transform="translate(0 1.8)" />
          <rect x="4" y={56 - i * 7} width="26" height="9" rx="3.6" fill={i === 2 ? "url(#sg-azure)" : "url(#sg-sky)"} />
        </g>
      ))}
      <Block x={36} y={24} w={65} h={44} r={9} tone="board" depth={3} />
      <Glint x={44} y={26.6} w={16} />
      {[
        { cx: 46.5, c: "url(#sg-azure)" },
        { cx: 56.5, c: "url(#sg-navy)" },
        { cx: 66.5, c: "url(#sg-sky)" },
      ].map((p) => (
        <g key={p.cx}>
          <circle cx={p.cx} cy="36" r="5" fill={p.c} />
          <Person cx={p.cx} cy={36.6} s={0.66} />
        </g>
      ))}
      <rect x="80" y="31.5" width="14.5" height="8.6" rx="4.3" fill="url(#sg-azure)" />
      <circle cx="90.3" cy="35.8" r="2.9" fill="#ffffff" />
      <Line x={42} y={47} w={30} c={NAVY} h={3.2} />
      <Line x={42} y={53} w={20} />
      <rect x="42" y="59" width="52.5" height="3.6" rx="1.8" fill="#e3ecfb" />
      <rect x="42" y="59" width="34" height="3.6" rx="1.8" fill="url(#sg-azure)" />
    </>
  ),
};

export function SolutionGlyph({ kind, className }: { kind: GlyphKind; className?: string }) {
  return (
    <svg viewBox="0 0 104 72" fill="none" aria-hidden="true" className={className}>
      <GlyphDefs />
      {SHAPES[kind]}
    </svg>
  );
}
