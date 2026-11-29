import type { ReactNode } from "react";

/** Rounded isometric rhombus — the base shape every station sits on. */
function rhombus(x: number, y: number, w: number, h: number, r = 0.18) {
  const hw = w / 2;
  const hh = h / 2;
  const kx = hw * r;
  const ky = hh * r;
  return [
    `M${x - hw + kx} ${y - ky}`,
    `Q${x - hw} ${y} ${x - hw + kx} ${y + ky}`,
    `L${x - kx} ${y + hh - ky}`,
    `Q${x} ${y + hh} ${x + kx} ${y + hh - ky}`,
    `L${x + hw - kx} ${y + ky}`,
    `Q${x + hw} ${y} ${x + hw - kx} ${y - ky}`,
    `L${x + kx} ${y - hh + ky}`,
    `Q${x} ${y - hh} ${x - kx} ${y - hh + ky}`,
    "Z",
  ].join(" ");
}

export function SceneDefs() {
  return (
    <defs>
      <linearGradient id="sgSlab" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#dde8f8" />
      </linearGradient>
      <linearGradient id="sgSlabTop" x1="0" y1="0" x2="0.5" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#eef4fd" />
      </linearGradient>
      <linearGradient id="sgBlue" x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#4f9bff" />
        <stop offset="1" stopColor="#016dfd" />
      </linearGradient>
      <linearGradient id="sgBlueSoft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#dbe9ff" />
        <stop offset="1" stopColor="#b7d3ff" />
      </linearGradient>
      <linearGradient id="sgNavy" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#32406a" />
        <stop offset="1" stopColor="#171f3a" />
      </linearGradient>
      <linearGradient id="sgScreen" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="1" stopColor="#e7effc" />
      </linearGradient>
      <linearGradient id="sgEdge" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7fb4ff" />
        <stop offset="1" stopColor="#016dfd" />
      </linearGradient>
      <radialGradient id="sgShade">
        <stop offset="0" stopColor="#1b2342" stopOpacity="0.16" />
        <stop offset="1" stopColor="#1b2342" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="sgHalo">
        <stop offset="0" stopColor="#016dfd" stopOpacity="0.22" />
        <stop offset="1" stopColor="#016dfd" stopOpacity="0" />
      </radialGradient>
      <filter id="sgSoft" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="7" stdDeviation="9" floodColor="#1b2342" floodOpacity="0.14" />
      </filter>
    </defs>
  );
}

type Pos = { x: number; y: number };

export function Slab({ x, y, w }: Pos & { w: number }) {
  const h = w * 0.44;
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.46} rx={w * 0.56} ry={h * 0.46} fill="url(#sgShade)" />
      <path d={rhombus(x, y, w, h)} fill="url(#sgSlab)" stroke="#dbe6f7" strokeWidth="1.5" />
      <path d={rhombus(x, y - 4, w * 0.82, h * 0.82)} fill="url(#sgSlabTop)" />
      <path
        d={rhombus(x, y - 4, w * 0.82, h * 0.82)}
        fill="none"
        stroke="#e8f0fc"
        strokeWidth="1.5"
      />
    </g>
  );
}

/** Stack of paper sheets feeding the flow. */
export function DocStack({ x, y }: Pos) {
  const sheet = (dy: number) => (
    <path
      key={dy}
      d={rhombus(x, y + dy, 104, 46, 0.1)}
      fill="#ffffff"
      stroke="#dbe5f4"
      strokeWidth="1.5"
    />
  );
  return (
    <g>
      <ellipse cx={x} cy={y + 26} rx={60} ry={17} fill="url(#sgShade)" />
      {sheet(16)}
      {sheet(6)}
      {sheet(-4)}
      <g filter="url(#sgSoft)" transform={`translate(${x - 2} ${y - 58})`}>
        <rect x="-27" y="-30" width="54" height="62" rx="7" fill="#ffffff" stroke="#d9e5f6" strokeWidth="1.5" />
        <rect x="-17" y="-18" width="34" height="5" rx="2.5" fill="#c9d9f0" />
        <rect x="-17" y="-6" width="24" height="5" rx="2.5" fill="url(#sgBlue)" />
        <rect x="-17" y="6" width="34" height="5" rx="2.5" fill="#c9d9f0" />
        <rect x="-17" y="18" width="18" height="5" rx="2.5" fill="#c9d9f0" />
      </g>
    </g>
  );
}

/** Isometric laptop. `children` are drawn flat inside the tilted screen. */
export function Laptop({
  x,
  y,
  s = 1,
  children,
}: Pos & { s?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="26" rx="78" ry="22" fill="url(#sgShade)" />
      <path d={rhombus(0, 12, 132, 58, 0.22)} fill="url(#sgNavy)" />
      <path d={rhombus(0, 7, 108, 44, 0.22)} fill="#43527d" opacity="0.65" />
      <g transform="translate(-4 -6) skewY(-13)" filter="url(#sgSoft)">
        <rect x="-57" y="-82" width="114" height="80" rx="8" fill="url(#sgNavy)" />
        <rect x="-50" y="-75" width="100" height="66" rx="4" fill="url(#sgScreen)" />
        <g transform="translate(-50 -75)">{children}</g>
      </g>
    </g>
  );
}

/** Wireframe blocks — the design station screen. */
export function ScreenDesign() {
  return (
    <g>
      <rect x="8" y="8" width="38" height="24" rx="3" fill="url(#sgBlueSoft)" />
      <rect x="52" y="8" width="40" height="7" rx="3.5" fill="#d7e3f6" />
      <rect x="52" y="21" width="28" height="7" rx="3.5" fill="#d7e3f6" />
      <rect x="8" y="40" width="84" height="7" rx="3.5" fill="#e2eaf7" />
      <rect x="8" y="52" width="30" height="8" rx="4" fill="url(#sgBlue)" className="sg-blink" />
      <rect x="44" y="52" width="24" height="8" rx="4" fill="#e2eaf7" />
    </g>
  );
}

/** Code lines — the development station screen. */
export function ScreenCode() {
  const rows: [number, number, string][] = [
    [10, 26, "#b9d4ff"],
    [18, 44, "#d7e3f6"],
    [26, 34, "#d7e3f6"],
    [34, 52, "#b9d4ff"],
    [42, 30, "#d7e3f6"],
    [50, 40, "#d7e3f6"],
  ];
  return (
    <g>
      <rect x="8" y="8" width="84" height="6" rx="3" fill="#eef4fd" />
      {rows.map(([ry, rw, c], i) => (
        <g key={ry}>
          <rect x="10" y={ry + 10} width="4" height="4" rx="2" fill="#c3d4ee" />
          <rect
            x="18"
            y={ry + 10}
            width={rw}
            height="4"
            rx="2"
            fill={c}
            className="sg-type"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        </g>
      ))}
      <rect x="18" y="68" width="8" height="4" rx="2" fill="url(#sgBlue)" className="sg-blink" />
    </g>
  );
}

/** Cloud with satellite integration chips. */
export function CloudHub({ x, y }: Pos) {
  const chip = (dx: number, dy: number, i: number) => (
    <g key={i} className="sg-chip" style={{ animationDelay: `${i * 0.5}s` }}>
      <rect
        x={x + dx - 15}
        y={y + dy - 15}
        width="30"
        height="30"
        rx="9"
        fill="#ffffff"
        stroke="#dde8f8"
        strokeWidth="1.5"
      />
      <circle cx={x + dx} cy={y + dy} r={5.5} fill={i % 2 ? "#b9d4ff" : "url(#sgBlue)"} />
    </g>
  );
  return (
    <g>
      {/* Chips arc above the cloud so they never collide with the operator. */}
      {chip(-62, -24, 0)}
      {chip(-6, -52, 1)}
      {chip(50, -26, 2)}
      <g filter="url(#sgSoft)" transform={`translate(${x} ${y})`}>
        <path
          d="M-44 16a20 20 0 0 1 4-39 27 27 0 0 1 51-6 18 18 0 0 1 17 18 17 17 0 0 1-17 17z"
          fill="url(#sgBlue)"
        />
        <path
          d="M-40 10a15 15 0 0 1 6-28"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

/** Stacked database cylinders. */
export function Database({ x, y }: Pos) {
  const ring = (dy: number, i: number) => (
    <g key={dy} className="sg-ring" style={{ animationDelay: `${i * 0.35}s` }}>
      <path d={`M${x - 46} ${y + dy} v22 a46 17 0 0 0 92 0 v-22 z`} fill="url(#sgNavy)" />
      <ellipse cx={x} cy={y + dy} rx="46" ry="17" fill={i === 0 ? "url(#sgBlue)" : "#3b4a74"} />
      <ellipse cx={x} cy={y + dy} rx="30" ry="10" fill="#ffffff" opacity={i === 0 ? 0.26 : 0.14} />
    </g>
  );
  return (
    <g>
      <ellipse cx={x} cy={y + 78} rx={56} ry={17} fill="url(#sgShade)" />
      {ring(42, 2)}
      {ring(12, 1)}
      {ring(-18, 0)}
    </g>
  );
}

/** Isometric server rack with status LEDs. */
export function ServerRack({ x, y }: Pos) {
  const unit = (dy: number, i: number) => (
    <g key={dy}>
      <path d={rhombus(x, y + dy, 132, 54, 0.16)} fill="#eaf1fb" />
      <path d={`M${x - 66} ${y + dy} v26 l66 27 v-26 z`} fill="url(#sgNavy)" />
      <path d={`M${x + 66} ${y + dy} v26 l-66 27 v-26 z`} fill="#2a3457" />
      <circle
        cx={x - 46}
        cy={y + dy + 22}
        r="4"
        fill={i === 1 ? "#58e0a6" : "url(#sgBlue)"}
        className="sg-led"
        style={{ animationDelay: `${i * 0.6}s` }}
      />
      <circle
        cx={x - 33}
        cy={y + dy + 27}
        r="4"
        fill="#7fb4ff"
        className="sg-led"
        style={{ animationDelay: `${i * 0.6 + 0.3}s` }}
      />
      <rect
        x={x + 10}
        y={y + dy + 24}
        width="40"
        height="4"
        rx="2"
        fill="#4a5881"
        transform={`rotate(-22 ${x + 10} ${y + dy + 24})`}
      />
    </g>
  );
  return (
    <g>
      <ellipse cx={x} cy={y + 86} rx={78} ry={22} fill="url(#sgShade)" />
      {unit(30, 1)}
      {unit(-18, 0)}
    </g>
  );
}

/** Dashboard monitor plus a companion phone — the deployed product. */
export function Deploy({ x, y }: Pos) {
  const bars: [number, number][] = [
    [0, 26],
    [14, 42],
    [28, 20],
    [42, 54],
    [56, 36],
  ];
  return (
    <g>
      <ellipse cx={x} cy={y + 118} rx={110} ry={26} fill="url(#sgShade)" />
      <path d={`M${x - 16} ${y + 66} h32 l10 32 h-52 z`} fill="#cbd9ee" />
      <path d={rhombus(x, y + 104, 112, 30, 0.3)} fill="#dbe6f6" />
      <g filter="url(#sgSoft)" transform={`translate(${x} ${y}) skewY(-9)`}>
        <rect x="-116" y="-76" width="232" height="150" rx="14" fill="url(#sgNavy)" />
        <rect x="-106" y="-66" width="212" height="130" rx="7" fill="url(#sgScreen)" />
        <g transform="translate(-106 -66)">
          <rect x="14" y="14" width="64" height="8" rx="4" fill="#cbdaf1" />
          <rect x="14" y="30" width="96" height="6" rx="3" fill="#e2eaf7" />
          <g transform="translate(14 52)">
            {bars.map(([bx, bh], i) => (
              <rect
                key={bx}
                x={bx}
                y={60 - bh}
                width="9"
                height={bh}
                rx="4.5"
                fill={i === 3 ? "url(#sgBlue)" : "#bed6fa"}
                className="sg-bar"
                style={{ animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </g>
          <rect x="112" y="52" width="86" height="60" rx="8" fill="#f3f7fe" stroke="#e2eaf7" strokeWidth="1.5" />
          <path
            d="M122 98 L140 82 L154 90 L172 64 L188 74"
            fill="none"
            stroke="url(#sgBlue)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="sg-spark"
          />
          <circle cx="188" cy="74" r="4.5" fill="#016dfd" className="sg-blink" />
        </g>
      </g>
      <g filter="url(#sgSoft)" transform={`translate(${x + 108} ${y + 62}) skewY(-9)`}>
        <rect x="-26" y="-48" width="52" height="96" rx="11" fill="url(#sgNavy)" />
        <rect x="-21" y="-43" width="42" height="86" rx="7" fill="url(#sgScreen)" />
        <rect x="-14" y="-34" width="28" height="5" rx="2.5" fill="#cbdaf1" />
        <rect x="-14" y="-22" width="28" height="22" rx="5" fill="url(#sgBlueSoft)" />
        <rect x="-14" y="6" width="28" height="5" rx="2.5" fill="#dde8f8" />
        <rect x="-14" y="17" width="18" height="5" rx="2.5" fill="#dde8f8" />
      </g>
    </g>
  );
}
