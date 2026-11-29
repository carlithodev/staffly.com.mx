import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { AccessArt } from "@/components/solutions/AccessArt";
import { AdminArt } from "@/components/solutions/AdminArt";
import { ApiArt } from "@/components/solutions/ApiArt";
import { BillingPlans } from "@/components/solutions/BillingPlans";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { CodeDigits, CodeSnippet, HealthBars, OneToMany, PermissionDots, PlanLadder, StateLegend } from "@/components/solutions/SaasDetails";
import { SaasArt } from "@/components/solutions/SaasArt";
import { ScaleOps } from "@/components/solutions/ScaleOps";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { TeamRoles } from "@/components/solutions/TeamRoles";
import { TechSection } from "@/components/solutions/TechSection";
import { TenantsCanvas } from "@/components/solutions/TenantsCanvas";
import {
  ACCESS,
  ADMIN,
  API,
  BAND,
  CODE,
  FAQ,
  FAQ_TITLE,
  HEADLINE,
  HEALTH,
  HEALTH_NOTE,
  INTRO,
  LADDER,
  LEAD,
  ONE_MANY,
  PERMISSIONS,
  PLANS,
  ROLES,
  SCALE,
  SNIPPET,
  STATES,
  STATES_NOTE,
  TECH_GROUPS,
  TECH_TEXT,
  TECH_TITLE,
  TITLE,
} from "@/lib/saasPlatforms";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function SaasPlatformsPage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <SaasArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<OneToMany {...ONE_MANY} />} wide>
        <TenantsCanvas />
      </FeatureStory>

      <FeatureStory story={ROLES} detail={<PermissionDots {...PERMISSIONS} />}>
        <TeamRoles />
      </FeatureStory>
      <FeatureStory story={ACCESS} detail={<CodeDigits {...CODE} />} flip>
        <AccessArt />
      </FeatureStory>

      <FeatureStory story={PLANS} detail={<PlanLadder items={LADDER} />}>
        <BillingPlans />
      </FeatureStory>
      <FeatureStory story={ADMIN} detail={<StateLegend items={STATES} note={STATES_NOTE} />} flip>
        <AdminArt />
      </FeatureStory>

      <FeatureStory story={SCALE} detail={<HealthBars items={HEALTH} note={HEALTH_NOTE} />}>
        <ScaleOps />
      </FeatureStory>
      <FeatureStory story={API} detail={<CodeSnippet {...SNIPPET} />} flip>
        <ApiArt />
      </FeatureStory>

      <TechSection title={TECH_TITLE} text={TECH_TEXT} groups={TECH_GROUPS} />

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
