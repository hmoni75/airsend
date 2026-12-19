import React from "react";
import type { Metadata } from "next";
import { PricingHeroAndCalculator } from "@/components/pricing/PricingHeroAndCalculator";
import { PricingAllowancesMatrixAndFaq } from "@/components/pricing/PricingAllowancesMatrixAndFaq";

export const metadata: Metadata = {
  title: "Pricing & Mixed-Seat Calculator — Plans from $2/Seat | AirSend",
  description:
    "Honest per-employee business email pricing. Mix $2 Starter, $5 Growth, and $15 Business mailbox plans in one AirSend workspace on a single billing cycle—with free non-mailbox admin roles and $0 ex-employee mail preservation.",
};

export default function PricingPage() {
  return (
    <div className="bg-white">
      <PricingHeroAndCalculator />
      <PricingAllowancesMatrixAndFaq />
    </div>
  );
}
