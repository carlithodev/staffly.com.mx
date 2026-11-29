import Image from "next/image";
import type { Figure } from "@/lib/effly";

/**
 * An E-ffly figure that blinks: the body, and its glowing eyes as a second
 * layer cut in two halves, so each eye closes around its own centre. The
 * eyes are one file drawn twice.
 */
export function EfflyFigure({ figure, sizes, alt = "", className }: { figure: Figure; sizes: string; alt?: string; className?: string }) {
  const { body, eyes, centers, split } = figure;
  return (
    <span className={`relative block ${className ?? ""}`} style={{ aspectRatio: `${body.width} / ${body.height}` }}>
      <Image src={body} alt={alt} sizes={sizes} className="absolute inset-0 h-full w-full" />
      {[0, 1].map((k) => (
        <span
          key={k}
          className="absolute inset-0"
          style={{ clipPath: k === 0 ? `inset(0 ${100 - split}% 0 0)` : `inset(0 0 0 ${split}%)` }}
        >
          <Image
            src={eyes}
            alt=""
            sizes={sizes}
            className="effly-eye absolute inset-0 h-full w-full"
            style={{ transformOrigin: centers[k] }}
          />
        </span>
      ))}
    </span>
  );
}
