import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { InfraArt } from "@/components/methodology/InfraArt";
import { ContainerFile, CronTab, GrowthSteps, PortDoors, RoutePath } from "@/components/methodology/InfraBlocks";
import { InfraBuild } from "@/components/methodology/InfraBuild";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, BUILD, CRON, FACTS, FAQ, FAQ_TITLE, FIREWALL, GROWTH, HEADLINE, LEAD, ROUTE, TITLE } from "@/lib/methodInfrastructure";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function InfrastructurePage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <InfraArt />
      </MethodHero>

      <MethodBlock title={ROUTE.title} text={ROUTE.text}>
        <RoutePath command={ROUTE.command} hops={ROUTE.hops} />
      </MethodBlock>

      <MethodBlock title={BUILD.title} text={BUILD.text} aside={<InfraBuild />}>
        <ContainerFile file={BUILD.file} lines={BUILD.lines} runsOn={BUILD.runsOn} clouds={BUILD.clouds} />
      </MethodBlock>

      <MethodBlock title={GROWTH.title} text={GROWTH.text}>
        <GrowthSteps label={GROWTH.label} steps={GROWTH.steps} />
      </MethodBlock>

      <MethodBlock title={CRON.title} text={CRON.text}>
        <CronTab fields={CRON.fields} jobs={CRON.jobs} />
      </MethodBlock>

      <MethodBlock title={FIREWALL.title} text={FIREWALL.text}>
        <PortDoors name={FIREWALL.name} from={FIREWALL.from} rules={FIREWALL.rules} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
