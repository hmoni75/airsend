import React from "react";
import type { Metadata } from "next";
import { SecurityHeroAndSwimlane } from "@/components/security/SecurityHeroAndSwimlane";
import { SecurityArchitectureAndCharter } from "@/components/security/SecurityArchitectureAndCharter";

export const metadata: Metadata = {
  title: "Security, Privacy & Data Governance — 4-Hour Audited Oversight | AirSend",
  description:
    "Explore AirSend's verifiable business email security: PostgreSQL RLS multi-tenant isolation, pipeline attachment scanning, pre-storage encryption, isolated HTML frames, linked-hash audit trails, and 4-hour max read-only mailbox access grants.",
};

export default function SecurityPage() {
  return (
    <div className="bg-white">
      <SecurityHeroAndSwimlane />
      <SecurityArchitectureAndCharter />
    </div>
  );
}
