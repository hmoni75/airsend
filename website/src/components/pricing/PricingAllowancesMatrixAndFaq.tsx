"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Minus } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  LayersFillIcon,
  UsersFillIcon,
  CheckCircleFillIcon,
  ShieldCheckFillIcon,
  BriefcaseFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

type MatrixCategory =
  | "all"
  | "quotas"
  | "inbox"
  | "domains"
  | "delivery"
  | "security";

interface ComparisonRow {
  category: Exclude<MatrixCategory, "all">;
  categoryLabel: string;
  feature: string;
  scope: "Per mailbox" | "Workspace-shared" | "Governance";
  starter: boolean | string;
  growth: boolean | string;
  business: boolean | string;
  enterprise: boolean | string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  // Quotas & Billing
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Encrypted Mailbox Storage Quota",
    scope: "Per mailbox",
    starter: "5 GB",
    growth: "15 GB",
    business: "50 GB",
    enterprise: "Custom",
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Outbound Hourly / Daily Message Rate",
    scope: "Per mailbox",
    starter: "30/hr · 300/day",
    growth: "100/hr · 1,000/day",
    business: "500/hr · 5,000/day",
    enterprise: "Custom throughput",
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Monthly Workspace Recipient Allowance",
    scope: "Workspace-shared",
    starter: "3,000 / mo",
    growth: "10,000 / mo",
    business: "50,000 / mo",
    enterprise: "Custom pool",
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Attachment Size Allowance",
    scope: "Per mailbox",
    starter: "Standard office",
    growth: "Extended business",
    business: "Large print / CAD",
    enterprise: "Custom ceiling",
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Mix Seat Tiers on One Billing Interval",
    scope: "Workspace-shared",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Unassigned Ex-Employee Mail Preservation",
    scope: "Governance",
    starter: "$0 archive fee",
    growth: "$0 archive fee",
    business: "$0 archive fee",
    enterprise: "$0 + Custom holds",
  },
  {
    category: "quotas",
    categoryLabel: "Quotas & Billing",
    feature: "Non-Mailbox Admin Roles (Billing, Support Engineer)",
    scope: "Governance",
    starter: "Free ($0)",
    growth: "Free ($0)",
    business: "Free ($0)",
    enterprise: "Free ($0)",
  },

  // Inbox, Group Mail & Contacts
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Group Mail Shared Addresses (orders@, sales@)",
    scope: "Workspace-shared",
    starter: false,
    growth: "Up to 3 groups",
    business: "Up to 10 groups",
    enterprise: "Unlimited",
  },
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Granular Group Receive vs. Authorised From: Reply Rules",
    scope: "Workspace-shared",
    starter: false,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Threaded Inbox, Labels, Saved Searches & Filters",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Outbox Local-Time Scheduler & Live Queue Editing",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Thread Follow-Up Reminders, Snippets & Verified Forwarding",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "inbox",
    categoryLabel: "Inbox & Team Mail",
    feature: "Contact Manager (Notes, Tags, Duplicate Merge, CSV & vCard)",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },

  // Domains & Apps
  {
    category: "domains",
    categoryLabel: "Domains & Apps",
    feature: "Custom Domains, Personal Aliases & Guided SPF/DKIM/DMARC",
    scope: "Workspace-shared",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "domains",
    categoryLabel: "Domains & Apps",
    feature: "Branded Webmail Hostname (webmail.yourdomain.com + HTTPS)",
    scope: "Workspace-shared",
    starter: false,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "domains",
    categoryLabel: "Domains & Apps",
    feature: "AirSend Desktop (Encrypted Native Offline DB + Remote Wipe)",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "domains",
    categoryLabel: "Domains & Apps",
    feature: "Standard IMAP/SMTP (Outlook, Apple Mail, Thunderbird, Mobile)",
    scope: "Per mailbox",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },

  // Delivery, API & AI
  {
    category: "delivery",
    categoryLabel: "Delivery, API & AI",
    feature: "Opt-In AI Writing Assistant (Human-Reviewed)",
    scope: "Per mailbox",
    starter: "5 req / min",
    growth: "20 req / min",
    business: "60 req / min",
    enterprise: "Custom policy",
  },
  {
    category: "delivery",
    categoryLabel: "Delivery, API & AI",
    feature: "18-Second Per-Recipient SMTP 250 Delivery Timelines",
    scope: "Workspace-shared",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "delivery",
    categoryLabel: "Delivery, API & AI",
    feature: "Versioned Reusable Email Templates",
    scope: "Workspace-shared",
    starter: false,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "delivery",
    categoryLabel: "Delivery, API & AI",
    feature: "Scoped API Keys & Real-Time Webhook Event Streams",
    scope: "Workspace-shared",
    starter: false,
    growth: false,
    business: true,
    enterprise: true,
  },
  {
    category: "delivery",
    categoryLabel: "Delivery, API & AI",
    feature: "Dedicated Sending IP Address",
    scope: "Workspace-shared",
    starter: false,
    growth: false,
    business: "Included",
    enterprise: "Multi-IP pools",
  },

  // Security & Governance
  {
    category: "security",
    categoryLabel: "Security & Governance",
    feature: "Authenticator MFA, Session Revocation & Per-Device App Passwords",
    scope: "Governance",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "security",
    categoryLabel: "Security & Governance",
    feature: "Pipeline Attachment Scan, Pre-Storage Encryption & Isolated HTML",
    scope: "Governance",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
  {
    category: "security",
    categoryLabel: "Security & Governance",
    feature: "Max 4-Hour Audited Read-Only Mailbox Grants & Linked-Hash Log",
    scope: "Governance",
    starter: true,
    growth: true,
    business: true,
    enterprise: true,
  },
];

const BILLING_FAQS = [
  {
    q: "How does 'buy, then assign' seat purchasing work?",
    a: "In a directly billed workspace, the Workspace Owner activates paid billing and chooses plan quantities in Billing & Plan. Once payment settles, prepaid seats unlock immediately and can be assigned to individual employees in Users & Mailboxes—or kept as spare seats ready for incoming hires.",
  },
  {
    q: "Can we mix monthly and yearly billing intervals inside one workspace?",
    a: "Each workspace runs on a single unified billing interval (either Monthly or Yearly across all seats) so your accounting team receives one clean renewal date. Within that interval, you can freely mix Starter ($2), Growth ($5), and Business ($15) seat quantities.",
  },
  {
    q: "How are mid-cycle seat additions or upgrades billed?",
    a: "When you add extra seats partway through your current monthly or annual cycle, AirSend automatically prorates the charge for only the remaining portion of the billing period.",
  },
  {
    q: "How does the shared monthly workspace recipient pool count recipients?",
    a: "Recipient allowances are counted per recipient unit across the workspace rather than per thread—for example, sending 1 announcement email to 10 recipients counts as 10 recipient units against your monthly pool.",
  },
  {
    q: "What happens to our bill when an employee leaves the company?",
    a: "Unassigning a departed employee in Users & Mailboxes closes live server access while keeping their mailbox address and historical messages intact at $0 archive fee. That freed paid seat can be assigned to your next hire immediately, or released in Billing & Plan so fewer seats renew next cycle.",
  },
  {
    q: "Do you offer a trial before moving our entire company?",
    a: "When offered on eligible plans, trials cover your first seat for the stated trial period—ideal for running AirSend's 5-Check Team Pilot with your own domain before switching MX records for the wider team.",
  },
  {
    q: "How does billing work if we buy through an IT Partner or agency?",
    a: "Approved resellers and managed IT providers can provision your workspace via the Partner Console, invite your Workspace Owner, and handle consolidated seat billing on your behalf—while your organisation retains its own isolated workspace and Owner governance.",
  },
];

function renderCell(value: boolean | string, featured = false) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircleFillIcon
          className={`h-4 w-4 ${
            featured ? "text-primary-1000" : "text-emerald-600"
          }`}
        />
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-carbon-300">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span
      className={`text-[13px] font-bold ${
        featured ? "text-primary-1000" : "text-carbon-800"
      }`}
    >
      {value}
    </span>
  );
}

export function PricingAllowancesMatrixAndFaq() {
  const [activeCategory, setActiveCategory] = useState<MatrixCategory>("all");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const filteredRows =
    activeCategory === "all"
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((r) => r.category === activeCategory);

  return (
    <>
      {/* SECTION 3: "What's Per-Mailbox vs. What's Shared" Architectural Visual Explainer */}
      <section className="border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-block rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
            >
              Transparent Quota Architecture
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              What belongs to{" "}
              <span className="text-primary-1000">each mailbox</span> vs. what is{" "}
              <span className="text-primary-1000">shared across your team.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              No hidden throttling rules. AirSend separates individual employee
              capacity from shared workspace sending resources so mixed-plan
              teams always know how limits apply.
            </p>
          </div>

          <div
            data-stagger="100"
            className="mt-10 grid items-stretch gap-6 lg:grid-cols-2"
          >
            {/* Card 1: Per-Mailbox Individual Allowances */}
            <div className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-extrabold text-primary-1000">
                    <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Per-Mailbox Allowances
                  </span>
                  <span className="font-mono text-[13px] font-bold text-carbon-500">
                    Follows assigned seat
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                  Sized individually for each employee&apos;s inbox
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-carbon-600">
                  When you assign a Starter, Growth, or Business seat to an
                  employee in <em>Users &amp; Mailboxes</em>, that mailbox
                  receives its own dedicated limits:
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      label: "Individual Storage Quota",
                      detail: "5 GB (Starter), 15 GB (Growth), or 50 GB (Business) dedicated to that mailbox.",
                    },
                    {
                      label: "Attachment Size Ceiling",
                      detail: "Higher attachment limits on Business seats for designers, architects & print proofs.",
                    },
                    {
                      label: "Personal Address Aliases",
                      detail: "Extra addresses (such as m.lin@) routing privately into that single employee inbox.",
                    },
                    {
                      label: "AI Writing Assistant Rate Quota",
                      detail: "5, 20, or 60 requests/min governed per seat when AI is enabled on the workspace.",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5"
                    >
                      <div className="flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                        <CheckCircleFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                        {item.label}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-primary-50/80 px-4 py-3 text-[13px] font-semibold text-primary-1000">
                Upgrade a single employee&apos;s seat anytime without changing
                colleagues&apos; plans.
              </div>
            </div>

            {/* Card 2: Workspace-Shared Allowances */}
            <div className="airsend-blue-card flex flex-col justify-between rounded-3xl p-6 text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.4)] sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[13px] font-extrabold text-white">
                    <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Workspace-Shared Pool
                  </span>
                  <span className="font-mono text-[13px] font-bold text-primary-100">
                    Org-wide resources
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-white">
                  Pooled across your domains, groups &amp; integrations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-100">
                  Team-wide sending and routing features operate at the
                  workspace level so departments collaborate seamlessly:
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    {
                      label: "Monthly Recipient Allowance",
                      detail: "Shared pool across all outbound mail and API sends (3,000 / 10,000 / 50,000+ units).",
                    },
                    {
                      label: "Group Mail Shared Addresses",
                      detail: "orders@, sales@, and support@ addresses with independent receive & From: reply rosters.",
                    },
                    {
                      label: "Scoped API Keys, Webhooks & Templates",
                      detail: "Workspace-level credentials, event subscriptions, and versioned transactional templates.",
                    },
                    {
                      label: "Branded Sign-In & Dedicated Sending IP",
                      detail: "Custom webmail.yourdomain.com portal (Growth+) and isolated sending IP (Business+).",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                    >
                      <div className="flex items-center gap-2 text-[13px] font-extrabold text-white">
                        <CheckCircleFillIcon className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                        {item.label}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-primary-100">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recipient Unit Formula Callout */}
              <div className="mt-5 rounded-2xl border border-white/20 bg-white px-4 py-3 text-[13px] text-carbon-900">
                <span className="font-extrabold text-primary-1000">
                  Recipient Unit Rule:
                </span>{" "}
                <span className="font-semibold">
                  1 message sent to 10 recipients ={" "}
                  <strong className="font-mono">10 units</strong>
                </span>{" "}
                from the monthly workspace pool.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: "Buy, Then Assign" Billing Lifecycle + Partner Billing Note */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div data-reveal="up" className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
            <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
            Calm Purchasing Mechanics
          </span>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
            How seats, proration, and renewals work{" "}
            <span className="text-primary-1000">as staff change.</span>
          </h2>
        </div>

        <div
          data-stagger="85"
          className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              step: "01",
              title: "Buy, then assign",
              body: "Choose plan quantities in Billing & Plan. Prepaid seats unlock once payment settles and get assigned in Users & Mailboxes—or sit ready as spares.",
            },
            {
              step: "02",
              title: "Fair mid-cycle proration",
              body: "Every workspace uses one clean billing interval. Adding extra seats mid-period charges only the prorated remainder of the cycle.",
            },
            {
              step: "03",
              title: "Move seats as roles grow",
              body: "When an employee begins receiving large design files, move just that mailbox to a Business seat while teammates keep existing plans.",
            },
            {
              step: "04",
              title: "Release or reuse on exit",
              body: "Unassigning an ex-employee preserves stored mail at $0 and frees the seat for your next hire—or reduce renewal count before your next invoice.",
            },
          ].map((card) => (
            <div
              key={card.step}
              className="rounded-3xl border border-carbon-100 bg-carbon-50/45 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary-1000 font-mono text-[13px] font-extrabold text-white">
                {card.step}
              </span>
              <h3 className="mt-4 text-base font-extrabold text-carbon-1000">
                {card.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                {card.body}
              </p>
            </div>
          ))}
        </div>

        {/* Approved IT Partner Billing Bridge */}
        <div
          data-reveal="up"
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-3xl border border-primary-100 bg-primary-50/55 p-6 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary-1000 shadow-2xs">
              <BriefcaseFillIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold text-carbon-1000">
                Buying through an IT Provider, MSP, or Web Agency?
              </div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-700">
                Approved partners can provision your workspace and manage seat
                billing through the Partner Console—while your organisation
                retains its own isolated workspace and Workspace Owner control.
              </p>
            </div>
          </div>
          <Link
            href="/partners"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-primary-200 bg-white px-4 py-2.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
          >
            Partner Models
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* SECTION 5: Full Categorized 25-Row Feature Comparison Matrix */}
      <section
        id="comparison-matrix"
        className="scroll-mt-28 border-t border-carbon-100 bg-carbon-50/35 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div data-reveal="left">
              <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                Complete Plan Specification
              </span>
              <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                Compare all 25 capabilities{" "}
                <span className="text-primary-1000">side by side.</span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div data-reveal="right" className="flex flex-wrap gap-1.5">
              {[
                { id: "all", label: "All Specs (25)" },
                { id: "quotas", label: "Quotas & Billing" },
                { id: "inbox", label: "Inbox & Group Mail" },
                { id: "domains", label: "Domains & Apps" },
                { id: "delivery", label: "Delivery, API & AI" },
                { id: "security", label: "Security" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id as MatrixCategory)}
                  className={`rounded-xl px-3 py-1.5 text-[13px] font-bold transition-all ${
                    activeCategory === cat.id
                      ? "bg-primary-1000 text-white shadow-2xs"
                      : "border border-carbon-200/80 bg-white text-carbon-700 hover:border-primary-200 hover:text-primary-1000"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div
            data-reveal="showcase"
            className="airsend-soft-shadow mt-8 overflow-hidden rounded-3xl border border-carbon-100 bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-carbon-100 bg-carbon-50/70 text-[13px]">
                    <th className="py-4 pr-4 pl-6 font-extrabold text-carbon-1000">
                      Capability &amp; Scope
                    </th>
                    <th className="px-4 py-4 text-center font-extrabold text-carbon-900">
                      Starter
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-carbon-500">
                        $2/mo · $20/yr
                      </div>
                    </th>
                    <th className="bg-primary-50/85 px-4 py-4 text-center font-extrabold text-primary-1000">
                      Growth · Popular
                      <div className="mt-0.5 font-mono text-[11px] font-bold text-primary-900">
                        $5/mo · $50/yr
                      </div>
                    </th>
                    <th className="px-4 py-4 text-center font-extrabold text-carbon-900">
                      Business
                      <div className="mt-0.5 font-mono text-[11px] font-semibold text-carbon-500">
                        $15/mo · $150/yr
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
                <tbody
                  key={activeCategory}
                  className="airsend-panel-enter divide-y divide-carbon-100 text-[13px]"
                >
                  {filteredRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-primary-50/35"
                    >
                      <td className="py-3.5 pr-4 pl-6">
                        <div className="font-bold text-carbon-1000">
                          {row.feature}
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-carbon-500">
                          <span>{row.categoryLabel}</span>
                          <span>·</span>
                          <span className="font-semibold text-carbon-600">
                            {row.scope}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {renderCell(row.starter)}
                      </td>
                      <td className="bg-primary-50/45 px-4 py-3.5 text-center">
                        {renderCell(row.growth, true)}
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        {renderCell(row.business)}
                      </td>
                      <td className="py-3.5 pr-6 pl-4 text-center">
                        {renderCell(row.enterprise)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Commercial, Purchasing & Billing FAQ + Vibrant #0061FF Closing CTA */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-24">
        <div data-reveal="up" className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
            <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
            Purchasing &amp; Billing FAQ
          </span>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
            Clear answers before you{" "}
            <span className="text-primary-1000">buy a single seat.</span>
          </h2>
        </div>

        <div
          data-stagger="65"
          data-stagger-variant="up"
          className="mt-10 space-y-3"
        >
          {BILLING_FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-primary-200 bg-primary-50/40"
                    : "border-carbon-100 bg-white hover:border-primary-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-carbon-1000 sm:px-6 sm:text-base"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-primary-1000 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="airsend-panel-enter px-5 pb-5 text-[13px] leading-relaxed text-carbon-700 sm:px-6 sm:text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing Blue Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Start Small · Scale Seat by Seat
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Create your workspace today, or talk with us about a mixed-seat
            migration quote.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            Connect your domain, test Group Mail and Outbox scheduling with a
            single pilot seat, and add colleagues only when you are ready to
            switch MX records.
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
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Request Custom Team Quote
            </Link>
            <Link
              href="/migration"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              5-Check Pilot Playbook
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
