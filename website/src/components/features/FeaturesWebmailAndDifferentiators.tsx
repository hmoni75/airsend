"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  CalendarClock,
  FileText,
  Search,
  Star,
  Tag,
} from "lucide-react";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

type WebmailClusterId = "manage" | "organize" | "schedule";
type GroupAddressKey = "sales" | "orders" | "support";
type EmployeePlanKey = "starter" | "growth" | "business";

const WEBMAIL_CLUSTERS: {
  id: WebmailClusterId;
  num: string;
  anchorId: string;
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  items: string[];
}[] = [
  {
    id: "manage",
    num: "01",
    anchorId: "inbox",
    title: "Manage Every Conversation",
    icon: InboxFillIcon,
    items: [
      "Inbox Management",
      "Advanced Search",
      "Labels & Filters",
      "Bulk Actions",
      "Attachments",
    ],
  },
  {
    id: "organize",
    num: "02",
    anchorId: "contacts",
    title: "Stay Organized",
    icon: ContactFillIcon,
    items: [
      "Contact Manager",
      "Signatures",
      "Reply Snippets",
      "Away Replies",
      "Follow-up Reminders",
    ],
  },
  {
    id: "schedule",
    num: "03",
    anchorId: "scheduler",
    title: "Send at the Right Time",
    icon: ClockFillIcon,
    items: [
      "Email Scheduler",
      "Local Time Scheduling",
      "Outbox Editing",
      "Scheduled Follow-ups",
    ],
  },
];

const GROUP_WORKFLOWS: Record<
  GroupAddressKey,
  {
    address: string;
    department: string;
    customerSubject: string;
    replier: string;
  }
> = {
  sales: {
    address: "sales@company.com",
    department: "Sales Team",
    customerSubject: "Pricing & custom domain setup for 24 staff",
    replier: "Maya Lin replies From: Sales <sales@company.com>",
  },
  orders: {
    address: "orders@company.com",
    department: "Order Desk",
    customerSubject: "Purchase order #1842 & Monday dispatch window",
    replier: "Theo Patel replies From: Orders <orders@company.com>",
  },
  support: {
    address: "support@company.com",
    department: "Customer Support",
    customerSubject: "Invoice copy & updated billing contact request",
    replier: "Elena Rostova replies From: Support <support@company.com>",
  },
};

const PLAN_METADATA: Record<
  EmployeePlanKey,
  {
    label: string;
    tierName: string;
    storage: string;
    attachmentNote: string;
    price: number;
    barPct: string;
    pillClass: string;
  }
> = {
  business: {
    label: "Higher Storage",
    tierName: "Business",
    storage: "50 GB",
    attachmentNote: "Large file attachments + API",
    price: 15,
    barPct: "w-full",
    pillClass: "bg-primary-1000 text-white",
  },
  growth: {
    label: "Standard Mailbox",
    tierName: "Growth",
    storage: "15 GB",
    attachmentNote: "Group Mail + Branded URL",
    price: 5,
    barPct: "w-3/5",
    pillClass: "bg-indigo-100 text-indigo-700",
  },
  starter: {
    label: "Basic Mailbox",
    tierName: "Starter",
    storage: "5 GB",
    attachmentNote: "Everyday office mail & IMAP",
    price: 2,
    barPct: "w-1/4",
    pillClass: "bg-emerald-100 text-emerald-800",
  },
};

export function FeaturesWebmailAndDifferentiators() {
  const [activeCluster, setActiveCluster] =
    useState<WebmailClusterId>("manage");

  useEffect(() => {
    const syncClusterHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "inbox") setActiveCluster("manage");
      else if (h === "contacts") setActiveCluster("organize");
      else if (h === "scheduler") setActiveCluster("schedule");
    };
    syncClusterHash();
    window.addEventListener("hashchange", syncClusterHash);
    return () => window.removeEventListener("hashchange", syncClusterHash);
  }, []);
  const [activeGroup, setActiveGroup] = useState<GroupAddressKey>("sales");
  const [rosterPerms, setRosterPerms] = useState([
    {
      initials: "ML",
      name: "Maya Lin",
      role: "Sales Lead",
      bg: "bg-primary-1000",
      receives: true,
      canReply: true,
    },
    {
      initials: "TP",
      name: "Theo Patel",
      role: "Order Coordinator",
      bg: "bg-indigo-600",
      receives: true,
      canReply: true,
    },
    {
      initials: "HB",
      name: "Hannah Brooks",
      role: "Operations Associate",
      bg: "bg-emerald-600",
      receives: true,
      canReply: false,
    },
  ]);

  const [employeePlans, setEmployeePlans] = useState<{
    manager: EmployeePlanKey;
    sales: EmployeePlanKey;
    support: EmployeePlanKey;
  }>({
    manager: "business",
    sales: "growth",
    support: "starter",
  });

  const toggleReplyPermission = (index: number) => {
    setRosterPerms((prev) =>
      prev.map((m, i) => (i === index ? { ...m, canReply: !m.canReply } : m))
    );
  };

  const currentGroup = GROUP_WORKFLOWS[activeGroup];
  const authorisedRepliersCount = rosterPerms.filter((m) => m.canReply).length;
  const totalSampleMonthly =
    PLAN_METADATA[employeePlans.manager].price +
    PLAN_METADATA[employeePlans.sales].price +
    PLAN_METADATA[employeePlans.support].price;

  return (
    <>
      {/* =====================================================================
          SECTION 03 — WEBMAIL EXPERIENCE (Dark Full-Bleed Band + 3 Clusters)
         ===================================================================== */}
      <section className="border-y border-white/10 bg-[radial-gradient(52%_80%_at_50%_38%,rgba(0,97,255,0.22)_0%,rgba(0,97,255,0)_72%),linear-gradient(180deg,#121622_0%,#0E1015_100%)] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-700/45 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-300 uppercase"
            >
              For Employees
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]"
            >
              Your team&apos;s daily email,{" "}
              <span className="text-primary-700">made easier.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="140"
              className="mt-3 text-base leading-relaxed text-carbon-300"
            >
              One fast Webmail interface connecting conversations, buyer
              context, and local-time scheduling.
            </p>
          </div>

          {/* Large Realistic Webmail Interface Centerpiece */}
          <div
            data-reveal="showcase"
            data-delay="160"
            className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-white/15 bg-white text-carbon-1000 shadow-[0_28px_80px_-16px_rgba(0,0,0,0.68)]"
          >
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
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

              <div className="flex max-w-sm flex-1 items-center gap-2 rounded-xl border border-primary-100 bg-white px-3.5 py-1.5 text-[11px] text-carbon-600">
                <Search className="h-3.5 w-3.5 text-primary-1000" />
                <span className="truncate font-mono">
                  {activeCluster === "manage"
                    ? "label:priority-orders has:attachment"
                    : activeCluster === "organize"
                      ? "contact:Clara Vance tag:Net-30"
                      : "in:outbox scheduled:local-time"}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl bg-primary-50 p-1 text-[11px] font-extrabold">
                {WEBMAIL_CLUSTERS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveCluster(c.id)}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      activeCluster === c.id
                        ? "bg-primary-1000 text-white"
                        : "text-carbon-700 hover:text-primary-1000"
                    }`}
                  >
                    {c.num} · {c.title.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* 4-Column Rich Webmail Canvas: Nav + Thread List + Reading/Schedule + Contact Drawer */}
            <div className="grid min-h-[340px] grid-cols-12">
              {/* Pane 1: Folders & Labels */}
              <div className="hidden border-r border-carbon-100 bg-[#FAFBFD] p-3.5 text-[11px] font-bold md:col-span-2 md:block">
                <div className="rounded-xl bg-primary-1000 py-2 text-center text-white">
                  + Compose
                </div>
                <div className="mt-3 space-y-1.5 text-carbon-600">
                  <div className="flex items-center justify-between rounded-lg bg-primary-50 px-2.5 py-1.5 text-primary-1000">
                    <span>Inbox</span>
                    <span className="font-mono text-[10px]">14</span>
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-1.5">
                    <span>Outbox</span>
                    <span className="font-mono text-[10px] text-primary-1000">
                      2
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5">
                    <Star className="h-3.5 w-3.5 text-amber-500" />
                    <span>Starred</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1.5">
                    <Tag className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Orders</span>
                  </div>
                </div>
              </div>

              {/* Pane 2: Inbox Conversations & Bulk Toolbar */}
              <div
                className={`col-span-12 border-b border-carbon-100 p-3.5 md:col-span-4 md:border-r md:border-b-0 ${
                  activeCluster === "manage" ? "bg-primary-50/35" : "bg-white"
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-extrabold">
                  <span className="text-carbon-900">
                    Conversations · Bulk Triage
                  </span>
                  <span className="rounded bg-primary-50 px-2 py-0.5 text-primary-1000">
                    Filter Active
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {[
                    {
                      sender: "Clara Vance",
                      subj: "Confirmed Q1 Packaging Quote #1842",
                      tag: "Priority",
                      time: "10:24 AM",
                      selected: true,
                    },
                    {
                      sender: "Northstar Print",
                      subj: "Die-line PDF proof approved",
                      tag: "Attachment",
                      time: "9:12 AM",
                      selected: false,
                    },
                    {
                      sender: "Wholesale Desk",
                      subj: "Regional distributor onboarding list",
                      tag: "sales@",
                      time: "Yesterday",
                      selected: false,
                    },
                  ].map((item) => (
                    <div
                      key={item.subj}
                      className={`rounded-xl border p-2.5 ${
                        item.selected
                          ? "border-primary-300 bg-white shadow-2xs"
                          : "border-[#E7E7E7] bg-white"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-extrabold text-carbon-1000">
                          {item.sender}
                        </span>
                        <span className="font-mono text-[9px] text-carbon-400">
                          {item.time}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-carbon-700">
                        {item.subj}
                      </div>
                      <span className="mt-1.5 inline-block rounded bg-indigo-50 px-1.5 py-0.5 text-[9px] font-extrabold text-indigo-700">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pane 3: Reading + Outbox Scheduler & Snippets */}
              <div
                className={`col-span-12 flex flex-col justify-between border-b border-carbon-100 p-4 md:col-span-4 md:border-r md:border-b-0 ${
                  activeCluster === "schedule" ? "bg-primary-50/35" : "bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                      Attachment Scan: Clean
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-amber-700">
                      <BellRing className="h-3 w-3" />
                      Follow-up Thu
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-extrabold text-carbon-1000">
                    Confirmed Q1 Packaging Quote #1842
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    Inserted snippet <span className="font-mono">/dispatch</span>{" "}
                    with company signature and queued for buyer&apos;s local
                    morning:
                  </p>
                  <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] p-2.5 text-[11px]">
                    <FileText className="h-4 w-4 shrink-0 text-primary-1000" />
                    <span className="truncate font-bold text-carbon-900">
                      Quote-1842-Approved.pdf (2.1 MB)
                    </span>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-primary-200 bg-primary-50/60 p-2.5">
                  <div className="flex items-center justify-between text-[10px] font-extrabold text-primary-1000">
                    <span className="inline-flex items-center gap-1">
                      <CalendarClock className="h-3.5 w-3.5" />
                      Outbox Scheduled · Mon 09:00 AM
                    </span>
                    <span className="underline">Edit / Cancel</span>
                  </div>
                </div>
              </div>

              {/* Pane 4: Connected Contact Manager Card */}
              <div
                className={`col-span-12 flex flex-col justify-between p-4 md:col-span-2 ${
                  activeCluster === "organize"
                    ? "bg-primary-50/40"
                    : "bg-[#FAFBFD]"
                }`}
              >
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                    Buyer Card
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-1000 text-[11px] font-extrabold text-white">
                      CV
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-extrabold text-carbon-1000">
                        Clara Vance
                      </div>
                      <div className="truncate text-[10px] text-carbon-500">
                        Meridian Retail
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 rounded-lg border border-[#E7E7E7] bg-white p-2 text-[10px] text-carbon-600">
                    <strong className="text-carbon-900">Note:</strong> Net-30
                    terms · VIP group
                  </div>
                </div>
                <div className="mt-3 font-mono text-[10px] font-bold text-primary-1000">
                  Signatures &amp; Away Ready
                </div>
              </div>
            </div>
          </div>

          {/* 3 Compact Feature Cluster Callout Cards */}
          <div
            data-stagger="80"
            className="mx-auto mt-8 grid max-w-6xl gap-5 lg:grid-cols-3"
          >
            {WEBMAIL_CLUSTERS.map((cluster) => {
              const Icon = cluster.icon;
              const active = activeCluster === cluster.id;
              return (
                <div
                  key={cluster.id}
                  id={cluster.anchorId}
                  data-reveal="card"
                  onClick={() => setActiveCluster(cluster.id)}
                  className={`cursor-pointer scroll-mt-28 rounded-2xl border p-5 transition-all duration-200 ${
                    active
                      ? "border-primary-700 bg-[linear-gradient(135deg,rgba(0,97,255,0.26)_0%,rgba(255,255,255,0.06)_100%)] ring-2 ring-primary-700/25"
                      : "border-white/15 bg-white/[0.05] hover:-translate-y-0.5 hover:border-primary-700/60 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[13px] font-extrabold text-primary-400">
                      {cluster.num}
                    </span>
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        active
                          ? "bg-primary-1000 text-white"
                          : "bg-white/10 text-primary-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold text-white">
                    {cluster.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cluster.items.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[13px] font-medium text-carbon-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — GROUP MAIL & FLEXIBLE MAILBOX PLANS (2 Differentiators)
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        {/* PART A (#group-mail): Interactive Group Mail Workflow */}
        <div
          id="group-mail"
          className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left 5 Columns: Headline + 4-Step Flow Diagram */}
          <div className="lg:col-span-5">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
            >
              Built for Business Teams
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              One business address.{" "}
              <span className="text-primary-1000">
                A team ready to respond.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="140"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Give buyers a single address while administrators control which
              colleagues receive enquiries and who can reply as the group.
            </p>

            {/* Vertical 4-Stage Group Mail Flow Infographic */}
            <div
              data-reveal="up"
              data-delay="190"
              className="mt-6 rounded-3xl border border-primary-100 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_100%)] p-4"
            >
              <div className="space-y-2 text-[13px]">
                <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white px-3.5 py-2.5">
                  <span className="font-extrabold text-carbon-1000">
                    1. Customer Enquiry
                  </span>
                  <span className="truncate font-mono text-[11px] text-carbon-500">
                    buyer@client.com
                  </span>
                </div>

                <div className="flex justify-center text-primary-1000">
                  <ArrowDown className="h-4 w-4" />
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-primary-1000 px-3.5 py-2.5 text-white shadow-xs">
                  <span className="inline-flex items-center gap-2 font-mono font-extrabold">
                    <MailFillIcon className="h-4 w-4" />
                    {currentGroup.address}
                  </span>
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-extrabold">
                    Shared Address
                  </span>
                </div>

                <div className="flex justify-center text-primary-1000">
                  <ArrowDown className="h-4 w-4" />
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white px-3.5 py-2.5">
                  <span className="font-extrabold text-carbon-1000">
                    3. Authorized Team Members
                  </span>
                  <span className="font-mono text-[11px] font-bold text-primary-1000">
                    3 Receive · {authorisedRepliersCount} Reply
                  </span>
                </div>

                <div className="flex justify-center text-primary-1000">
                  <ArrowDown className="h-4 w-4" />
                </div>

                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 font-bold text-emerald-900">
                  4. {currentGroup.replier}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Interactive Group Mail Roster & Reply Permissions UI */}
          <div
            data-reveal="showcase"
            data-delay="140"
            className="lg:col-span-7"
          >
            <div className="airsend-window-shadow overflow-hidden rounded-[28px] border border-primary-100 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                <div>
                  <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    Workspace · Group Mail Permissions
                  </div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-carbon-1000">
                    {currentGroup.address}
                  </div>
                </div>

                {/* Switchable Shared Address Tabs */}
                <div className="inline-flex rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] p-1 text-[13px] font-extrabold">
                  {(["sales", "orders", "support"] as GroupAddressKey[]).map(
                    (key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveGroup(key)}
                        className={`rounded-lg px-3 py-1.5 font-mono transition-all ${
                          activeGroup === key
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "text-carbon-700 hover:text-primary-1000"
                        }`}
                      >
                        {key}@
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50/50 px-4 py-2.5 text-[13px] text-carbon-700">
                <strong className="text-carbon-1000">Incoming enquiry:</strong>{" "}
                &ldquo;{currentGroup.customerSubject}&rdquo;
              </div>

              {/* Interactive Member Permission Rows */}
              <div className="mt-4 space-y-2.5">
                {rosterPerms.map((member, idx) => (
                  <div
                    key={member.name}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-extrabold text-white ${member.bg}`}
                      >
                        {member.initials}
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-carbon-1000">
                          {member.name}
                        </div>
                        <div className="text-[13px] text-carbon-500">
                          {member.role} · Personal MFA
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-xl bg-primary-50 px-3 py-1.5 text-[11px] font-extrabold text-primary-1000">
                        ✓ Receives Mail
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleReplyPermission(idx)}
                        className={`cursor-pointer rounded-xl px-3 py-1.5 text-[11px] font-extrabold transition-all ${
                          member.canReply
                            ? "bg-emerald-600 text-white shadow-2xs hover:bg-emerald-700"
                            : "border border-[#E7E7E7] bg-carbon-50 text-carbon-600 hover:border-primary-300"
                        }`}
                      >
                        {member.canReply
                          ? `✓ Replies as ${activeGroup}@`
                          : "Personal Reply Only"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-primary-50/70 px-4 py-3 text-[13px] font-bold text-primary-1000">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheckFillIcon className="h-4 w-4 shrink-0" />
                  Click any reply badge above to test live send-as permissions
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold">
                  Growth &amp; Business Plans
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* PART B (#packages): Flexible Mailbox Plans by Employee */}
        <div
          id="packages"
          className="mt-20 scroll-mt-28 grid items-center gap-10 border-t border-carbon-100 pt-16 lg:mt-24 lg:grid-cols-12 lg:gap-12 lg:pt-20"
        >
          {/* Left 7 Columns: Interactive Employee Mailbox Plan Allocator */}
          <div
            data-reveal="showcase"
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <div className="airsend-window-shadow rounded-[28px] border border-primary-100 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                <div>
                  <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    Workspace · Packages by Employee
                  </div>
                  <div className="mt-0.5 text-base font-extrabold text-carbon-1000">
                    Individual Mailbox Capacity &amp; Attachment Allocation
                  </div>
                </div>
                <span className="rounded-full bg-primary-1000 px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                  Sample 3-Role Mix: ${totalSampleMonthly}/mo
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {(
                  [
                    {
                      key: "manager" as const,
                      initials: "ER",
                      avatarBg: "bg-primary-1000",
                      roleTitle: "Manager / Design Lead",
                      person: "Elena Rostova",
                    },
                    {
                      key: "sales" as const,
                      initials: "ML",
                      avatarBg: "bg-indigo-600",
                      roleTitle: "Sales Representative",
                      person: "Maya Lin",
                    },
                    {
                      key: "support" as const,
                      initials: "TP",
                      avatarBg: "bg-emerald-600",
                      roleTitle: "Support & Office Staff",
                      person: "Theo Patel",
                    },
                  ] as const
                ).map((emp) => {
                  const selectedKey = employeePlans[emp.key];
                  const spec = PLAN_METADATA[selectedKey];
                  return (
                    <div
                      key={emp.key}
                      className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[13px] font-extrabold text-white ${emp.avatarBg}`}
                          >
                            {emp.initials}
                          </span>
                          <div>
                            <div className="text-sm font-extrabold text-carbon-1000">
                              {emp.roleTitle}
                            </div>
                            <div className="text-[13px] text-carbon-500">
                              {emp.person} · {spec.attachmentNote}
                            </div>
                          </div>
                        </div>

                        {/* Interactive Plan Size Selector */}
                        <div className="inline-flex rounded-xl border border-[#E7E7E7] bg-white p-1 text-[11px] font-extrabold">
                          {(
                            ["starter", "growth", "business"] as EmployeePlanKey[]
                          ).map((pKey) => (
                            <button
                              key={pKey}
                              type="button"
                              onClick={() =>
                                setEmployeePlans((prev) => ({
                                  ...prev,
                                  [emp.key]: pKey,
                                }))
                              }
                              className={`rounded-lg px-2.5 py-1 transition-colors ${
                                selectedKey === pKey
                                  ? "bg-primary-1000 text-white"
                                  : "text-carbon-600 hover:text-primary-1000"
                              }`}
                            >
                              {PLAN_METADATA[pKey].storage} ($
                              {PLAN_METADATA[pKey].price})
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Visual Storage Capacity Bar */}
                      <div className="mt-3 flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-primary-100/70">
                          <div
                            className={`h-full rounded-full bg-primary-1000 transition-all duration-300 ${spec.barPct}`}
                          />
                        </div>
                        <span
                          className={`rounded-lg px-2.5 py-0.5 font-mono text-[11px] font-extrabold ${spec.pillClass}`}
                        >
                          {spec.tierName} · {spec.storage}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Concise Differentiator Copy */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
            >
              <LayersFillIcon className="h-3.5 w-3.5" />
              Packages by Employee
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              The right mailbox plan{" "}
              <span className="text-primary-1000">for every employee.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="140"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Combine higher-capacity 50 GB mailboxes and standard 5 GB or 15 GB
              seats inside one organization—and resize any single seat as
              workloads change.
            </p>

            <ul
              data-reveal="up"
              data-delay="190"
              className="mt-5 space-y-2.5 text-sm font-medium text-carbon-800"
            >
              <li className="flex items-center gap-2.5">
                <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                <span>Starter (5 GB · $2), Growth (15 GB · $5) &amp; Business (50 GB · $15)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                <span>One workspace administration &amp; one unified renewal invoice</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                <span>Unassign departed staff to keep stored mail at $0 archive fee</span>
              </li>
            </ul>

            <div
              data-reveal="up"
              data-delay="230"
              className="mt-6"
            >
              <Link
                href="/pricing#calculator"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-1000 hover:underline"
              >
                Build Your Mixed-Seat Estimate
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
