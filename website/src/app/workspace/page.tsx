import React from "react";
import type { Metadata } from "next";
import { WorkspaceHeroAndManagement } from "@/components/workspace/WorkspaceHeroAndManagement";
import { WorkspaceArchitectureSection } from "@/components/workspace/WorkspaceArchitectureSection";
import { WorkspaceGovernanceAndDomains } from "@/components/workspace/WorkspaceGovernanceAndDomains";

export const metadata: Metadata = {
  title: "Workspace Admin — Centralized Business Email Operations | AirSend",
  description:
    "Manage domains, employees, per-employee mailbox plans, role-scoped permissions, SMTP delivery diagnostics, and audited mailbox access from one centralized AirSend Workspace.",
};

export default function WorkspacePage() {
  return (
    <div className="bg-white">
      <WorkspaceHeroAndManagement />
      <WorkspaceArchitectureSection />
      <WorkspaceGovernanceAndDomains />
    </div>
  );
}
