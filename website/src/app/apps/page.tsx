import type { Metadata } from "next";
import { AppsHeroAndDesktop } from "@/components/apps/AppsHeroAndDesktop";
import { AppsWebmailAndImap } from "@/components/apps/AppsWebmailAndImap";

export const metadata: Metadata = {
  title:
    "Webmail, AirSend Desktop (Offline DB) & Native IMAP/SMTP Apps | AirSend",
  description:
    "Work from custom-branded AirSend Webmail, offline-capable AirSend Desktop with encrypted local storage and remote wipe, or Outlook, Apple Mail, Thunderbird, iOS, and Android.",
};

export default function AppsPage() {
  return (
    <>
      <AppsHeroAndDesktop />
      <AppsWebmailAndImap />
    </>
  );
}
