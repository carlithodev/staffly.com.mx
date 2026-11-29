import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { CrmArt } from "@/components/solutions/CrmArt";
import { CrmPipeline } from "@/components/solutions/CrmPipeline";
import { DuoColumns, FactRows, ModuleGrid, SpecList, StageSteps } from "@/components/solutions/ErpCrmDetails";
import { ErpArt } from "@/components/solutions/ErpArt";
import { ErpCrmArt } from "@/components/solutions/ErpCrmArt";
import { ErpCrmCanvas } from "@/components/solutions/ErpCrmCanvas";
import { ErpModules } from "@/components/solutions/ErpModules";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import {
  BAND,
  CRM,
  CRM_FACTS,
  CRM_MORE,
  CRM_STAGES,
  ERP,
  ERP_MODULES,
  ERP_MORE,
  ERP_SPECS,
  FAQ,
  FAQ_TITLE,
  HEADLINE,
  INTRO,
  INTRO_DUO,
  LEAD,
  TITLE,
} from "@/lib/erpCrm";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function ErpCrmPage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <ErpCrmArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<DuoColumns items={INTRO_DUO} />} wide>
        <ErpCrmCanvas />
      </FeatureStory>

      <FeatureStory story={ERP} detail={<ModuleGrid items={ERP_MODULES} />}>
        <ErpModules />
      </FeatureStory>
      <FeatureStory story={ERP_MORE} detail={<SpecList items={ERP_SPECS} />} flip>
        <ErpArt />
      </FeatureStory>

      <FeatureStory story={CRM} detail={<StageSteps items={CRM_STAGES} />}>
        <CrmPipeline />
      </FeatureStory>
      <FeatureStory story={CRM_MORE} detail={<FactRows items={CRM_FACTS} />} flip>
        <CrmArt />
      </FeatureStory>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
