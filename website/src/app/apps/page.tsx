import type { Metadata } from "next";
import { AppsHeroAndDesktop } from "@/components/apps/AppsHeroAndDesktop";
import { AppsWebmailAndImap } from "@/components/apps/AppsWebmailAndImap";

export const metadata: Metadata = {
  title:
    "AirSend Apps — Branded Webmail, Offline Desktop & Mobile Mail | AirSend",
  description:
    "Access your team's business inbox from custom-branded AirSend Webmail, offline-capable AirSend Desktop, or Outlook, Apple Mail, Thunderbird, iOS, and Android.",
};

export default function AppsPage() {
  return (
    <div className="bg-white">
      <AppsHeroAndDesktop />
      <AppsWebmailAndImap />
    </div>
  );
}
