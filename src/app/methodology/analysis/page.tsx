import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { AnalysisArt } from "@/components/methodology/AnalysisArt";
import { CompareGrid } from "@/components/methodology/CompareGrid";
import { ConceptMap } from "@/components/methodology/ConceptMap";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { MoscowGrid } from "@/components/methodology/MoscowGrid";
import { ProcessSteps } from "@/components/methodology/ProcessSteps";
import { RequirementsBoard } from "@/components/methodology/RequirementsBoard";
import { SolutionFitTable } from "@/components/methodology/SolutionFitTable";
import { TeamSplit } from "@/components/methodology/TeamSplit";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, FACTS, FAQ, FAQ_TITLE, FIT, HEADLINE, KINDS, LEAD, MAP, MOSCOW, PROCESS, ROLES, TITLE, WHY } from "@/lib/methodAnalysis";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function AnalysisPage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <AnalysisArt />
      </MethodHero>

      <MethodBlock title={MAP.title} text={MAP.text}>
        <ConceptMap center={MAP.center} branches={MAP.branches} />
      </MethodBlock>

      <MethodBlock title={PROCESS.title} text={PROCESS.text} aside={<RequirementsBoard />}>
        <ProcessSteps steps={PROCESS.steps} />
      </MethodBlock>

      <MethodBlock title={KINDS.title} text={KINDS.text}>
        <CompareGrid columns={KINDS.columns} rows={KINDS.rows} />
      </MethodBlock>

      <MethodBlock title={MOSCOW.title} text={MOSCOW.text}>
        <MoscowGrid items={MOSCOW.items} />
      </MethodBlock>

      <MethodBlock title={FIT.title} text={FIT.text}>
        <SolutionFitTable rows={FIT.rows} />
      </MethodBlock>

      <MethodBlock title={WHY.title} text={WHY.text}>
        <CompareGrid columns={WHY.columns} rows={WHY.rows} versus />
      </MethodBlock>

      <MethodBlock title={ROLES.title} text={ROLES.text}>
        <TeamSplit you={ROLES.you} us={ROLES.us} clear={ROLES.clear} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
