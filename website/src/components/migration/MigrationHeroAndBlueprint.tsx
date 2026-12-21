"use client";

import React, { useState } from "react";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

type SourceProviderId = "gworkspace" | "m365" | "cpanel" | "zoho_imap";
type BlueprintPhaseId = "step1" | "step2" | "step3" | "step4";

interface SourceProviderSpec {
  id: SourceProviderId;
  shortLabel: string;
  sourceName: string;
  imapEndpoint: string;
  contactsFormat: string;
  groupUpgrade: string;
  readinessPct: number;
  statusNote: string;
}

const SOURCE_PROVIDERS: Record<SourceProviderId, SourceProviderSpec> = {
  gworkspace: {
    id: "gworkspace",
    shortLabel: "Google Workspace",
    sourceName: "Google Workspace (Gmail)",
    imapEndpoint: "imap.gmail.com · Port 993 TLS",
    contactsFormat: "Google CSV / vCard (.vcf)",
    groupUpgrade: "Google Groups → AirSend Group Mail",
    readinessPct: 88,
    statusNote: "Source MX stays live while pilot & IMAP folders sync",
  },
  m365: {
    id: "m365",
    shortLabel: "Microsoft 365",
    sourceName: "Microsoft 365 / Exchange",
    imapEndpoint: "outlook.office365.com · Port 993 TLS",
    contactsFormat: "Outlook UTF-8 CSV / vCard",
    groupUpgrade: "Shared Mailboxes → Personal Group Mail",
    readinessPct: 86,
    statusNote: "SPF & DKIM staged ahead of final MX cutover",
  },
  cpanel: {
    id: "cpanel",
    shortLabel: "cPanel / Webmail",
    sourceName: "cPanel, Plesk & Webhost Mail",
    imapEndpoint: "mail.yourdomain.com · Port 993 TLS",
    contactsFormat: "Roundcube / Horde vCard (.vcf)",
    groupUpgrade: "Shared Passwords → Personal MFA Logins",
    readinessPct: 92,
    statusNote: "Website A-record stays untouched on your webhost",
  },
  zoho_imap: {
    id: "zoho_imap",
    shortLabel: "Zoho / Other IMAP",
    sourceName: "Zoho Mail or Standard IMAP",
    imapEndpoint: "imappro.zoho.com / IMAP · Port 993",
    contactsFormat: "Standard CSV or vCard (.vcf)",
    groupUpgrade: "Team Aliases → Role-Scoped Group Mail",
    readinessPct: 90,
    statusNote: "100% open standards—dual-connected folder copy",
  },
};

interface CompactBlueprintStep {
  id: BlueprintPhaseId;
  num: string;
  title: string;
  desc: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  readinessItems: {
    label: string;
    detail: string;
    status: string;
  }[];
}

const COMPACT_STEPS: CompactBlueprintStep[] = [
  {
    id: "step1",
    num: "01",
    title: "Name the People Responsible",
    desc: "Assign your Workspace Owner, DNS admin, and pilot approver while current mail stays live.",
    icon: UsersFillIcon,
    readinessItems: [
      {
        label: "Workspace Owner",
        detail: "Marcus Cole · MFA Enrolled",
        status: "Assigned",
      },
      {
        label: "DNS Administrator",
        detail: "Dev Malik · $0 Support Role",
        status: "Assigned",
      },
      {
        label: "Data & Contacts Lead",
        detail: "Maya Lin · Office Manager",
        status: "Assigned",
      },
      {
        label: "Current Mail Host",
        detail: "Incoming MX untouched",
        status: "100% Live",
      },
    ],
  },
  {
    id: "step2",
    num: "02",
    title: "Prepare the Destination",
    desc: "Configure your AirSend Workspace, verify domains & DNS, and assign employee mailbox plans.",
    icon: GlobeFillIcon,
    readinessItems: [
      {
        label: "Domain Verification",
        detail: "kestrelsupply.com TXT verified",
        status: "Verified",
      },
      {
        label: "DNS Configuration",
        detail: "SPF · 2048-bit DKIM · DMARC",
        status: "Aligned",
      },
      {
        label: "Mailbox Preparation",
        detail: "24 mixed seats ($2 · $5 · $15)",
        status: "Prepared",
      },
      {
        label: "Migration Readiness",
        detail: "orders@ & sales@ rosters ready",
        status: "Pilot Ready",
      },
    ],
  },
  {
    id: "step3",
    num: "03",
    title: "Bring Across What's Needed",
    desc: "Copy historical folders over standard IMAP and import contacts, signatures, and filters.",
    icon: ContactFillIcon,
    readinessItems: [
      {
        label: "IMAP Mail Folders",
        detail: "Inbox, Sent & project archives",
        status: "Dual-Syncing",
      },
      {
        label: "Contacts & Notes",
        detail: "CSV / vCard (.vcf) + dedupe",
        status: "Imported",
      },
      {
        label: "Signatures & Filters",
        detail: "HTML templates & label rules",
        status: "Configured",
      },
      {
        label: "Forwarding Targets",
        detail: "External recipients verified",
        status: "Checked",
      },
    ],
  },
  {
    id: "step4",
    num: "04",
    title: "Switch Incoming Mail",
    desc: "Update MX records once your team approves the pilot, while keeping the old host readable.",
    icon: SendFillIcon,
    readinessItems: [
      {
        label: "5-Check Team Pilot",
        detail: "Team workflows signed off",
        status: "Approved",
      },
      {
        label: "MX Record Switch",
        detail: "10 mx.airsend.org (TTL 300s)",
        status: "Switched Last",
      },
      {
        label: "Delivery Verification",
        detail: "Outbound & inbound SMTP 250",
        status: "Confirmed",
      },
      {
        label: "Legacy Grace Window",
        detail: "Old IMAP readable for delta",
        status: "0 Missed",
      },
    ],
  },
];

export function MigrationHeroAndBlueprint() {
  const [providerId, setProviderId] = useState<SourceProviderId>("gworkspace");
  const [selectedStepId, setSelectedStepId] =
    useState<BlueprintPhaseId>("step2");

  const provider = SOURCE_PROVIDERS[providerId];
  const currentStep =
    COMPACT_STEPS.find((s) => s.id === selectedStepId) ?? COMPACT_STEPS[1];

  return (
    <>
      {/* =====================================================================
          SECTION 01 — MIGRATION HERO: Source → Destination Migration Bridge
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(62%_55%_at_80%_0%,rgba(0,97,255,0.10)_0%,rgba(109,90,255,0.05)_48%,rgba(255,255,255,0)_100%)] pt-10 pb-16 lg:pt-14 lg:pb-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 6 Columns: Reassuring Migration Positioning & Dual CTAs */}
            <div className="min-w-0 lg:col-span-6">
              <span
                data-reveal="up"
                className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
              >
                <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                AirSend Migration
              </span>

              <h1
                data-reveal="up"
                data-delay="70"
                className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Move your existing addresses{" "}
                <span className="text-primary-1000">
                  without missing a single customer email.
                </span>
              </h1>

              <p
                data-reveal="up"
                data-delay="130"
                className="mt-4 max-w-xl text-base leading-relaxed text-carbon-700"
              >
                Keep your email history, prepare your new Workspace, and migrate
                your team with a verified, step-by-step process.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-reveal="up"
                data-delay="180"
                className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_28px_-8px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  Start 1-Seat Pilot Workspace
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#pilot"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-3.5 text-sm font-extrabold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  Run 5-Check Pilot
                </a>
              </div>

              {/* Concise Safety Indicators */}
              <div
                data-reveal="up"
                data-delay="220"
                className="mt-8 grid grid-cols-3 gap-3"
              >
                {[
                  { stat: "MX Last", note: "Old host stays live" },
                  { stat: "5 Checks", note: "Pilot before rollout" },
                  { stat: "IMAP + CSV", note: "Standard transfer" },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="rounded-2xl border border-[#E7E7E7] bg-white px-3.5 py-3 shadow-2xs"
                  >
                    <div className="font-mono text-base font-extrabold text-primary-1000 sm:text-lg">
                      {item.stat}
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium text-carbon-600">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Columns: Visual Source → Destination Migration Interface */}
            <div
              data-reveal="showcase"
              data-delay="140"
              className="min-w-0 lg:col-span-6"
            >
              <div className="airsend-window-shadow overflow-hidden rounded-[28px] border border-primary-100 bg-white">
                {/* Migration Console Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-1.5 text-[13px] font-extrabold text-carbon-1000">
                      Parallel Migration Bridge
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                    <RefreshCw className="h-3 w-3" />
                    Zero-Downtime Mode
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  {/* Source Provider Selector */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-1.5 sm:grid-cols-4">
                    {(
                      Object.keys(SOURCE_PROVIDERS) as SourceProviderId[]
                    ).map((id) => {
                      const item = SOURCE_PROVIDERS[id];
                      const active = id === providerId;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setProviderId(id)}
                          className={`rounded-xl px-2 py-2 text-center text-[13px] font-extrabold transition-all ${
                            active
                              ? "bg-primary-1000 text-white shadow-2xs"
                              : "text-carbon-700 hover:bg-white hover:text-primary-1000"
                          }`}
                        >
                          {item.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Source Environment → Destination Environment Visual Bridge */}
                  <div key={providerId} className="airsend-panel-enter mt-4">
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      {/* SOURCE ENVIRONMENT CARD */}
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                            Current Source
                          </span>
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold whitespace-nowrap text-emerald-700">
                            Live MX
                          </span>
                        </div>

                        <div className="mt-2 text-base font-extrabold text-carbon-1000">
                          {provider.sourceName}
                        </div>
                        <div className="mt-0.5 font-mono text-[13px] font-semibold text-carbon-700">
                          kestrelsupply.com
                        </div>

                        <div className="mt-3 space-y-1.5 border-t border-carbon-100 pt-2.5 text-[13px]">
                          <div className="flex items-center justify-between text-carbon-700">
                            <span>Mailboxes</span>
                            <strong className="font-mono text-carbon-1000">
                              24 Active
                            </strong>
                          </div>
                          <div className="flex items-center justify-between text-carbon-700">
                            <span>Contacts</span>
                            <strong className="text-[11px] text-carbon-900">
                              {provider.contactsFormat}
                            </strong>
                          </div>
                          <div className="truncate font-mono text-[11px] text-carbon-500">
                            {provider.imapEndpoint}
                          </div>
                        </div>
                      </div>

                      {/* DESTINATION ENVIRONMENT CARD */}
                      <div className="airsend-blue-card rounded-2xl p-4 text-white shadow-[0_16px_36px_-12px_rgba(0,97,255,0.42)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold tracking-wider text-primary-100 uppercase">
                            Destination
                          </span>
                          <span className="rounded-full bg-white/20 px-2 py-0.5 font-mono text-[10px] font-extrabold whitespace-nowrap text-white">
                            Prepared
                          </span>
                        </div>

                        <div className="mt-2 flex items-center gap-1.5 text-base font-extrabold text-white">
                          <MailFillIcon className="h-4 w-4 shrink-0" />
                          <span>AirSend Workspace</span>
                        </div>
                        <div className="mt-0.5 font-mono text-[13px] font-semibold text-primary-100">
                          webmail.kestrelsupply.com
                        </div>

                        <div className="mt-3 space-y-1.5 border-t border-white/15 pt-2.5 text-[13px]">
                          <div className="flex items-center justify-between text-primary-50">
                            <span>Seats</span>
                            <strong className="font-mono text-white">
                              24 ($2/$5/$15)
                            </strong>
                          </div>
                          <div className="flex items-center justify-between text-primary-50">
                            <span>DNS &amp; DKIM</span>
                            <strong className="font-mono text-[11px] text-emerald-300">
                              ✓ SPF · DKIM · DMARC
                            </strong>
                          </div>
                          <div className="truncate text-[11px] font-semibold text-primary-100">
                            {provider.groupUpgrade}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Migration Progress & Continuity Bar */}
                    <div className="mt-3.5 rounded-2xl border border-primary-100 bg-[#F5F9FF] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                        <span className="font-extrabold text-carbon-1000">
                          Pre-Cutover Preparation Progress
                        </span>
                        <span className="font-mono font-extrabold text-primary-1000">
                          {provider.readinessPct}% Ready · Awaiting Pilot
                          Sign-Off
                        </span>
                      </div>

                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-primary-100">
                        <div
                          style={{ width: `${provider.readinessPct}%` }}
                          className="h-full rounded-full bg-primary-1000 transition-all duration-300"
                        />
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-[13px] text-carbon-700">
                        <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{provider.statusNote}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 (#blueprint) — COMPACT 4-STEP ZERO-DOWNTIME CUTOVER BLUEPRINT
         ===================================================================== */}
      <section
        id="blueprint"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
            4-Step Zero-Downtime Cutover Blueprint
          </span>
          <h2
            data-reveal="up"
            data-delay="75"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Four calm phases—{" "}
            <span className="text-primary-1000">
              with live mail switched last.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="125"
            className="mt-2.5 text-base leading-relaxed text-carbon-700"
          >
            Prepare your team, configure the destination, bring across supported
            data, and switch incoming mail only when everything is ready.
          </p>
        </div>

        {/* Compact Horizontal 4-Step Connected Process */}
        <div className="relative mx-auto mt-8 max-w-6xl">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 right-20 left-20 hidden h-0.5 border-t-2 border-dashed border-primary-200 lg:block"
          />

          <div
            data-stagger="70"
            className="relative grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {COMPACT_STEPS.map((step) => {
              const Icon = step.icon;
              const active = step.id === selectedStepId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-2 border-primary-1000 bg-primary-50/60 shadow-[0_12px_28px_-12px_rgba(0,97,255,0.26)]"
                      : "border-[#E7E7E7] bg-white hover:border-primary-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                          active
                            ? "bg-primary-1000 text-white"
                            : "bg-primary-50 text-primary-1000 group-hover:bg-primary-1000 group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${
                          active
                            ? "bg-primary-1000 text-white"
                            : "bg-[#F4F8FF] text-primary-1000"
                        }`}
                      >
                        STEP {step.num}
                      </span>
                    </div>

                    <h3 className="mt-3 text-[15px] leading-snug font-extrabold text-carbon-1000">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-snug text-carbon-600">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Compact DNS & Mailbox Readiness Strip Directly Below */}
          <div className="mt-4 rounded-2xl border border-primary-100 bg-[#F5F9FF] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] font-extrabold text-primary-1000">
                Step {currentStep.num} Verification · {currentStep.title}
              </span>
              <span className="font-mono text-[11px] font-bold text-emerald-700">
                ✓ Incoming mail stays uninterrupted
              </span>
            </div>

            <div
              key={currentStep.id}
              className="airsend-panel-enter mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {currentStep.readinessItems.map((r) => (
                <div
                  key={r.label}
                  className="rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-extrabold text-carbon-1000">
                      {r.label}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                      <Check className="h-3 w-3" />
                      {r.status}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-carbon-600">
                    {r.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
