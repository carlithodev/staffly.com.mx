import Link from "next/link";
import { MenuCta } from "@/components/layout/MenuCta";
import { MethodGlyph } from "@/components/layout/MethodGlyph";
import { STAGES } from "@/lib/method";

/**
 * The panel under "Metodología". Same grid as Soluciones so the header feels
 * like one system. It stays an <ol>: the order is the point, even with the
 * numbers off.
 */
export function MethodMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="container-page py-8">
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s) => (
          <li key={s.id}>
            <Link
              href={`/methodology/${s.id}`}
              onClick={onNavigate}
              className="group flex h-full flex-col gap-3 rounded-card p-3 transition-colors duration-200 hover:bg-brand-50"
            >
              <span className="flex h-28 w-full items-center justify-center">
                <MethodGlyph
                  id={s.id}
                  className="h-[5.5rem] w-[8rem] transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:-translate-y-1"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.95rem] font-medium leading-snug text-ink-800 transition-colors group-hover:text-brand-700">
                  {s.title}
                </span>
                <span className="mt-1 block text-[0.82rem] leading-snug text-subtle">
                  {s.line}
                </span>
              </span>
            </Link>
          </li>
        ))}

        <li className="grid">
          <MenuCta question="¿Cómo aplica a tu caso?" onNavigate={onNavigate} />
        </li>
      </ol>
    </div>
  );
}
