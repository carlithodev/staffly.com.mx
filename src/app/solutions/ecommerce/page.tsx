import type { Metadata } from "next";
import { TextReveal } from "@/components/layout/TextReveal";
import { CheckoutPay } from "@/components/solutions/CheckoutPay";
import { EcommerceArt } from "@/components/solutions/EcommerceArt";
import { Autocomplete, MaskedCard, OrderTotal, PayOptions, StatusSteps, Trends, VariantPicker } from "@/components/solutions/EcomDetails";
import { FeatureStory } from "@/components/solutions/FeatureStory";
import { FindArt } from "@/components/solutions/FindArt";
import { GrowthArt } from "@/components/solutions/GrowthArt";
import { OrdersBoard } from "@/components/solutions/OrdersBoard";
import { ProductEditor } from "@/components/solutions/ProductEditor";
import { SecureArt } from "@/components/solutions/SecureArt";
import { SolutionBand } from "@/components/solutions/SolutionBand";
import { SolutionFaq } from "@/components/solutions/SolutionFaq";
import { SolutionHero } from "@/components/solutions/SolutionHero";
import { StoreJourney } from "@/components/solutions/StoreJourney";
import { StoryRhythm } from "@/components/solutions/StoryRhythm";
import { TechSection } from "@/components/solutions/TechSection";
import {
  BAND,
  CARD,
  CATALOG,
  FAQ,
  FAQ_TITLE,
  FIND,
  GROW,
  HEADLINE,
  INTRO,
  LEAD,
  ORDER,
  ORDERS,
  PAY,
  PAY_NOTE,
  PAY_OPTIONS,
  SAFE,
  STATUS_NOW,
  STATUSES,
  SUGGEST,
  TECH_GROUPS,
  TECH_TEXT,
  TECH_TITLE,
  TITLE,
  TRENDS,
  VARIANTS,
} from "@/lib/ecommerce";

export const metadata: Metadata = {
  title: TITLE,
  description: LEAD,
  openGraph: {
    title: `${TITLE} · Staffly`,
    description: LEAD,
    siteName: "Staffly",
    locale: "es_MX",
    type: "website",
  },
};

export default function EcommercePage() {
  return (
    <main className="flex-1">
      <SolutionHero title={HEADLINE} lead={LEAD}>
        <EcommerceArt />
      </SolutionHero>

      <FeatureStory story={INTRO} detail={<OrderTotal {...ORDER} />} wide>
        <StoreJourney />
      </FeatureStory>

      <FeatureStory story={CATALOG} detail={<VariantPicker {...VARIANTS} />}>
        <ProductEditor />
      </FeatureStory>
      <FeatureStory story={FIND} detail={<Autocomplete {...SUGGEST} />} flip>
        <FindArt />
      </FeatureStory>

      <FeatureStory story={PAY} detail={<PayOptions items={PAY_OPTIONS} note={PAY_NOTE} />}>
        <CheckoutPay />
      </FeatureStory>
      <FeatureStory story={SAFE} detail={<MaskedCard {...CARD} />} flip>
        <SecureArt />
      </FeatureStory>

      <FeatureStory story={ORDERS} detail={<StatusSteps items={STATUSES} now={STATUS_NOW} />}>
        <OrdersBoard />
      </FeatureStory>
      <FeatureStory story={GROW} detail={<Trends items={TRENDS} />} flip>
        <GrowthArt />
      </FeatureStory>

      <TechSection title={TECH_TITLE} text={TECH_TEXT} groups={TECH_GROUPS} />

      <SolutionBand {...BAND} />
      <SolutionFaq title={FAQ_TITLE} items={FAQ} />
      <StoryRhythm />
      <TextReveal />
    </main>
  );
}
