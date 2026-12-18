import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { GoalPicker } from "@/components/home/goal-picker";
import { ProblemSolution } from "@/components/home/problem-solution";
import { ProofStrip } from "@/components/home/proof-strip";
import { ProgramsPreview } from "@/components/home/programs-preview";
import { ChampionsPreview } from "@/components/home/champions-preview";
import { PricingPreview } from "@/components/home/pricing-preview";
import { FaqPreview } from "@/components/home/faq-preview";
import { ClosingCta } from "@/components/home/closing-cta";
import { buildLocalBusinessJsonLd, buildMetadata, stringifyJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Black Ant Academy | Martial Arts & Fitness Sidoarjo",
  description:
    "Akademi bela diri dan kebugaran di Sidoarjo. Program Muay Thai, MMA, BJJ, Boxing & Kickboxing, Wushu Sanda, dan Functional Training untuk pemula hingga atlet.",
  path: "/",
  image: "/images/og-default.jpg",
});

export default function Home() {
  const localBusinessJsonLd = buildLocalBusinessJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: stringifyJsonLd(localBusinessJsonLd) }}
      />
      <Hero />
      <GoalPicker />
      <ProblemSolution />
      <ProofStrip />
      <ProgramsPreview />
      <ChampionsPreview />
      <PricingPreview />
      <FaqPreview />
      <ClosingCta />
    </>
  );
}
