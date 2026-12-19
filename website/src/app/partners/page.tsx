import type { Metadata } from "next";
import { PartnersHeroAndModels } from "@/components/partners/PartnersHeroAndModels";
import { PartnersAdvantagesAndApply } from "@/components/partners/PartnersAdvantagesAndApply";

export const metadata: Metadata = {
  title:
    "IT Partners, MSPs & Web Agencies — Partner Console & Payouts | AirSend",
  description:
    "Provision isolated client workspaces, mix $2, $5, and $15 mailbox plans per employee, and manage consolidated billing or referral payouts from the AirSend Partner Console while each client retains ownership.",
};

export default function PartnersPage() {
  return (
    <>
      <PartnersHeroAndModels />
      <PartnersAdvantagesAndApply />
    </>
  );
}
