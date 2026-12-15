import React from "react";
import { HeroShowcase } from "@/components/home/HeroShowcase";
import { HeadachesAndMetrics } from "@/components/home/HeadachesAndMetrics";
import { BentoPlatformGrid } from "@/components/home/BentoPlatformGrid";
import { SecurityAndTeams } from "@/components/home/SecurityAndTeams";
import { PricingAndComparison } from "@/components/home/PricingAndComparison";

export default function HomePage() {
  return (
    <>
      <HeroShowcase />
      <HeadachesAndMetrics />
      <BentoPlatformGrid />
      <SecurityAndTeams />
      <PricingAndComparison />
    </>
  );
}
