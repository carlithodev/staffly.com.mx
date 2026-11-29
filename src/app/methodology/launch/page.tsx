import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { LaunchArt } from "@/components/methodology/LaunchArt";
import { Countdown, GoLiveSwitches, HeadTags, SwitchWays, WatchBoard } from "@/components/methodology/LaunchBlocks";
import { LaunchControl } from "@/components/methodology/LaunchControl";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, COUNTDOWN, FACTS, FAQ, FAQ_TITLE, GOLIVE, HEAD, HEADLINE, LEAD, SWITCH, TITLE, WATCH } from "@/lib/methodLaunch";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function LaunchPage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <LaunchArt />
      </MethodHero>

      <MethodBlock title={COUNTDOWN.title} text={COUNTDOWN.text} aside={<LaunchControl />}>
        <Countdown steps={COUNTDOWN.steps} />
      </MethodBlock>

      <MethodBlock title={SWITCH.title} text={SWITCH.text}>
        <SwitchWays ways={SWITCH.ways} back={SWITCH.back} />
      </MethodBlock>

      <MethodBlock title={GOLIVE.title} text={GOLIVE.text}>
        <GoLiveSwitches rows={GOLIVE.rows} />
      </MethodBlock>

      <MethodBlock title={HEAD.title} text={HEAD.text}>
        <HeadTags lines={HEAD.lines} />
      </MethodBlock>

      <MethodBlock title={WATCH.title} text={WATCH.text}>
        <WatchBoard items={WATCH.items} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
