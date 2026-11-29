"use client";

import { Suspense, lazy } from "react";
import { whenNear } from "@/lib/whenNear";

const SLOT = "effly-demo";

const Demo = lazy(async () => {
  await whenNear(SLOT);
  const { EfflyDemo } = await import("./EfflyDemo");
  return { default: EfflyDemo };
});

/**
 * The E-ffly demo's place on the page (see FaceSyncDemoSlot): its finished
 * scene is already in the HTML and its code loads one screen before it's
 * reached, so none of it is in the page's first load.
 *
 * The size lives here, outside the Suspense boundary, so the space is there
 * from the first moment. 1em = 1/80 of the width; narrow, 1/40 with its own
 * layout. Never taller than the screen under the header (max-w).
 */
export function EfflyDemoSlot() {
  return (
    <div
      id={SLOT}
      aria-hidden="true"
      className="@container relative mx-auto w-full max-w-[calc((100svh-var(--header-h))*2.1)] select-none"
    >
      <div className="relative isolate h-[54.6em] text-[calc(100cqw/40)] @min-[40rem]:h-[36em] @min-[40rem]:text-[calc(100cqw/80)]">
        <Suspense>
          <Demo />
        </Suspense>
      </div>
    </div>
  );
}
