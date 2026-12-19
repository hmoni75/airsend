import type { Metadata } from "next";
import { FaqSearchHub } from "@/components/faq/FaqSearchHub";

export const metadata: Metadata = {
  title: "Buyer & Technical FAQ — Domains, Mixed Seats & Group Mail | AirSend",
  description:
    "22 straight answers on custom domains, mixing $2, $5, and $15 mailbox plans, Group Mail vs. personal aliases, offline AirSend Desktop storage, 4-hour audited access, and IMAP portability.",
};

export default function FaqPage() {
  return <FaqSearchHub />;
}
