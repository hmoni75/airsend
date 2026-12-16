import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { BRAND } from "@/lib/brand";

const PLANNED_PAGES: Record<
  string,
  { pageNum: string; title: string; subtitle: string; bullets: string[] }
> = {
  features: {
    pageNum: "Page 2",
    title: "Features Suite",
    subtitle:
      "7 visual product chapters covering Group Mail, Outbox Scheduler, Contact Manager, Branded Sign-In, AI Writing Assistant, and Delivery Integrations.",
    bullets: [
      "Group Mail (orders@, sales@) with granular receiving & From-reply controls",
      "Threaded inbox, labels, bulk actions, attachment filters & saved searches",
      "Outbox local-time scheduler, live queue editing & follow-up reminders",
      "Built-in Contact Manager with notes, duplicate merge, CSV & vCard",
    ],
  },
  workspace: {
    pageNum: "Page 3",
    title: "Workspace & Admin Console",
    subtitle:
      "Role-scoped administration where employee mailboxes, paid seats, and admin roles operate as three independent decisions.",
    bullets: [
      "Decoupled mailbox, seat, and role lifecycle management",
      "Guided SPF, DKIM, DMARC & branded webmail.yourdomain.com DNS setup",
      "18-second SMTP 250 delivery timeline tracing without opening inboxes",
      "Free non-mailbox admin roles (e.g., Support Engineer, Office Manager)",
    ],
  },
  pricing: {
    pageNum: "Page 4",
    title: "Pricing & Mixed-Seat Calculator",
    subtitle:
      "Transparent Starter ($2), Growth ($5), Business ($15), and Enterprise plans with full mixed-seat workspace budgeting.",
    bullets: [
      "Mix seat tiers freely on one workspace billing interval",
      "Save 16% with annual billing & prorated mid-period seat additions",
      "Per-mailbox storage quotas + shared monthly workspace recipient pool",
      "Preserve unassigned ex-employee mailboxes at $0 archive fee",
    ],
  },
  security: {
    pageNum: "Page 5",
    title: "Security, Privacy & Data Governance",
    subtitle:
      "Multi-tenant PostgreSQL RLS isolation, pipeline attachment scanning, pre-storage encryption, and 4-hour audited mailbox grants.",
    bullets: [
      "Max 4-hour read-only mailbox access grants with dual-gate staff/partner approval",
      "Tamper-evident linked-hash administrative audit history",
      "Isolated HTML rendering, remote tracker blocking & Authenticator MFA",
      "Zero selling of personal data and zero targeted advertising",
    ],
  },
  migration: {
    pageNum: "Page 6",
    title: "Easy Migration & 5-Check Team Pilot",
    subtitle:
      "Move existing addresses from Google Workspace, Microsoft 365, or IMAP webmail in four calm steps—plus a 30-minute team pilot checklist.",
    bullets: [
      "4-step cutover guide with dual-connected IMAP mail copy & CSV/vCard import",
      "Guided SPF, DKIM, DMARC & zero-downtime MX switchover",
      "5-Check Team Pilot playbook using 1 seat, 1 group address & 1 external inbox",
      "Direct migration assistance from our onboarding team",
    ],
  },
  apps: {
    pageNum: "Page 7",
    title: "Webmail, AirSend Desktop & Native Mail Apps",
    subtitle:
      "Work seamlessly across custom-branded Webmail, offline-capable AirSend Desktop, Outlook, Apple Mail, Thunderbird, iOS, and Android.",
    bullets: [
      "AirSend Desktop encrypted native offline database for search, drafts & queued replies",
      "Remote wipe support for enrolled AirSend Desktop installations",
      "Individually revocable per-device IMAP/SMTP app passwords",
      "Custom branded company sign-in at webmail.yourdomain.com",
    ],
  },
  partners: {
    pageNum: "Page 8",
    title: "IT Partners, MSPs & Agencies",
    subtitle:
      "Provision, support, and optionally bill client workspaces from the Partner Console while each client retains workspace ownership.",
    bullets: [
      "Direct service vs. approved partner vs. agency operating models",
      "Consolidated multi-client Partner Console with commission & payout statements",
      "Dual-gate audited support access protecting both partner and client",
      "OTP-verified partner programme application",
    ],
  },
  contact: {
    pageNum: "Page 9",
    title: "Contact Sales, Migration & Support",
    subtitle:
      "Tell us about your team's addresses, workloads, and migration timeline—or reach support directly from Webmail or Workspace.",
    bullets: [
      `General & Sales Enquiries: ${BRAND.emails.info} · ${BRAND.emails.sales}`,
      `Customer Support: ${BRAND.emails.support}`,
      "Built-in support ticketing inside AirSend Webmail and Workspace",
      "Official LinkedIn & Facebook community channels",
    ],
  },
  faq: {
    pageNum: "Page 10",
    title: "Buyer Questions & Technical FAQ",
    subtitle:
      "Clear answers on IMAP clients, offline travel, lost devices, aliases vs. groups, mixed billing, and full exit portability.",
    bullets: [
      "Domains, DNS authentication & branded Webmail hostnames",
      "Packages by employee, proration, trials & seat reassignment",
      "Group Mail vs. personal aliases vs. personal contact groups",
      "Device revocation, remote wipe & 100% IMAP/CSV/vCard portability",
    ],
  },
  privacy: {
    pageNum: "Page 10 · Legal",
    title: "Privacy Policy & Data Handling",
    subtitle:
      "Where business information goes, how messages and attachments are protected, and AirSend's strict no-ad-targeting commitment.",
    bullets: [
      "You and your correspondents retain rights in the content you provide",
      "TLS in transit + application-managed attachments encrypted before object storage",
      "Opt-in AI context runs only when invoked and requires human review before sending",
      `Privacy enquiries: ${BRAND.emails.privacy}`,
    ],
  },
  terms: {
    pageNum: "Page 10 · Legal",
    title: "Terms of Service",
    subtitle:
      "Clear commercial terms covering workspace ownership, seat subscriptions, acceptable sending, and data portability.",
    bullets: [
      "Organisation retains workspace ownership across direct and partner billing",
      "Transparent single-interval seat renewals and prorated mid-cycle additions",
      "Full message and contact export freedom while mailboxes remain active",
      `Commercial & service enquiries: ${BRAND.emails.info}`,
    ],
  },
  download: {
    pageNum: "Page 11 · Final Roadmap Step",
    title: "Download AirSend App",
    subtitle:
      "Official desktop and mobile installers for AirSend—planned to be completed once all core pages are done, ready to host your downloadable builds across every platform.",
    bullets: [
      "macOS Downloads: For Mac (Apple Silicon M1–M4 .dmg) & For Mac (Intel .dmg)",
      "Windows & Linux Downloads: Windows (x64 / ARM64 .exe & IT .msi) + Linux (.deb, .rpm, .AppImage)",
      "Mobile Downloads: Android (Google Play & Direct signed .apk) + iOS & iPadOS (App Store)",
      "SHA-256 checksum verification, release notes & encrypted offline database specs",
    ],
  },
};

export async function generateStaticParams() {
  return Object.keys(PLANNED_PAGES).map((slug) => ({ slug }));
}

export default async function PlannedSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = PLANNED_PAGES[slug];

  if (!info) {
    notFound();
  }

  return (
    <section className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="airsend-hero-wash mx-auto max-w-4xl rounded-[32px] border border-primary-100 p-8 sm:p-12">
        <span className="inline-block rounded-full bg-primary-1000 px-3.5 py-1 text-xs font-extrabold tracking-wider text-white uppercase">
          {info.pageNum} · Queued in 1-by-1 Build Roadmap
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-5xl">
          {info.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-carbon-700 sm:text-lg">
          {info.subtitle}
        </p>

        <div className="mt-8 rounded-2xl border border-primary-100 bg-white p-6">
          <div className="text-xs font-extrabold tracking-wider text-primary-1000 uppercase">
            Planned Sections for This Page
          </div>
          <ul className="mt-4 space-y-2.5 text-sm font-medium text-carbon-800">
            {info.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-carbon-200 bg-white px-5 py-3 text-sm font-bold text-carbon-900 hover:border-primary-300 hover:text-primary-1000"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Fresh Homepage (Page 1)
          </Link>
          <a
            href={BRAND.portals.workspaceRegister}
            className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-sm font-bold text-white hover:bg-primary-900"
          >
            Create Your Workspace
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
