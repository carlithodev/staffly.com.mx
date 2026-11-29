import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { BuildArt } from "@/components/solutions/BuildArt";
import { ContractFlow } from "@/components/solutions/ContractFlow";
import { BeforeAfter, BusinessWords, EfflyAdapt, LayerStack, QuestionList, ScopeColumns, StageFlow } from "@/components/solutions/CustomDetails";
import { CustomSoftwareArt } from "@/components/solutions/CustomSoftwareArt";
import { EfflyInSystem } from "@/components/solutions/EfflyInSystem";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { InsideArt } from "@/components/solutions/InsideArt";
import { LiveDashboard } from "@/components/solutions/LiveDashboard";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { SystemBuilder } from "@/components/solutions/SystemBuilder";
import { TogetherArt } from "@/components/solutions/TogetherArt";
import {
  AFTER,
  BAND,
  BEFORE,
  BUILD,
  BUSINESSES,
  BUSINESSES_END,
  EASIER,
  EFFLY,
  EFFLY_STEPS,
  FAQ,
  FAQ_TITLE,
  HEADLINE,
  INSIDE,
  INTRO,
  LAYERS,
  LEAD,
  NUMBERS,
  QUESTIONS,
  SCOPE,
  TITLE,
  TOGETHER,
} from "@/lib/customSoftware";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function CustomSoftwarePage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <CustomSoftwareArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<BusinessWords items={BUSINESSES} end={BUSINESSES_END} />} wide>
        <SystemBuilder />
      </FeatureStory>

      <FeatureStory story={EASIER} detail={<BeforeAfter before={BEFORE} after={AFTER} />}>
        <ContractFlow />
      </FeatureStory>
      <FeatureStory story={TOGETHER} detail={<ScopeColumns items={SCOPE} />} flip>
        <TogetherArt />
      </FeatureStory>

      <FeatureStory story={NUMBERS} detail={<QuestionList items={QUESTIONS} />}>
        <LiveDashboard />
      </FeatureStory>
      <FeatureStory story={INSIDE} detail={<LayerStack items={LAYERS} />} flip>
        <InsideArt />
      </FeatureStory>

      <FeatureStory story={EFFLY} detail={<EfflyAdapt items={EFFLY_STEPS} />}>
        <EfflyInSystem />
      </FeatureStory>
      <FeatureStory story={BUILD} detail={<StageFlow />} flip>
        <BuildArt />
      </FeatureStory>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
