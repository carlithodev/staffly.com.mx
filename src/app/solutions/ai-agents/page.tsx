import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { AgentArt } from "@/components/solutions/AgentArt";
import { AgentScene } from "@/components/solutions/AgentScene";
import { AiAgentsArt } from "@/components/solutions/AiAgentsArt";
import { AutomationArt } from "@/components/solutions/AutomationArt";
import { AutomationPanel } from "@/components/solutions/AutomationPanel";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { FlowCanvas } from "@/components/solutions/FlowCanvas";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { ChannelLine, CompareTable, FeatureTiles, PointList, RuleCards } from "@/components/solutions/StoryDetails";
import {
  AGENT,
  AGENT_FEATURES,
  AGENT_MORE,
  AUTOMATION,
  AUTOMATION_CHANNELS,
  AUTOMATION_MORE,
  AUTOMATION_RULES,
  BAND,
  FAQ,
  FAQ_TITLE,
  INTRO,
  INTRO_POINTS,
  LEAD,
  TITLE,
} from "@/lib/aiAgents";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function AiAgentsPage() {
  return (
    <main className="flex-1">
      <SolutionHero
        title={[
          ["Agentes que", "atienden."],
          ["Automatizaciones", "que trabajan."],
        ]}
        lead={LEAD}
      >
        <AiAgentsArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<PointList items={INTRO_POINTS} />} wide>
        <FlowCanvas />
      </FeatureStory>

      <FeatureStory story={AGENT} detail={<FeatureTiles items={AGENT_FEATURES} />}>
        <AgentScene />
      </FeatureStory>
      <FeatureStory story={AGENT_MORE} detail={<CompareTable />} flip>
        <AgentArt />
      </FeatureStory>

      <FeatureStory story={AUTOMATION} detail={<ChannelLine items={AUTOMATION_CHANNELS} />}>
        <AutomationPanel />
      </FeatureStory>
      <FeatureStory story={AUTOMATION_MORE} detail={<RuleCards items={AUTOMATION_RULES} />} flip>
        <AutomationArt />
      </FeatureStory>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
