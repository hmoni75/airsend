import type { Metadata } from "next";
import { DownloadHeroAndDevices } from "@/components/download/DownloadHeroAndDevices";
import { DownloadStepsAndCta } from "@/components/download/DownloadStepsAndCta";

export const metadata: Metadata = {
  title:
    "Download AirSend — Desktop Apps for Mac & Windows, Mobile Apps for iOS & Android",
  description:
    "Download official AirSend applications for macOS, Windows, Android, and iOS, or open your business inbox immediately in AirSend Webmail.",
};

export default function DownloadPage() {
  return (
    <>
      <DownloadHeroAndDevices />
      <DownloadStepsAndCta />
    </>
  );
}
