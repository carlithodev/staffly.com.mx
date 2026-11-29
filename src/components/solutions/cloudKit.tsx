import { R } from "./deviceArt";

/**
 * Pieces of the /solutions/saas-platforms illustrations, in the same toy
 * plastic as artKit, deviceArt, webKit and storeKit (their gradients come
 * from ArtDefs). Screens go inside a Browser, Phone or Card, from their own
 * (0, 0). Clients are colours, never businesses (Ian, 2026-11-26).
 */

/** The clients' colours, in the illustrations. */
export const CLIENTS = ["#0f74fd", "#ff7a8a", "#24b36b", "#f5a524"];

/** An admin panel on a w×h screen: navy sidebar, three figures, use by day and the clients. */
export function AdminScreen({ w, h, rows = 3 }: { w: number; h: number; rows?: number }) {
  const main = 74;
  const tile = (w - main - 12 - 16) / 3;
  const chartTop = 72;
  const listTop = h - 16 - rows * 26;
  return (
    <g>
      {R(10, 10, 52, h - 20, 12, "url(#art-navy)")}
      <circle cx="36" cy="32" r="9" fill="url(#art-azure)" />
      {[58, 78, 98, 118].map((y, i) => R(24, y, 24, 6, 3, i === 1 ? "#ffffff" : "#7d8fc4", y))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {R(main + i * (tile + 8), 12, tile, 46, 10, "#f3f8ff")}
          {R(main + 10 + i * (tile + 8), 22, tile * 0.42, 6, 3, "#c9dcfb")}
          {R(main + 10 + i * (tile + 8), 34, tile * 0.6, 12, 6, i === 0 ? "#0f74fd" : "#2a3457")}
        </g>
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const bh = [14, 20, 17, 26, 22, 31, 28, 36, 40][i];
        const bw = (w - main - 12 - 8 * 8) / 9;
        return R(main + i * (bw + 8), chartTop + 44 - bh, bw, bh, 3, i === 8 ? "#0f74fd" : "#c9dcfb", i);
      })}
      {Array.from({ length: rows }, (_, i) => (
        <g key={i}>
          <circle cx={main + 10} cy={listTop + i * 26 + 10} r="8" fill={CLIENTS[i % CLIENTS.length]} />
          {R(main + 26, listTop + i * 26 + 6, 70, 8, 4, "#2a3457")}
          {R(w - 12 - 96, listTop + i * 26 + 4, 40, 12, 6, "#eef3ff")}
          <circle cx={w - 22} cy={listTop + i * 26 + 10} r="5" fill={i === rows - 1 ? "#f5a524" : "#24b36b"} />
        </g>
      ))}
    </g>
  );
}

/** One client's space on a w×h screen: its colour and letter up top, its rows and its own chart. */
export function TenantScreen({ w, h, color, soft }: { w: number; h: number; color: string; soft: string }) {
  const bw = (w - 24 - 5 * 6) / 6;
  return (
    <g>
      {R(10, 10, 22, 22, 7, color)}
      {R(40, 14, 54, 8, 4, "#2a3457")}
      {[0, 1].map((i) => (
        <circle key={i} cx={w - 34 + i * 14} cy={21} r={7} fill={i ? "#2a3457" : color} stroke="#ffffff" strokeWidth="2" />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          {R(10, 44 + i * 16, 10, 10, 3, i === 0 ? color : soft)}
          {R(28, 46 + i * 16, [w * 0.5, w * 0.38, w * 0.44][i], 6, 3, "#dfe6f2")}
        </g>
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const bh = [0.35, 0.5, 0.45, 0.65, 0.6, 0.9][i] * (h - 104);
        return R(12 + i * (bw + 6), h - 10 - bh, bw, bh, 3, i === 5 ? color : soft, i);
      })}
    </g>
  );
}

/** A plan on a white face (inside a Card): name, ticks and its button. */
export function PlanFace({ w }: { w: number }) {
  return (
    <g>
      {R(14, 14, 56, 11, 5.5, "#2a3457")}
      {R(w - 58, 13, 44, 14, 7, "url(#art-azure)")}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="22" cy={46 + i * 18} r="6" fill="url(#art-green)" />
          {R(34, 43 + i * 18, [62, 48, 56][i], 6, 3, "#c9dcfb")}
        </g>
      ))}
      {R(14, 102, w - 28, 18, 9, "url(#art-azure)")}
    </g>
  );
}

/** A sign-in form on a white face: who, the password, the button and two other ways in. */
export function LoginFace({ w }: { w: number }) {
  return (
    <g>
      <circle cx={w / 2} cy="26" r="15" fill="url(#art-sky)" />
      <circle cx={w / 2} cy="22" r="5.5" fill="#8fb2ea" />
      <path d={`M${w / 2 - 10} 36a10 9 0 0 1 20 0`} fill="#8fb2ea" />
      {R(14, 52, w - 28, 22, 8, "#eef3ff")}
      {R(24, 60, (w - 28) * 0.5, 6, 3, "#8fb2ea")}
      {R(14, 82, w - 28, 22, 8, "#eef3ff")}
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={28 + i * 12} cy={93} r={3.2} fill="#2a3457" />
      ))}
      {R(14, 114, w - 28, 22, 11, "url(#art-azure)")}
      {R(w / 2 - 22, 122, 44, 6, 3, "#ffffff")}
      {[0, 1].map((i) => (
        <g key={i}>
          {R(14 + i * ((w - 28) / 2 + 4), 146, (w - 28) / 2 - 4, 20, 10, "#ffffff")}
          <rect x={14 + i * ((w - 28) / 2 + 4)} y="146" width={(w - 28) / 2 - 4} height="20" rx="10" stroke="#dbe6f8" strokeWidth="2" />
          <circle cx={30 + i * ((w - 28) / 2 + 4)} cy="156" r="5" fill={i ? "#2a3457" : "#0f74fd"} />
          {R(42 + i * ((w - 28) / 2 + 4), 153, (w - 28) / 2 - 40, 6, 3, "#c9dcfb")}
        </g>
      ))}
    </g>
  );
}

/** A one-time code on a phone screen, w wide: six digits and a shield. */
export function CodeScreen({ w }: { w: number }) {
  const cell = (w - 20 - 5 * 4) / 6;
  return (
    <g>
      <circle cx={w / 2} cy="40" r="16" fill="url(#art-azure)" />
      <path d={`M${w / 2} 30l9 3.4v6c0 5.6-3.8 9.4-9 11.4-5.2-2-9-5.8-9-11.4v-6z`} fill="#ffffff" />
      {R(14, 70, w - 28, 7, 3.5, "#2a3457")}
      {R(22, 84, w - 44, 6, 3, "#c9dcfb")}
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          {R(10 + i * (cell + 4), 104, cell, cell * 1.3, 6, "#eef3ff")}
          {R(10 + i * (cell + 4) + cell * 0.32, 104 + cell * 0.4, cell * 0.36, cell * 0.5, 2, "#1d2a55")}
        </g>
      ))}
    </g>
  );
}

/** Code on a white face: a request and its answer, as coloured lines. */
export function CodeFace() {
  const rows: [number, number, string][] = [
    [0, 38, "#0f74fd"],
    [0, 70, "#2a3457"],
    [14, 52, "#c9dcfb"],
    [14, 64, "#24b36b"],
    [14, 44, "#c9dcfb"],
    [0, 20, "#2a3457"],
  ];
  return (
    <g>
      {rows.map(([dx, w, c], i) => (
        <g key={i}>
          {R(14, 16 + i * 16, 10, 6, 3, "#dbe6f8")}
          {R(32 + dx, 16 + i * 16, w, 6, 3, c)}
        </g>
      ))}
    </g>
  );
}
