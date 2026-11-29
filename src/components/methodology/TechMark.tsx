import Image from "next/image";
import { LOGOS, type TechKey } from "@/components/solutions/techLogos";

/** A technology's logo, alone (its name is the alt), from the site's own list. */
export function TechMark({ k, name, className = "" }: { k: TechKey; name: string; className?: string }) {
  return <Image src={LOGOS[k]} alt={name} className={`object-contain ${className}`} />;
}
