import Image from "next/image";

/** Intrinsic size of the exported brand assets. */
const LOCKUP = { src: "/logo.webp", w: 753, h: 195 };
const MARK = { src: "/logo-mark.webp", w: 153, h: 180 };

/** Largest height the logo renders at; used for the responsive `sizes` hint. */
const MAX_H = 26;

type LogoProps = {
  /**
   * Rendered height in px. The asset keeps its own aspect ratio. Omit it to
   * follow the --logo-h token, which is compact below lg and full size above.
   */
  size?: number;
  /** false renders the "S" mark on its own. */
  withWordmark?: boolean;
  priority?: boolean;
  /** Overrides the computed `sizes` (a sharper file than the drawn width asks for). */
  sizes?: string;
  className?: string;
};

export function Logo({
  size,
  withWordmark = true,
  priority = false,
  sizes,
  className,
}: LogoProps) {
  const art = withWordmark ? LOCKUP : MARK;
  return (
    <Image
      src={art.src}
      alt="Staffly"
      width={art.w}
      height={art.h}
      priority={priority}
      sizes={sizes ?? `${Math.round(((size ?? MAX_H) * art.w) / art.h)}px`}
      style={{ height: size ?? "var(--logo-h)", width: "auto" }}
      className={className}
    />
  );
}
