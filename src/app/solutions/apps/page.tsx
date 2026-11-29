import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { AppsArt } from "@/components/solutions/AppsArt";
import { ArrowFlow, AudienceList, BigWords, CaseMention, CheckList, FeatureIcons, PlatformRow } from "@/components/solutions/AppsDetails";
import { BusinessArt } from "@/components/solutions/BusinessArt";
import { DesktopApp } from "@/components/solutions/DesktopApp";
import { DesktopArt } from "@/components/solutions/DesktopArt";
import { DevicesSync } from "@/components/solutions/DevicesSync";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { FieldApp } from "@/components/solutions/FieldApp";
import { OfflineArt } from "@/components/solutions/OfflineArt";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { SyncPhone } from "@/components/solutions/SyncPhone";
import { TechSection } from "@/components/solutions/TechSection";
import {
  AUDIENCES,
  BAND,
  BUSINESS,
  DESKTOP,
  DESKTOP_CASE,
  DESKTOP_FACTS,
  DESKTOP_MORE,
  DEVICE_FEATURES,
  FAQ,
  FAQ_TITLE,
  FIELD,
  HEADLINE,
  INTRO,
  LEAD,
  LINKED,
  LINKED_CHECKS,
  OFFLINE,
  OFFLINE_FLOW,
  PLATFORMS,
  TECH_GROUPS,
  TECH_TEXT,
  TECH_TITLE,
  TITLE,
} from "@/lib/apps";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function AppsPage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <AppsArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<PlatformRow items={PLATFORMS} />} wide>
        <DevicesSync />
      </FeatureStory>

      <FeatureStory story={LINKED} detail={<CheckList items={LINKED_CHECKS} />}>
        <SyncPhone />
      </FeatureStory>
      <FeatureStory story={OFFLINE} detail={<ArrowFlow steps={OFFLINE_FLOW} />} flip>
        <OfflineArt />
      </FeatureStory>

      <FeatureStory story={BUSINESS} detail={<AudienceList items={AUDIENCES} />}>
        <FieldApp />
      </FeatureStory>
      <FeatureStory story={FIELD} detail={<FeatureIcons items={DEVICE_FEATURES} />} flip>
        <BusinessArt />
      </FeatureStory>

      <FeatureStory story={DESKTOP} detail={<BigWords items={DESKTOP_FACTS} />}>
        <DesktopApp />
      </FeatureStory>
      <FeatureStory story={DESKTOP_MORE} detail={<CaseMention {...DESKTOP_CASE} />} flip>
        <DesktopArt />
      </FeatureStory>

      <TechSection title={TECH_TITLE} text={TECH_TEXT} groups={TECH_GROUPS} />

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
