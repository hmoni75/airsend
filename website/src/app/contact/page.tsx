import type { Metadata } from "next";
import { ContactHubAndForm } from "@/components/contact/ContactHubAndForm";

export const metadata: Metadata = {
  title:
    "Contact Sales, Guided Migration & Customer Support | AirSend",
  description:
    "Talk directly with the AirSend team about mixed-seat mailbox pricing, zero-downtime migration from Google Workspace or Microsoft 365, Partner Console onboarding, or technical support.",
};

export default function ContactPage() {
  return <ContactHubAndForm />;
}
