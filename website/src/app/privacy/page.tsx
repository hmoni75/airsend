import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy & Data Handling Charter | AirSend",
  description:
    "How AirSend protects business correspondence in transit and at rest, enforces ≤ 4-hour audited mailbox grants, keeps AI strictly opt-in, and rules out ad profiling or data resale.",
};

export default function PrivacyPage() {
  return <PrivacyPolicyContent />;
}
