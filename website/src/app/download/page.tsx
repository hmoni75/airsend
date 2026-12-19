import type { Metadata } from "next";
import { DownloadHeroAndPlatforms } from "@/components/download/DownloadHeroAndPlatforms";
import { DownloadChecksumsAndSecurity } from "@/components/download/DownloadChecksumsAndSecurity";

export const metadata: Metadata = {
  title:
    "Download AirSend App — macOS (Apple Silicon & Intel), Windows, Linux, iOS & Android",
  description:
    "Download official AirSend Desktop installers for Mac (Apple Silicon M1–M4 & Intel), Windows (x64, ARM64 & IT .msi), Linux (.deb, .rpm, .AppImage), Android (Google Play & signed .apk), and iOS & iPadOS.",
};

export default function DownloadPage() {
  return (
    <>
      <DownloadHeroAndPlatforms />
      <DownloadChecksumsAndSecurity />
    </>
  );
}
