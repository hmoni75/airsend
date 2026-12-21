import type { Metadata } from "next";
import { MigrationHeroAndBlueprint } from "@/components/migration/MigrationHeroAndBlueprint";
import { MigrationPilotAndPortability } from "@/components/migration/MigrationPilotAndPortability";

export const metadata: Metadata = {
  title: "Business Email Migration & 5-Check Team Pilot | AirSend",
  description:
    "Move existing business email addresses from Google Workspace, Microsoft 365, cPanel, or IMAP in four calm steps—validated first with AirSend's 5-Check Team Pilot.",
};

export default function MigrationPage() {
  return (
    <div className="bg-white">
      <MigrationHeroAndBlueprint />
      <MigrationPilotAndPortability />
    </div>
  );
}
