import type { Metadata } from "next";
import { MigrationHeroAndBlueprint } from "@/components/migration/MigrationHeroAndBlueprint";
import { MigrationPilotAndPortability } from "@/components/migration/MigrationPilotAndPortability";

export const metadata: Metadata = {
  title:
    "Easy Migration & 5-Check Team Pilot — Zero-Downtime Switch | AirSend",
  description:
    "Move existing business email addresses from Google Workspace, Microsoft 365, cPanel, or IMAP in four calm steps—plus a 30-minute 5-Check Team Pilot before switching MX records.",
};

export default function MigrationPage() {
  return (
    <>
      <MigrationHeroAndBlueprint />
      <MigrationPilotAndPortability />
    </>
  );
}
