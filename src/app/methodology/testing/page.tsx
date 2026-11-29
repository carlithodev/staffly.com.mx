import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { DictionaryPair, ScenarioProse, SolutionChecks, TestPyramid, WeightScale } from "@/components/methodology/TestingBlocks";
import { TestingArt } from "@/components/methodology/TestingArt";
import { TestRun } from "@/components/methodology/TestRun";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, CHECKS, FACTS, FAQ, FAQ_TITLE, HEADLINE, LEAD, PYRAMID, SCENARIOS, TITLE, WEIGHTS, WORDS } from "@/lib/methodTesting";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function TestingPage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <TestingArt />
      </MethodHero>

      <MethodBlock title={WORDS.title} text={WORDS.text}>
        <DictionaryPair entries={WORDS.entries} labels={WORDS.labels} />
      </MethodBlock>

      <MethodBlock title={PYRAMID.title} text={PYRAMID.text}>
        <TestPyramid axis={PYRAMID.axis} tiers={PYRAMID.tiers} />
      </MethodBlock>

      <MethodBlock title={SCENARIOS.title} text={SCENARIOS.text} aside={<TestRun />} flip>
        <ScenarioProse keys={SCENARIOS.keys} items={SCENARIOS.items} />
      </MethodBlock>

      <MethodBlock title={CHECKS.title} text={CHECKS.text}>
        <SolutionChecks items={CHECKS.items} more={CHECKS.more} />
      </MethodBlock>

      <MethodBlock title={WEIGHTS.title} text={WEIGHTS.text}>
        <WeightScale scale={WEIGHTS.scale} items={WEIGHTS.items} after={WEIGHTS.after} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
