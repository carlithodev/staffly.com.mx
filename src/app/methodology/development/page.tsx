import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { CommitLog, DiffList, EnvList, PracticeFile, StackTree } from "@/components/methodology/DevBlocks";
import { DevArt } from "@/components/methodology/DevArt";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { ReviewPipeline } from "@/components/methodology/ReviewPipeline";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, DIFF, FACTS, FAQ, FAQ_TITLE, HEADLINE, LEAD, LIVE, PRACTICES, STACKS, TITLE, VERSIONS } from "@/lib/methodDevelopment";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function DevelopmentPage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <DevArt />
      </MethodHero>

      <MethodBlock title={VERSIONS.title} text={VERSIONS.text}>
        <CommitLog commits={VERSIONS.commits} />
      </MethodBlock>

      <MethodBlock title={LIVE.title} text={LIVE.text} aside={<ReviewPipeline />}>
        <EnvList envs={LIVE.envs} />
      </MethodBlock>

      <MethodBlock title={PRACTICES.title} text={PRACTICES.text}>
        <PracticeFile file={PRACTICES.file} rows={PRACTICES.rows} />
      </MethodBlock>

      <MethodBlock title={STACKS.title} text={STACKS.text}>
        <StackTree root={STACKS.root} rows={STACKS.rows} />
      </MethodBlock>

      <MethodBlock title={DIFF.title} text={DIFF.text}>
        <DiffList file={DIFF.file} pairs={DIFF.pairs} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
