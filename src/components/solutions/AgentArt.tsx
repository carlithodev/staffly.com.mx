import Image from "next/image";
import celebrate from "@/assets/effly-page6/celebrate.webp";
import { ArtDefs, Floor, Thread } from "./artKit";

/** Hugs the drawing. */
const VIEW = "14 12 574 462";

/** A toy speech bubble; its tail points down, to the left or to the right. */
function Bubble({ x, y, w, h, fill, edge, tail }: { x: number; y: number; w: number; h: number; fill: string; edge: string; tail: "left" | "right" }) {
  const tx = tail === "left" ? x + 46 : x + w - 46;
  const d = `M${x + 30} ${y}h${w - 60}a30 30 0 0 1 30 30v${h - 60}a30 30 0 0 1-30 30H${tail === "left" ? tx + 30 : tx + 16}l${tail === "left" ? "-34 26c-3 2-7 0-7-4v-22" : "7 22c1 4-3 7-7 4l-34-26"}H${x + 30}a30 30 0 0 1-30-30v-${h - 60}a30 30 0 0 1 30-30z`;
  return (
    <>
      <path d={d} transform="translate(0 8)" fill={edge} />
      <path d={d} fill={fill} />
    </>
  );
}

/** Where the answers come from. */
function Database() {
  return (
    <g>
      <path d="M34 336v84c0 17 33 30 74 30s74-13 74-30v-84z" fill="#0552c4" />
      <path d="M34 326v84c0 17 33 30 74 30s74-13 74-30v-84z" fill="url(#art-azure)" />
      <path d="M38 356c3 16 34 28 70 28s67-12 70-28M38 384c3 16 34 28 70 28s67-12 70-28" stroke="#0a5fe0" strokeOpacity="0.55" strokeWidth="5" fill="none" />
      <ellipse cx="108" cy="326" rx="74" ry="30" fill="#0552c4" />
      <ellipse cx="108" cy="322" rx="74" ry="30" fill="url(#art-flap)" />
      <path d="M62 314c12-8 28-12 46-12" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="5" strokeLinecap="round" fill="none" />
      {[366, 394, 422].map((y) => (
        <circle key={y} cx="150" cy={y - 1} r="5" fill="#bfe0ff" />
      ))}
    </g>
  );
}

/** A shelf's box: what there is right now. */
function Stock() {
  return (
    <g>
      <rect x="452" y="372" width="118" height="84" rx="16" fill="#9bbdf2" />
      <rect x="452" y="364" width="118" height="84" rx="16" fill="url(#art-board)" />
      <path d="M498 364h26v30l-13-9-13 9z" fill="#ffffff" />
      <rect x="466" y="416" width="42" height="8" rx="4" fill="#8db4f5" />
      <rect x="466" y="430" width="28" height="6" rx="3" fill="#b3cff9" />
      <rect x="474" y="306" width="76" height="62" rx="14" fill="#0552c4" />
      <rect x="474" y="299" width="76" height="62" rx="14" fill="url(#art-azure)" />
      <path d="M504 299h17v22l-8.500-6-8.500 6z" fill="#bfe0ff" />
      <path d="M484 311h10" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Lens() {
  return (
    <g transform="rotate(-8 186 420)">
      <path d="M206 438l34 34" stroke="#10204a" strokeWidth="19" strokeLinecap="round" transform="translate(0 6)" />
      <path d="M206 438l34 34" stroke="url(#art-navy)" strokeWidth="19" strokeLinecap="round" />
      <circle cx="182" cy="418" r="36" fill="#10204a" />
      <circle cx="182" cy="412" r="36" fill="url(#art-navy)" />
      <circle cx="182" cy="412" r="25" fill="#eaf4ff" />
      <path d="M170 412l9 9 16-18" stroke="#016dfd" strokeWidth="6.500" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M160 396c4-6 9-9 15-11" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

/**
 * Still illustration of the agent's second section (Ian, 2026-11-26): someone
 * asks, E-ffly looks it up in the business's own data and answers.
 */
export function AgentArt() {
  return (
    <div className="relative aspect-[574/462] w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.22))] select-none">
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <ArtDefs />
        <Thread d="M150 178C160 208 172 226 188 240" />
        <Thread d="M420 238C438 222 448 206 456 186" />
        <Floor cx={312} cy={446} rx={158} ry={19} />

        {/* The question, as people write it. */}
        <g transform="rotate(-5 118 84)">
          <Bubble x={26} y={30} w={190} h={108} fill="url(#art-board)" edge="#9bbdf2" tail="right" />
          <rect x="52" y="62" width="92" height="11" rx="5.500" fill="#2a3457" />
          <rect x="52" y="86" width="64" height="9" rx="4.500" fill="#9cbcf0" />
          <path
            d="M166 73c0-12 9-19 20-19s20 7 20 18c0 9-6 13-12 17-5 3-7 6-7 11"
            transform="translate(-6 -2)"
            stroke="#0f74fd"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="181" cy="115" r="6.500" fill="#0f74fd" />
        </g>

        {/* The answer. */}
        <g transform="rotate(5 478 94)">
          <Bubble x={384} y={42} w={186} h={104} fill="url(#art-azure)" edge="#0552c4" tail="left" />
          <path d="M408 58c5-5 11-7 18-7h26" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none" />
          <circle cx="424" cy="95" r="22" fill="#ffffff" />
          <path d="M414 95l7 7 13-15" stroke="#016dfd" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="460" y="80" width="80" height="11" rx="5.500" fill="#ffffff" />
          <rect x="460" y="101" width="54" height="9" rx="4.500" fill="#bfe0ff" />
        </g>

        <Database />
        <Stock />
      </svg>
      <Image
        src={celebrate}
        alt="Alguien pregunta, E-ffly lo busca en los datos del negocio y responde"
        sizes="(min-width: 64rem) 640px, 54vw"
        className="absolute left-[24.5%] top-[39%] h-auto w-[54%] max-w-none"
      />
      {/* In front of E-ffly. */}
      <svg viewBox={VIEW} fill="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <Lens />
      </svg>
    </div>
  );
}
