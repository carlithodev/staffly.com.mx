import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { ArchitectureArt } from "@/components/methodology/ArchitectureArt";
import { Checkpoints, CoDesignGrid, DecisionList, FidelityRows, LayerRows, PlanesSplit, ToolGroups } from "@/components/methodology/ArchitectureBlocks";
import { DesignStages } from "@/components/methodology/DesignStages";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, CHECKS, CODESIGN, DECISIONS, FACTS, FAQ, FAQ_TITLE, HEADLINE, LAYERS, LEAD, PLANES, PROTO, TITLE, TOOLS } from "@/lib/methodArchitecture";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function ArchitecturePage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <ArchitectureArt />
      </MethodHero>

      <MethodBlock title={CODESIGN.title} text={CODESIGN.text}>
        <CoDesignGrid items={CODESIGN.items} more={CODESIGN.more} />
      </MethodBlock>

      <MethodBlock title={PLANES.title} text={PLANES.text}>
        <PlanesSplit seen={PLANES.seen} unseen={PLANES.unseen} />
      </MethodBlock>

      <MethodBlock title={PROTO.title} text={PROTO.text} aside={<DesignStages />} flip>
        <FidelityRows levels={PROTO.levels} />
      </MethodBlock>

      <MethodBlock title={LAYERS.title} text={LAYERS.text}>
        <LayerRows rows={LAYERS.rows} />
      </MethodBlock>

      <MethodBlock title={DECISIONS.title} text={DECISIONS.text}>
        <DecisionList head={DECISIONS.head} rows={DECISIONS.rows} />
      </MethodBlock>

      <MethodBlock title={TOOLS.title} text={TOOLS.text}>
        <ToolGroups groups={TOOLS.groups} />
      </MethodBlock>

      <MethodBlock title={CHECKS.title} text={CHECKS.text}>
        <Checkpoints items={CHECKS.items} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
