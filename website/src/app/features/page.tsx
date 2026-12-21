import React from "react";
import type { Metadata } from "next";
import { FeaturesHeroAndExplorer } from "@/components/features/FeaturesHeroAndExplorer";
import { FeaturesWebmailAndDifferentiators } from "@/components/features/FeaturesWebmailAndDifferentiators";
import { FeaturesWorkspaceAndAdvanced } from "@/components/features/FeaturesWorkspaceAndAdvanced";

export const metadata: Metadata = {
  title: "Features — Interactive Webmail & Workspace Showcase | AirSend",
  description:
    "Explore AirSend's complete hosted business email capabilities: interactive Webmail & Workspace tools, Group Mail shared addresses, per-employee mailbox plans, Outbox scheduling, DNS & security governance, and SMTP delivery timelines.",
};

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      <FeaturesHeroAndExplorer />
      <FeaturesWebmailAndDifferentiators />
      <FeaturesWorkspaceAndAdvanced />
    </div>
  );
}
