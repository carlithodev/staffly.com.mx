/**
 * Pieces of the Soluciones illustrations (artwork, so raw hex is fine here):
 * the same toy plastic as E-ffly, rounded volumes lit from the top left with a
 * darker edge underneath. Each one keeps the place it has in the first
 * illustration (AiAgentsArt); the others move it with a transform.
 */

/** Gradients. Goes once inside every illustration's svg. */
export function ArtDefs() {
  return (
    <defs>
      <linearGradient id="art-azure" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#3f97ff" />
        <stop offset="0.55" stopColor="#0f74fd" />
        <stop offset="1" stopColor="#0563ea" />
      </linearGradient>
      <linearGradient id="art-sky" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#dcebff" />
        <stop offset="1" stopColor="#a5c8ff" />
      </linearGradient>
      <linearGradient id="art-flap" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#a9d0ff" />
        <stop offset="1" stopColor="#5fa6ff" />
      </linearGradient>
      <linearGradient id="art-green" x1="0.1" y1="0" x2="0.7" y2="1">
        <stop offset="0" stopColor="#5fe890" />
        <stop offset="0.55" stopColor="#2fd46c" />
        <stop offset="1" stopColor="#1fbd5b" />
      </linearGradient>
      <linearGradient id="art-board" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0" stopColor="#e3efff" />
        <stop offset="1" stopColor="#bcd5ff" />
      </linearGradient>
      <linearGradient id="art-navy" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#3b4a7c" />
        <stop offset="1" stopColor="#1d2a55" />
      </linearGradient>
      <radialGradient id="art-floor">
        <stop offset="0" stopColor="#1b2342" stopOpacity="0.2" />
        <stop offset="1" stopColor="#1b2342" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

/** The dashed line that joins things. */
export function Thread({ d }: { d: string }) {
  return <path d={d} stroke="#b9cff5" strokeWidth="6" strokeLinecap="round" strokeDasharray="11 15" fill="none" />;
}

/** Contact shadow. */
export function Floor({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#art-floor)" />;
}

/** Outline of a gear; its rounded teeth come from the stroke it's drawn with. */
function gearPath(cx: number, cy: number, root: number, tip: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const at = (r: number, a: number) => `${(cx + r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)}`;
  const points = Array.from({ length: teeth }, (_, i) => {
    const a = i * step;
    return [at(root, a - step * 0.3), at(tip, a - step * 0.17), at(tip, a + step * 0.17), at(root, a + step * 0.3)].join("L");
  });
  return `M${points.join("L")}Z`;
}

export function Gear({ cx, cy, root, tip, teeth, fill, edge, hole }: { cx: number; cy: number; root: number; tip: number; teeth: number; fill: string; edge: string; hole: number }) {
  const d = gearPath(cx, cy, root, tip, teeth);
  return (
    <g strokeWidth={root * 0.2} strokeLinejoin="round">
      <path d={d} transform="translate(0 7)" fill={edge} stroke={edge} />
      <path d={d} fill={fill} stroke={fill} />
      <circle cx={cx} cy={cy + 2.5} r={hole} fill={edge} />
      <circle cx={cx} cy={cy + 5} r={hole - 2.5} fill="#ffffff" />
    </g>
  );
}

export function Mail() {
  return (
    <g transform="rotate(-9 108 162)">
      <rect x="38" y="121" width="140" height="98" rx="23" fill="#0552c4" />
      <rect x="38" y="113" width="140" height="98" rx="23" fill="url(#art-azure)" />
      <path d="M44 124c16 15 36 32 49 42 9 7 21 7 30 0 13-10 33-27 49-42-4-7-11-11-20-11H64c-9 0-16 4-20 11z" fill="url(#art-flap)" />
      <path d="M45 125c16 15 35 31 48 41 9 7 21 7 30 0 13-10 32-26 48-41" stroke="#0a5fe0" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M62 119h52" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Chat() {
  return (
    <g transform="rotate(6 330 78)">
      <path d="M330 24c32 0 57 24 57 55s-25 55-57 55c-9 0-18-2-26-6l-25 8c-3 1-5-1-4-4l8-23c-7-9-10-19-10-30 0-31 25-55 57-55z" transform="translate(0 8)" fill="#149a48" />
      <path d="M330 24c32 0 57 24 57 55s-25 55-57 55c-9 0-18-2-26-6l-25 8c-3 1-5-1-4-4l8-23c-7-9-10-19-10-30 0-31 25-55 57-55z" fill="url(#art-green)" />
      <path d="M293 52c8-11 20-17 34-18" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347" transform="translate(331 79) scale(4.7) translate(-12.1 -12.05)" fill="#ffffff" />
    </g>
  );
}

export function Tasks() {
  return (
    <g transform="rotate(7 534 194)">
      <rect x="466" y="112" width="138" height="178" rx="25" fill="#9bbdf2" />
      <rect x="466" y="103" width="138" height="178" rx="25" fill="url(#art-board)" />
      <rect x="478" y="117" width="114" height="152" rx="15" fill="#ffffff" />
      <rect x="507" y="94" width="56" height="27" rx="12" fill="#0552c4" />
      <rect x="507" y="89" width="56" height="27" rx="12" fill="url(#art-azure)" />
      <path d="M518 96h20" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
      {[
        { y: 140, w: 46, done: true },
        { y: 182, w: 36, done: true },
        { y: 224, w: 42, done: false },
      ].map(({ y, w, done }) => (
        <g key={y}>
          {done ? (
            <>
              <rect x="490" y={y} width="28" height="28" rx="9" fill="url(#art-azure)" />
              <path d={`M497.500 ${y + 14.500}l5 5 9-10.500`} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </>
          ) : (
            <rect x="491.500" y={y + 1.500} width="25" height="25" rx="8" fill="#f3f7ff" stroke="#bcd4fb" strokeWidth="3" />
          )}
          <rect x="528" y={y + 5} width={w} height="7" rx="3.500" fill={done ? "#2a3457" : "#c5d8f7"} />
          <rect x="528" y={y + 17} width={w * 0.62} height="5.500" rx="2.750" fill="#dbe8fd" />
        </g>
      ))}
    </g>
  );
}

export function Clock() {
  return (
    <g>
      <circle cx="562" cy="428" r="46" fill="#10204a" />
      <circle cx="562" cy="420" r="46" fill="url(#art-navy)" />
      <circle cx="562" cy="420" r="34" fill="#ffffff" />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x="560.500" y="391" width="3" height="7" rx="1.500" fill="#b7c6e4" transform={`rotate(${a} 562 420)`} />
      ))}
      <path d="M562 420v-19" stroke="#2a3457" strokeWidth="5" strokeLinecap="round" />
      <path d="M562 420l14 9" stroke="#016dfd" strokeWidth="5" strokeLinecap="round" />
      <circle cx="562" cy="420" r="4.500" fill="#2a3457" />
      <path d="M528 398c5-10 13-17 23-20" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

/* ---------- ERP & CRM ---------- */

const R = (x: number, y: number, w: number, h: number, r: number, fill: string) => <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />;

/** ERP & CRM's hero: the business on one board: numbers, sales by month, the mix. */
export function Board() {
  return (
    <g>
      {R(206, 52, 386, 286, 30, "#9bbdf2")}
      {R(206, 42, 386, 286, 30, "url(#art-board)")}
      <path d="M236 60c12-6 24-8 40-8h70" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" />
      {R(222, 58, 354, 254, 20, "#ffffff")}
      <circle cx="244" cy="80" r="5" fill="#0f74fd" />
      <circle cx="260" cy="80" r="5" fill="#a9c9ff" />
      {R(280, 75, 92, 10, 5, "#2a3457")}
      {R(486, 72, 74, 16, 8, "#eef4ff")}
      {/* Three figures */}
      {R(238, 104, 102, 62, 16, "url(#art-azure)")}
      {R(252, 120, 46, 9, 4.5, "#ffffff")}
      {R(252, 138, 66, 13, 6.5, "#ffffff")}
      <path d="M318 122l8-8 8 8" stroke="#bfe0ff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {[352, 464].map((x) => (
        <g key={x}>
          {R(x, 104, 98, 62, 16, "#f3f8ff")}
          {R(x + 14, 120, 40, 8, 4, "#a9c4ee")}
          {R(x + 14, 138, 58, 12, 6, "#2a3457")}
        </g>
      ))}
      {/* Sales by month */}
      {R(238, 182, 214, 114, 16, "#f3f8ff")}
      {[34, 52, 42, 66, 58, 80].map((h, i) => (
        <rect key={i} x={256 + i * 31} y={278 - h} width="18" height={h} rx="7" fill={i === 5 ? "url(#art-azure)" : "#c9dcfb"} />
      ))}
      <path d="M252 284h186" stroke="#dbe6f8" strokeWidth="3" strokeLinecap="round" />
      {/* The mix */}
      {R(464, 182, 98, 114, 16, "#f3f8ff")}
      <circle cx="513" cy="226" r="26" fill="none" stroke="#c9dcfb" strokeWidth="13" />
      <path d="M513 200a26 26 0 0 1 24.7 34" fill="none" stroke="#0f74fd" strokeWidth="13" strokeLinecap="round" />
      <path d="M537.7 234a26 26 0 0 1-21 17.8" fill="none" stroke="#2a3457" strokeWidth="13" strokeLinecap="round" />
      {R(484, 266, 58, 8, 4, "#a9c4ee")}
      {R(484, 280, 38, 7, 3.5, "#dbe6f8")}
    </g>
  );
}

/** A client, with their stage on the way to the sale. */
export function Client() {
  return (
    <g transform="rotate(-6 132 82)">
      {R(42, 32, 182, 108, 26, "#9bbdf2")}
      {R(42, 22, 182, 108, 26, "url(#art-board)")}
      <path d="M66 36c10-5 20-7 32-7h26" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="88" cy="66" r="24" fill="#0552c4" />
      <circle cx="88" cy="62" r="24" fill="url(#art-azure)" />
      <circle cx="88" cy="55" r="8.5" fill="#ffffff" />
      <path d="M72 78a16 13 0 0 1 32 0z" fill="#ffffff" />
      {R(122, 48, 76, 11, 5.5, "#2a3457")}
      {R(122, 66, 52, 9, 4.5, "#a9c4ee")}
      {/* Its stage: three steps, two done */}
      <path d="M66 108h120" stroke="#dbe6f8" strokeWidth="5" strokeLinecap="round" />
      <path d="M66 108h60" stroke="#0f74fd" strokeWidth="5" strokeLinecap="round" />
      {[66, 126, 186].map((x, i) => (
        <circle key={x} cx={x} cy="108" r="8" fill={i < 2 ? "#0f74fd" : "#ffffff"} stroke={i < 2 ? "#ffffff" : "#c9dcfb"} strokeWidth="3" />
      ))}
    </g>
  );
}

/** What's in stock. */
export function Box() {
  return (
    <g>
      <path d="M476 386l58-24 58 24v62l-58 24-58-24z" fill="#8fb2ea" transform="translate(0 6)" />
      <path d="M476 386l58 24v62l-58-24z" fill="url(#art-sky)" />
      <path d="M592 386l-58 24v62l58-24z" fill="#a8c6f7" />
      <path d="M476 386l58-24 58 24-58 24z" fill="url(#art-board)" />
      <path d="M505 374l58 24v16l-10 4v-15l-58-24z" fill="url(#art-azure)" />
      <path d="M493 428l20 8" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/** A sale's receipt. */
export function Receipt() {
  // Torn bottom edge: seven teeth back to the left side.
  const d = `M388 352h84v100${"l-6 7l-6-7".repeat(7)}z`;
  return (
    <g transform="rotate(7 430 410)">
      <path d={d} fill="#9bbdf2" transform="translate(0 5)" />
      <path d={d} fill="url(#art-board)" />
      {R(400, 370, 46, 8, 4, "#2a3457")}
      {[388, 402, 416].map((y) => (
        <g key={y}>
          {R(400, y, 34, 6, 3, "#c9dcfb")}
          {R(444, y, 16, 6, 3, "#c9dcfb")}
        </g>
      ))}
      <path d="M400 430h60" stroke="#dbe6f8" strokeWidth="3" strokeLinecap="round" />
      {R(400, 436, 22, 8, 4, "#a9c4ee")}
      {R(432, 434, 28, 11, 5.5, "url(#art-azure)")}
    </g>
  );
}

/** A database: a cylinder lit from the top, its rings, centred on cx with its top at y. */
export function Database({ cx, y, rx, ry, h }: { cx: number; y: number; rx: number; ry: number; h: number }) {
  const body = `M${cx - rx} ${y}v${h}c0 ${ry * 1.1} ${rx * 0.45} ${ry * 2} ${rx} ${ry * 2}s${rx}-${ry * 0.9} ${rx}-${ry * 2}v-${h}z`;
  return (
    <g>
      <path d={body} transform="translate(0 9)" fill="#0552c4" />
      <path d={body} fill="url(#art-azure)" />
      {[0.36, 0.7].map((f) => (
        <path
          key={f}
          d={`M${cx - rx} ${y + h * f}c0 ${ry * 1.1} ${rx * 0.45} ${ry * 2} ${rx} ${ry * 2}s${rx}-${ry * 0.9} ${rx}-${ry * 2}`}
          stroke="#0a5fe0"
          strokeOpacity="0.7"
          strokeWidth="7"
          fill="none"
        />
      ))}
      {[0.18, 0.53, 0.86].map((f) => (
        <circle key={f} cx={cx + rx * 0.62} cy={y + h * f + ry * 1.25} r="7" fill="#bfe0ff" />
      ))}
      <ellipse cx={cx} cy={y + 4} rx={rx} ry={ry} fill="#0552c4" />
      <ellipse cx={cx} cy={y} rx={rx} ry={ry} fill="url(#art-flap)" />
      <path d={`M${cx - rx * 0.62} ${y - ry * 0.3}c${rx * 0.25}-${ry * 0.5} ${rx * 0.55}-${ry * 0.7} ${rx * 0.9}-${ry * 0.72}`} stroke="#ffffff" strokeOpacity="0.7" strokeWidth="7" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** A padlock: who may see and change what. Drawn in a 110×120 box. */
export function Lock() {
  return (
    <g>
      <path d="M28 58V42a27 27 0 0 1 54 0v16" stroke="#10204a" strokeWidth="15" fill="none" transform="translate(0 6)" />
      <path d="M28 58V42a27 27 0 0 1 54 0v16" stroke="url(#art-navy)" strokeWidth="15" fill="none" />
      <rect x="6" y="58" width="98" height="66" rx="22" fill="#0552c4" />
      <rect x="6" y="50" width="98" height="66" rx="22" fill="url(#art-azure)" />
      <path d="M24 60h30" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
      <circle cx="55" cy="80" r="10" fill="#ffffff" />
      <rect x="50.5" y="84" width="9" height="18" rx="4.5" fill="#ffffff" />
    </g>
  );
}

/** A change log: who did what and when. Drawn in a 170×150 box. */
export function LogCard() {
  return (
    <g>
      <rect x="0" y="10" width="170" height="140" rx="24" fill="#9bbdf2" />
      <rect x="0" y="0" width="170" height="140" rx="24" fill="url(#art-board)" />
      <path d="M22 16c8-4 16-6 26-6h22" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" />
      <rect x="20" y="24" width="70" height="11" rx="5.5" fill="#2a3457" />
      {[50, 76, 102].map((y, i) => (
        <g key={y}>
          <rect x="20" y={y} width="30" height="13" rx="6.5" fill={i === 0 ? "url(#art-azure)" : "#c9dcfb"} />
          <rect x="60" y={y + 1} width={i === 1 ? 60 : 78} height="10" rx="5" fill="#2a3457" fillOpacity={i === 0 ? 1 : 0.75} />
          <rect x="60" y={y + 15} width="44" height="7" rx="3.5" fill="#c9dcfb" />
        </g>
      ))}
    </g>
  );
}

/** A plug labelled API: how it connects to other systems. Drawn in a 160×100 box. */
export function ApiPlug() {
  return (
    <g>
      <rect x="0" y="30" width="34" height="11" rx="5.5" fill="#c9d4ea" />
      <rect x="0" y="56" width="34" height="11" rx="5.5" fill="#c9d4ea" />
      <rect x="28" y="16" width="92" height="74" rx="24" fill="#0552c4" />
      <rect x="28" y="8" width="92" height="74" rx="24" fill="url(#art-azure)" />
      <path d="M44 18h26" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
      <text x="74" y="56" textAnchor="middle" fontSize="27" fontWeight="700" fill="#ffffff" letterSpacing="1">
        API
      </text>
      <path d="M120 46c22 0 20 40 40 40" stroke="#10204a" strokeWidth="13" strokeLinecap="round" fill="none" transform="translate(0 4)" />
      <path d="M120 46c22 0 20 40 40 40" stroke="url(#art-navy)" strokeWidth="13" strokeLinecap="round" fill="none" />
    </g>
  );
}

/** Three people: the team's users and roles. Drawn in a 170×90 box. */
export function People() {
  return (
    <g>
      {[
        { cx: 45, fill: "url(#art-sky)", edge: "#8db4f5" },
        { cx: 125, fill: "url(#art-navy)", edge: "#10204a" },
        { cx: 85, fill: "url(#art-azure)", edge: "#0552c4" },
      ].map((p) => (
        <g key={p.cx}>
          <circle cx={p.cx} cy="51" r="38" fill={p.edge} />
          <circle cx={p.cx} cy="45" r="38" fill={p.fill} stroke="#ffffff" strokeWidth="5" />
          <circle cx={p.cx} cy="36" r="12" fill="#ffffff" />
          <path d={`M${p.cx - 21} 70a21 18 0 0 1 42 0z`} fill="#ffffff" />
        </g>
      ))}
    </g>
  );
}

/** A month with a day marked: the next follow-up. Drawn in a 140×140 box. */
export function Calendar() {
  return (
    <g>
      <rect x="0" y="18" width="140" height="122" rx="24" fill="#9bbdf2" />
      <rect x="0" y="10" width="140" height="122" rx="24" fill="url(#art-board)" />
      <path d="M0 34a24 24 0 0 1 24-24h92a24 24 0 0 1 24 24v8H0z" fill="url(#art-azure)" />
      {[38, 102].map((x) => (
        <rect key={x} x={x - 6} y="0" width="12" height="26" rx="6" fill="url(#art-navy)" />
      ))}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const on = r === 1 && c === 2;
          return on ? null : <circle key={`${r}-${c}`} cx={28 + c * 28} cy={66 + r * 24} r="7" fill="#c9dcfb" />;
        }),
      )}
      <circle cx="84" cy="90" r="15" fill="url(#art-azure)" />
      <path d="M77 90l5 5 10-11" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
}

/** A bell with something waiting. Drawn in a 90×100 box. */
export function Bell() {
  return (
    <g>
      <path d="M45 8c-20 0-32 15-32 34v22l-9 14h82l-9-14V42c0-19-12-34-32-34z" fill="#0552c4" transform="translate(0 6)" />
      <path d="M45 8c-20 0-32 15-32 34v22l-9 14h82l-9-14V42c0-19-12-34-32-34z" fill="url(#art-azure)" />
      <path d="M26 30c4-8 10-12 18-13" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="45" cy="88" r="10" fill="url(#art-navy)" />
      <circle cx="74" cy="16" r="12" fill="#ff5d5d" stroke="#ffffff" strokeWidth="4" />
    </g>
  );
}
