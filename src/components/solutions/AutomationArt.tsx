import { ArtDefs, Chat, Clock, Floor, Gear, Mail, Tasks, Thread } from "./artKit";

/** Hugs the drawing. */
const VIEW = "8 2 584 470";

/** The engine, as a toy machine: things go in on one side and come out done. */
function Machine() {
  return (
    <g>
      {/* Mouths of the belt, behind the body. */}
      {[158, 388].map((x) => (
        <g key={x}>
          <rect x={x} y="238" width="54" height="134" rx="22" fill="#0552c4" />
          <rect x={x} y="230" width="54" height="134" rx="22" fill="url(#art-azure)" />
          <rect x={x + 9} y="244" width="36" height="120" rx="14" fill="#0c1736" />
        </g>
      ))}
      <rect x="192" y="120" width="216" height="268" rx="42" fill="#8fb2ea" />
      <rect x="192" y="110" width="216" height="268" rx="42" fill="url(#art-board)" />
      <path d="M220 134c8-7 17-11 28-11h48" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" />

      {/* Its window, and the gears behind it. */}
      <rect x="218" y="160" width="164" height="136" rx="30" fill="#7fa6e6" />
      <rect x="218" y="154" width="164" height="136" rx="30" fill="#ffffff" />
      <Gear cx={276} cy={228} root={32} tip={42} teeth={9} fill="url(#art-azure)" edge="#0552c4" hole={13} />
      <Gear cx={345} cy={196} root={19} tip={26} teeth={8} fill="url(#art-sky)" edge="#86aef2" hole={8} />

      {/* Lights and slot. */}
      <circle cx="238" cy="336" r="9" fill="#28c76a" />
      <circle cx="264" cy="336" r="9" fill="#0f74fd" />
      <circle cx="290" cy="336" r="9" fill="#a9c9ff" />
      <rect x="318" y="327" width="64" height="18" rx="9" fill="#2a3457" />
    </g>
  );
}

function Belt() {
  return (
    <g>
      <rect x="18" y="374" width="564" height="48" rx="24" fill="#10204a" />
      <rect x="18" y="364" width="564" height="48" rx="24" fill="url(#art-navy)" />
      <path d="M44 372h150" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="5" strokeLinecap="round" />
      {[44, 146, 248, 352, 454, 556].map((x) => (
        <g key={x}>
          <circle cx={x} cy="390" r="14" fill="#10204a" />
          <circle cx={x} cy="387" r="14" fill="#c9dcfb" />
          <circle cx={x} cy="387" r="5" fill="#2a3457" />
        </g>
      ))}
    </g>
  );
}

/**
 * Still illustration of the automations' second section (Ian, 2026-11-26): the
 * engine as a machine on a belt. Mail goes in, the finished list and a WhatsApp
 * come out; the clock on top sets it off. No agent in it: it's the engine.
 */
export function AutomationArt() {
  return (
    <svg
      viewBox={VIEW}
      fill="none"
      role="img"
      aria-label="Un correo entra a una máquina con engranes y sale una lista de tareas hecha y un WhatsApp"
      className="h-auto w-full max-w-[min(34rem,calc((100svh-var(--header-h))*1.22))] select-none overflow-visible"
    >
      <ArtDefs />
      <Floor cx={300} cy={446} rx={280} ry={20} />
      <Thread d="M86 224C90 186 122 162 172 166" />
      <Thread d="M428 168C454 166 476 154 492 132" />
      <Belt />
      <Machine />

      {/* In: a mail on the belt. */}
      <g transform="translate(-14 152)">
        <Mail />
      </g>
      {/* Set off by the clock. */}
      <g transform="translate(-262 -352)">
        <Clock />
      </g>
      {/* Out: the finished list, and the message. */}
      <g transform="translate(124 148) scale(0.74)">
        <Tasks />
      </g>
      <g transform="translate(268 2) scale(0.84)">
        <Chat />
      </g>
    </svg>
  );
}
