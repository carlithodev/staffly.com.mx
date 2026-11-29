import Image from "next/image";
import arm from "@/assets/effly-page6/main-arm.webp";
import body from "@/assets/effly-page6/main-body.webp";
import eyes from "@/assets/effly-page6/main-eyes.webp";
import sparks from "@/assets/effly-page6/main-sparks.webp";
import { PauseOffscreen } from "@/components/tech/PauseOffscreen";
import { EfflyFigure } from "./EfflyFigure";

const SIZES = "(min-width: 64rem) 866px, (min-width: 40rem) 540px, 92vw";

/**
 * E-ffly himself, big, on his own stage: he floats, blinks and waves. The arm
 * is its own layer behind the body (it carries on under it, so waving never
 * opens a gap). Transforms only; all of it holds still off screen. The
 * drawing spans the whole stage (its canvas has a 0.85% margin), so on
 * desktop his arm is on the logo's line.
 */
export function EfflyHero() {
  return (
    <PauseOffscreen className="effly-stage relative mx-auto aspect-[10/9.2] w-full max-w-[min(100%,52svh)] landscape:max-w-[min(100%,20rem)] desk:max-w-none">
      {/* His space: a pool of light with a plastic rim, and the floor shadow */}
      <div className="effly-pool absolute inset-x-[7%] top-[1%] aspect-square rounded-full" aria-hidden="true" />
      <div className="effly-floor absolute bottom-[0.5%] left-[21%] h-[8%] w-[56%] rounded-[50%]" aria-hidden="true" />
      <div className="effly-float absolute inset-x-[-0.85%] top-[6.5%]">
        <div className="relative">
          <Image
            src={sparks}
            alt=""
            sizes="(min-width: 64rem) 200px, 18vw"
            className="effly-sparks absolute left-[4.1%] top-[-7%] w-[17.7%]"
          />
          <Image
            src={arm}
            alt=""
            sizes="(min-width: 64rem) 240px, 24vw"
            className="effly-arm absolute left-[75.87%] top-[25.13%] w-[23.57%]"
          />
          <EfflyFigure
            figure={{ body, eyes, centers: ["40.4% 33%", "65.7% 24.9%"], split: 54.5 }}
            sizes={SIZES}
            alt="E-ffly, el agente de IA de Staffly, saludando"
          />
        </div>
      </div>
    </PauseOffscreen>
  );
}
