"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowLeftRight, Check, RefreshCw } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  DashboardFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type SourceProviderId = "gworkspace" | "m365" | "cpanel" | "zoho_imap";
type BlueprintPhaseId = "phase1" | "phase2" | "phase3" | "phase4";

interface ProviderGuide {
  id: SourceProviderId;
  shortLabel: string;
  fullName: string;
  painPoint: string;
  airsendAdvantage: string;
  imapSource: string;
  contactExport: string;
  sharedAddressMapping: string;
  ttlTip: string;
  exampleSavings: string;
}

const PROVIDER_GUIDES: Record<SourceProviderId, ProviderGuide> = {
  gworkspace: {
    id: "gworkspace",
    shortLabel: "Google Workspace",
    fullName: "Google Workspace (Gmail Business)",
    painPoint: "Uniform per-user suite pricing even for light 5 GB staff",
    airsendAdvantage:
      "Mix $2 Starter, $5 Growth & $15 Business seats on one invoice",
    imapSource: "imap.gmail.com · Port 993 TLS (App Password / OAuth IMAP)",
    contactExport: "Google Contacts → Export as Google CSV or vCard (.vcf)",
    sharedAddressMapping:
      "Google Groups / Collaborative Inbox → AirSend Group Mail (orders@, sales@)",
    ttlTip:
      "Lower DNS MX TTL to 300s 24h ahead; keep Google Workspace active in read-only parallel while verifying history.",
    exampleSavings: "12-person mixed team drops from ~$144/mo to $51/mo",
  },
  m365: {
    id: "m365",
    shortLabel: "Microsoft 365",
    fullName: "Microsoft 365 / Exchange Online",
    painPoint: "Complex Exchange admin center + paid archive/shared add-ons",
    airsendAdvantage:
      "Calm role-scoped Workspace console + $0 unassigned ex-staff archives",
    imapSource: "outlook.office365.com · Port 993 TLS (Authenticated IMAP)",
    contactExport: "Outlook People → Export Contacts to standard UTF-8 CSV",
    sharedAddressMapping:
      "Exchange Shared Mailboxes → AirSend Group Mail with granular From: reply permission",
    ttlTip:
      "Publish AirSend SPF include & DKIM selector alongside existing DNS first; cut over MX only after all 5 pilot checks pass.",
    exampleSavings: "Keep Outlook desktop via IMAP/SMTP or switch to AirSend Desktop",
  },
  cpanel: {
    id: "cpanel",
    shortLabel: "cPanel / Webmail",
    fullName: "cPanel, Plesk & Shared Webhost Mail",
    painPoint:
      "Noisy shared IP reputation, rigid server quotas & shared inbox passwords",
    airsendAdvantage:
      "Guided SPF/DKIM/DMARC, 18s SMTP 250 traces & personal Group Mail logins",
    imapSource: "mail.yourdomain.com · Port 993 SSL/TLS (Standard Dovecot/Courier)",
    contactExport: "Roundcube / Horde Address Book → Export vCard (.vcf)",
    sharedAddressMapping:
      "Shared orders@ password → Personal employee logins + Authenticator MFA",
    ttlTip:
      "Keep website A-record on your webhost untouched—only MX, SPF, DKIM, DMARC & optional webmail CNAME point to AirSend.",
    exampleSavings: "Eliminates shared-IP blacklists without moving your website host",
  },
  zoho_imap: {
    id: "zoho_imap",
    shortLabel: "Zoho / Other IMAP",
    fullName: "Zoho Mail, Fastmail or Custom IMAP Servers",
    painPoint:
      "Suite upsells or lack of 4-hour dual-gate audited mailbox governance",
    airsendAdvantage:
      "Pure hosted business mail with linked-hash audit logs & decoupled seats",
    imapSource: "imappro.zoho.com / custom IMAP host · Port 993 SSL/TLS",
    contactExport: "Export Contacts as CSV or vCard (.vcf) → 1-click duplicate merge",
    sharedAddressMapping:
      "Existing team aliases & groups → AirSend Group Mail + Personal Aliases",
    ttlTip:
      "Connect both old and new accounts simultaneously in Thunderbird, Outlook, or Apple Mail to drag-or-sync folders cleanly.",
    exampleSavings: "100% open standards in and out — zero proprietary format lock-in",
  },
};

interface BlueprintPhase {
  id: BlueprintPhaseId;
  stepNum: string;
  badge: string;
  title: string;
  lead: string;
  ownerTag: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  bullets: string[];
  workbenchTitle: string;
  workbenchMeta: string;
  workbenchRows: { label: string; value: string; status: string }[];
  safetyInvariant: string;
}

const BLUEPRINT_PHASES: BlueprintPhase[] = [
  {
    id: "phase1",
    stepNum: "01",
    badge: "Step 1 · Governance First",
    title: "Name the people responsible",
    lead: "Assign clear ownership across four distinct transition duties while your existing mail provider stays live and untouched.",
    ownerTag: "Legacy mail stays 100% live",
    icon: UsersFillIcon,
    bullets: [
      "Workspace Owner (holds final billing & Mailbox Access approval)",
      "DNS Administrator (manages domain TXT, CNAME & MX records)",
      "Historical Mail Copier (coordinates dual-connected IMAP sync)",
      "Cutover Approver (signs off on the 5-Check Pilot before MX switch)",
    ],
    workbenchTitle: "Phase 01 Workbench · Transition Responsibility Roster",
    workbenchMeta: "workspace.airsend.org · Kestrel Supply Cutover Plan",
    workbenchRows: [
      {
        label: "Workspace Owner",
        value: "Marcus Cole (marcus@kestrelsupply.com)",
        status: "Assigned · MFA Active",
      },
      {
        label: "DNS & Domain Manager",
        value: "Arjun Mehta ($0 Support Engineer Role)",
        status: "Cloudflare DNS Ready",
      },
      {
        label: "Historical Mail & Contact Lead",
        value: "Maya Lin (Office Operations Admin)",
        status: "Inventory Complete",
      },
      {
        label: "Legacy Provider Status",
        value: "Current MX untouched during preparation",
        status: "Zero Inbound Risk",
      },
    ],
    safetyInvariant:
      "Your current email service continues receiving 100% of customer mail throughout Steps 1, 2, and 3.",
  },
  {
    id: "phase2",
    stepNum: "02",
    badge: "Step 2 · Domains & Mixed Seats",
    title: "Prepare the destination",
    lead: "Verify your domain, buy and assign mixed employee seat tiers, configure Group Mail rosters, and publish guided DNS authentication.",
    ownerTag: "Guided SPF · DKIM · DMARC",
    icon: GlobeFillIcon,
    bullets: [
      "Verify company domain ownership in Workspace → Domains & DNS",
      "Buy mixed Starter ($2), Growth ($5) & Business ($15) seats, then assign",
      "Create orders@, sales@ & support@ Group Mail receive/reply rules",
      "Publish guided SPF, DKIM, DMARC & optional webmail.yourdomain.com CNAME",
    ],
    workbenchTitle: "Phase 02 Workbench · Pre-Cutover DNS & Seat Readiness",
    workbenchMeta: "Domains & DNS · kestrelsupply.com",
    workbenchRows: [
      {
        label: "TXT · Domain & SPF Policy",
        value: "v=spf1 include:_spf.airsend.org ~all",
        status: "Verified ✓",
      },
      {
        label: "TXT · 2048-bit DKIM Selector",
        value: "as1._domainkey.kestrelsupply.com",
        status: "Cryptographic Key Active ✓",
      },
      {
        label: "TXT · DMARC Alignment",
        value: "_dmarc.kestrelsupply.com (p=quarantine)",
        status: "Alignment Passing ✓",
      },
      {
        label: "CNAME · Branded Webmail Door",
        value: "webmail.kestrelsupply.com → mail.airsend.org",
        status: "Managed TLS Issued ✓",
      },
    ],
    safetyInvariant:
      "Authenticating SPF, DKIM, and DMARC before MX cutover ensures outbound replies pass buyer spam filters from minute one.",
  },
  {
    id: "phase3",
    stepNum: "03",
    badge: "Step 3 · Dual-Connected Copy",
    title: "Bring across what people need",
    lead: "Copy historical folders over standard IMAP while both accounts remain open, import CSV/vCard contacts, and recreate daily rules.",
    ownerTag: "Standard IMAP + CSV / vCard",
    icon: ContactFillIcon,
    bullets: [
      "Connect old & new mailboxes side by side in any compatible IMAP client",
      "Copy historical folders while both providers remain open & accessible",
      "Import contacts via CSV or vCard (.vcf) and merge duplicate buyer cards",
      "Recreate active HTML signatures, incoming filters & verified forwarding",
    ],
    workbenchTitle: "Phase 03 Workbench · Dual-Connected Data & Rules Inventory",
    workbenchMeta: "Open Standards Transfer · Zero Proprietary Agents",
    workbenchRows: [
      {
        label: "Historical Mail Folders",
        value: "Dual-connected IMAP TLS 993 folder copy (Inbox, Sent, Quotes)",
        status: "Both Hosts Open",
      },
      {
        label: "Contacts & Buyer Notes",
        value: "1,420 contacts imported via .vcf / .csv · 38 duplicates merged",
        status: "100% Portable",
      },
      {
        label: "Signatures & Snippets",
        value: "Orders Desk & Wholesale Net-30 templates recreated",
        status: "Ready in Webmail",
      },
      {
        label: "Rule-Based Forwarding",
        value: "Verified destination addresses confirmed",
        status: "Verified Recipients Only",
      },
    ],
    safetyInvariant:
      "Because rule-based forwarding in AirSend requires verified destination addresses, validate any external forwarding target during Step 3.",
  },
  {
    id: "phase4",
    stepNum: "04",
    badge: "Step 4 · Calm MX Switchover",
    title: "Switch incoming mail",
    lead: "Point your domain's MX records to AirSend, verify live external inbound and outbound threads, and keep your old host readable until signed off.",
    ownerTag: "Verified via 18s SMTP 250 trace",
    icon: SendFillIcon,
    bullets: [
      "Update domain MX records to AirSend mail servers after pilot sign-off",
      "Send external test emails to individual mailboxes & Group Mail addresses",
      "Confirm outbound SMTP 250 acceptance in Workspace → Delivery timeline",
      "Keep previous provider readable for final straggler sync during TTL propagation",
    ],
    workbenchTitle: "Phase 04 Workbench · Live MX Cutover & Verification Log",
    workbenchMeta: "Cutover Window · Zero Bounce Handover",
    workbenchRows: [
      {
        label: "MX Record Update",
        value: "10 mx1.airsend.org · 20 mx2.airsend.org (TTL 300s)",
        status: "Propagated Globally ✓",
      },
      {
        label: "Inbound Group Mail Test",
        value: "External buyer → orders@kestrelsupply.com delivered to 3 staff",
        status: "Verified ✓",
      },
      {
        label: "Outbound Delivery Proof",
        value: "Workspace Delivery trace → SMTP 250 2.0.0 OK (3.4s)",
        status: "Zero-Peek Confirmed ✓",
      },
      {
        label: "Legacy Host Grace Period",
        value: "Old IMAP kept readable for final delta copy before retirement",
        status: "0 Messages Missed ✓",
      },
    ],
    safetyInvariant:
      "Keeping the previous provider readable during DNS TTL propagation guarantees even cached remote senders never bounce.",
  },
];

export function MigrationHeroAndBlueprint() {
  const [providerId, setProviderId] = useState<SourceProviderId>("gworkspace");
  const [activePhaseId, setActivePhaseId] =
    useState<BlueprintPhaseId>("phase2");

  const provider = PROVIDER_GUIDES[providerId];
  const activePhase =
    BLUEPRINT_PHASES.find((p) => p.id === activePhaseId) ?? BLUEPRINT_PHASES[1];

  return (
    <>
      {/* SECTION 1: Distinct Split Cutover Readiness Hero + Interactive 4-Provider Switch Bridge */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-b from-white via-primary-50/35 to-primary-50/75 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="airsend-glow-drift pointer-events-none absolute -top-24 right-8 h-[420px] w-[500px] rounded-full bg-primary-100/55 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Calm Cutover Narrative, CTAs & Confidence Ledger */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div
                  data-reveal="up"
                  data-delay="0"
                  className="flex flex-wrap items-center gap-2.5 text-[13px] font-semibold text-carbon-500"
                >
                  <Link
                    href="/"
                    className="transition-colors hover:text-primary-1000"
                  >
                    AirSend Platform
                  </Link>
                  <span className="text-carbon-300">/</span>
                  <span className="font-bold text-carbon-900">
                    Migration &amp; Team Pilot
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80">
                    <ShieldCheckFillIcon className="h-3 w-3 shrink-0" />
                    Zero-Downtime Switchover
                  </span>
                </div>

                <h1
                  data-reveal="up"
                  data-delay="85"
                  className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
                >
                  Move your existing addresses{" "}
                  <span className="text-primary-1000">
                    without missing a single customer email.
                  </span>
                </h1>

                <p
                  data-reveal="up"
                  data-delay="165"
                  className="mt-4 text-base leading-relaxed text-carbon-700"
                >
                  Keep your current mail provider running while you verify DNS,
                  assign mixed{" "}
                  <strong className="font-semibold text-carbon-1000">
                    $2, $5, and $15 seats
                  </strong>
                  , copy historical threads over standard IMAP, and run our
                  30-minute{" "}
                  <strong className="font-semibold text-carbon-1000">
                    5-Check Team Pilot
                  </strong>
                  —before touching a single MX record.
                </p>

                {/* Dual CTAs */}
                <div
                  data-reveal="up"
                  data-delay="235"
                  className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
                >
                  <a
                    href={BRAND.portals.workspaceRegister}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                  >
                    Start 1-Seat Pilot Workspace
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#pilot"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-6 py-3.5 text-sm font-bold text-carbon-900 transition-all hover:border-primary-300 hover:text-primary-1000"
                  >
                    Run 5-Check Pilot Playbook
                  </a>
                </div>
              </div>

              {/* Bottom-Left 3-Column Cutover Confidence Ledger */}
              <div
                data-stagger="80"
                className="mt-9 grid grid-cols-3 gap-3.5"
              >
                {[
                  {
                    stat: "0 Lost",
                    label: "Dual-connected cutover keeps old host readable",
                  },
                  {
                    stat: "30 mins",
                    label: "1 seat + 1 group + 1 external inbox pilot",
                  },
                  {
                    stat: "100%",
                    label: "Standard IMAP TLS & CSV / vCard portable",
                  },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="rounded-2xl border border-primary-100 bg-white p-4 shadow-2xs"
                  >
                    <div className="font-mono text-lg font-extrabold text-primary-1000 sm:text-xl">
                      {item.stat}
                    </div>
                    <div className="mt-1 text-[13px] leading-snug font-medium text-carbon-600">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Source-to-AirSend Parallel Cutover Bridge */}
            <div
              data-reveal="showcase"
              data-delay="140"
              className="flex flex-col lg:col-span-6"
            >
              <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-5 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Provider-Specific Switch Guide
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                        Select your current email host to inspect cutover path
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                      <RefreshCw className="h-3 w-3" />
                      Parallel Sync Safe
                    </span>
                  </div>

                  {/* 4 Source Provider Tabs */}
                  <div className="mt-3.5 grid grid-cols-2 gap-1.5 rounded-2xl bg-primary-50/70 p-1.5 sm:grid-cols-4">
                    {(Object.keys(PROVIDER_GUIDES) as SourceProviderId[]).map(
                      (id) => {
                        const item = PROVIDER_GUIDES[id];
                        const selected = providerId === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setProviderId(id)}
                            className={`rounded-xl px-2.5 py-2 text-center text-[13px] font-bold transition-all ${
                              selected
                                ? "bg-primary-1000 text-white shadow-xs"
                                : "text-carbon-700 hover:bg-white/80 hover:text-primary-1000"
                            }`}
                          >
                            {item.shortLabel}
                          </button>
                        );
                      }
                    )}
                  </div>

                  {/* Dynamic Provider Bridge Body */}
                  <div key={providerId} className="airsend-panel-enter mt-4 space-y-3">
                    {/* Source -> Destination Dual Bridge Visual */}
                    <div className="grid items-center gap-2.5 rounded-2xl border border-primary-100 bg-primary-50/45 p-3.5 sm:grid-cols-11">
                      <div className="rounded-xl border border-carbon-200/80 bg-white p-3 sm:col-span-5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                          Current Source (Kept Open)
                        </div>
                        <div className="mt-0.5 text-[13px] font-extrabold text-carbon-1000">
                          {provider.shortLabel}
                        </div>
                        <div className="mt-1 text-[11px] leading-snug text-carbon-600">
                          {provider.painPoint}
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-center py-1 sm:col-span-1">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-1000 text-white shadow-xs">
                          <ArrowLeftRight className="h-3.5 w-3.5" />
                        </div>
                      </div>

                      <div className="airsend-blue-card rounded-xl p-3 text-white sm:col-span-5">
                        <div className="text-[10px] font-extrabold tracking-wider text-primary-100 uppercase">
                          AirSend Destination
                        </div>
                        <div className="mt-0.5 text-[13px] font-extrabold text-white">
                          Mixed Seats + Group Mail
                        </div>
                        <div className="mt-1 text-[11px] leading-snug text-primary-100">
                          {provider.airsendAdvantage}
                        </div>
                      </div>
                    </div>

                    {/* Technical Transfer Mapping Rows */}
                    <div className="space-y-2 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5 text-[13px]">
                      <div className="flex flex-col justify-between gap-0.5 border-b border-carbon-100 pb-2 sm:flex-row sm:items-center">
                        <span className="font-bold text-carbon-600">
                          IMAP History Source:
                        </span>
                        <span className="font-mono text-[13px] font-semibold text-carbon-900">
                          {provider.imapSource}
                        </span>
                      </div>
                      <div className="flex flex-col justify-between gap-0.5 border-b border-carbon-100 pb-2 sm:flex-row sm:items-center">
                        <span className="font-bold text-carbon-600">
                          Address Book Import:
                        </span>
                        <span className="font-medium text-carbon-900">
                          {provider.contactExport}
                        </span>
                      </div>
                      <div className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-center">
                        <span className="font-bold text-carbon-600">
                          Team Address Upgrade:
                        </span>
                        <span className="font-semibold text-primary-1000">
                          {provider.sharedAddressMapping}
                        </span>
                      </div>
                    </div>

                    {/* Zero-Bounce DNS Tip + Progress Meter */}
                    <div className="rounded-2xl border border-primary-100 bg-white p-3.5">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-primary-1000">
                        <span>CUTOVER TIP · {provider.fullName.toUpperCase()}</span>
                        <span className="text-emerald-700">MX Switched Last</span>
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-carbon-700">
                        {provider.ttlTip}
                      </p>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-primary-50">
                        <div className="airsend-meter-fill h-full w-full rounded-full bg-primary-1000" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Savings / Outcome Highlight */}
                <div className="mt-3.5 flex items-center justify-between gap-2 rounded-2xl bg-emerald-50 px-4 py-2.5 text-[13px] font-bold text-emerald-800">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
                    {provider.exampleSavings}
                  </span>
                  <Link
                    href="/pricing#calculator"
                    className="shrink-0 font-extrabold text-primary-1000 hover:underline"
                  >
                    Compare bill →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (#blueprint): 4-Step Zero-Downtime Cutover Blueprint + Interactive Workbench */}
      <section
        id="blueprint"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
            4-Step Zero-Downtime Cutover Blueprint
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Four calm phases—{" "}
            <span className="text-primary-1000">
              with live mail switched last.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            AirSend separates domain verification, seat sizing, and historical
            IMAP folder copying from your final MX record change so customer
            conversations never hit an offline gap.
          </p>
        </div>

        {/* 4 Equal-Height Interactive Blueprint Step Cards */}
        <div
          data-stagger="85"
          className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BLUEPRINT_PHASES.map((phase) => {
            const Icon = phase.icon;
            const isSelected = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActivePhaseId(phase.id)}
                className={`group flex flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-200 ${
                  isSelected
                    ? "airsend-blue-card border-primary-1000 text-white shadow-[0_22px_52px_-14px_rgba(0,97,255,0.45)]"
                    : "airsend-soft-shadow border-carbon-100 bg-white text-carbon-1000 hover:-translate-y-1 hover:border-primary-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-extrabold ${
                        isSelected
                          ? "bg-white text-primary-1000"
                          : "bg-primary-50 text-primary-1000 group-hover:bg-primary-1000 group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                        isSelected
                          ? "bg-white/18 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      STEP {phase.stepNum}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg leading-snug font-extrabold">
                    {phase.title}
                  </h3>
                  <p
                    className={`mt-2 text-[13px] leading-relaxed ${
                      isSelected ? "text-primary-100" : "text-carbon-600"
                    }`}
                  >
                    {phase.lead}
                  </p>

                  <ul className="mt-4 space-y-2 text-[13px]">
                    {phase.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isSelected ? "text-emerald-300" : "text-primary-1000"
                          }`}
                        />
                        <span
                          className={
                            isSelected ? "text-white/95" : "text-carbon-700"
                          }
                        >
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 flex items-center justify-between border-t pt-3.5 text-[13px] font-bold ${
                    isSelected
                      ? "border-white/15 text-white"
                      : "border-carbon-100 text-primary-1000"
                  }`}
                >
                  <span>{phase.ownerTag}</span>
                  <span>{isSelected ? "Inspecting ↓" : "Inspect →"}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Selected Phase Verification Workbench */}
        <div
          data-reveal="showcase"
          className="airsend-soft-shadow mt-8 overflow-hidden rounded-3xl border border-primary-200 bg-primary-50/45 p-6 sm:p-8"
        >
          <div key={activePhase.id} className="airsend-panel-enter">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary-100 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000 font-mono text-sm font-extrabold text-white">
                  {activePhase.stepNum}
                </span>
                <div>
                  <div className="text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    {activePhase.workbenchTitle}
                  </div>
                  <div className="font-mono text-[13px] font-medium text-carbon-600">
                    {activePhase.workbenchMeta}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {BLUEPRINT_PHASES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePhaseId(p.id)}
                    className={`rounded-xl px-3 py-1.5 text-[13px] font-bold transition-all ${
                      p.id === activePhase.id
                        ? "bg-primary-1000 text-white shadow-2xs"
                        : "border border-primary-100 bg-white text-carbon-700 hover:border-primary-300 hover:text-primary-1000"
                    }`}
                  >
                    Step {p.stepNum}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {activePhase.workbenchRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-primary-100 bg-white p-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13px] font-extrabold text-carbon-1000">
                      {row.label}
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                      {row.status}
                    </span>
                  </div>
                  <div className="font-mono text-[13px] text-carbon-700">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-200/80 bg-white px-4 py-3 text-[13px]">
              <span className="inline-flex items-center gap-2 font-semibold text-carbon-800">
                <FileCheckFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                <span>
                  <strong className="text-primary-1000">
                    Cutover Safeguard:
                  </strong>{" "}
                  {activePhase.safetyInvariant}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-carbon-500">
                <LockFillIcon className="h-3 w-3 text-emerald-600" />
                Zero-Downtime Protocol
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
