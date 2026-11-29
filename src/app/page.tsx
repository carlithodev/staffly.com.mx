import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { HomePage2 } from "@/components/sections/HomePage2";
import { HomePage3 } from "@/components/sections/HomePage3";
import { HomePage4 } from "@/components/sections/HomePage4";
import { HomePage5 } from "@/components/sections/HomePage5";
import { HomePage6 } from "@/components/sections/HomePage6";
import { HomePage7 } from "@/components/sections/HomePage7";
import { HomePage8 } from "@/components/sections/HomePage8";
import { HomeRhythm } from "@/components/layout/HomeRhythm";
import { SectionLanding } from "@/components/layout/SectionLanding";
import { TextReveal } from "@/components/layout/TextReveal";

// Every section's URL serves this same page (lib/sections).
export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <HomePage2 />
      <HomePage3 />
      <HomePage4 />
      <HomePage5 />
      <HomePage6 />
      <HomePage7 />
      <HomePage8 />
      <HomeRhythm />
      <SectionLanding />
      <TextReveal />
    </main>
  );
}
