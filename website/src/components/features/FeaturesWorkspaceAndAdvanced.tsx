"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  KeyRound,
  Laptop,
  Search,
  Server,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ActivityFillIcon,
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  DashboardFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type AdminModuleId =
  | "users"
  | "domains"
  | "roles"
  | "groups"
  | "billing"
  | "delivery"
  | "security"
  | "api";

interface AdminModuleConfig {
  id: AdminModuleId;
  label: string;
  navShort: string;
  headline: string;
  badge: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  kpis: [
    { label: string; value: string; note: string },
    { label: string; value: string; note: string },
    { label: string; value: string; note: string },
  ];
  rows: [
    { col1: string; col2: string; status: string; tone: string },
    { col1: string; col2: string; status: string; tone: string },
    { col1: string; col2: string; status: string; tone: string },
  ];
}

const ADMIN_MODULES: AdminModuleConfig[] = [
  {
    id: "users",
    label: "Users & Mailboxes",
    navShort: "Users & Mailboxes",
    headline: "Provision mailboxes, assign mixed plans & manage departures",
    badge: "24 Active · 2 Preserved ($0)",
    icon: UsersFillIcon,
    kpis: [
      { label: "Assigned Seats", value: "24", note: "Mixed $2 / $5 / $15" },
      { label: "Spare Seats", value: "3", note: "Ready to assign" },
      { label: "Preserved Mail", value: "2", note: "$0 unassigned archive" },
    ],
    rows: [
      {
        col1: "Elena Rostova",
        col2: "elena@kestrelsupply.com · 28.4 / 50 GB",
        status: "Business ($15)",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "Maya Lin",
        col2: "maya@kestrelsupply.com · 6.2 / 15 GB",
        status: "Growth ($5)",
        tone: "bg-indigo-100 text-indigo-700",
      },
      {
        col1: "Samira Khan",
        col2: "samira@kestrelsupply.com · Server Closed",
        status: "Preserved ($0)",
        tone: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
  {
    id: "domains",
    label: "Domains & DNS",
    navShort: "Domains & DNS",
    headline: "Multi-domain routing, guided SPF/DKIM/DMARC & branded HTTPS URL",
    badge: "3 Domains Verified",
    icon: GlobeFillIcon,
    kpis: [
      { label: "Primary Domain", value: "Active", note: "kestrelsupply.com" },
      { label: "Authentication", value: "100%", note: "SPF · DKIM · DMARC" },
      { label: "Branded Sign-In", value: "TLS 1.3", note: "Custom HTTPS URL" },
    ],
    rows: [
      {
        col1: "kestrelsupply.com",
        col2: "MX + SPF + 2048-bit DKIM + DMARC",
        status: "Verified",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "kestrelprint.co",
        col2: "Secondary Brand Domain & Aliases",
        status: "Verified",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "webmail.kestrelsupply.com",
        col2: "Custom Company Logo & Sign-In Hostname",
        status: "HTTPS Active",
        tone: "bg-primary-1000 text-white",
      },
    ],
  },
  {
    id: "roles",
    label: "Team & Roles",
    navShort: "Team & Roles",
    headline: "Role-scoped administration decoupled from paid mailbox seats",
    badge: "4 Scoped Admins",
    icon: BriefcaseFillIcon,
    kpis: [
      { label: "Workspace Owner", value: "1", note: "Governance authority" },
      { label: "Daily Managers", value: "1", note: "Users & Group Mail" },
      { label: "$0 Admin Roles", value: "2", note: "Support & Finance" },
    ],
    rows: [
      {
        col1: "Marcus Cole",
        col2: "Full Console + Mailbox Access Approvals",
        status: "Workspace Owner",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "Priya Nair",
        col2: "Delivery Timelines & Bounce Diagnostics Only",
        status: "Support ($0)",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "David Chen",
        col2: "Billing & Plan Quantities + PDF Invoices",
        status: "Billing ($0)",
        tone: "bg-indigo-100 text-indigo-700",
      },
    ],
  },
  {
    id: "groups",
    label: "Group Mail",
    navShort: "Group Mail",
    headline: "Configure shared customer addresses & granular From: permissions",
    badge: "6 Team Addresses",
    icon: MailFillIcon,
    kpis: [
      { label: "Active Groups", value: "6", note: "Growth & Business" },
      { label: "Shared Passwords", value: "0", note: "Personal MFA logins" },
      { label: "Leave Handover", value: "Instant", note: "Live roster toggle" },
    ],
    rows: [
      {
        col1: "sales@kestrelsupply.com",
        col2: "4 Recipients · 2 Authorised Repliers",
        status: "Active Roster",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "orders@kestrelsupply.com",
        col2: "3 Recipients · 3 Authorised Repliers",
        status: "Active Roster",
        tone: "bg-indigo-100 text-indigo-700",
      },
      {
        col1: "support@kestrelsupply.com",
        col2: "5 Recipients · 3 Authorised Repliers",
        status: "Active Roster",
        tone: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
  {
    id: "billing",
    label: "Billing & Plans",
    navShort: "Billing & Plans",
    headline: "'Buy, then assign' mixed seat plans on a single billing interval",
    badge: "Single Monthly / Yearly Bill",
    icon: LayersFillIcon,
    kpis: [
      { label: "Billing Cycle", value: "Yearly", note: "Save 16% active" },
      { label: "Mid-Cycle Adds", value: "Prorated", note: "Remainder of term" },
      { label: "Invoices", value: "PDF", note: "Downloadable anytime" },
    ],
    rows: [
      {
        col1: "4 × Business + 12 × Growth",
        col2: "50 GB & 15 GB Employee Mailboxes",
        status: "Active Pool",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "8 × Starter Seats",
        col2: "5 GB Everyday Company Mailboxes",
        status: "Active Pool",
        tone: "bg-indigo-100 text-indigo-700",
      },
      {
        col1: "Invoice #INV-2026-12",
        col2: "Unified Workspace Coverage Statement",
        status: "Paid",
        tone: "bg-emerald-100 text-emerald-800",
      },
    ],
  },
  {
    id: "delivery",
    label: "Delivery & Analytics",
    navShort: "Delivery & Analytics",
    headline: "7-day delivery trends & recipient-level SMTP event timelines",
    badge: "98.9% Delivered",
    icon: ActivityFillIcon,
    kpis: [
      { label: "7-Day Delivered", value: "1,248", note: "Avg 10.8s SMTP" },
      { label: "7-Day Bounced", value: "12", note: "550 metadata logged" },
      { label: "Inbox Privacy", value: "100%", note: "Zero content opened" },
    ],
    rows: [
      {
        col1: "clara@meridianretail.co",
        col2: "Created → Queued → Processing → Delivered",
        status: "SMTP 250 (11.2s)",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "rahim@northstarprint.com",
        col2: "Created → Queued → Processing → Delivered",
        status: "SMTP 250 (8.7s)",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "typo-buyer@clientco.com",
        col2: "Remote MX rejected unknown recipient",
        status: "SMTP 550 Bounce",
        tone: "bg-rose-100 text-rose-700",
      },
    ],
  },
  {
    id: "security",
    label: "Security & Audit Logs",
    navShort: "Security & Audit",
    headline: "Linked-hash tamper-evident audit trail & ≤ 4-hour mailbox grants",
    badge: "Hash-Chained Governance",
    icon: ShieldCheckFillIcon,
    kpis: [
      { label: "MFA Policy", value: "Enforced", note: "Authenticator TOTP" },
      { label: "Max Grant Window", value: "4 Hours", note: "Read-only · 1 box" },
      { label: "Audit Integrity", value: "Verified", note: "Linked SHA hashes" },
    ],
    rows: [
      {
        col1: "Hash #8e41a...c902",
        col2: "DNS DKIM key rotated by Marcus Cole",
        status: "Verified Chain",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "Hash #7b19d...a410",
        col2: "Seat resized (Starter → Business) for Elena",
        status: "Verified Chain",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "Mailbox Access",
        col2: "0 active grants · Dual-Gate required for staff",
        status: "Locked",
        tone: "bg-indigo-100 text-indigo-700",
      },
    ],
  },
  {
    id: "api",
    label: "API Keys & Webhooks",
    navShort: "API & Webhooks",
    headline: "Scoped transactional credentials, signed webhooks & templates",
    badge: "Business & Enterprise",
    icon: FileCheckFillIcon,
    kpis: [
      { label: "Scoped API Keys", value: "3", note: "Per-service rotation" },
      { label: "Webhook Endpoints", value: "2", note: "Real-time event push" },
      { label: "Email Templates", value: "8", note: "Versioned layouts" },
    ],
    rows: [
      {
        col1: "as_live_storefront_k91••••",
        col2: "Send-only scope · orders@kestrelsupply.com",
        status: "Active Key",
        tone: "bg-primary-1000 text-white",
      },
      {
        col1: "https://api.kestrelsupply.com/hooks",
        col2: "Events: delivered, bounced, deferred",
        status: "200 OK",
        tone: "bg-emerald-100 text-emerald-800",
      },
      {
        col1: "Template: order-confirmation-v4",
        col2: "Dedicated Sending IP eligible on Business+",
        status: "Published",
        tone: "bg-indigo-100 text-indigo-700",
      },
    ],
  },
];

export function FeaturesWorkspaceAndAdvanced() {
  const [activeAdminId, setActiveAdminId] = useState<AdminModuleId>("users");

  // Jump cleanly to Domains & DNS or API module if linked via #domains
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "domains") setActiveAdminId("domains");
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const currentModule =
    ADMIN_MODULES.find((m) => m.id === activeAdminId) ?? ADMIN_MODULES[0];

  return (
    <>
      {/* =====================================================================
          SECTION 05 — WORKSPACE ADMINISTRATION: 8-Module Console + 3 Benefits
         ===================================================================== */}
      <section
        id="domains"
        className="scroll-mt-24 border-y border-primary-100/80 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase shadow-2xs"
            >
              For Business Owners &amp; Administrators
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Everything behind your business email.{" "}
              <span className="text-primary-1000">Under control.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="140"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Click any administration module below to preview how Workspace
              organizes people, domains, billing, and delivery.
            </p>
          </div>

          {/* Large Interactive 8-Module Workspace Dashboard */}
          <div
            data-reveal="showcase"
            data-delay="170"
            className="airsend-window-shadow mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-primary-100 bg-white"
          >
            {/* Console Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-carbon-700">
                  <DashboardFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                  workspace.airsend.org · Kestrel Supply Ltd
                </span>
              </div>
              <span className="rounded-full bg-primary-50 px-3 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                Role-Scoped Admin Console
              </span>
            </div>

            <div className="grid grid-cols-12">
              {/* Left 8-Module Clickable Navigation */}
              <div className="col-span-12 border-b border-carbon-100 bg-[#FAFBFD] p-3.5 md:col-span-4 md:border-r md:border-b-0 lg:col-span-3">
                <div className="px-2 text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                  Workspace Modules (8)
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 md:grid-cols-1">
                  {ADMIN_MODULES.map((mod) => {
                    const Icon = mod.icon;
                    const active = mod.id === activeAdminId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveAdminId(mod.id)}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-bold transition-all ${
                          active
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-white" : "text-primary-1000"
                          }`}
                        />
                        <span className="truncate">{mod.navShort}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Active Module Workspace View */}
              <div
                key={currentModule.id}
                className="airsend-panel-enter col-span-12 flex flex-col justify-between p-5 sm:p-6 md:col-span-8 lg:col-span-9"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                        {currentModule.label}
                      </div>
                      <h3 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        {currentModule.headline}
                      </h3>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                      {currentModule.badge}
                    </span>
                  </div>

                  {/* 3 KPI Summary Tiles */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {currentModule.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5"
                      >
                        <div className="text-[11px] font-bold text-carbon-500">
                          {kpi.label}
                        </div>
                        <div className="mt-1 font-mono text-xl font-extrabold text-carbon-1000">
                          {kpi.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-semibold text-primary-1000">
                          {kpi.note}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 3 Clean Module Records */}
                  <div className="mt-4 space-y-2.5">
                    {currentModule.rows.map((row) => (
                      <div
                        key={row.col1}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]"
                      >
                        <div>
                          <span className="font-extrabold text-carbon-1000">
                            {row.col1}
                          </span>
                          <span className="ml-2.5 font-mono text-[11px] text-carbon-500">
                            {row.col2}
                          </span>
                        </div>
                        <span
                          className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-extrabold ${row.tone}`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-3.5 text-[13px]">
                  <span className="text-carbon-500">
                    Administrators only see modules permitted by their assigned
                    role.
                  </span>
                  <Link
                    href="/workspace"
                    className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
                  >
                    Open Full Workspace Tour
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Major Administration Benefits */}
          <div
            data-stagger="80"
            className="mx-auto mt-8 grid max-w-6xl gap-5 lg:grid-cols-3"
          >
            {[
              {
                title: "Manage Your People",
                desc: "Create mailboxes, assign employee plans, and manage responsibilities.",
                icon: UsersFillIcon,
              },
              {
                title: "Control Your Infrastructure",
                desc: "Manage domains, DNS, groups, permissions, and mailbox capacity.",
                icon: GlobeFillIcon,
              },
              {
                title: "Monitor Email Operations",
                desc: "Review delivery events, investigate bounces, and manage integrations.",
                icon: ActivityFillIcon,
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  data-reveal="card"
                  className="flex items-start gap-3.5 rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-carbon-1000">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-carbon-600">
                      {b.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — ADVANCED CAPABILITIES: 3-Column Compact Grouped Grid
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
          >
            Advanced Capabilities
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Security, infrastructure,{" "}
            <span className="text-primary-1000">and native apps built in.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="140"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Every technical safeguard and integration required to operate
            business email reliably at scale.
          </p>
        </div>

        <div
          data-stagger="85"
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {/* GROUP 1: Security & Privacy */}
          <div
            data-reveal="card"
            className="flex flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-6 shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                  <ShieldCheckFillIcon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                  All Plans
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                Security &amp; Privacy
              </h3>

              <ul className="mt-4 space-y-3 border-t border-carbon-100 pt-4 text-[13px]">
                {[
                  {
                    name: "Authenticator Requirements",
                    note: "Enforce TOTP MFA across workspace staff",
                  },
                  {
                    name: "Device & Session Management",
                    note: "Inspect and revoke active Webmail sessions",
                  },
                  {
                    name: "App Password Controls",
                    note: "Individually revocable IMAP/SMTP tokens",
                  },
                  {
                    name: "Attachment Scanning",
                    note: "Pipeline scan verdict & pre-storage encryption",
                  },
                  {
                    name: "Audited Mailbox Access",
                    note: "Read-only ≤ 4h grants with linked-hash logs",
                  },
                ].map((item) => (
                  <li key={item.name} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                    <div>
                      <div className="font-extrabold text-carbon-1000">
                        {item.name}
                      </div>
                      <div className="text-carbon-600">{item.note}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5">
              <Link
                href="/security"
                className="inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
              >
                Explore Security &amp; Governance
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* GROUP 2 (#delivery): Email Infrastructure */}
          <div
            id="delivery"
            data-reveal="card"
            className="scroll-mt-28 flex flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-6 shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                  <Server className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-700">
                  Transactional &amp; Standards
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                Email Infrastructure
              </h3>

              <ul className="mt-4 space-y-3 border-t border-carbon-100 pt-4 text-[13px]">
                {[
                  {
                    name: "Scoped API Keys",
                    note: "Programmatic mail credentials (Business+)",
                    icon: KeyRound,
                  },
                  {
                    name: "Event Webhooks",
                    note: "Live delivery & bounce HTTP push (Business+)",
                    icon: Webhook,
                  },
                  {
                    name: "Versioned Email Templates",
                    note: "Reusable system & customer message layouts",
                    icon: Check,
                  },
                  {
                    name: "Dedicated Sending IP",
                    note: "Isolated sending reputation on eligible plans",
                    icon: Check,
                  },
                  {
                    name: "IMAP/SMTP Compatibility",
                    note: "Standard TLS ports for Outlook, Apple Mail & Thunderbird",
                    icon: Check,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.name} className="flex items-start gap-2.5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                      <div>
                        <div className="font-extrabold text-carbon-1000">
                          {item.name}
                        </div>
                        <div className="text-carbon-600">{item.note}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5">
              <Link
                href="/workspace#delivery"
                className="inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
              >
                See SMTP Delivery Inspector
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* GROUP 3 (#ai): AI, Desktop & Partners */}
          <div
            id="ai"
            data-reveal="card"
            className="scroll-mt-28 flex flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-6 shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                  <SparklesFillIcon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                  Human-in-the-Loop
                </span>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                AI &amp; Desktop Experience
              </h3>

              <ul className="mt-4 space-y-3 border-t border-carbon-100 pt-4 text-[13px]">
                {[
                  {
                    name: "Opt-In AI Writing Assistant",
                    note: "Summarise, draft & rewrite with mandatory employee review",
                  },
                  {
                    name: "Supported Offline Mail",
                    note: "Encrypted native local database for offline search & queue",
                  },
                  {
                    name: "Desktop Email Experience",
                    note: "macOS, Windows & Linux builds + enrolled Remote Wipe",
                  },
                  {
                    name: "Remote-Image Blocking",
                    note: "Isolated HTML rendering prevents silent tracking pixels",
                  },
                  {
                    name: "Partner & Reseller Console",
                    note: "Approved IT partners provision client-owned workspaces",
                  },
                ].map((item) => (
                  <li key={item.name} className="flex items-start gap-2.5">
                    <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                    <div>
                      <div className="font-extrabold text-carbon-1000">
                        {item.name}
                      </div>
                      <div className="text-carbon-600">{item.note}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5">
              <Link
                href="/download"
                className="inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
              >
                Download AirSend Desktop &amp; Mobile
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — FINAL CTA: Webmail + Workspace Background Composition
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0055E6_0%,#0061FF_52%,#4F46E5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 6 Columns: Headline + Supporting Sentence + Dual CTAs */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Give your team more control over business email.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-primary-100">
                Explore a better way to manage your team&apos;s inboxes,
                domains, and email operations.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/25"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            {/* Right 6 Columns: Subtle Layered Webmail + Workspace UI Composition */}
            <div className="relative hidden lg:col-span-6 lg:block">
              <div className="ml-8 grid grid-cols-12 gap-3 -rotate-1">
                {/* Mini Webmail Card */}
                <div className="col-span-7 rounded-2xl border border-white/25 bg-white p-3.5 text-carbon-1000 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-carbon-100 pb-2">
                    <div className="flex items-center gap-1.5">
                      <InboxFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                      <span className="text-[11px] font-extrabold">
                        AirSend Webmail
                      </span>
                    </div>
                    <span className="rounded bg-primary-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-primary-1000">
                      sales@
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-carbon-100 bg-[#FAFBFD] px-2 py-1 text-[10px] text-carbon-500">
                    <Search className="h-3 w-3 text-primary-1000" />
                    <span>Search conversations...</span>
                  </div>
                  <div className="mt-2 rounded-xl bg-primary-50/70 p-2.5 text-[10px]">
                    <div className="font-extrabold text-carbon-1000">
                      Wholesale Enquiry · Meridian
                    </div>
                    <div className="mt-0.5 text-carbon-600">
                      Queued Outbox · Mon 08:30 AM
                    </div>
                  </div>
                </div>

                {/* Mini Dark Workspace Card */}
                <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#10131C] p-3.5 text-white shadow-2xl">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-primary-300">
                      <DashboardFillIcon className="h-3.5 w-3.5" />
                      <span>Workspace</span>
                    </div>
                    <div className="mt-2 space-y-1.5 font-mono text-[10px]">
                      <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-2 py-1">
                        <span>Seats</span>
                        <span className="text-emerald-400">Mixed</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-white/[0.06] px-2 py-1">
                        <span>DNS</span>
                        <span className="text-emerald-400">Verified</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-primary-200">
                    <CheckCircleFillIcon className="h-3 w-3 text-emerald-400" />
                    <span>98.9% Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
