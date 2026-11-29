import type { DemoState } from "./demoData";
import { IconCheckCheck, IconPaperclip, IconSend, IconSparkle } from "./demoIcons";

/**
 * The store's inbox: a customer chat that E-ffly (Staffly's AI agent)
 * answers. Newest messages sit at the bottom and older ones scroll out of
 * the top, like a real chat window.
 */
export function DemoChat({ s }: { s: DemoState }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[0.9em] bg-white text-[0.72em] text-ink-800 shadow-window">
      <div className="flex h-[3.6em] shrink-0 items-center gap-[0.7em] border-b border-ink-100 px-[1em]">
        <span
          key={s.contact.initials}
          className="demo-in flex h-[2.3em] w-[2.3em] items-center justify-center rounded-full bg-brand-100 text-[0.85em] font-semibold text-brand-700"
        >
          {s.contact.initials}
        </span>
        <span className="min-w-0 truncate text-[0.95em] font-semibold text-ink-900">{s.contact.name}</span>
        <span className="ml-auto flex shrink-0 items-center gap-[0.3em] rounded-full bg-brand-50 px-[0.6em] py-[0.25em] text-[0.72em] font-medium text-brand-600">
          <IconSparkle />
          E-ffly
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-end gap-[0.45em] overflow-hidden bg-ink-50 px-[0.8em] py-[0.8em]">
        {s.messages.map((m) => (
          <div
            key={m.id}
            className={`demo-in max-w-[84%] rounded-[1em] px-[0.75em] pb-[0.4em] pt-[0.5em] text-[0.82em] leading-[1.38] ${
              m.from === "agent"
                ? "self-end rounded-br-[0.3em] bg-brand-500 text-white"
                : "self-start rounded-bl-[0.3em] bg-white text-ink-800 ring-1 ring-ink-100"
            }`}
          >
            {m.text}
            <span
              className={`mt-[0.15em] flex items-center justify-end gap-[0.25em] text-[0.75em] ${
                m.from === "agent" ? "text-white/70" : "text-ink-400"
              }`}
            >
              {m.time}
              {m.from === "agent" && <IconCheckCheck />}
            </span>
          </div>
        ))}
        {s.typing && (
          <div className="demo-in demo-typing flex items-center gap-[0.3em] self-end rounded-[1em] rounded-br-[0.3em] bg-brand-500 px-[0.85em] py-[0.75em]">
            <i />
            <i />
            <i />
          </div>
        )}
      </div>

      <div className="flex h-[3em] shrink-0 items-center gap-[0.6em] border-t border-ink-100 px-[0.9em] text-ink-400">
        <IconPaperclip className="text-[1.1em]" />
        <span className="flex-1 truncate text-[0.82em]">Escribe un mensaje…</span>
        <span className="flex h-[2em] w-[2em] items-center justify-center rounded-full bg-brand-500 text-white">
          <IconSend className="text-[0.95em]" />
        </span>
      </div>
    </div>
  );
}
