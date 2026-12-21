"use client";

import React, { useState } from "react";
import { ChevronDown, Minus } from "lucide-react";
import {
  MailFillIcon,
  DashboardFillIcon,
  LayersFillIcon,
  GlobeFillIcon,
  UsersFillIcon,
  ShieldCheckFillIcon,
  ActivityFillIcon,
  CheckCircleFillIcon,
  SparklesFillIcon,
  InboxFillIcon,
  FileCheckFillIcon,
} from "@/components/icons/FillIcons";

type PlanColumnId = "starter" | "growth" | "business" | "enterprise";

type ComparisonGroupId =
  | "storage"
  | "email"
  | "sending"
  | "security"
  | "workspace"
  | "advanced";

interface CapabilityRow {
  name: string;
  scopeTag: "Mailbox" | "Workspace";
  starter: boolean | string;
  growth: boolean | string;
  business: boolean | string;
  enterprise: boolean | string;
}

interface ComparisonGroup {
  id: ComparisonGroupId;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  rows: CapabilityRow[];
}

const COMPARISON_GROUPS: ComparisonGroup[] = [
  {
    id: "storage",
    title: "1. Mailbox & Storage",
    icon: InboxFillIcon,
    rows: [
      {
        name: "Encrypted Mailbox Storage Quota",
        scopeTag: "Mailbox",
        starter: "5 GB",
        growth: "15 GB",
        business: "50 GB",
        enterprise: "Custom",
      },
      {
        name: "AirSend Desktop (Encrypted Native Offline DB & Remote Wipe)",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Standard IMAP/SMTP (Outlook, Apple Mail, Thunderbird, Mobile)",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Unassigned Ex-Employee Mail Preservation",
        scopeTag: "Workspace",
        starter: "$0 archive",
        growth: "$0 archive",
        business: "$0 archive",
        enterprise: "$0 + Holds",
      },
    ],
  },
  {
    id: "email",
    title: "2. Email Features",
    icon: MailFillIcon,
    rows: [
      {
        name: "Threaded Inbox, Labels, Saved Searches & Filters",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Outbox Local-Time Scheduler & Live Queue Editing",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Follow-Up Reminders, Reply Snippets & Verified Forwarding",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Contact Manager (Notes, Tags, Duplicate Merge, CSV & vCard)",
        scopeTag: "Mailbox",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Opt-In AI Writing Assistant (Human-Reviewed)",
        scopeTag: "Mailbox",
        starter: "5 req/min",
        growth: "20 req/min",
        business: "60 req/min",
        enterprise: "Custom",
      },
    ],
  },
  {
    id: "sending",
    title: "3. Sending & Attachments",
    icon: LayersFillIcon,
    rows: [
      {
        name: "Attachment Size Allowance",
        scopeTag: "Mailbox",
        starter: "Standard office",
        growth: "Extended business",
        business: "Large print / CAD",
        enterprise: "Custom ceiling",
      },
      {
        name: "Outbound Hourly & Daily Message Rate",
        scopeTag: "Mailbox",
        starter: "30/hr · 300/day",
        growth: "100/hr · 1,000/day",
        business: "500/hr · 5,000/day",
        enterprise: "Custom rate",
      },
      {
        name: "Monthly Shared Workspace Recipient Pool",
        scopeTag: "Workspace",
        starter: "3,000 / mo",
        growth: "10,000 / mo",
        business: "50,000 / mo",
        enterprise: "Custom pool",
      },
      {
        name: "Dedicated Sending IP Address",
        scopeTag: "Workspace",
        starter: false,
        growth: false,
        business: "Included",
        enterprise: "Multi-IP pool",
      },
    ],
  },
  {
    id: "security",
    title: "4. Security & Access",
    icon: ShieldCheckFillIcon,
    rows: [
      {
        name: "Authenticator MFA, Session Revocation & App Passwords",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Pipeline Attachment Scan, Pre-Storage Encryption & HTML Isolation",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Max 4-Hour Audited Read-Only Mailbox Grants & Linked-Hash Log",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
    ],
  },
  {
    id: "workspace",
    title: "5. Workspace & Administration",
    icon: DashboardFillIcon,
    rows: [
      {
        name: "Mix Different Employee Mailbox Plans in One Workspace",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Non-Mailbox Admin Roles (Billing, Support Engineer)",
        scopeTag: "Workspace",
        starter: "Free ($0)",
        growth: "Free ($0)",
        business: "Free ($0)",
        enterprise: "Free ($0)",
      },
      {
        name: "Custom Domains, Personal Aliases & Guided SPF/DKIM/DMARC",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Group Mail Shared Addresses (orders@, sales@, support@)",
        scopeTag: "Workspace",
        starter: false,
        growth: "Up to 3 groups",
        business: "Up to 10 groups",
        enterprise: "Unlimited",
      },
      {
        name: "Granular Group Receive vs. Authorized Reply Permissions",
        scopeTag: "Workspace",
        starter: false,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Branded Webmail Sign-In Portal (webmail.yourdomain.com)",
        scopeTag: "Workspace",
        starter: false,
        growth: true,
        business: true,
        enterprise: true,
      },
    ],
  },
  {
    id: "advanced",
    title: "6. Advanced Capabilities",
    icon: FileCheckFillIcon,
    rows: [
      {
        name: "Per-Recipient SMTP 250 Delivery Event Timelines",
        scopeTag: "Workspace",
        starter: true,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Versioned Reusable Email Templates",
        scopeTag: "Workspace",
        starter: false,
        growth: true,
        business: true,
        enterprise: true,
      },
      {
        name: "Scoped API Keys & Real-Time Webhook Event Streams",
        scopeTag: "Workspace",
        starter: false,
        growth: false,
        business: true,
        enterprise: true,
      },
    ],
  },
];

const MOBILE_PLAN_META: {
  id: PlanColumnId;
  name: string;
  priceLabel: string;
}[] = [
  { id: "starter", name: "Starter", priceLabel: "$2/mo" },
  { id: "growth", name: "Growth", priceLabel: "$5/mo" },
  { id: "business", name: "Business", priceLabel: "$15/mo" },
  { id: "enterprise", name: "Enterprise", priceLabel: "Custom" },
];

function renderComparisonValue(val: boolean | string, isRecommended = false) {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center">
        <CheckCircleFillIcon
          className={`h-4 w-4 ${
            isRecommended ? "text-primary-1000" : "text-emerald-600"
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
      className={`font-mono text-[13px] font-extrabold ${
        isRecommended ? "text-primary-1000" : "text-carbon-900"
      }`}
    >
      {val}
    </span>
  );
}

export function PricingScopeAndComparison() {
  const [collapsedGroups, setCollapsedGroups] = useState<
    Record<string, boolean>
  >({});
  const [mobilePlan, setMobilePlan] = useState<PlanColumnId>("growth");

  const toggleGroup = (id: ComparisonGroupId) => {
    setCollapsedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* =====================================================================
          SECTION 03 — MAILBOX VS WORKSPACE: Clear Two-Column Scope Comparison
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            Understand Your Subscription
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            What belongs to each mailbox, and{" "}
            <span className="text-primary-1000">
              what is shared across your team?
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Understand exactly what you&apos;re paying for and how your
            organization works.
          </p>
        </div>

        {/* Two Visually Distinct Cards: Light Individual Mailbox vs Blue-Tinted Shared Workspace */}
        <div
          data-stagger="95"
          className="mx-auto mt-10 grid max-w-6xl items-stretch gap-6 lg:grid-cols-2"
        >
          {/* LEFT — Individual Mailbox (Crisp Light Card) */}
          <div
            data-reveal="card"
            className="flex flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-[0_14px_36px_-16px_rgba(16,16,16,0.08)] sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-extrabold text-primary-1000">
                  <MailFillIcon className="h-3.5 w-3.5" />
                  Individual Mailbox
                </span>
                <span className="font-mono text-[11px] font-bold text-carbon-500">
                  Per-employee plan ($2 · $5 · $15)
                </span>
              </div>

              <h3 className="mt-3.5 text-xl font-extrabold text-carbon-1000">
                Dedicated to each employee&apos;s inbox
              </h3>

              <div className="mt-5 space-y-2.5">
                {[
                  {
                    icon: InboxFillIcon,
                    title: "Mailbox storage",
                    desc: "5 GB (Starter), 15 GB (Growth), or 50 GB (Business) dedicated to that employee.",
                  },
                  {
                    icon: LayersFillIcon,
                    title: "Attachment allowance",
                    desc: "Sized to the assigned plan—up to large print & CAD attachments on Business.",
                  },
                  {
                    icon: SparklesFillIcon,
                    title: "Assigned mailbox plan",
                    desc: "Choose or upgrade one colleague's plan independently without changing teammates.",
                  },
                  {
                    icon: MailFillIcon,
                    title: "Employee mailbox capabilities",
                    desc: "Webmail, offline AirSend Desktop, IMAP/SMTP, local-time scheduler & contacts.",
                  },
                  {
                    icon: ActivityFillIcon,
                    title: "Applicable subscription limits",
                    desc: "Per-mailbox hourly sending rate (30–500/hr) and AI writing quota (5–60 req/min).",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-carbon-1000">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[13px] text-carbon-600">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT — Shared Workspace (Signature Blue-Tinted Enterprise Interface) */}
          <div
            data-reveal="card"
            className="flex flex-col justify-between rounded-[28px] border border-primary-200 bg-[linear-gradient(160deg,#EFF5FF_0%,#F6F8FF_52%,#EEF2FF_100%)] p-6 shadow-[0_18px_42px_-16px_rgba(0,97,255,0.16)] sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-1000 px-3 py-1 text-[13px] font-extrabold text-white">
                  <DashboardFillIcon className="h-3.5 w-3.5" />
                  Shared Workspace
                </span>
                <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                  Included across your organization
                </span>
              </div>

              <h3 className="mt-3.5 text-xl font-extrabold text-carbon-1000">
                Centralized administration &amp; shared pools
              </h3>

              <div className="mt-5 space-y-2.5">
                {[
                  {
                    icon: UsersFillIcon,
                    title: "User & mailbox administration",
                    desc: "Provision staff, reassign seats, and preserve departed employee mail at $0/mo.",
                  },
                  {
                    icon: GlobeFillIcon,
                    title: "Domain management",
                    desc: "Connect multiple company domains with guided SPF, 2048-bit DKIM & DMARC.",
                  },
                  {
                    icon: ShieldCheckFillIcon,
                    title: "Team & roles",
                    desc: "Assign scoped administrators, including $0 non-mailbox Support & Billing logins.",
                  },
                  {
                    icon: MailFillIcon,
                    title: "Group Mail administration",
                    desc: "Manage shared team addresses (orders@, sales@) on Growth, Business & Enterprise.",
                  },
                  {
                    icon: LayersFillIcon,
                    title: "Workspace billing & recipient pool",
                    desc: "One unified invoice plus a shared monthly recipient allowance (3k / 10k / 50k+).",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-2xl border border-primary-100 bg-white p-3.5 shadow-2xs"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-1000 text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-carbon-1000">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[13px] text-carbon-600">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — PLAN COMPARISON: 6-Group 25-Capability Responsive Matrix
         ===================================================================== */}
      <section className="border-y border-primary-100/80 bg-[#FAFBFD] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              Compare Your Options
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Find the plan that fits{" "}
              <span className="text-primary-1000">your team&apos;s needs.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Compare mailbox allowances and available capabilities before
              choosing a plan.
            </p>
          </div>

          {/* MOBILE PLAN SELECTOR & GROUPED ACCORDIONS (< md) */}
          <div className="mt-8 md:hidden">
            <div className="sticky top-[68px] z-20 -mx-1 bg-[#FAFBFD] px-1 py-1.5">
              <div className="grid grid-cols-4 gap-1 rounded-2xl border border-primary-100 bg-white p-1 shadow-sm">
                {MOBILE_PLAN_META.map((p) => {
                  const active = p.id === mobilePlan;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setMobilePlan(p.id)}
                      className={`rounded-xl px-1 py-2 text-center transition-all ${
                        active
                          ? "bg-primary-1000 text-white shadow-2xs"
                          : "text-carbon-700 hover:bg-primary-50"
                      }`}
                    >
                      <div className="text-[11px] font-extrabold sm:text-[13px]">
                        {p.name}
                      </div>
                      <div
                        className={`font-mono text-[10px] ${
                          active ? "text-primary-100" : "text-carbon-500"
                        }`}
                      >
                        {p.priceLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {COMPARISON_GROUPS.map((group) => {
                const Icon = group.icon;
                const isCollapsed = Boolean(collapsedGroups[group.id]);
                return (
                  <div
                    key={group.id}
                    className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={!isCollapsed}
                      className="flex w-full items-center justify-between gap-2 bg-[#F5F8FF] px-4 py-3 text-left"
                    >
                      <span className="inline-flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                        <Icon className="h-4 w-4 text-primary-1000" />
                        {group.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-carbon-600 transition-transform ${
                          isCollapsed ? "-rotate-90" : ""
                        }`}
                      />
                    </button>

                    {!isCollapsed && (
                      <div className="divide-y divide-carbon-100">
                        {group.rows.map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between gap-3 px-4 py-3 text-[13px]"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-carbon-900">
                                {row.name}
                              </div>
                              <span className="font-mono text-[10px] text-carbon-500">
                                {row.scopeTag}
                              </span>
                            </div>
                            <div className="shrink-0">
                              {renderComparisonValue(
                                row[mobilePlan],
                                mobilePlan === "growth"
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* DESKTOP STICKY-HEADER GROUPED COMPARISON TABLE (md+) */}
          <div className="mx-auto mt-10 hidden max-w-6xl md:block">
            {/* Sticky Plan Column Header */}
            <div className="sticky top-[68px] z-20 bg-[#FAFBFD] pt-1 lg:top-[105px]">
              <div className="grid grid-cols-12 items-center rounded-t-3xl border border-[#E7E7E7] bg-white px-5 py-4 shadow-xs">
                <div className="col-span-4 text-sm font-extrabold text-carbon-1000">
                  Capability (25 Specifications)
                </div>
                <div className="col-span-2 text-center">
                  <div className="text-sm font-extrabold text-carbon-1000">
                    Starter
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-carbon-500">
                    $2/mo · $20/yr
                  </div>
                </div>
                <div className="col-span-2 rounded-xl bg-primary-50 py-1.5 text-center ring-1 ring-primary-200">
                  <div className="inline-flex items-center gap-1 text-sm font-extrabold text-primary-1000">
                    <SparklesFillIcon className="h-3 w-3" />
                    <span>Growth</span>
                  </div>
                  <div className="font-mono text-[11px] font-bold text-primary-900">
                    $5/mo · $50/yr
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <div className="text-sm font-extrabold text-carbon-1000">
                    Business
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-carbon-500">
                    $15/mo · $150/yr
                  </div>
                </div>
                <div className="col-span-2 text-center">
                  <div className="text-sm font-extrabold text-carbon-1000">
                    Enterprise
                  </div>
                  <div className="font-mono text-[11px] font-semibold text-carbon-500">
                    Custom
                  </div>
                </div>
              </div>
            </div>

            {/* 6 Collapsible Logical Groups */}
            <div className="overflow-hidden rounded-b-3xl border-x border-b border-[#E7E7E7] bg-white shadow-2xs">
              {COMPARISON_GROUPS.map((group) => {
                const Icon = group.icon;
                const isCollapsed = Boolean(collapsedGroups[group.id]);
                return (
                  <div
                    key={group.id}
                    className="border-t border-carbon-100 first:border-t-0"
                  >
                    {/* Group Heading Bar */}
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={!isCollapsed}
                      className="flex w-full items-center justify-between bg-[#F4F8FF] px-5 py-3 text-left transition-colors hover:bg-primary-50"
                    >
                      <span className="inline-flex items-center gap-2 text-[13px] font-extrabold tracking-wide text-primary-1000 uppercase">
                        <Icon className="h-4 w-4" />
                        <span>{group.title}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-carbon-500">
                        <span>{group.rows.length} items</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isCollapsed ? "-rotate-90" : ""
                          }`}
                        />
                      </span>
                    </button>

                    {/* Group Rows */}
                    {!isCollapsed && (
                      <div className="divide-y divide-carbon-100">
                        {group.rows.map((row) => (
                          <div
                            key={row.name}
                            className="grid grid-cols-12 items-center px-5 py-3 text-[13px] transition-colors hover:bg-primary-50/25"
                          >
                            <div className="col-span-4 flex items-center justify-between gap-2 pr-4">
                              <span className="font-semibold text-carbon-900">
                                {row.name}
                              </span>
                              <span
                                className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                                  row.scopeTag === "Mailbox"
                                    ? "bg-carbon-50 text-carbon-600"
                                    : "bg-primary-50 text-primary-1000"
                                }`}
                              >
                                {row.scopeTag}
                              </span>
                            </div>

                            <div className="col-span-2 text-center">
                              {renderComparisonValue(row.starter)}
                            </div>

                            <div className="col-span-2 -my-3 flex h-full items-center justify-center bg-primary-50/40 py-3 text-center">
                              {renderComparisonValue(row.growth, true)}
                            </div>

                            <div className="col-span-2 text-center">
                              {renderComparisonValue(row.business)}
                            </div>

                            <div className="col-span-2 text-center">
                              {renderComparisonValue(row.enterprise)}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
