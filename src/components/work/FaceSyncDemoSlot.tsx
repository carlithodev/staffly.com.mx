"use client";

import { Suspense, lazy } from "react";
import { whenNear } from "@/lib/whenNear";

const SLOT = "facesync-demo";

const Demo = lazy(async () => {
  await whenNear(SLOT);
  const { FaceSyncDemo } = await import("./FaceSyncDemo");
  return { default: FaceSyncDemo };
});

/**
 * The FaceSync demo's place on the page. Its code loads one screen before
 * it's reached; until then the finished scene, already in the HTML (rendered
 * on the server), stays as it is and React takes it over when the code
 * arrives: same picture before and after, and nothing of it in the page's
 * first load.
 *
 * The size lives here, outside the Suspense boundary, so the space is there
 * from the first moment. 1em = 1/62 of the column; upright phones (column
 * under 26rem) have their own composition, 39.4em wide. Never taller than the
 * screen under the header (max-w), so it's seen whole.
 */
export function FaceSyncDemoSlot() {
  return (
    <div
      id={SLOT}
      aria-hidden="true"
      className="@container relative mx-auto w-full max-w-[calc((100svh-var(--header-h))*1.38)] select-none desk:mr-0 desk:max-w-[calc((100svh-5.75rem)*1.4)]"
    >
      <div className="relative isolate h-[43.3em] text-[calc(100cqw/39.4)] @min-[26rem]:h-[45em] @min-[26rem]:text-[calc(100cqw/62)]">
        <Suspense>
          <Demo />
        </Suspense>
      </div>
    </div>
  );
}
