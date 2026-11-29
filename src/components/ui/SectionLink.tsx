import Link from "next/link";
import type { ComponentProps } from "react";
import { isSection } from "@/lib/sections";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * A link inside the site. The home's sections aren't prefetched: they're all
 * the same page, usually the one already on screen.
 */
export function SectionLink({ href, ...rest }: Props) {
  return <Link href={href} prefetch={isSection(href) ? false : undefined} {...rest} />;
}
