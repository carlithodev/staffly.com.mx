import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { DotMatrix, EndpointMap, EventAnatomy, TrustPair, WaysGrid } from "@/components/methodology/IntegrationBlocks";
import { IntegrationArt } from "@/components/methodology/IntegrationArt";
import { IntegrationHub } from "@/components/methodology/IntegrationHub";
import { MethodBlock } from "@/components/methodology/MethodBlock";
import { MethodHero } from "@/components/methodology/MethodHero";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { BAND, ENDPOINTS, EVENT, FACTS, FAQ, FAQ_TITLE, HEADLINE, LEAD, MATRIX, TITLE, TRUST, WAYS } from "@/lib/methodIntegration";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Metodología · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function IntegrationPage() {
  return (
    <main className="flex-1">
      <MethodHero title={HEADLINE} lead={LEAD} facts={FACTS}>
        <IntegrationArt />
      </MethodHero>

      <MethodBlock title={ENDPOINTS.title} text={ENDPOINTS.text}>
        <EndpointMap rows={ENDPOINTS.rows} />
      </MethodBlock>

      <MethodBlock title={EVENT.title} text={EVENT.text} aside={<IntegrationHub />} flip>
        <EventAnatomy lines={EVENT.lines} />
      </MethodBlock>

      <MethodBlock title={WAYS.title} text={WAYS.text}>
        <WaysGrid items={WAYS.items} tools={WAYS.tools} />
      </MethodBlock>

      <MethodBlock title={MATRIX.title} text={MATRIX.text}>
        <DotMatrix columns={MATRIX.columns} rows={MATRIX.rows} />
      </MethodBlock>

      <MethodBlock title={TRUST.title} text={TRUST.text}>
        <TrustPair log={TRUST.log} headers={TRUST.headers} />
      </MethodBlock>

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <TextReveal />
    </main>
  );
}
