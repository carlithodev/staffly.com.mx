import Image from "next/image";
import celebrate from "@/assets/effly-page6/celebrate.webp";
import face from "@/assets/effly-page6/face.webp";
import laptop from "@/assets/effly-page6/laptop.webp";
import thinking from "@/assets/effly-page6/thinking.webp";
import { TRADES, type EfflyState } from "@/lib/effly";
import { EfflyIcon, type EfflyIconName } from "./efflyIcons";

const FACES = { face, laptop, thinking, celebrate };

/** His face says what he's doing. */
function mood(s: EfflyState): keyof typeof FACES {
  if (s.phase === 0) return "laptop";
  if (s.phase === 1) return "thinking";
  if (s.working) return "laptop";
  if (s.typing) return "thinking";
  return s.done ? "celebrate" : "face";
}

function Dots() {
  return (
    <span className="demo-typing inline-flex items-center gap-[0.3em] py-[0.3em] text-ink-400">
      <i className="!bg-current" />
      <i className="!bg-current" />
      <i className="!bg-current" />
    </span>
  );
}

const DONE_ICON: EfflyIconName[] = ["truck", "bell", "flame"];

/**
 * E-ffly's side of it: the chat inside the client's system. First he
 * connects and learns the business; then the owner talks to him in their own
 * words and he does the work.
 */
export function EfflyPanel({ s }: { s: EfflyState }) {
  const t = TRADES[s.trade];
  const m = mood(s);
  const status =
    s.phase === 0
      ? "Conectándose a tu sistema…"
      : s.phase === 1
        ? `Aprendiendo tu ${t.yours}…`
        : s.working
          ? t.doing
          : s.typing
            ? "Escribiendo…"
            : "En línea";
  const busy = s.phase < 2 || s.working || s.typing;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[1.4em] bg-white text-ink-800 shadow-window">
      <div className="flex items-center gap-[0.8em] border-b border-ink-100 px-[1em] py-[0.8em]">
        <span className="relative grid h-[3.2em] w-[3.2em] shrink-0 place-items-center rounded-full bg-linear-to-b from-brand-50 to-brand-100">
          {(Object.keys(FACES) as (keyof typeof FACES)[]).map((k) => (
            <Image
              key={k}
              src={FACES[k]}
              alt=""
              sizes="(min-width: 64rem) 64px, 28px"
              className={`absolute h-[2.5em] w-[2.7em] object-contain transition-[opacity,transform] duration-300 ${
                k === m ? "scale-100 opacity-100" : "scale-75 opacity-0"
              }`}
            />
          ))}
          <span className={`absolute bottom-0 right-0 h-[0.8em] w-[0.8em] rounded-full ring-[0.18em] ring-white ${busy ? "bg-brand-500" : "bg-mac-green"}`} />
        </span>
        <span className="min-w-0">
          <span className="block text-[0.95em] font-semibold leading-tight tracking-[-0.01em] text-ink-900">E-ffly</span>
          <span key={status} className={`demo-in block truncate text-[0.64em] ${busy ? "text-brand-600" : "text-ok-600"}`}>
            {status}
          </span>
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col-reverse overflow-hidden bg-ink-50/60 px-[0.9em] py-[0.8em]">
        <div className="mb-auto flex flex-col gap-[0.7em]">
          {/* What it picks up from the business; once learned, one line. */}
          {s.phase < 2 ? (
            <div className="rounded-[1em] bg-white p-[0.9em] ring-1 ring-ink-100">
              <div className="flex items-center gap-[0.5em] text-[0.74em] font-semibold text-ink-800">
                <EfflyIcon name="plug" className="text-[1.15em] text-brand-500" />
                {s.phase === 0 ? "Conectando con tu sistema" : "Conectado a tu sistema"}
              </div>
              <div className="mt-[0.7em] flex flex-col gap-[0.5em]">
                {t.learns.map((l, i) => {
                  const ok = i < s.learned;
                  const on = s.phase === 1 && i === s.learned;
                  return (
                    <div key={l} className={`flex items-center gap-[0.6em] transition-opacity duration-300 ${ok || on ? "opacity-100" : "opacity-35"}`}>
                      <span
                        className={`grid h-[1.35em] w-[1.35em] shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                          ok ? "bg-brand-500 text-white" : "bg-brand-50 text-brand-300"
                        }`}
                      >
                        {ok ? (
                          <EfflyIcon name="check" className="effly-pop text-[0.8em]" />
                        ) : (
                          <span className={`h-[0.6em] w-[0.6em] rounded-full border-[0.14em] border-current border-t-transparent ${on ? "fs-spin" : ""}`} />
                        )}
                      </span>
                      <span className="text-[0.76em] text-ink-700">{l}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="demo-in flex items-center gap-[0.5em] self-center rounded-full bg-brand-50 px-[0.9em] py-[0.3em] text-[0.62em] font-medium text-brand-600">
              <EfflyIcon name="check" /> Adaptado a tu {t.yours}
            </div>
          )}

          {s.msgs.map((x) =>
            x.from === "user" ? (
              <div key={x.id} className="demo-in ml-[2.4em] self-end rounded-[1em] rounded-br-[0.3em] bg-brand-500 px-[0.85em] py-[0.5em] text-[0.8em] leading-[1.4] text-white">
                {x.text}
              </div>
            ) : (
              <div key={x.id} className="demo-in mr-[1.6em] self-start rounded-[1em] rounded-bl-[0.3em] bg-white px-[0.85em] py-[0.5em] text-[0.8em] leading-[1.4] ring-1 ring-ink-100">
                {x.text}
              </div>
            ),
          )}
          {(s.typing || s.working) && (
            <div className="demo-in self-start rounded-[1em] rounded-bl-[0.3em] bg-white px-[0.8em] py-[0.35em] ring-1 ring-ink-100">
              <Dots />
            </div>
          )}
          {s.done && (
            <div className="effly-pop flex items-center gap-[0.7em] rounded-[1em] bg-white p-[0.7em] shadow-card ring-1 ring-brand-200">
              <span className="grid h-[2.3em] w-[2.3em] shrink-0 place-items-center rounded-[0.8em] bg-brand-500 text-white">
                <EfflyIcon name={DONE_ICON[s.trade]} className="text-[1.15em]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.8em] font-semibold text-ink-900">{t.done.title}</span>
                <span className="block truncate text-[0.66em] text-ink-500">{t.done.detail}</span>
              </span>
              <span className="grid h-[1.4em] w-[1.4em] shrink-0 place-items-center rounded-full bg-ok-50 text-ok-600">
                <EfflyIcon name="check" className="text-[0.85em]" />
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-[0.6em] border-t border-ink-100 p-[0.7em]">
        <span className="flex min-h-[2.4em] min-w-0 flex-1 items-center rounded-full bg-ink-50 px-[1em] text-[0.72em]">
          {s.draft ? (
            <span className="truncate">
              {s.draft}
              <span className="fs-caret" />
            </span>
          ) : (
            <span className="text-ink-400">Escríbele a E-ffly…</span>
          )}
        </span>
        <span className={`grid h-[1.9em] w-[1.9em] shrink-0 place-items-center rounded-full bg-brand-500 text-white transition-opacity duration-200 ${s.draft ? "opacity-100" : "opacity-35"}`}>
          <EfflyIcon name="send" className="text-[0.9em]" />
        </span>
      </div>
    </div>
  );
}
