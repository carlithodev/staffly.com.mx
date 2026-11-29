import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";
type Size = "sm" | "md" | "icon";

// Hover is about the button's surface, never its label: a faint wash of the
// brand blue fades in and the halo underneath widens, over 300ms, with no lift.
// The text doesn't move or change colour. On press (click or tap) it settles to
// 98% with a tighter halo. Tailwind v4's hover: only fires on devices that
// really hover, so nothing sticks after a tap.
const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium " +
  "transition-[background-color,box-shadow,transform] duration-300 " +
  "ease-[var(--ease-out-soft)] whitespace-nowrap active:scale-[0.98] " +
  "motion-reduce:transition-none";

// Neither variant has a fill. The page shows through both; what separates
// them is the edge and the halo. Primary gets a blue outline and tinted air
// underneath, so it reads as the lead action without ever becoming a block.
const VARIANT: Record<Variant, string> = {
  primary:
    "bg-transparent text-brand-600 ring-[1.5px] ring-inset ring-brand-500 " +
    "shadow-float hover:bg-brand-50 hover:shadow-float-hover active:shadow-float-press",
  ghost:
    "bg-transparent text-ink-600 ring-[1.5px] ring-inset ring-ink-200 hover:bg-ink-50",
};

const SIZE: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-[0.95rem]",
  icon: "h-11 w-11",
};

/** The same look for a control that isn't an internal link (see WorkCase). */
export function buttonClass(variant: Variant = "primary", size: Size = "md") {
  return `${BASE} ${VARIANT[variant]} ${SIZE[size]}`;
}

type Props = Omit<ComponentProps<typeof Link>, "children"> & {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  return (
    <Link
      className={`${buttonClass(variant, size)} ${className ?? ""}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
