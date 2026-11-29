import { FaceSyncDemoSlot } from "@/components/work/FaceSyncDemoSlot";
import { SiteShots } from "@/components/work/SiteShots";
import { WorkCase } from "@/components/work/WorkCase";
import { WORK } from "@/lib/work";

/**
 * The home's fifth section, "Selected Work" (Ian's sketch, 2026-11-23): two
 * cases, a screen and a half at least. FaceSync runs as a live demo,
 * PixelSound as captures of the real site.
 *
 * Back to white: page 4's ice blue fades out at the top (bg-ice-out), the
 * mirror of how page 3 fades in. No position/z-index on the section (see
 * HomeRhythm). The 1.5-screen minimum stops at 100rem, so a vertical monitor
 * doesn't get two bands of nothing.
 */
export function HomePage5() {
  const [facesync, pixelsound] = WORK;
  return (
    <section
      data-section="/work"
      aria-labelledby="work-title"
      className="bg-ice-out overflow-x-clip pb-[clamp(3.5rem,8svh,5.5rem)] pt-[clamp(5rem,11svh,7rem)] desk:flex desk:min-h-[min(calc((100svh_-_var(--header-h))*1.5),100rem)] desk:flex-col desk:justify-center desk:py-[clamp(4rem,8svh,6rem)]"
    >
      <div className="container-page">
        <h2 id="work-title" data-reveal="" className="text-center text-section font-semibold text-ink-900 desk:text-left">
          Selected <span className="text-brand-500">Work</span>
        </h2>
        <div className="mt-[clamp(3rem,7svh,4.5rem)] flex flex-col gap-[clamp(3.5rem,8svh,5.5rem)] desk:mt-[clamp(2.75rem,6.5svh,4.25rem)] desk:gap-[clamp(2.75rem,6.5svh,5rem)]">
          <WorkCase data={facesync} lift>
            <FaceSyncDemoSlot />
          </WorkCase>
          <WorkCase data={pixelsound}>
            <SiteShots />
          </WorkCase>
        </div>
      </div>
    </section>
  );
}
