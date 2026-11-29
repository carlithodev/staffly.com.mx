import { ArtDefs, ApiPlug, Database, Floor, Thread } from "@/components/solutions/artKit";
import { Badge } from "@/components/solutions/customKit";
import { AppTile, Cloud, Monitor, Notice, R } from "@/components/solutions/deviceArt";
import { BankCard } from "@/components/solutions/storeKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/integration (Ian, 2026-11-27): the
 * system on its monitor, plugged into the API, and around it what it talks
 * to: the card of a payment, the cloud, a base of data, a chat, a chart and
 * the notice that arrives by itself; all joined by the same line. No
 * character (Ian: no characters in the illustrations).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "14 26 574 442";

export function IntegrationArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un sistema en su monitor conectado por una API a lo que usa: el pago con tarjeta, la nube, una base de datos, el chat, una gráfica y el aviso que llega solo"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={300} cy={458} rx={250} ry={13} />

      {/* Everything, joined to the system */}
      <Thread d="M210 150C176 140 150 124 128 104" />
      <Thread d="M392 150C426 136 450 118 470 100" />
      <Thread d="M392 230C430 246 452 268 466 296" />
      <Thread d="M210 230C172 248 150 272 136 300" />

      {/* The system, plugged in */}
      <Monitor x={196} y={96} w={210} h={150}>
        {R(10, 12, 70, 9, 4.5, "#2a3457")}
        {R(10, 30, 162, 40, 10, "#eef3ff")}
        {[0, 1, 2, 3, 4].map((i) => R(20 + i * 30, 58 - [14, 22, 18, 28, 34][i], 18, [14, 22, 18, 28, 34][i], 4, i === 4 ? "#0f74fd" : "#a8c6f7", i))}
        {R(10, 80, 100, 7, 3.5, "#c9dcfb")}
        {R(10, 94, 76, 7, 3.5, "#c9dcfb")}
      </Monitor>
      <g transform="translate(220 316) scale(0.9)">
        <ApiPlug />
      </g>

      {/* What it talks to */}
      <g transform="translate(18 34) scale(0.78)">
        <BankCard x={0} y={0} rot={-10} />
      </g>
      <Cloud x={436} y={30} s={0.8} />
      <Database cx={500} y={292} rx={44} ry={13} h={52} />
      <AppTile x={92} y={292} s={64} kind="chat" />
      <AppTile x={36} y={190} s={52} kind="chart" />
      <Notice x={410} y={390} w={170} tone="green" />
      <Badge x={566} y={212} r={22} kind="check" tone="green" />
    </svg>
  );
}
