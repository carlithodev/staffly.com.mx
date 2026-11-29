import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { DesignArt } from "@/components/solutions/DesignArt";
import { FastArt } from "@/components/solutions/FastArt";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { LandingArt } from "@/components/solutions/LandingArt";
import { LandingFlow } from "@/components/solutions/LandingFlow";
import { ResponsiveSite } from "@/components/solutions/ResponsiveSite";
import { SiteTour } from "@/components/solutions/SiteTour";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { TechSection } from "@/components/solutions/TechSection";
import { WebArt } from "@/components/solutions/WebArt";
import { Anatomy, BrandKit, Breakpoints, DayHours, HashTags, SearchSnippet, SiteTree } from "@/components/solutions/WebDetails";
import { WebJourney } from "@/components/solutions/WebJourney";
import {
  ANATOMY,
  BAND,
  BRAND,
  BREAKPOINTS,
  CONVERT,
  DESIGN,
  FAQ,
  FAQ_TITLE,
  FOUND,
  HEADLINE,
  HOURS,
  INTRO,
  LANDING,
  LANDING_USES,
  LEAD,
  PAGES,
  SCREENS,
  SITE,
  SNIPPET,
  TECH_GROUPS,
  TECH_TEXT,
  TECH_TITLE,
  TITLE,
} from "@/lib/webDevelopment";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: { title: `${TITLE} · Staffly`, description: LEAD, siteName: "Staffly", locale: "es_MX", type: "website" },
};

export default function WebDevelopmentPage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <WebArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<DayHours items={HOURS} />} wide>
        <WebJourney />
      </FeatureStory>

      <FeatureStory story={SITE} detail={<SiteTree domain="tunegocio.mx" items={PAGES} />}>
        <SiteTour />
      </FeatureStory>
      <FeatureStory story={DESIGN} detail={<BrandKit items={BRAND} />} flip>
        <DesignArt />
      </FeatureStory>

      <FeatureStory story={LANDING} detail={<HashTags items={LANDING_USES} />}>
        <LandingFlow />
      </FeatureStory>
      <FeatureStory story={CONVERT} detail={<Anatomy items={ANATOMY} />} flip>
        <LandingArt />
      </FeatureStory>

      <FeatureStory story={SCREENS} detail={<Breakpoints items={BREAKPOINTS} />}>
        <ResponsiveSite />
      </FeatureStory>
      <FeatureStory story={FOUND} detail={<SearchSnippet {...SNIPPET} />} flip>
        <FastArt />
      </FeatureStory>

      <TechSection title={TECH_TITLE} text={TECH_TEXT} groups={TECH_GROUPS} />

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
