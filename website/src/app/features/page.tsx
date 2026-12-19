import React from "react";
import type { Metadata } from "next";
import { FeaturesHeroAndNav } from "@/components/features/FeaturesHeroAndNav";
import { FeaturesChaptersPartOne } from "@/components/features/FeaturesChaptersPartOne";
import { FeaturesChaptersPartTwo } from "@/components/features/FeaturesChaptersPartTwo";

export const metadata: Metadata = {
  title: "Features Suite — Hosted Business Email Built Into Your Inbox | AirSend",
  description:
    "Explore AirSend's complete hosted business email suite: per-employee seat packages ($2, $5, $15), Group Mail without shared passwords, Outbox scheduling, Contact Manager, branded Webmail sign-in, opt-in AI writing assistant, and 18-second SMTP delivery timelines.",
};

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      <FeaturesHeroAndNav />
      <FeaturesChaptersPartOne />
      <FeaturesChaptersPartTwo />
    </div>
  );
}
