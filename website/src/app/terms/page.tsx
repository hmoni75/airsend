import type { Metadata } from "next";
import { TermsOfServiceContent } from "@/components/legal/TermsOfServiceContent";

export const metadata: Metadata = {
  title: "Commercial & Workspace Terms of Service | AirSend",
  description:
    "Plain-English commercial terms governing client workspace ownership, mixed employee seat plans, authenticated domain sending, and 100% open-standard data portability.",
};

export default function TermsPage() {
  return <TermsOfServiceContent />;
}
