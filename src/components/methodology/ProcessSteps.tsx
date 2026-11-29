import { MethodIcon } from "./MethodIcon";
import { SCALE } from "./scale";

/**
 * A process in steps (Ian, 2026-11-27: "procesos"): numbered rounds down a
 * line, each with what's done and the technique it's done with. All in em of
 * SCALE.
 */
export function ProcessSteps({ steps }: { steps: { name: string; text: string; tool: string }[] }) {
  return (
    <ol className={`relative ${SCALE}`}>
      {steps.map((s, i) => (
        <li key={s.name} className="relative flex gap-[1em] pb-[1.5em] last:pb-0">
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[1.0625em] top-[2.5em] w-[0.125em] rounded-full bg-brand-100" />}
          <span className="grid h-[2.615em] w-[2.615em] shrink-0 place-items-center rounded-full bg-brand-500 font-mono text-[0.8125em] font-semibold text-white">{i + 1}</span>
          <div className="min-w-0 pt-[0.25em]">
            <p className="text-[1.0625em] font-semibold leading-[1.3] text-ink-900">{s.name}</p>
            <p className="mt-[0.27em] text-[0.9375em] leading-[1.55] text-pretty text-ink-700">{s.text}</p>
            <p className="mt-[0.67em] inline-flex items-center gap-[0.5em] font-mono text-[0.75em] text-brand-600">
              <MethodIcon icon="tool" className="h-[1.17em] w-[1.17em]" />
              {s.tool}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
