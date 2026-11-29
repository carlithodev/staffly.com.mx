import type { StageId } from "@/lib/method";
import { AZURE, Block, Check, EDGE, Glint, GlyphDefs, LIGHT, Line, NAVY, PALE, Solid } from "./glyphKit";

/**
 * The illustration for each stage in the Metodología menus (desktop panel and
 * mobile accordion). Same toy plastic and 104×72 box as `SolutionGlyph` (Ian,
 * 2026-11-26: "los iconos caros como en soluciones"), each one a literal
 * picture of its stage. Raw hex is fine here: this is artwork.
 */

/** A magnifying glass: lens centred on (cx, cy), handle towards the bottom right. */
function Lens({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const h = r * 0.72;
  return (
    <>
      <path d={`M${cx + h} ${cy + h}l${r * 0.75} ${r * 0.75}`} stroke={EDGE.navy} strokeWidth={r * 0.55} strokeLinecap="round" transform="translate(0 1.6)" />
      <path d={`M${cx + h} ${cy + h}l${r * 0.75} ${r * 0.75}`} stroke="url(#sg-navy)" strokeWidth={r * 0.55} strokeLinecap="round" />
      <circle cx={cx} cy={cy + 1.6} r={r} fill={EDGE.navy} />
      <circle cx={cx} cy={cy} r={r} fill="url(#sg-navy)" />
      <circle cx={cx} cy={cy} r={r * 0.7} fill="#eaf4ff" />
      <path d={`M${cx - r * 0.42} ${cy - r * 0.18}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.38}-${r * 0.3}`} stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </>
  );
}

const SHAPES: Record<StageId, React.ReactNode> = {
  // The client's operation on a clipboard, read closely; and what it shows.
  analysis: (
    <>
      <Block x={5} y={8} w={46} h={58} r={8} tone="board" depth={3} />
      <rect x="17" y="4" width="22" height="9" rx="4" fill={EDGE.azure} transform="translate(0 1.4)" />
      <rect x="17" y="4" width="22" height="9" rx="4" fill="url(#sg-azure)" />
      <Glint x={20} y={6.4} w={8} />
      {[19, 31, 43].map((y, i) => (
        <g key={y}>
          {i < 2 ? <Check cx={14.5} cy={y + 2} r={4} /> : <circle cx="14.5" cy={y + 2} r="3.3" fill="#ffffff" stroke={PALE} strokeWidth="1.6" />}
          <Line x={22} y={y} w={i === 1 ? 16 : 21} c={NAVY} h={3} />
          <Line x={22} y={y + 5} w={13} />
        </g>
      ))}
      <Line x={11} y={56} w={22} />
      <Block x={60} y={5} w={40} h={28} r={7} tone="sky" depth={2.4} />
      {[
        { x: 66, h: 8 },
        { x: 73, h: 13 },
        { x: 80, h: 10 },
        { x: 87, h: 17 },
      ].map((b, i) => (
        <rect key={b.x} x={b.x} y={27 - b.h} width="5" height={b.h} rx="2" fill={i === 3 ? "url(#sg-azure)" : "#ffffff"} />
      ))}
      <Lens cx={64} cy={48} r={12} />
      <path d="M58.5 48.4l3.6 3.6 7.4-8.2" stroke={AZURE} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),

  // The system drawn before it's built: its parts and how they connect, and the pen.
  architecture: (
    <>
      <Block x={3} y={5} w={72} h={60} r={9} tone="board" depth={3} />
      {[16, 28, 40, 52].map((y) => (
        <path key={y} d={`M8 ${y}h62`} stroke="#e6eefc" strokeWidth="0.8" />
      ))}
      {[18, 32, 46, 60].map((x) => (
        <path key={x} d={`M${x} 9v52`} stroke="#e6eefc" strokeWidth="0.8" />
      ))}
      <path d="M38 24v6M38 30H21v8M38 30h17v8" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2.2 2.4" fill="none" />
      <Block x={26} y={11} w={24} h={12} r={4} tone="navy" depth={1.8} />
      <Line x={30} y={15.6} w={12} c="#ffffff" h={2.6} />
      <Block x={9} y={39} w={24} h={14} r={4} tone="azure" depth={1.8} />
      <Line x={13} y={44} w={12} c="#ffffff" h={2.4} />
      <Block x={43} y={39} w={24} h={14} r={4} tone="sky" depth={1.8} />
      <Line x={47} y={44} w={12} c={NAVY} h={2.4} />
      <g transform="translate(-3 1) rotate(34 88 37)">
        <rect x="82" y="9" width="11" height="34" rx="4" fill={EDGE.navy} transform="translate(1.5 1.1)" />
        <rect x="82" y="9" width="11" height="34" rx="4" fill="url(#sg-navy)" />
        <rect x="82" y="29" width="11" height="8" fill="url(#sg-azure)" />
        <path d="M82 43h11l-5.5 13z" fill="url(#sg-sky)" />
        <path d="M86.2 52.6L87.5 56l1.3-3.4z" fill={NAVY} />
        <path d="M85 12.5v13" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </>
  ),

  // A code editor being written, and its badge.
  development: (
    <>
      <Block x={3} y={5} w={76} h={58} r={9} tone="navy" depth={3} />
      <circle cx="10.5" cy="12" r="1.8" fill="#ff6b6b" />
      <circle cx="16" cy="12" r="1.8" fill="#ffd36b" />
      <circle cx="21.5" cy="12" r="1.8" fill="#58e0a6" />
      <rect x="3" y="18" width="76" height="1.2" fill="#ffffff" fillOpacity="0.08" />
      {[
        { y: 25, x: 16, w: 18, c: "#7fb6ff" },
        { y: 31, x: 22, w: 26, c: "#ffffff" },
        { y: 37, x: 22, w: 14, c: "#58e0a6" },
        { y: 37, x: 39, w: 12, c: "#7fb6ff" },
        { y: 43, x: 28, w: 22, c: "#ffd36b" },
        { y: 49, x: 22, w: 18, c: "#ffffff" },
        { y: 55, x: 16, w: 8, c: "#7fb6ff" },
      ].map((l) => (
        <rect key={`${l.x}-${l.y}`} x={l.x} y={l.y} width={l.w} height="2.8" rx="1.4" fill={l.c} fillOpacity={l.c === "#ffffff" ? 0.75 : 1} />
      ))}
      {[25, 31, 37, 43, 49, 55].map((y) => (
        <rect key={y} x="8" y={y} width="4" height="2.8" rx="1.4" fill="#ffffff" fillOpacity="0.18" />
      ))}
      <rect x="52" y="42" width="1.8" height="8" rx="0.9" fill="#ffffff" />
      <Block x={66} y={34} w={34} h={30} r={9} tone="azure" depth={2.8} />
      <Glint x={72} y={36.8} w={10} />
      <path d="M77 43l-5 6 5 6M89 43l5 6-5 6M85 41l-4 16" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),

  // The new system plugging into what the client already has.
  integration: (
    <>
      <Block x={4} y={12} w={40} h={46} r={10} tone="board" depth={3} />
      <Glint x={11} y={14.6} w={12} />
      <circle cx="24" cy="36.6" r="12.5" fill={EDGE.navy} />
      <circle cx="24" cy="35" r="12.5" fill="url(#sg-navy)" />
      <rect x="18" y="29.5" width="3.4" height="9" rx="1.7" fill="#0b1433" />
      <rect x="26.6" y="29.5" width="3.4" height="9" rx="1.7" fill="#0b1433" />
      <path d="M48.5 30.5l-3-2.5M48.5 39.5l-3 2.5M50 35h-3.6" stroke={AZURE} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="51" y="30" width="9" height="3.2" rx="1.6" fill="#c9d4ea" />
      <rect x="51" y="37" width="9" height="3.2" rx="1.6" fill="#c9d4ea" />
      <Block x={58} y={22} w={26} h={26} r={8} tone="azure" depth={2.8} />
      <Glint x={63} y={24.8} w={8} />
      <path d="M84 35c9 0 9 12 16 12" stroke={EDGE.navy} strokeWidth="5" strokeLinecap="round" fill="none" transform="translate(0 1.4)" />
      <path d="M84 35c9 0 9 12 16 12" stroke="url(#sg-navy)" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="71" cy="35" r="3.2" fill="#ffffff" fillOpacity="0.9" />
    </>
  ),

  // Where the system lives: its server, its database and the cloud.
  infrastructure: (
    <>
      <path d="M44 20c6-2 9-2 13 1" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 2.6" fill="none" />
      <path d="M44 48h8" stroke={LIGHT} strokeWidth="1.8" strokeLinecap="round" strokeDasharray="2 2.6" fill="none" />
      <Block x={6} y={5} w={34} h={61} r={8} tone="navy" depth={3} />
      {[10, 27, 44].map((y) => (
        <g key={y}>
          <rect x="10.5" y={y} width="25" height="13" rx="3.4" fill="#ffffff" fillOpacity="0.12" />
          <Line x={14} y={y + 5} w={11} c="#7fb6ff" h={2.6} />
          <circle cx="31" cy={y + 6.5} r="1.9" fill={y === 27 ? "#ffd36b" : "#58e0a6"} />
        </g>
      ))}
      <path d="M10 8.5h10" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.6" strokeLinecap="round" />
      <Solid d="M56 37v22c0 5 9 8.5 20 8.5s20-3.5 20-8.5V37z" tone="azure" depth={2} />
      <path d="M56 45c0 5 9 8.5 20 8.5s20-3.5 20-8.5M56 52.5c0 5 9 8.5 20 8.5s20-3.5 20-8.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.6" fill="none" />
      <ellipse cx="76" cy="37" rx="20" ry="8.5" fill="url(#sg-sky)" />
      <path d="M64 35c3-2.4 7-3.4 12-3.4" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <Solid d="M60 23a8.5 8.5 0 0 1 2.4-16.7A11.6 11.6 0 0 1 84 4.5a8.2 8.2 0 0 1 8 11.6 6.8 6.8 0 0 1-2.4 6.9z" tone="sky" depth={2.2} />
      <path d="M64 8.2c2.4-2.2 5.4-3 8.4-2.6" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </>
  ),

  // Every test passing before it goes live.
  testing: (
    <>
      <Block x={44} y={8} w={57} h={56} r={9} tone="board" depth={3} />
      <Glint x={51} y={10.6} w={14} />
      {[17, 28, 39].map((y) => (
        <g key={y}>
          <Check cx={54.5} cy={y + 2.5} r={4} fill="#22b86a" />
          <Line x={62} y={y} w={y === 28 ? 20 : 26} c={NAVY} h={3} />
          <Line x={62} y={y + 5} w={14} />
        </g>
      ))}
      <rect x="51" y="53" width="43" height="4" rx="2" fill="#e3ecfb" />
      <rect x="51" y="53" width="43" height="4" rx="2" fill="url(#sg-azure)" />
      <Solid d="M24 6l18 6.4v15.6c0 13.6-7.6 24-18 29.6-10.4-5.6-18-16-18-29.6V12.4z" tone="azure" depth={3} />
      <path d="M12 15.4l9-3.2" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M15.4 31.4l6 6 11.4-12.6" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),

  // Lift-off.
  launch: (
    <>
      {[
        { cx: 16, cy: 60, r: 8.5 },
        { cx: 28, cy: 63, r: 6.5 },
        { cx: 8, cy: 64.5, r: 5 },
      ].map((c) => (
        <g key={c.cx}>
          <circle cx={c.cx} cy={c.cy + 1.6} r={c.r} fill={EDGE.sky} />
          <circle cx={c.cx} cy={c.cy} r={c.r} fill="url(#sg-sky)" />
        </g>
      ))}
      <path d="M86 10l1.2 3.4 3.4 1.2-3.4 1.2L86 19.2l-1.2-3.4-3.4-1.2 3.4-1.2z" fill={AZURE} />
      <circle cx="96" cy="26" r="1.8" fill={LIGHT} />
      <circle cx="74" cy="6" r="1.4" fill={LIGHT} />
      <g transform="translate(52 36) rotate(42)">
        <path d="M-5.5 15.5Q0 33 5.5 15.5z" fill="url(#sg-flame)" />
        <path d="M-2.6 15.5Q0 25 2.6 15.5z" fill="#fff1c2" />
        <path d="M-11.5 2l-8 11.5v4.5l8-4z" fill={EDGE.azure} />
        <path d="M11.5 2l8 11.5v4.5l-8-4z" fill="url(#sg-azure)" />
        <rect x="-7" y="11" width="14" height="5.5" rx="2" fill="url(#sg-navy)" />
        <path d="M0-30C10.5-21 13-7 11.6 12H-11.6C-13-7-10.5-21 0-30z" fill="url(#sg-board)" />
        <path d="M0-30C6-24.8 9.6-18 11-11H-11C-9.6-18-6-24.8 0-30z" fill="url(#sg-azure)" />
        <circle cx="0" cy="-1" r="5.6" fill={EDGE.navy} />
        <circle cx="0" cy="-1" r="4.2" fill="#7fc6ff" />
        <path d="M-2.4-2.6a2.8 2.8 0 0 1 2.4-1.4" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" fill="none" />
        <path d="M-7-6c-.6 4-.6 8 0 13" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M-11.5 2l-8 11.5v4.5l8-4z" fill="url(#sg-azure)" transform="translate(0.4 -0.6)" />
      </g>
    </>
  ),
};

export function MethodGlyph({ id, className }: { id: StageId; className?: string }) {
  return (
    <svg viewBox="0 0 104 72" fill="none" aria-hidden="true" className={className}>
      <GlyphDefs />
      {SHAPES[id]}
    </svg>
  );
}
