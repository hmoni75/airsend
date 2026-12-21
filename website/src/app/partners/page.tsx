import type { Metadata } from "next";
import { PartnersHeroAndModels } from "@/components/partners/PartnersHeroAndModels";
import { PartnersAdvantagesAndApply } from "@/components/partners/PartnersAdvantagesAndApply";

export const metadata: Metadata = {
  title:
    "AirSend Partner Program — MSPs, IT Consultants & Agencies | AirSend",
  description:
    "Provision client-owned business email Workspaces, mix $2, $5, and $15 mailbox plans per employee, and manage partner operations from the centralized AirSend Partner Console.",
};

export default function PartnersPage() {
  return (
    <div className="bg-white">
      <PartnersHeroAndModels />
      <PartnersAdvantagesAndApply />
    </div>
  );
}
