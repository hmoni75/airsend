"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Download,
  Upload,
  GitMerge,
  KeyRound,
  Webhook,
  FileCode2,
  Check,
  Minus,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ContactFillIcon,
  GlobeFillIcon,
  SparklesFillIcon,
  ActivityFillIcon,
  CheckCircleFillIcon,
  ShieldCheckFillIcon,
  LockFillIcon,
} from "@/components/icons/FillIcons";

type AiDemoMode = "summary" | "draft" | "rewrite";

const AI_DEMO_OUTPUTS: Record<
  AiDemoMode,
  {
    label: string;
    promptMeta: string;
    outputTitle: string;
    outputBody: string;
  }
> = {
  summary: {
    label: "Summarise Thread",
    promptMeta: "7 messages · PO #1842 · Context sent on click only",
    outputTitle: "3-Bullet Thread Summary (For Employee Review)",
    outputBody:
      "• Meridian Retail increased Order #1842 from 18 to 24 cartons at £38.50/unit.\n• Manchester depot requires Euro pallets <= 1.80m total height.\n• Final invoice copy must include ap@meridianretail.co.uk before Friday 4:00 PM.",
  },
  draft: {
    label: "Draft Reply",
    promptMeta: "Drafting from Orders <orders@kestrelsupply.com>",
    outputTitle: "Suggested Draft — Requires Human Send Confirmation",
    outputBody:
      "Hi Riley,\n\nThanks for sending the signed revision for 24 cartons on PO #1842. We have booked Friday morning dispatch on 1.65m Euro pallets to meet Manchester's clearance limit and copied your AP desk on the invoice.\n\nBest regards,\nKestrel Supply Orders Desk",
  },
  rewrite: {
    label: "Rewrite Concise",
    promptMeta: "Polishing employee rough notes -> Crisp business tone",
    outputTitle: "Polished Version (Ready to Insert into Composer)",
    outputBody:
      "Confirmed: 24 cartons on PO #1842 will ship Friday morning on 1.65m pallets (within Manchester's 1.80m bay limit), with your AP team copied on the invoice.",
  },
};

type DeliveryTab = "timeline" | "templates" | "webhooks";

const MATRIX_ROWS = [
  {
    feature: "Mailbox Storage Quota",
    scope: "Per mailbox",
    starter: "5 GB",
    growth: "15 GB",
    business: "50 GB",
    enterprise: "Custom",
  },
  {
    feature: "Monthly Workspace Recipient Pool",
    scope: "Workspace-shared",
    starter: "3,000 / mo",
    growth: "10,000 / mo",
    business: "50,000 / mo",
    enterprise: "Custom",
  },
  {
    feature: "Mix Plans Across Employees on One Bill",
    scope: "Workspace",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Group Mail Shared Addresses (orders@, sales@)",
    scope: "Workspace-shared",
    starter: false,
    growth: "Up to 3 groups",
    business: "Up to 10 groups",
    enterprise: "Unlimited",
  },
  {
    feature: "Custom Domains, Aliases & Guided SPF/DKIM/DMARC",
    scope: "Workspace",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Branded Webmail Sign-In (webmail.yourdomain.com)",
    scope: "Workspace",
    starter: false,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Outbox Scheduler, Follow-Up Reminders & Snippets",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Contact Manager (Notes, Duplicate Merge, CSV & vCard)",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "AirSend Desktop (Encrypted Offline DB) & IMAP/SMTP",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Opt-In AI Writing Assistant (Human-Reviewed)",
    scope: "Per mailbox",
    starter: "5 req / min",
    growth: "20 req / min",
    business: "60 req / min",
    enterprise: "Custom policy",
  },
  {
    feature: "18-Second SMTP 250 Delivery Event Timelines",
    scope: "Workspace",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    feature: "Scoped API Keys, Webhooks & Versioned Templates",
    scope: "Workspace-shared",
    starter: false,
    growth: "Templates",
    business: "Full API + Webhooks",
    enterprise: "Full + Custom",
  },
  {
    feature: "Dedicated Sending IP Address",
    scope: "Workspace",
    starter: false,
    growth: false,
    business: "Included",
    enterprise: "Multi-IP pools",
  },
  {
    feature: "4-Hour Max Audited Mailbox Access & Linked-Hash Log",
    scope: "Governance",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
];

function renderMatrixCell(val: boolean | string, highlighted = false) {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircleFillIcon
          className={`h-4 w-4 ${
            highlighted ? "text-primary-1000" : "text-emerald-600"
          }`}
        />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex items-center justify-center text-carbon-300">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span
      className={`text-[13px] font-bold ${
        highlighted ? "text-primary-1000" : "text-carbon-800"
      }`}
    >
      {val}
    </span>
  );
}

export function FeaturesChaptersPartTwo() {
  const [mergedContacts, setMergedContacts] = useState(false);
  const [aiMode, setAiMode] = useState<AiDemoMode>("summary");
  const [deliveryTab, setDeliveryTab] = useState<DeliveryTab>("timeline");

  return (
    <>
      {/* CHAPTER 05: Built-in Contact Manager */}
      <section
        id="contacts"
        className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div data-reveal="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <ContactFillIcon className="h-3.5 w-3.5 shrink-0" />
              Chapter 05 · Built-in Contact Manager
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Customer context beside every email—{" "}
              <span className="text-primary-1000">never locked in.</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
              Keep company roles, receiving-bay notes, and alternate billing
              addresses right inside Webmail. Organise contacts with tags,
              favourites, and personal contact groups, merge duplicate buyer cards
              in one click, and move records freely via standard{" "}
              <strong className="text-carbon-1000">CSV</strong> and{" "}
              <strong className="text-carbon-1000">vCard (.vcf)</strong>.
            </p>

            <div className="mt-6 space-y-2.5 text-[13px] font-semibold text-carbon-800">
              {[
                "Store company, job role, operational notes & alternate emails",
                "Build personal Contact Groups to populate To, Cc, or Bcc fast",
                "Detect and merge duplicate customer entries without losing notes",
                "Full CSV & vCard import/export for zero vendor lock-in",
              ].map((bullet) => (
                <div key={bullet} className="flex items-start gap-2">
                  <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Duplicate Merge & Portability Bento */}
          <div data-reveal="showcase" data-delay="100" className="lg:col-span-7">
            <div className="airsend-soft-shadow space-y-4 rounded-3xl border border-carbon-100 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                <div>
                  <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                    Contact Directory &amp; Hygiene
                  </div>
                  <div className="mt-0.5 text-base font-extrabold text-carbon-1000">
                    Duplicate Merge &amp; Portable Address Book
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMergedContacts((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                    mergedContacts
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-primary-1000 text-white shadow-2xs hover:bg-primary-900"
                  }`}
                >
                  <GitMerge className="h-3.5 w-3.5" />
                  {mergedContacts ? "Merged into 1 Record (Undo)" : "Merge 2 Duplicates"}
                </button>
              </div>

              {!mergedContacts ? (
                <div className="airsend-panel-enter grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-amber-200 bg-amber-50/45 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-extrabold text-carbon-1000">
                        Riley Chen
                      </span>
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        Duplicate #1
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-carbon-700">
                      riley.chen@meridianretail.co.uk
                    </div>
                    <p className="mt-2 text-[11px] text-carbon-600">
                      Note: &ldquo;Manchester depot max 1.80m pallet&rdquo; · Tag:
                      Repeat Buyer
                    </p>
                  </div>

                  <div className="rounded-2xl border border-amber-200 bg-amber-50/45 p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-extrabold text-carbon-1000">
                        R. Chen (Meridian Purchasing)
                      </span>
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                        Duplicate #2
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-carbon-700">
                      ap@meridianretail.co.uk
                    </div>
                    <p className="mt-2 text-[11px] text-carbon-600">
                      Imported from legacy CSV · Group: UK Wholesale Accounts
                    </p>
                  </div>
                </div>
              ) : (
                <div className="airsend-panel-enter rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-carbon-1000">
                          Riley Chen · Senior Buyer (Meridian Retail Ltd)
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                          <Check className="h-3 w-3" />
                          Unified Profile
                        </span>
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-carbon-700">
                        Primary: riley.chen@meridianretail.co.uk · Alt:
                        ap@meridianretail.co.uk
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-[13px] text-carbon-700">
                    Preserved both addresses, Manchester depot pallet note,{" "}
                    <strong>Repeat Buyer</strong> tag, and{" "}
                    <strong>UK Wholesale Accounts</strong> contact group.
                  </p>
                </div>
              )}

              {/* CSV & vCard Portability Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-100 bg-primary-50/55 px-4 py-3 text-[13px]">
                <span className="font-bold text-carbon-900">
                  100% Standard Address-Book Portability:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-bold text-carbon-800 shadow-2xs">
                    <Upload className="h-3.5 w-3.5 text-primary-1000" />
                    Import CSV / .vcf
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 font-bold text-carbon-800 shadow-2xs">
                    <Download className="h-3.5 w-3.5 text-primary-1000" />
                    Export CSV / vCard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 06: Custom Domains, Guided DNS & Branded Webmail Sign-In */}
      <section id="domains" className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card overflow-hidden rounded-[32px] p-6 text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.4)] sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Blue Card Copy */}
            <div data-reveal="left" data-delay="90" className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-bold tracking-wider text-white uppercase backdrop-blur-xs">
                <GlobeFillIcon className="h-3.5 w-3.5 shrink-0" />
                Chapter 06 · Domains &amp; Branded Sign-In
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Your domain on every envelope—and on your team&apos;s sign-in
                door.
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-primary-100">
                Connect multiple company domains, route personal aliases, and
                follow guided{" "}
                <strong className="font-semibold text-white">
                  SPF, DKIM, and DMARC
                </strong>{" "}
                records from <em>Domains &amp; DNS</em>. On Growth and Business
                plans, publish a branded HTTPS Webmail portal at{" "}
                <span className="font-mono font-semibold text-white">
                  webmail.yourdomain.com
                </span>{" "}
                displaying your company identity.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { record: "SPF & DKIM", state: "Guided DNS · Verified" },
                  { record: "DMARC Policy", state: "Alignment Checked" },
                  { record: "Custom Hostname", state: "Managed HTTPS / TLS" },
                  { record: "Multi-Domain", state: "Aliases & Senders" },
                ].map((dns) => (
                  <div
                    key={dns.record}
                    className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                  >
                    <div className="font-mono text-[13px] font-extrabold text-white">
                      {dns.record}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-primary-100">
                      {dns.state}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Crisp White Branded Webmail Portal Preview */}
            <div data-reveal="right" data-delay="160" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/25 bg-white text-carbon-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-carbon-100 bg-carbon-50 px-4 py-2.5 text-[13px]">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-carbon-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-carbon-800">
                    <LockFillIcon className="h-3 w-3 text-emerald-600" />
                    https://webmail.kestrelsupply.com
                  </div>
                  <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    TLS Active
                  </span>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="mx-auto max-w-sm rounded-2xl border border-carbon-100 bg-carbon-50/35 p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-1000 font-extrabold text-white">
                          KS
                        </div>
                        <div>
                          <div className="text-sm font-extrabold text-carbon-1000">
                            Kestrel Supply Ltd
                          </div>
                          <div className="text-[11px] text-carbon-500">
                            Staff Webmail Portal
                          </div>
                        </div>
                      </div>
                      <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-1000">
                        MFA Enforced
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      <div className="rounded-xl border border-carbon-200 bg-white px-3 py-2 text-[13px]">
                        <div className="text-[10px] font-semibold text-carbon-400">
                          Work Email
                        </div>
                        <div className="font-mono font-semibold text-carbon-900">
                          maya@kestrelsupply.com
                        </div>
                      </div>
                      <div className="rounded-xl border border-carbon-200 bg-white px-3 py-2 text-[13px]">
                        <div className="text-[10px] font-semibold text-carbon-400">
                          Authenticator 6-Digit Code
                        </div>
                        <div className="font-mono tracking-widest font-extrabold text-primary-1000">
                          482 · 910
                        </div>
                      </div>
                      <div className="rounded-xl bg-primary-1000 py-2.5 text-center text-[13px] font-bold text-white">
                        Sign In to Kestrel Webmail
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-carbon-500">
                    <span>Powered by AirSend Hosted Mail</span>
                    <span className="text-emerald-700">
                      CNAME · SPF · DKIM · DMARC Verified
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 07: Opt-In AI Writing Assistant (#101010 Carbon Contrast Showcase) */}
      <section id="ai" className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-carbon-card overflow-hidden rounded-[32px] p-6 text-white sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left AI Governance & Controls */}
            <div data-reveal="left" data-delay="90" className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-400 uppercase">
                <SparklesFillIcon className="h-3.5 w-3.5 shrink-0" />
                Chapter 07 · Opt-In AI Writing Assistant
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                AI that drafts when asked—{" "}
                <span className="text-primary-500">
                  and never sends without a human.
                </span>
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-carbon-300 sm:text-base">
                Summarise long threads, draft customer replies, or tighten tone
                inside the Webmail composer. Prompts run{" "}
                <strong className="text-white">only when invoked</strong> on a
                workspace with an enabled AI provider and an eligible seat quota,
                and the employee always reviews the text before clicking Send.
              </p>

              <div className="mt-6 space-y-2.5 text-[13px] font-semibold text-carbon-200">
                {[
                  "Seat-controlled rate limits: 5 / 20 / 60 requests per minute",
                  "Zero background scanning for ad profiling or model resale",
                  "Selected thread context transmitted only when employee invokes AI",
                  "Mandatory human-in-the-loop review before any message leaves",
                ].map((rule) => (
                  <div key={rule} className="flex items-start gap-2.5">
                    <ShieldCheckFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-500" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive 3-Mode AI Composer Preview */}
            <div data-reveal="right" data-delay="160" className="lg:col-span-7">
              <div className="rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-md sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <div className="inline-flex rounded-xl bg-black/40 p-1">
                    {(["summary", "draft", "rewrite"] as AiDemoMode[]).map(
                      (mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setAiMode(mode)}
                          className={`rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                            aiMode === mode
                              ? "bg-primary-1000 text-white"
                              : "text-carbon-300 hover:text-white"
                          }`}
                        >
                          {AI_DEMO_OUTPUTS[mode].label}
                        </button>
                      )
                    )}
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                    Human Review Required
                  </span>
                </div>

                <div
                  key={aiMode}
                  className="airsend-panel-enter mt-4 rounded-xl border border-white/10 bg-black/35 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-carbon-400">
                    <span className="font-semibold text-primary-400">
                      {AI_DEMO_OUTPUTS[aiMode].outputTitle}
                    </span>
                    <span className="font-mono">
                      {AI_DEMO_OUTPUTS[aiMode].promptMeta}
                    </span>
                  </div>
                  <pre className="mt-3 font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-carbon-100">
                    {AI_DEMO_OUTPUTS[aiMode].outputBody}
                  </pre>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-carbon-300">
                  <span>
                    Seat Quota:{" "}
                    <strong className="text-white">
                      Growth (20 req/min)
                    </strong>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 font-bold text-white">
                      Insert into Draft
                    </span>
                    <span className="rounded-lg border border-white/10 px-3 py-1.5 font-semibold text-carbon-300">
                      Discard
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 08: Delivery Logs, Templates, Webhooks & Scoped API Keys */}
      <section
        id="delivery"
        className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div data-reveal="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <ActivityFillIcon className="h-3.5 w-3.5 shrink-0" />
              Chapter 08 · Delivery, Templates &amp; APIs
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Prove delivery in 18 seconds—{" "}
              <span className="text-primary-1000">
                without opening private inboxes.
              </span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
              When a customer asks <em>&ldquo;Did your invoice go through?&rdquo;</em>,
              a Support Engineer can inspect the exact per-recipient{" "}
              <strong className="text-carbon-1000">SMTP 250 timeline</strong>{" "}
              from Workspace <em>Delivery</em> without reading employee mail.
              Pair team mailboxes with versioned templates, webhooks, scoped API
              keys, and dedicated sending IPs on eligible plans.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-1000 hover:underline"
              >
                Explore Workspace Admin Console
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive 3-Tab Technical Bento */}
          <div data-reveal="showcase" data-delay="100" className="lg:col-span-7">
            <div className="airsend-soft-shadow overflow-hidden rounded-3xl border border-carbon-100 bg-white p-5 sm:p-7">
              {/* Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-carbon-100 pb-4">
                {[
                  {
                    id: "timeline",
                    label: "18s SMTP Timeline",
                    icon: ActivityFillIcon,
                  },
                  {
                    id: "templates",
                    label: "Versioned Templates",
                    icon: FileCode2,
                  },
                  {
                    id: "webhooks",
                    label: "Webhooks & Scoped API",
                    icon: Webhook,
                  },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setDeliveryTab(tab.id as DeliveryTab)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                        deliveryTab === tab.id
                          ? "bg-primary-1000 text-white shadow-2xs"
                          : "bg-carbon-50 text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                      }`}
                    >
                      <TabIcon className="h-3.5 w-3.5 shrink-0" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {deliveryTab === "timeline" && (
                <div className="airsend-panel-enter mt-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                    <span className="font-bold text-carbon-900">
                      Recipient:{" "}
                      <span className="font-mono text-primary-1000">
                        riley.chen@meridianretail.co.uk
                      </span>
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                      Elapsed: 3.4s · Mailbox Not Opened
                    </span>
                  </div>

                  {[
                    {
                      step: "01 · Created",
                      time: "10:34:02.110",
                      detail: "Authenticated From: orders@kestrelsupply.com",
                    },
                    {
                      step: "02 · Queued & Signed",
                      time: "10:34:02.490",
                      detail: "DKIM 2048-bit signature attached · SPF aligned",
                    },
                    {
                      step: "03 · Processing TLS",
                      time: "10:34:03.820",
                      detail: "Connected to mx1.meridianretail.co.uk (TLS 1.3)",
                    },
                    {
                      step: "04 · Delivered",
                      time: "10:34:05.510",
                      detail:
                        "SMTP 250 2.0.0 Receiving server accepted the message",
                      ok: true,
                    },
                  ].map((ev) => (
                    <div
                      key={ev.step}
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 text-[13px] ${
                        ev.ok
                          ? "border-emerald-200 bg-emerald-50/50"
                          : "border-carbon-100 bg-carbon-50/40"
                      }`}
                    >
                      <div>
                        <span className="font-extrabold text-carbon-1000">
                          {ev.step}
                        </span>
                        <p className="mt-0.5 text-[11px] text-carbon-600">
                          {ev.detail}
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-carbon-500">
                        {ev.time}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {deliveryTab === "templates" && (
                <div className="airsend-panel-enter mt-4 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl border border-primary-100 bg-primary-50/45 p-4">
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        order-dispatch-confirmation
                      </div>
                      <div className="mt-0.5 text-[11px] text-carbon-600">
                        Active Version: <strong>v4</strong> · Variables:{" "}
                        <span className="font-mono">
                          {"{{buyer_name}}, {{po_number}}, {{pallet_count}}"}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-primary-1000 shadow-2xs">
                      v4 Published
                    </span>
                  </div>
                  <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4 text-[13px] leading-relaxed text-carbon-700">
                    Maintain consistent operational notices across webmail and
                    transactional workflows with full version history and instant
                    rollback to prior approved copy.
                  </div>
                </div>
              )}

              {deliveryTab === "webhooks" && (
                <div className="airsend-panel-enter mt-4 space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/45 p-3.5">
                      <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-carbon-1000">
                        <KeyRound className="h-3.5 w-3.5 text-primary-1000" />
                        Scoped API Key
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-carbon-700">
                        ask_live_erp_send_only_9f2a
                      </div>
                      <div className="mt-1 text-[10px] font-semibold text-emerald-700">
                        Scope: send:templates · Domain-locked
                      </div>
                    </div>
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/45 p-3.5">
                      <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-carbon-1000">
                        <GlobeFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                        Dedicated Sending IP
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-carbon-700">
                        198.51.100.42 (Business Plan)
                      </div>
                      <div className="mt-1 text-[10px] font-semibold text-primary-1000">
                        Isolated sender reputation
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-carbon-1000 p-3.5 font-mono text-[11px] leading-relaxed text-carbon-100">
                    {`POST https://erp.kestrelsupply.com/webhooks/mail -> 200 OK`}
                    <br />
                    {`{ "event": "message.delivered", "smtp": 250, "po_ref": "1842" }`}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Feature-to-Plan Quick Matrix */}
      <section className="border-t border-primary-100 bg-primary-50/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-block rounded-full bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              Feature-to-Plan Quick Matrix
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              See what comes with every seat—{" "}
              <span className="text-primary-1000">
                and mix tiers freely.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-sm leading-relaxed text-carbon-700 sm:text-base"
            >
              Individual quotas apply per mailbox, while monthly recipient pools,
              Group Mail limits, webhooks, and API keys are shared across your
              workspace.
            </p>
          </div>

          <div
            data-reveal="showcase"
            className="airsend-soft-shadow mt-10 overflow-hidden rounded-3xl border border-primary-100 bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-carbon-100 bg-carbon-50/60 text-[13px]">
                    <th className="py-4 pr-4 pl-6 font-extrabold text-carbon-1000">
                      Capability &amp; Allowance Scope
                    </th>
                    <th className="px-4 py-4 text-center font-extrabold text-carbon-900">
                      Starter
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-carbon-500">
                        $2 / seat / mo
                      </div>
                    </th>
                    <th className="bg-primary-50/80 px-4 py-4 text-center font-extrabold text-primary-1000">
                      Growth · Popular
                      <div className="mt-0.5 font-mono text-[11px] font-bold text-primary-900">
                        $5 / seat / mo
                      </div>
                    </th>
                    <th className="px-4 py-4 text-center font-extrabold text-carbon-900">
                      Business
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-carbon-500">
                        $15 / seat / mo
                      </div>
                    </th>
                    <th className="py-4 pr-6 pl-4 text-center font-extrabold text-carbon-900">
                      Enterprise
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-carbon-500">
                        Custom
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-100 text-[13px]">
                  {MATRIX_ROWS.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-primary-50/35"
                    >
                      <td className="py-3.5 pr-4 pl-6">
                        <div className="font-bold text-carbon-1000">
                          {row.feature}
                        </div>
                        <div className="mt-0.5 text-[11px] text-carbon-500">
                          {row.scope}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {renderMatrixCell(row.starter)}
                      </td>
                      <td className="bg-primary-50/45 px-4 py-3.5 text-center">
                        {renderMatrixCell(row.growth, true)}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {renderMatrixCell(row.business)}
                      </td>
                      <td className="py-3.5 pr-6 pl-4 text-center">
                        {renderMatrixCell(row.enterprise)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Companion Surfaces Strip: Offline Desktop & 4-Hour Governance */}
          <div data-stagger="90" className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="flex items-start justify-between gap-4 rounded-2xl border border-primary-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-primary-200">
              <div className="flex items-start gap-3.5">
                <img
                  src="/brand/app-icon-blue.png"
                  alt="AirSend Desktop Icon"
                  className="h-11 w-11 shrink-0 rounded-xl shadow-xs"
                />
                <div>
                  <div className="text-sm font-extrabold text-carbon-1000">
                    AirSend Desktop &amp; Standard IMAP/SMTP
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    Encrypted local offline database for searching mail and
                    queuing replies while travelling, plus per-device app
                    passwords for Outlook, Apple Mail &amp; Thunderbird.
                  </p>
                  <Link
                    href="/apps"
                    className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
                  >
                    Explore Desktop &amp; Mobile Apps
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 rounded-2xl border border-primary-100 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-primary-200">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                  <ShieldCheckFillIcon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-carbon-1000">
                    4-Hour Audited Mailbox Access Governance
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    Admin roles manage domains and delivery—never silent inbox
                    browsing. Console mailbox access requires a max 4-hour
                    read-only grant recorded in a linked-hash audit trail.
                  </p>
                  <Link
                    href="/security"
                    className="mt-2.5 inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
                  >
                    Inspect Security &amp; Oversight
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Vibrant #0061FF Closing Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Ready to Test With Your Own Domain?
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Run the 5-Check Team Pilot with one seat and one shared group
            address.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            Verify group replies, Outbox scheduling, mixed-plan sizing, 18-second
            SMTP delivery traces, and 4-hour audited access before moving a
            single MX record.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Your Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Estimate Mixed-Seat Bill
            </Link>
            <Link
              href="/migration"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              View 5-Check Pilot Guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
