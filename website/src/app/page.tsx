import React from "react";
import { HomeHeroAndAdvantage } from "@/components/home/HomeHeroAndAdvantage";
import { HomeWebmailAndWorkspace } from "@/components/home/HomeWebmailAndWorkspace";
import { HomeDeliveryPricingCta } from "@/components/home/HomeDeliveryPricingCta";

export default function HomePage() {
  return (
    <>
      <HomeHeroAndAdvantage />
      <HomeWebmailAndWorkspace />
      <HomeDeliveryPricingCta />
    </>
  );
}
