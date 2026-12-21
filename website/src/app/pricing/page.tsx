import React from "react";
import type { Metadata } from "next";
import { PricingHeroAndTeamCalculator } from "@/components/pricing/PricingHeroAndTeamCalculator";
import { PricingScopeAndComparison } from "@/components/pricing/PricingScopeAndComparison";
import { PricingLifecycleFaqAndCta } from "@/components/pricing/PricingLifecycleFaqAndCta";

export const metadata: Metadata = {
  title: "Pricing — Flexible Per-Employee Business Email Plans | AirSend",
  description:
    "Simple, flexible hosted business email pricing from $2/employee/mo. Mix Starter (5 GB), Growth (15 GB), and Business (50 GB) mailbox plans in one AirSend workspace.",
};

export default function PricingPage() {
  return (
    <div className="bg-white">
      <PricingHeroAndTeamCalculator />
      <PricingScopeAndComparison />
      <PricingLifecycleFaqAndCta />
    </div>
  );
}
