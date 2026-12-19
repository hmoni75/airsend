import React from "react";
import type { Metadata } from "next";
import { WorkspaceHeroAndConsole } from "@/components/workspace/WorkspaceHeroAndConsole";
import { WorkspaceArchitectureAndDelivery } from "@/components/workspace/WorkspaceArchitectureAndDelivery";

export const metadata: Metadata = {
  title: "Workspace Admin Console — Role-Scoped Email Administration | AirSend",
  description:
    "Run domains, per-employee seats, Group Mail permissions, 18-second SMTP 250 delivery timelines, and 4-hour audited mailbox grants from one calm role-scoped AirSend Workspace console.",
};

export default function WorkspacePage() {
  return (
    <div className="bg-white">
      <WorkspaceHeroAndConsole />
      <WorkspaceArchitectureAndDelivery />
    </div>
  );
}
