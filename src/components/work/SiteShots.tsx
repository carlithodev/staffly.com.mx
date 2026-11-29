import Image from "next/image";
import desktop from "@/assets/page5/pixelsound-desktop.webp";
import mobile from "@/assets/page5/pixelsound-mobile.webp";

/**
 * PixelSound's illustration: captures of the real site on a desktop browser
 * and on a phone (Ian, 2026-11-23: captures, not a live demo). In the same em
 * as the FaceSync demo, so both illustrations are at the same scale and end
 * on the same line.
 */
export function SiteShots() {
  return (
    <div className="@container relative mx-auto w-full max-w-[calc((100svh-var(--header-h))*1.38)] desk:mr-0 desk:max-w-[calc((100svh-5.75rem)*1.4)]">
      <div className="relative h-[41.6em] text-[calc(100cqw/62)]">
        <div className="absolute bottom-0 left-0 w-[53em] desk:left-[3.4em] overflow-hidden rounded-[0.9em] bg-surface-raised shadow-window">
          <div className="flex h-[2.1em] items-center gap-[0.5em] px-[0.9em]" aria-hidden="true">
            <span className="h-[0.62em] w-[0.62em] rounded-full bg-mac-red" />
            <span className="h-[0.62em] w-[0.62em] rounded-full bg-mac-yellow" />
            <span className="h-[0.62em] w-[0.62em] rounded-full bg-mac-green" />
            <span className="ml-[0.6em] rounded-[0.5em] bg-ink-50 px-[0.9em] py-[0.15em] text-[0.8em] text-ink-500">
              pixelsound.com.mx
            </span>
          </div>
          <Image
            src={desktop}
            alt="Portada del sitio de PixelSound en computadora: pantallas LED y escenarios que impactan."
            sizes="(min-width: 64rem) 1024px, 85vw"
            placeholder="blur"
            className="block w-full"
          />
        </div>
        <div className="absolute right-0 top-0 w-[16em] rounded-[2.4em] bg-ink-900 p-[0.4em] shadow-window">
          <div className="relative overflow-hidden rounded-[2em]">
            <Image
              src={mobile}
              alt="El mismo sitio en un celular."
              sizes="(min-width: 64rem) 310px, 21vw"
              placeholder="blur"
              className="block w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
