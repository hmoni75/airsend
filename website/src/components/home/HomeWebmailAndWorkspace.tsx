"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Building2,
  CalendarClock,
  Check,
  FileText,
  Search,
  Star,
  Tag,
} from "lucide-react";
import {
  ActivityFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type WebmailViewId = "inbox" | "schedule" | "contacts";
type WorkspacePillarId =
  | "users"
  | "domains"
  | "roles"
  | "groups"
  | "billing"
  | "delivery";

const WEBMAIL_VIEWS: {
  id: WebmailViewId;
  title: string;
  summary: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  {
    id: "inbox",
    title: "Smart Inbox",
    summary: "Organize, search and manage conversations.",
    icon: InboxFillIcon,
  },
  {
    id: "schedule",
    title: "Schedule & Follow Up",
    summary: "Schedule emails and create follow-up reminders.",
    icon: ClockFillIcon,
  },
  {
    id: "contacts",
    title: "Contacts & Communication",
    summary: "Keep customer information and conversations connected.",
    icon: ContactFillIcon,
  },
];

const WORKSPACE_PILLARS: {
  id: WorkspacePillarId;
  label: string;
  navLabel: string;
  stat: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  {
    id: "users",
    label: "Users & Mailboxes",
    navLabel: "Users",
    stat: "24 Active · 3 Plans",
    icon: UsersFillIcon,
  },
  {
    id: "domains",
    label: "Domains & DNS",
    navLabel: "Domains",
    stat: "3 Verified Domains",
    icon: GlobeFillIcon,
  },
  {
    id: "roles",
    label: "Team & Roles",
    navLabel: "Team & Roles",
    stat: "4 Scoped Admins",
    icon: ShieldCheckFillIcon,
  },
  {
    id: "groups",
    label: "Group Mail",
    navLabel: "Group Mail",
    stat: "6 Shared Addresses",
    icon: MailFillIcon,
  },
  {
    id: "billing",
    label: "Billing & Plans",
    navLabel: "Billing",
    stat: "1 Unified Invoice",
    icon: LayersFillIcon,
  },
  {
    id: "delivery",
    label: "Delivery & Analytics",
    navLabel: "Delivery",
    stat: "98.9% Delivered",
    icon: ActivityFillIcon,
  },
];

const DELIVERY_CHART_DATA = {
  "7d": {
    totalDelivered: "1,248",
    totalBounced: "12",
    bars: [
      { label: "Mon", deliveredPct: 62, bouncedPct: 24, delivered: 174, bounced: 2, latency: "11.2s", rate: "98.9%" },
      { label: "Tue", deliveredPct: 78, bouncedPct: 16, delivered: 212, bounced: 1, latency: "10.6s", rate: "99.5%" },
      { label: "Wed", deliveredPct: 70, bouncedPct: 36, delivered: 189, bounced: 3, latency: "12.1s", rate: "98.4%" },
      { label: "Thu", deliveredPct: 94, bouncedPct: 18, delivered: 248, bounced: 1, latency: "10.4s", rate: "99.6%" },
      { label: "Fri", deliveredPct: 86, bouncedPct: 26, delivered: 231, bounced: 2, latency: "11.0s", rate: "99.1%" },
      { label: "Sat", deliveredPct: 50, bouncedPct: 22, delivered: 110, bounced: 2, latency: "9.8s", rate: "98.2%" },
      { label: "Sun", deliveredPct: 42, bouncedPct: 14, delivered: 84, bounced: 1, latency: "9.5s", rate: "98.8%" },
    ],
  },
  "30d": {
    totalDelivered: "5,420",
    totalBounced: "38",
    bars: [
      { label: "W1", deliveredPct: 68, bouncedPct: 28, delivered: 710, bounced: 7, latency: "11.4s", rate: "99.0%" },
      { label: "W2", deliveredPct: 76, bouncedPct: 20, delivered: 804, bounced: 5, latency: "10.9s", rate: "99.4%" },
      { label: "W3", deliveredPct: 84, bouncedPct: 32, delivered: 892, bounced: 8, latency: "11.1s", rate: "99.1%" },
      { label: "W4", deliveredPct: 96, bouncedPct: 18, delivered: 1018, bounced: 4, latency: "10.2s", rate: "99.6%" },
      { label: "W5", deliveredPct: 80, bouncedPct: 24, delivered: 846, bounced: 6, latency: "10.7s", rate: "99.3%" },
      { label: "W6", deliveredPct: 64, bouncedPct: 20, delivered: 620, bounced: 5, latency: "10.5s", rate: "99.2%" },
      { label: "Now", deliveredPct: 56, bouncedPct: 14, delivered: 530, bounced: 3, latency: "9.9s", rate: "99.4%" },
    ],
  },
} as const;

const PILLAR_RECORDS: Record<
  WorkspacePillarId,
  { primary: string; secondary: string; meta: string; badge: string; tone: string }[]
> = {
  users: [
    {
      primary: "Elena Rostova",
      secondary: "elena@kestrelsupply.com",
      meta: "Design Lead",
      badge: "Business · 50 GB",
      tone: "bg-primary-1000 text-white",
    },
    {
      primary: "Maya Lin",
      secondary: "maya@kestrelsupply.com",
      meta: "Replies as sales@",
      badge: "Growth · 15 GB",
      tone: "bg-indigo-100 text-indigo-700",
    },
    {
      primary: "Theo Patel",
      secondary: "theo@kestrelsupply.com",
      meta: "Operations Desk",
      badge: "Starter · 5 GB",
      tone: "bg-emerald-100 text-emerald-800",
    },
  ],
  domains: [
    {
      primary: "kestrelsupply.com",
      secondary: "Primary MX · 2048-bit DKIM",
      meta: "SPF & DMARC",
      badge: "Verified",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      primary: "kestrelprint.co",
      secondary: "Secondary Brand Domain",
      meta: "Aliases Active",
      badge: "Verified",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      primary: "webmail.kestrelsupply.com",
      secondary: "Custom Sign-In Hostname",
      meta: "Auto TLS Cert",
      badge: "HTTPS Live",
      tone: "bg-primary-1000 text-white",
    },
  ],
  roles: [
    {
      primary: "Marcus Cole",
      secondary: "Workspace Owner",
      meta: "Full Governance & Grants",
      badge: "Owner",
      tone: "bg-primary-1000 text-white",
    },
    {
      primary: "Priya Nair",
      secondary: "Support Engineer",
      meta: "Delivery & Bounce Logs",
      badge: "$0 Admin Role",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      primary: "David Chen",
      secondary: "Finance & Billing",
      meta: "Plans & Invoices Only",
      badge: "$0 Admin Role",
      tone: "bg-indigo-100 text-indigo-700",
    },
  ],
  groups: [
    {
      primary: "Sales Team",
      secondary: "sales@kestrelsupply.com",
      meta: "4 Members · 2 Can Reply",
      badge: "Group Mail",
      tone: "bg-primary-1000 text-white",
    },
    {
      primary: "Order Desk",
      secondary: "orders@kestrelsupply.com",
      meta: "3 Members · 3 Can Reply",
      badge: "Group Mail",
      tone: "bg-indigo-100 text-indigo-700",
    },
    {
      primary: "Customer Care",
      secondary: "support@kestrelsupply.com",
      meta: "5 Members · Personal MFA",
      badge: "Group Mail",
      tone: "bg-emerald-100 text-emerald-800",
    },
  ],
  billing: [
    {
      primary: "4 × Business Seats",
      secondary: "50 GB + Large Attachments",
      meta: "$15 / seat / mo",
      badge: "$60 / mo",
      tone: "bg-primary-1000 text-white",
    },
    {
      primary: "12 × Growth + 8 × Starter",
      secondary: "Mixed 15 GB & 5 GB Mailboxes",
      meta: "Unified Renewal",
      badge: "$76 / mo",
      tone: "bg-indigo-100 text-indigo-700",
    },
    {
      primary: "2 × Unassigned Mailboxes",
      secondary: "Ex-Staff History Preserved",
      meta: "Seats Freed",
      badge: "$0 Archive",
      tone: "bg-emerald-100 text-emerald-800",
    },
  ],
  delivery: [
    {
      primary: "clara@meridianretail.co",
      secondary: "Quote #1842 via orders@",
      meta: "10.4s TLS",
      badge: "SMTP 250 OK",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      primary: "rahim@northstarprint.com",
      secondary: "Artwork Proof #A1042",
      meta: "8.9s TLS",
      badge: "SMTP 250 OK",
      tone: "bg-emerald-100 text-emerald-800",
    },
    {
      primary: "typo-buyer@clientco.com",
      secondary: "Metadata Trace · Inbox Unopened",
      meta: "Diagnostic",
      badge: "550 Bounced",
      tone: "bg-rose-100 text-rose-700",
    },
  ],
};

const PLAN_CYCLE = [
  { badge: "Starter · 5 GB", tone: "bg-emerald-100 text-emerald-800" },
  { badge: "Growth · 15 GB", tone: "bg-indigo-100 text-indigo-700" },
  { badge: "Business · 50 GB", tone: "bg-primary-1000 text-white" },
];

export function HomeWebmailAndWorkspace() {
  const [webmailView, setWebmailView] = useState<WebmailViewId>("inbox");
  const [activePillar, setActivePillar] =
    useState<WorkspacePillarId>("users");
  const [chartRange, setChartRange] = useState<"7d" | "30d">("7d");
  const [chartMetric, setChartMetric] = useState<"delivered" | "bounced">(
    "delivered"
  );
  const [selectedBarIdx, setSelectedBarIdx] = useState<number>(3);
  const [userPlanOverrides, setUserPlanOverrides] = useState<
    Record<number, number>
  >({ 0: 2, 1: 1, 2: 0 });

  const activeChart = DELIVERY_CHART_DATA[chartRange];
  const focusedBar =
    activeChart.bars[selectedBarIdx] ?? activeChart.bars[3];

  return (
    <>
      {/* =====================================================================
          SECTION 03 — WEBMAIL EXPERIENCE: Large Webmail UI + 3 Capabilities
         ===================================================================== */}
      <section className="border-y border-white/10 bg-[radial-gradient(48%_85%_at_26%_50%,rgba(0,97,255,0.24)_0%,rgba(0,97,255,0)_72%),linear-gradient(180deg,#121622_0%,#0E1015_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            {/* LEFT 7 COLUMNS: Large Interactive Webmail Showcase Window — Stretched to Exact Right Content Height */}
            <div
              data-reveal="showcase"
              className="order-2 flex flex-col lg:order-1 lg:col-span-7"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-white/15 bg-white shadow-[0_28px_80px_-16px_rgba(0,0,0,0.65)]">
                {/* Window Header */}
                <div className="flex items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <img
                      src="/brand/Logo_Dark.svg"
                      alt="AirSend Webmail"
                      className="ml-2 h-4 w-auto"
                    />
                  </div>

                  <div className="flex max-w-[260px] flex-1 items-center gap-2 rounded-xl border border-primary-100 bg-white px-3 py-1 text-[11px] text-carbon-500">
                    <Search className="h-3.5 w-3.5 text-primary-1000" />
                    <span className="truncate">
                      {webmailView === "inbox"
                        ? "from:meridian has:attachment"
                        : webmailView === "schedule"
                          ? "in:outbox scheduled"
                          : "contact:Meridian Retail"}
                    </span>
                  </div>

                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                    Webmail
                  </span>
                </div>

                {/* Window Body: Left Rail + Dynamic Main Visual Preview */}
                <div className="grid min-h-[360px] flex-1 grid-cols-12 lg:min-h-0">
                  {/* Compact Navigation Rail */}
                  <div className="col-span-3 border-r border-carbon-100 bg-[#FAFBFD] p-3 text-[11px] font-bold">
                    <div className="rounded-xl bg-primary-1000 px-3 py-2 text-center text-white">
                      + Compose
                    </div>
                    <div className="mt-3 space-y-1">
                      <button
                        type="button"
                        onClick={() => setWebmailView("inbox")}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                          webmailView === "inbox"
                            ? "bg-primary-50 text-primary-1000"
                            : "text-carbon-600 hover:bg-carbon-100/60"
                        }`}
                      >
                        <span>Inbox</span>
                        <span className="font-mono text-[10px]">14</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setWebmailView("schedule")}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                          webmailView === "schedule"
                            ? "bg-primary-50 text-primary-1000"
                            : "text-carbon-600 hover:bg-carbon-100/60"
                        }`}
                      >
                        <span>Outbox</span>
                        <span className="font-mono text-[10px]">2</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setWebmailView("contacts")}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors ${
                          webmailView === "contacts"
                            ? "bg-primary-50 text-primary-1000"
                            : "text-carbon-600 hover:bg-carbon-100/60"
                        }`}
                      >
                        <span>Contacts</span>
                        <span className="font-mono text-[10px]">128</span>
                      </button>
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-carbon-500">
                        <Star className="h-3 w-3 text-amber-500" />
                        <span>Starred</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-carbon-500">
                        <Tag className="h-3 w-3 text-indigo-500" />
                        <span>VIP Buyers</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Capability Showcase Surface */}
                  <div className="col-span-9 p-4 sm:p-5">
                    {webmailView === "inbox" && (
                      <div
                        key="inbox"
                        className="airsend-panel-enter grid h-full gap-4 sm:grid-cols-12"
                      >
                        {/* Filtered Thread List */}
                        <div className="space-y-2 sm:col-span-5">
                          <div className="flex items-center gap-1.5 text-[10px] font-extrabold">
                            <span className="rounded-md bg-primary-1000 px-2 py-0.5 text-white">
                              All
                            </span>
                            <span className="rounded-md bg-primary-50 px-2 py-0.5 text-primary-1000">
                              Attachments
                            </span>
                          </div>
                          {[
                            {
                              from: "Product Team",
                              subj: "Feature update — December",
                              time: "10:24 AM",
                              active: true,
                            },
                            {
                              from: "Design Desk",
                              subj: "Brand assets for packaging",
                              time: "9:15 AM",
                              active: false,
                            },
                            {
                              from: "Sales Enquiries",
                              subj: "Shared sales@ quote approved",
                              time: "Yesterday",
                              active: false,
                            },
                            {
                              from: "HR & Ops",
                              subj: "New starter mailbox ready",
                              time: "Aug 28",
                              active: false,
                            },
                          ].map((t) => (
                            <div
                              key={t.subj}
                              className={`rounded-xl border p-2.5 ${
                                t.active
                                  ? "border-primary-200 bg-primary-50/55"
                                  : "border-carbon-100 bg-white"
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-extrabold text-carbon-1000">
                                  {t.from}
                                </span>
                                <span className="font-mono text-[9px] text-carbon-400">
                                  {t.time}
                                </span>
                              </div>
                              <div className="mt-0.5 truncate text-[11px] text-carbon-600">
                                {t.subj}
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Thread Reading + Verified Attachment Card */}
                        <div className="flex flex-col justify-between rounded-2xl border border-carbon-100 bg-[#FAFBFD] p-3.5 sm:col-span-7">
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-extrabold text-indigo-700">
                                VIP Buyer
                              </span>
                              <span className="font-mono text-[10px] text-emerald-700">
                                Scan Verdict: Clean
                              </span>
                            </div>
                            <h3 className="mt-2 text-sm font-extrabold text-carbon-1000">
                              Feature update — December
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                              Hi Team — here is the updated release specification
                              and delivery schedule for review.
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between rounded-xl border border-primary-100 bg-white p-2.5">
                            <div className="flex items-center gap-2.5">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-1000">
                                <FileText className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-[11px] font-extrabold text-carbon-1000">
                                  Release-Notes.pdf
                                </div>
                                <div className="font-mono text-[10px] text-carbon-500">
                                  2.4 MB · Encrypted Store
                                </div>
                              </div>
                            </div>
                            <span className="rounded-lg bg-primary-50 px-2 py-1 text-[10px] font-extrabold text-primary-1000">
                              Preview
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {webmailView === "schedule" && (
                      <div
                        key="schedule"
                        className="airsend-panel-enter flex h-full flex-col justify-between space-y-3"
                      >
                        <div className="rounded-2xl border border-primary-200 bg-primary-50/45 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                              <CalendarClock className="h-4 w-4" />
                              Queued in Outbox · Local Time
                            </span>
                            <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200">
                              Mon, 09:00 AM
                            </span>
                          </div>
                          <div className="mt-2.5 text-sm font-extrabold text-carbon-1000">
                            Updated wholesale quote — Order #1842
                          </div>
                          <div className="mt-1 text-[13px] text-carbon-600">
                            From:{" "}
                            <span className="font-mono font-semibold text-carbon-900">
                              orders@kestrelsupply.com
                            </span>{" "}
                            → To: clara@meridianretail.co
                          </div>
                          <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="rounded-lg bg-primary-1000 px-3 py-1.5 text-[11px] font-extrabold text-white">
                              Edit Message
                            </span>
                            <span className="rounded-lg border border-carbon-200 bg-white px-3 py-1.5 text-[11px] font-bold text-carbon-800">
                              Send Immediately
                            </span>
                            <span className="rounded-lg border border-carbon-200 bg-white px-3 py-1.5 text-[11px] font-bold text-carbon-600">
                              Cancel
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 p-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                              <BellRing className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-[13px] font-extrabold text-carbon-1000">
                                Linked Thread Follow-Up Reminder
                              </div>
                              <div className="text-[11px] text-carbon-600">
                                Nudge team on Thursday 2:00 PM if buyer has not
                                replied
                              </div>
                            </div>
                          </div>
                          <span className="shrink-0 rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-extrabold text-amber-700 ring-1 ring-amber-200">
                            Armed
                          </span>
                        </div>
                      </div>
                    )}

                    {webmailView === "contacts" && (
                      <div
                        key="contacts"
                        className="airsend-panel-enter grid h-full gap-4 sm:grid-cols-12"
                      >
                        <div className="rounded-2xl border border-carbon-100 bg-[#FAFBFD] p-4 sm:col-span-6">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-1000 text-sm font-extrabold text-white">
                              CV
                            </span>
                            <div>
                              <div className="text-sm font-extrabold text-carbon-1000">
                                Clara Vance
                              </div>
                              <div className="text-[11px] font-semibold text-carbon-500">
                                Head of Purchasing · Meridian Retail
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10px] font-extrabold text-primary-1000">
                              Net-30 Account
                            </span>
                            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-700">
                              Wholesale Group
                            </span>
                          </div>
                          <div className="mt-3 rounded-xl border border-carbon-100 bg-white p-2.5 text-[11px] text-carbon-700">
                            <strong className="text-carbon-1000">
                              Team Note:
                            </strong>{" "}
                            Prefers Friday morning delivery schedules and PDF
                            packing slips.
                          </div>
                        </div>

                        <div className="flex flex-col justify-between rounded-2xl border border-primary-100 bg-white p-4 sm:col-span-6">
                          <div>
                            <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                              Connected Thread History
                            </div>
                            <div className="mt-2.5 space-y-2 text-[11px]">
                              <div className="rounded-xl bg-primary-50/60 p-2.5">
                                <div className="font-bold text-carbon-1000">
                                  Q1 Storefront Stock Order
                                </div>
                                <div className="text-carbon-500">
                                  Via sales@ · Replied by Maya Lin
                                </div>
                              </div>
                              <div className="rounded-xl bg-carbon-50 p-2.5">
                                <div className="font-bold text-carbon-1000">
                                  Invoice #1790 Settlement
                                </div>
                                <div className="text-carbon-500">
                                  Via orders@ · Delivered SMTP 250
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="mt-3 flex items-center justify-between border-t border-carbon-100 pt-2.5 font-mono text-[10px] font-bold text-carbon-500">
                            <span>CSV &amp; vCard Sync</span>
                            <span className="text-primary-1000">
                              1-Click Export
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 5 COLUMNS: Headline + 3 Selectable Visual Capabilities (Dark Surface) */}
            <div className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5">
              <div>
                <span
                  data-reveal="up"
                  className="inline-flex items-center gap-2 rounded-full border border-primary-700/45 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-extrabold text-primary-300"
                >
                  Webmail for Employees
                </span>

                <h2
                  data-reveal="up"
                  data-delay="80"
                  className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]"
                >
                  Everything you need to{" "}
                  <span className="text-primary-700">manage your inbox.</span>
                </h2>

                <p
                  data-reveal="up"
                  data-delay="140"
                  className="mt-3 text-base leading-relaxed text-carbon-300"
                >
                  Fast everyday email with built-in scheduling, reminders, and
                  customer context—available in Webmail, offline Desktop, or
                  IMAP.
                </p>
              </div>

              {/* Maximum 3 Primary Capabilities (All 3 Clearly Visible on Dark Canvas) */}
              <div
                data-stagger="75"
                className="mt-6 space-y-3"
              >
                {WEBMAIL_VIEWS.map((item) => {
                  const Icon = item.icon;
                  const active = webmailView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-reveal="up"
                      onClick={() => setWebmailView(item.id)}
                      aria-pressed={active}
                      className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200 ${
                        active
                          ? "border-primary-700 bg-[linear-gradient(135deg,rgba(0,97,255,0.26)_0%,rgba(255,255,255,0.07)_100%)] ring-2 ring-primary-700/25 shadow-[0_16px_36px_-10px_rgba(0,97,255,0.4)]"
                          : "border-white/15 bg-white/[0.05] hover:-translate-y-0.5 hover:border-primary-700/60 hover:bg-white/[0.09]"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          active
                            ? "bg-primary-1000 text-white shadow-sm"
                            : "bg-white/10 text-primary-400 ring-1 ring-white/15"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-base font-extrabold text-white">
                          {item.title}
                        </div>
                        <p
                          className={`mt-0.5 text-sm ${
                            active ? "text-primary-100" : "text-carbon-300"
                          }`}
                        >
                          {item.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — WORKSPACE ADMINISTRATION: Connected Infographic + Console
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT 5 COLUMNS: Headline + Connected Organization Hub Infographic (Vertically Centered) */}
          <div className="lg:col-span-5">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000"
            >
              Workspace for Admins &amp; Owners
            </span>

              <h2
                data-reveal="up"
                data-delay="80"
                className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
              >
                Your entire email operation.{" "}
                <span className="text-primary-1000">Under control.</span>
              </h2>

              <p
                data-reveal="up"
                data-delay="140"
                className="mt-3 text-base leading-relaxed text-carbon-700"
              >
                Manage employees, assign mailbox plans, control permissions, and
                monitor email operations from one centralized workspace.
              </p>

              {/* Organization -> 6 Connected Management Pillars Infographic */}
              <div
                data-reveal="up"
                data-delay="200"
                className="mt-6 rounded-3xl border border-primary-100 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_100%)] p-4"
              >
                {/* Top Organization Node */}
                <div className="mx-auto flex max-w-[240px] items-center justify-center gap-2.5 rounded-2xl border border-primary-200 bg-white px-4 py-2.5 shadow-2xs">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-1000 text-white">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-extrabold text-carbon-1000">
                      Your Organization
                    </div>
                    <div className="font-mono text-[10px] font-bold text-primary-1000">
                      Centralized Workspace
                    </div>
                  </div>
                </div>

                {/* SVG Hub Connector Branches */}
                <svg
                  viewBox="0 0 320 28"
                  className="mx-auto h-7 w-full max-w-[290px]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M160 0 V14 M76 14 H244 M76 14 V28 M244 14 V28"
                    stroke="#66A0FF"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                  <circle cx="160" cy="14" r="3.5" fill="#0061FF" />
                </svg>

                {/* 6 Connected Management Areas (2x3 Interactive Grid) */}
                <div className="grid grid-cols-2 gap-2.5">
                  {WORKSPACE_PILLARS.map((pillar) => {
                    const Icon = pillar.icon;
                    const active = activePillar === pillar.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setActivePillar(pillar.id)}
                        className={`flex items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all ${
                          active
                            ? "border-primary-1000 bg-primary-1000 text-white shadow-xs"
                            : "border-[#E7E7E7] bg-white text-carbon-900 hover:border-primary-300"
                        }`}
                      >
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-extrabold">
                            {pillar.label}
                          </div>
                          <div
                            className={`truncate font-mono text-[10px] font-semibold ${
                              active ? "text-primary-100" : "text-carbon-500"
                            }`}
                          >
                            {pillar.stat}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

            <div className="mt-3.5">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-1000 hover:underline"
              >
                Explore Workspace Administration
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT 7 COLUMNS: Full-Height Interactive Workspace Dashboard Interface */}
          <div
            data-reveal="showcase"
            data-delay="120"
            className="flex flex-col lg:col-span-7"
          >
            <div className="airsend-window-shadow flex min-h-[588px] flex-col overflow-hidden rounded-[28px] border border-primary-100 bg-white">
              {/* Console Top Chrome */}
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
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                  SPF · DKIM · DMARC Active
                </span>
              </div>

              <div className="grid flex-1 grid-cols-12">
                {/* Left Workspace Console Sidebar */}
                <div className="hidden border-r border-carbon-100 bg-[#FAFBFD] p-3.5 sm:col-span-3 sm:flex sm:flex-col sm:justify-between">
                  <div>
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                      Administration
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px] font-bold">
                      {WORKSPACE_PILLARS.map((nav) => {
                        const Icon = nav.icon;
                        const active = activePillar === nav.id;
                        return (
                          <button
                            key={nav.id}
                            type="button"
                            onClick={() => setActivePillar(nav.id)}
                            className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left transition-colors ${
                              active
                                ? "bg-primary-1000 text-white shadow-2xs"
                                : "text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{nav.navLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-primary-100 bg-white p-2.5 text-[10px]">
                    <div className="font-extrabold text-carbon-900">
                      Audit Trail Live
                    </div>
                    <div className="mt-0.5 font-mono text-emerald-700">
                      Hash-chained · 4h max
                    </div>
                  </div>
                </div>

                {/* Main Workspace Overview, Interactive Chart & Live Module Table */}
                <div className="col-span-12 flex flex-col justify-between p-4 sm:col-span-9 sm:p-5">
                  {/* Top 4 Interactive KPI Tiles */}
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        {
                          id: "users" as WorkspacePillarId,
                          label: "Mailboxes",
                          val: "24",
                          sub: "Mixed plans",
                          tone: "text-primary-1000 bg-primary-50",
                        },
                        {
                          id: "domains" as WorkspacePillarId,
                          label: "Domains",
                          val: "3",
                          sub: "DNS verified",
                          tone: "text-emerald-700 bg-emerald-50",
                        },
                        {
                          id: "groups" as WorkspacePillarId,
                          label: "Group Mail",
                          val: "6",
                          sub: "Shared teams",
                          tone: "text-indigo-700 bg-indigo-50",
                        },
                        {
                          id: "delivery" as WorkspacePillarId,
                          label: "Delivered",
                          val: "98.9%",
                          sub: chartRange === "7d" ? "Last 7 days" : "Last 30 days",
                          tone: "text-emerald-700 bg-emerald-50",
                        },
                      ] as const
                    ).map((kpi) => {
                      const active = activePillar === kpi.id;
                      return (
                        <button
                          key={kpi.label}
                          type="button"
                          onClick={() => setActivePillar(kpi.id)}
                          className={`rounded-2xl border bg-white p-3 text-left transition-all ${
                            active
                              ? "border-primary-1000 ring-2 ring-primary-1000/15"
                              : "border-[#E7E7E7] hover:border-primary-300"
                          }`}
                        >
                          <div className="text-[11px] font-bold text-carbon-500">
                            {kpi.label}
                          </div>
                          <div className="mt-1 font-mono text-xl font-extrabold text-carbon-1000">
                            {kpi.val}
                          </div>
                          <span
                            className={`mt-1 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-extrabold ${kpi.tone}`}
                          >
                            {kpi.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Interactive Email Delivery Chart */}
                  <div className="my-3.5 flex flex-1 flex-col justify-between rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-extrabold text-carbon-1000">
                            Email Delivery
                          </span>
                          <div className="inline-flex rounded-lg border border-[#E7E7E7] bg-white p-0.5 text-[10px] font-extrabold">
                            <button
                              type="button"
                              onClick={() => setChartRange("7d")}
                              className={`rounded-md px-2 py-0.5 transition-colors ${
                                chartRange === "7d"
                                  ? "bg-primary-1000 text-white"
                                  : "text-carbon-600 hover:text-primary-1000"
                              }`}
                            >
                              7D
                            </button>
                            <button
                              type="button"
                              onClick={() => setChartRange("30d")}
                              className={`rounded-md px-2 py-0.5 transition-colors ${
                                chartRange === "30d"
                                  ? "bg-primary-1000 text-white"
                                  : "text-carbon-600 hover:text-primary-1000"
                              }`}
                            >
                              30D
                            </button>
                          </div>
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-carbon-600">
                          <strong className="text-primary-1000">
                            {focusedBar.label}:
                          </strong>{" "}
                          {focusedBar.delivered} delivered ·{" "}
                          {focusedBar.bounced} bounced · {focusedBar.rate} (
                          {focusedBar.latency})
                        </div>
                      </div>

                      {/* Interactive Metric Filter Pills */}
                      <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                        <button
                          type="button"
                          onClick={() => setChartMetric("delivered")}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 transition-all ${
                            chartMetric === "delivered"
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 shadow-2xs"
                              : "border-[#E7E7E7] bg-white text-carbon-600 hover:border-emerald-200"
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                          {activeChart.totalDelivered} Delivered
                        </button>
                        <button
                          type="button"
                          onClick={() => setChartMetric("bounced")}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 transition-all ${
                            chartMetric === "bounced"
                              ? "border-rose-300 bg-rose-50 text-rose-700 shadow-2xs"
                              : "border-[#E7E7E7] bg-white text-carbon-600 hover:border-rose-200"
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-rose-500" />
                          {activeChart.totalBounced} Bounced
                        </button>
                      </div>
                    </div>

                    {/* Hoverable & Clickable 7-Column Bar Chart */}
                    <div className="mt-4 grid min-h-[124px] flex-1 grid-cols-7 items-end gap-2.5 px-1">
                      {activeChart.bars.map((bar, idx) => {
                        const isSelected = selectedBarIdx === idx;
                        const barHeight =
                          chartMetric === "delivered"
                            ? bar.deliveredPct
                            : bar.bouncedPct;
                        const barValue =
                          chartMetric === "delivered"
                            ? bar.delivered
                            : bar.bounced;

                        return (
                          <button
                            key={bar.label}
                            type="button"
                            onMouseEnter={() => setSelectedBarIdx(idx)}
                            onFocus={() => setSelectedBarIdx(idx)}
                            onClick={() => setSelectedBarIdx(idx)}
                            aria-label={`Inspect ${bar.label}: ${bar.delivered} delivered, ${bar.bounced} bounced`}
                            className="group flex h-full flex-col items-center justify-end gap-1.5 focus:outline-none"
                          >
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold transition-all ${
                                isSelected
                                  ? chartMetric === "bounced"
                                    ? "bg-rose-600 text-white shadow-2xs"
                                    : "bg-primary-1000 text-white shadow-2xs"
                                  : "text-carbon-400 opacity-75 group-hover:text-primary-1000 group-hover:opacity-100"
                              }`}
                            >
                              {barValue}
                            </span>

                            <div
                              className={`flex h-full w-full items-end rounded-xl p-1 transition-colors ${
                                isSelected
                                  ? chartMetric === "bounced"
                                    ? "bg-rose-100/80 ring-1 ring-rose-300"
                                    : "bg-primary-100/85 ring-1 ring-primary-300"
                                  : "bg-primary-50/80 group-hover:bg-primary-100/60"
                              }`}
                            >
                              <div
                                style={{ height: `${barHeight}%` }}
                                className={`w-full rounded-lg transition-all duration-300 ${
                                  chartMetric === "bounced"
                                    ? isSelected
                                      ? "bg-rose-600"
                                      : "bg-rose-400 group-hover:bg-rose-500"
                                    : isSelected
                                      ? "bg-[linear-gradient(180deg,#1A71FF_0%,#0050D6_100%)] shadow-xs"
                                      : "bg-[linear-gradient(180deg,#66A0FF_0%,#0061FF_100%)] opacity-85 group-hover:opacity-100"
                                }`}
                              />
                            </div>

                            <span
                              className={`font-mono text-[10px] font-extrabold transition-colors ${
                                isSelected
                                  ? "text-primary-1000"
                                  : "text-carbon-500 group-hover:text-carbon-900"
                              }`}
                            >
                              {bar.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic 3-Row Module Roster (Interactive Plan Cycling on Users) */}
                  <div
                    key={activePillar}
                    className="airsend-panel-enter space-y-2"
                  >
                    {PILLAR_RECORDS[activePillar].map((row, idx) => {
                      const isUsersTab = activePillar === "users";
                      const planIdx = userPlanOverrides[idx] ?? 0;
                      const displayedBadge = isUsersTab
                        ? PLAN_CYCLE[planIdx].badge
                        : row.badge;
                      const displayedTone = isUsersTab
                        ? PLAN_CYCLE[planIdx].tone
                        : row.tone;

                      return (
                        <div
                          key={row.primary}
                          className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2 text-[11px]"
                        >
                          <div className="min-w-0 truncate">
                            <span className="font-extrabold text-carbon-1000">
                              {row.primary}
                            </span>
                            <span className="ml-2 font-mono text-carbon-500">
                              {row.secondary}
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden items-center gap-1 text-carbon-600 sm:inline-flex">
                              <Check className="h-3 w-3 text-emerald-600" />
                              {row.meta}
                            </span>
                            {isUsersTab ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setUserPlanOverrides((prev) => ({
                                    ...prev,
                                    [idx]: ((prev[idx] ?? 0) + 1) % 3,
                                  }))
                                }
                                title="Click to switch employee mailbox plan"
                                className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold transition-transform hover:scale-105 ${displayedTone}`}
                              >
                                {displayedBadge} ↻
                              </button>
                            ) : (
                              <span
                                className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold ${displayedTone}`}
                              >
                                {displayedBadge}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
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
