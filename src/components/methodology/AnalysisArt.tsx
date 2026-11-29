import { ArtDefs, Floor, Thread } from "@/components/solutions/artKit";
import { R } from "@/components/solutions/deviceArt";
import { Card } from "@/components/solutions/storeKit";
import { Magnifier } from "@/components/solutions/webKit";
import { Bubble, Clipboard, type Paper, Sticky } from "./methodKit";
import { HERO_ART, heroArtStyle } from "./heroArt";

/**
 * Still illustration of /methodology/analysis (Ian, 2026-11-27): what was
 * said in the talk, the board where it's sorted into requirements by
 * priority, the magnifying glass over it and the list ticked off. No
 * character (Ian took it off, 2026-11-27).
 *
 * Same toy plastic as the Soluciones illustrations.
 */

/** Hugs the drawing, so its edges are the illustration's. */
const VIEW = "104 10 490 451";

/** The board's four columns: Must, Should, Could, Won't, with their notes. */
const COLUMNS: { tone: Paper; notes: number }[] = [
  { tone: "yellow", notes: 3 },
  { tone: "sky", notes: 2 },
  { tone: "green", notes: 2 },
  { tone: "pink", notes: 1 },
];

export function AnalysisArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Lo que dijo el cliente, el tablero donde se ordena en requerimientos por prioridad, una lupa encima y una lista palomeada"
      className={HERO_ART}
      style={heroArtStyle(VIEW)}
    >
      <ArtDefs />
      <Floor cx={420} cy={452} rx={160} ry={12} />

      {/* What was said */}
      <Bubble x={104} y={10} w={150} />
      <Thread d="M240 64C262 70 276 80 292 96" />

      {/* The board, sorted by priority */}
      <Card x={204} y={84} w={390} h={262}>
        {COLUMNS.map((c, i) => (
          <g key={c.tone}>
            {R(12 + i * 90, 14, 52, 8, 4, i === 0 ? "#0f74fd" : "#2a3457")}
            {Array.from({ length: c.notes }, (_, k) => (
              <Sticky key={k} x={10 + i * 90} y={34 + k * 54} w={74} h={44} tone={c.tone} rot={(k % 2 ? 2 : -2) * (i % 2 ? 1 : -1)} />
            ))}
          </g>
        ))}
      </Card>

      {/* Looked at closely, and ticked off */}
      <Magnifier x={170} y={232} rot={-6} />
      <Clipboard x={420} y={250} rot={6} />
    </svg>
  );
}
