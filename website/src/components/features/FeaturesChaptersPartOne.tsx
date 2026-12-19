"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Paperclip,
  Star,
  Bell,
  Filter,
  SlidersHorizontal,
  Send,
} from "lucide-react";
import {
  LayersFillIcon,
  UsersFillIcon,
  InboxFillIcon,
  ClockFillIcon,
  CheckCircleFillIcon,
  ShieldCheckFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

type SeatPlanId = "starter" | "growth" | "business";

const PLAN_SPECS: Record<
  SeatPlanId,
  { name: string; price: number; storage: string; ai: string; badgeClass: string }
> = {
  starter: {
    name: "Starter",
    price: 2,
    storage: "5 GB",
    ai: "5 req/min",
    badgeClass: "bg-carbon-100 text-carbon-900",
  },
  growth: {
    name: "Growth",
    price: 5,
    storage: "15 GB",
    ai: "20 req/min",
    badgeClass: "bg-primary-50 text-primary-1000",
  },
  business: {
    name: "Business",
    price: 15,
    storage: "50 GB",
    ai: "60 req/min",
    badgeClass: "bg-primary-1000 text-white",
  },
};

type GroupKey = "orders" | "sales" | "support";

const GROUP_CONFIGS: Record<
  GroupKey,
  {
    address: string;
    label: string;
    replyPreview: string;
    coverNote: string;
    members: {
      name: string;
      email: string;
      seat: string;
      receives: boolean;
      canReplyAsGroup: boolean;
      status: string;
    }[];
  }
> = {
  orders: {
    address: "orders@kestrelsupply.com",
    label: "Orders Desk",
    replyPreview: "Orders <orders@kestrelsupply.com>",
    coverNote: "2 authorised senders online · Instant leave handover",
    members: [
      {
        name: "Maya Lin",
        email: "maya@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "Active · MFA Verified",
      },
      {
        name: "Theo Patel",
        email: "theo@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "Covering Friday PM",
      },
      {
        name: "Elena Rostova",
        email: "elena@kestrelsupply.com",
        seat: "Business Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "Custom packaging specs",
      },
      {
        name: "Hannah Brooks",
        email: "hannah@kestrelsupply.com",
        seat: "Starter Seat",
        receives: true,
        canReplyAsGroup: false,
        status: "Read-only visibility",
      },
    ],
  },
  sales: {
    address: "sales@kestrelsupply.com",
    label: "Wholesale Sales",
    replyPreview: "Kestrel Sales <sales@kestrelsupply.com>",
    coverNote: "Shared quoting thread · Buyer replies reach all 3 members",
    members: [
      {
        name: "Maya Lin",
        email: "maya@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "Lead quoting · MFA Verified",
      },
      {
        name: "Elena Rostova",
        email: "elena@kestrelsupply.com",
        seat: "Business Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "50 GB print proof quotes",
      },
      {
        name: "Marcus Cole",
        email: "marcus@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: false,
        status: "Owner · Contract review copy",
      },
    ],
  },
  support: {
    address: "support@kestrelsupply.com",
    label: "Customer Care",
    replyPreview: "Kestrel Support <support@kestrelsupply.com>",
    coverNote: "Shift coverage active · Delivery diagnostics separated",
    members: [
      {
        name: "Theo Patel",
        email: "theo@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "On shift · MFA Verified",
      },
      {
        name: "Maya Lin",
        email: "maya@kestrelsupply.com",
        seat: "Growth Seat",
        receives: true,
        canReplyAsGroup: true,
        status: "Backup escalation cover",
      },
      {
        name: "Dev Malik (Admin)",
        email: "dev@kestrelsupply.com",
        seat: "Support Role ($0)",
        receives: false,
        canReplyAsGroup: false,
        status: "SMTP Delivery Diagnostics only",
      },
    ],
  },
};

type InboxFilterId = "all" | "buyers" | "large" | "filtered";

const INBOX_THREADS = [
  {
    id: "t1",
    sender: "Riley Chen · Meridian Retail",
    subject: "PO #1842 — Revised carton count & pallet spec",
    tag: "Repeat Buyers",
    size: "2.4 MB PDF",
    count: 4,
    time: "10:32 AM",
    starred: true,
    categories: ["all", "buyers"] as InboxFilterId[],
  },
  {
    id: "t2",
    sender: "Harbour Print Studio",
    subject: "Autumn catalogue press proofs (CMYK 300dpi)",
    tag: "Print Proofs",
    size: "34.8 MB ZIP",
    count: 2,
    time: "9:48 AM",
    starred: true,
    categories: ["all", "large"] as InboxFilterId[],
  },
  {
    id: "t3",
    sender: "Nadia Al-Mansoor · Northgate Trade",
    subject: "Quarterly reorder schedule & vCard contact update",
    tag: "Repeat Buyers",
    size: "18 KB VCF",
    count: 6,
    time: "Yesterday",
    starred: false,
    categories: ["all", "buyers"] as InboxFilterId[],
  },
  {
    id: "t4",
    sender: "promo-blast@unverified-leads.biz",
    subject: "[Filtered] Cold bulk outreach — auto-routed by sender rule",
    tag: "Blocked Rule",
    size: "Remote images paused",
    count: 1,
    time: "Blocked",
    starred: false,
    categories: ["filtered"] as InboxFilterId[],
  },
];

export function FeaturesChaptersPartOne() {
  // Chapter 1 interactive seat mixer
  const [staffPlans, setStaffPlans] = useState<Record<string, SeatPlanId>>({
    maya: "growth",
    theo: "starter",
    elena: "business",
  });

  // Chapter 2 interactive group switcher
  const [selectedGroup, setSelectedGroup] = useState<GroupKey>("orders");

  // Chapter 3 interactive saved search filter
  const [inboxFilter, setInboxFilter] = useState<InboxFilterId>("all");

  // Chapter 4 interactive Outbox scheduler state
  const [outboxMode, setOutboxMode] = useState<"queued" | "editing" | "sent">(
    "queued"
  );
  const [draftText, setDraftText] = useState(
    "Good morning Nadia — attached is your Q1 wholesale price schedule with updated pallet tiers. Let us know if Thursday dispatch suits your warehouse."
  );

  const monthlyTotal =
    PLAN_SPECS[staffPlans.maya].price +
    PLAN_SPECS[staffPlans.theo].price +
    PLAN_SPECS[staffPlans.elena].price;

  const visibleThreads = INBOX_THREADS.filter((t) =>
    t.categories.includes(inboxFilter)
  );

  return (
    <>
      {/* CHAPTER 01: Packages by Employee & Decoupled Seats */}
      <section
        id="packages"
        className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div data-reveal="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
              Chapter 01 · Packages by Employee
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Size every mailbox{" "}
              <span className="text-primary-1000">to the employee&apos;s job</span>
              —on one invoice.
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
              In AirSend, a mailbox, its paid seat plan, and an employee&apos;s
              administrative role are three separate decisions. Upgrade one print
              designer to 50 GB without forcing office staff off $2 or $5 plans.
            </p>

            <div
              data-stagger="75"
              data-stagger-variant="up"
              className="mt-6 space-y-3"
            >
              {[
                {
                  title: "Mix Starter ($2), Growth ($5) & Business ($15)",
                  body: "Combine different storage quotas, attachment ceilings, and AI allowances inside one workspace billing interval.",
                },
                {
                  title: "Preserve ex-employee mail at $0 archive fee",
                  body: "Unassigning a departing colleague closes live mail access, preserves historical mail intact, and frees the paid seat for your next hire.",
                },
                {
                  title: "Free non-mailbox administrative roles",
                  body: "Give an accountant invoice access or a Support Engineer SMTP delivery diagnostics without buying an extra mailbox.",
                },
              ].map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-carbon-100 bg-white p-4 transition-colors hover:border-primary-200"
                >
                  <div className="flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                    <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                    {point.title}
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-1000 hover:underline"
              >
                Open full Mixed-Seat Budget Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Right Interactive UI: Users & Mailboxes Seat Mixer */}
          <div data-reveal="showcase" data-delay="100" className="lg:col-span-7">
            <div className="airsend-soft-shadow overflow-hidden rounded-3xl border border-primary-100 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                <div>
                  <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                    Workspace · Users &amp; Mailboxes
                  </div>
                  <div className="mt-0.5 text-base font-extrabold text-carbon-1000">
                    Click any employee&apos;s seat tier to resize live
                  </div>
                </div>
                <div className="rounded-2xl bg-primary-50 px-4 py-2 text-right">
                  <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                    Live Monthly Bill
                  </div>
                  <div className="font-mono text-xl font-extrabold text-primary-1000">
                    ${monthlyTotal}
                    <span className="text-[13px] font-semibold text-carbon-600">
                      /mo · 3 paid seats
                    </span>
                  </div>
                </div>
              </div>

              {/* Active Paid Employees */}
              <div className="mt-4 space-y-3">
                {[
                  {
                    key: "maya",
                    name: "Maya Lin",
                    role: "Customer Orders & Sales Lead",
                    email: "maya@kestrelsupply.com",
                  },
                  {
                    key: "theo",
                    name: "Theo Patel",
                    role: "Warehouse & Dispatch Coordinator",
                    email: "theo@kestrelsupply.com",
                  },
                  {
                    key: "elena",
                    name: "Elena Rostova",
                    role: "Packaging & Print Proof Designer",
                    email: "elena@kestrelsupply.com",
                  },
                ].map((person) => {
                  const activePlan = staffPlans[person.key];
                  const spec = PLAN_SPECS[activePlan];
                  return (
                    <div
                      key={person.key}
                      className="rounded-2xl border border-carbon-100 bg-carbon-50/35 p-4 transition-colors hover:border-primary-200"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-carbon-1000">
                              {person.name}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${spec.badgeClass}`}
                            >
                              {spec.name} · ${spec.price}/mo
                            </span>
                          </div>
                          <div className="mt-0.5 text-[13px] text-carbon-600">
                            {person.role} ·{" "}
                            <span className="font-mono text-[11px]">
                              {person.email}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Tier Pill Switcher */}
                        <div className="inline-flex rounded-xl border border-carbon-200/80 bg-white p-1">
                          {(["starter", "growth", "business"] as SeatPlanId[]).map(
                            (tier) => (
                              <button
                                key={tier}
                                type="button"
                                onClick={() =>
                                  setStaffPlans((prev) => ({
                                    ...prev,
                                    [person.key]: tier,
                                  }))
                                }
                                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                                  activePlan === tier
                                    ? "bg-primary-1000 text-white shadow-2xs"
                                    : "text-carbon-600 hover:text-carbon-1000"
                                }`}
                              >
                                ${PLAN_SPECS[tier].price}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-carbon-600">
                        <span>
                          Quota:{" "}
                          <strong className="text-carbon-900">
                            {spec.storage}
                          </strong>
                        </span>
                        <span>·</span>
                        <span>
                          AI Allowance:{" "}
                          <strong className="text-carbon-900">{spec.ai}</strong>
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Decoupled Zero-Fee Rows: Unassigned Archive + Non-Mailbox Role */}
                <div className="grid gap-3 pt-1 sm:grid-cols-2">
                  <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/45 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-extrabold text-carbon-1000">
                        samira@kestrelsupply.com
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        $0 / mo
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-carbon-600">
                      <strong>Unassigned Ex-Employee:</strong> Stored mail &amp;
                      address preserved; freed seat reassigned.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/45 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-extrabold text-carbon-1000">
                        Dev Malik · IT Support
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        $0 / mo
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-carbon-600">
                      <strong>Support Engineer Role:</strong> Traces SMTP bounces
                      without consuming a paid mailbox seat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 02: Group Mail & Team Coverage */}
      <section
        id="group-mail"
        className="scroll-mt-36 xl:scroll-mt-44 border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            {/* Left Interactive Group Mail Permission Matrix — Full-Height Stretched Card */}
            <div
              data-reveal="showcase"
              className="order-2 flex flex-col lg:order-1 lg:col-span-7"
            >
              <div className="airsend-soft-shadow flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-primary-100 bg-white p-5 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Workspace · Group Mail Roster
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-extrabold text-carbon-1000">
                        {GROUP_CONFIGS[selectedGroup].address}
                      </div>
                    </div>

                    {/* Group Switcher Tabs */}
                    <div className="inline-flex rounded-xl border border-carbon-200/80 bg-carbon-50 p-1">
                      {(["orders", "sales", "support"] as GroupKey[]).map(
                        (key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setSelectedGroup(key)}
                            className={`rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                              selectedGroup === key
                                ? "bg-primary-1000 text-white shadow-2xs"
                                : "text-carbon-700 hover:text-carbon-1000"
                            }`}
                          >
                            {key}@
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Roster Table */}
                  <div
                    key={selectedGroup}
                    className="airsend-panel-enter mt-4 space-y-2.5"
                  >
                    {GROUP_CONFIGS[selectedGroup].members.map((member) => (
                      <div
                        key={member.email}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/35 p-3.5"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-carbon-1000">
                              {member.name}
                            </span>
                            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-carbon-700 shadow-2xs">
                              {member.seat}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-carbon-600">
                            <span className="font-mono">{member.email}</span> ·{" "}
                            {member.status}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                          <span
                            className={`rounded-lg px-2.5 py-1 ${
                              member.receives
                                ? "bg-primary-50 text-primary-1000"
                                : "bg-carbon-100 text-carbon-500"
                            }`}
                          >
                            {member.receives ? "Receives Mail" : "No Inbox Copy"}
                          </span>
                          <span
                            className={`rounded-lg px-2.5 py-1 ${
                              member.canReplyAsGroup
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-carbon-100 text-carbon-600"
                            }`}
                          >
                            {member.canReplyAsGroup
                              ? "Can Reply From Group"
                              : "Personal Reply Only"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  {/* Live Outbound From: Header & Leave Coverage Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-carbon-50/55 px-4 py-3 text-[13px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-carbon-500">
                        Buyer sees From:
                      </span>
                      <span className="font-mono font-bold text-carbon-1000">
                        {GROUP_CONFIGS[selectedGroup].replyPreview}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-700">
                      {GROUP_CONFIGS[selectedGroup].coverNote}
                    </span>
                  </div>

                  {/* Absence & Zero Shared Password Proof Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-primary-50 px-4 py-3 text-[13px] font-semibold text-primary-1000">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheckFillIcon className="h-4 w-4 shrink-0" />
                      Zero shared passwords — every member uses personal login
                      &amp; Authenticator MFA
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                      Growth &amp; Business
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Narrative + Alias vs. Group vs. Contact Group Clarity */}
            <div
              data-reveal="right"
              data-delay="90"
              className="order-1 lg:order-2 lg:col-span-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
                Chapter 02 · Group Mail &amp; Team Cover
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                One public address for buyers.{" "}
                <span className="text-primary-1000">
                  Clear reply rules for staff.
                </span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                Publish <strong className="text-carbon-1000">orders@</strong>,{" "}
                <strong className="text-carbon-1000">sales@</strong>, or{" "}
                <strong className="text-carbon-1000">support@</strong> on invoices
                and storefronts. Administrators decide separately who receives
                copies and who is authorised to answer{" "}
                <em>From: Orders &lt;orders@...&gt;</em>. When someone takes leave,
                colleagues in the group already have the full thread.
              </p>

              {/* 3-Way Distinction Mini Cards (From Company Profile FAQ) */}
              <div className="mt-6 space-y-2.5">
                <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Three Distinct Addressing Tools — Never Confused
                </div>
                {[
                  {
                    badge: "Group Mail",
                    desc: "Shared team address delivering to multiple staff with granular From: reply permission.",
                  },
                  {
                    badge: "Personal Alias",
                    desc: "Extra address (e.g. m.lin@) routed privately to one individual employee mailbox.",
                  },
                  {
                    badge: "Contact Group",
                    desc: "Personal address-book list used to populate To, Cc, or Bcc in one click.",
                  },
                ].map((item) => (
                  <div
                    key={item.badge}
                    className="flex items-start gap-3 rounded-2xl border border-primary-100 bg-white p-3.5"
                  >
                    <span className="mt-0.5 shrink-0 rounded-lg bg-primary-50 px-2.5 py-1 text-[11px] font-extrabold text-primary-1000">
                      {item.badge}
                    </span>
                    <p className="text-[13px] leading-relaxed text-carbon-700">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 03: Fast Threaded Inbox, Filters & Saved Searches */}
      <section
        id="inbox"
        className="scroll-mt-36 xl:scroll-mt-44 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div data-reveal="left" className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <InboxFillIcon className="h-3.5 w-3.5 shrink-0" />
              Chapter 03 · Threaded Inbox &amp; Saved Searches
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Find any customer quote or proof{" "}
              <span className="text-primary-1000">in two keystrokes.</span>
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
              Built for high-volume correspondence—not promotional clutter. Keep
              multi-reply negotiations together in clean threads, turn frequent
              buyer queries into one-click{" "}
              <strong className="text-carbon-1000">Saved Searches</strong>, and
              preview scanned attachments safely inside an isolated frame.
            </p>

            <div data-stagger="70" className="mt-6 grid grid-cols-2 gap-3">
              {[
                {
                  title: "Saved Searches",
                  detail: "Pin queries for repeat buyers or open quotes.",
                },
                {
                  title: "Incoming Filters",
                  detail: "Auto-label, route, or block unwanted senders.",
                },
                {
                  title: "Bulk Triage",
                  detail: "Multi-select threads to label, archive, or star.",
                },
                {
                  title: "Safe Previews",
                  detail: "Sanitised HTML & remote tracking pixels paused.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5 transition-colors hover:border-primary-200 hover:bg-primary-50/40"
                >
                  <div className="text-[13px] font-extrabold text-carbon-1000">
                    {card.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-carbon-600">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Saved Search & Filter Window */}
          <div data-reveal="showcase" data-delay="100" className="lg:col-span-7">
            <div className="airsend-soft-shadow overflow-hidden rounded-3xl border border-carbon-100 bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                <div className="inline-flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                  <Filter className="h-4 w-4 text-primary-1000" />
                  Interactive Saved Searches &amp; Rules
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  <ShieldCheckFillIcon className="h-3 w-3 shrink-0" />
                  Attachment Pipeline Active
                </span>
              </div>

              {/* Filter Pill Selector */}
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Active Threads (3)" },
                  { id: "buyers", label: "Saved: Repeat Buyers (2)" },
                  { id: "large", label: "Has Attachment > 10 MB (1)" },
                  { id: "filtered", label: "Blocked Senders (1)" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInboxFilter(tab.id as InboxFilterId)}
                    className={`rounded-xl px-3 py-1.5 text-[13px] font-bold transition-all ${
                      inboxFilter === tab.id
                        ? "bg-primary-1000 text-white shadow-2xs"
                        : "border border-carbon-200/80 bg-carbon-50/60 text-carbon-700 hover:border-primary-200 hover:text-primary-1000"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Filtered Threads */}
              <div
                key={inboxFilter}
                className="airsend-panel-enter mt-4 space-y-2.5"
              >
                {visibleThreads.map((thread) => (
                  <div
                    key={thread.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-carbon-100 bg-white p-3.5 transition-all hover:border-primary-200 hover:bg-primary-50/25"
                  >
                    <div className="flex items-start gap-3">
                      <Star
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          thread.starred
                            ? "fill-amber-400 text-amber-400"
                            : "text-carbon-300"
                        }`}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[13px] font-extrabold text-carbon-1000">
                            {thread.sender}
                          </span>
                          <span className="rounded bg-carbon-100 px-1.5 py-0.5 font-mono text-[10px] font-bold text-carbon-700">
                            {thread.count} msgs
                          </span>
                          <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-1000">
                            {thread.tag}
                          </span>
                        </div>
                        <div className="mt-1 text-[13px] font-medium text-carbon-800">
                          {thread.subject}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 text-[11px]">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-carbon-200/70 bg-carbon-50 px-2 py-1 font-semibold text-carbon-700">
                        <Paperclip className="h-3 w-3 text-primary-1000" />
                        {thread.size}
                      </span>
                      <span className="font-semibold text-carbon-500">
                        {thread.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bulk Actions Footer Bar */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-carbon-50/80 px-3.5 py-2.5 text-[11px] font-semibold text-carbon-600">
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-primary-1000" />
                  Bulk Actions: Archive · Apply Label · Mark Read · Block Domain
                </span>
                <span className="font-mono text-carbon-500">
                  Included on all plans
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 04: Email Scheduler, Outbox & Writing Cover */}
      <section
        id="scheduler"
        className="scroll-mt-36 xl:scroll-mt-44 border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Multi-Widget Bento: Live Outbox Queue + Reminders + Cover */}
            <div
              data-reveal="left"
              className="order-2 space-y-4 lg:order-1 lg:col-span-7"
            >
              {/* Top Interactive Outbox Card */}
              <div className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                      <ClockFillIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        Outbox · Scheduled Delivery Queue
                      </div>
                      <div className="text-[11px] text-carbon-500">
                        Mon 8:30 AM (Europe/London local time)
                      </div>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                      outboxMode === "sent"
                        ? "bg-emerald-50 text-emerald-700"
                        : outboxMode === "editing"
                          ? "bg-amber-50 text-amber-800"
                          : "bg-primary-50 text-primary-1000"
                    }`}
                  >
                    {outboxMode === "sent"
                      ? "Dispatched Now · SMTP 250"
                      : outboxMode === "editing"
                        ? "Paused · Editing in Outbox"
                        : "Queued Before Delivery"}
                  </span>
                </div>

                <div className="mt-3.5 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                  <div className="flex items-center justify-between text-[11px] text-carbon-600">
                    <span>
                      To:{" "}
                      <strong className="text-carbon-900">
                        nadia@northgatetrade.co.uk
                      </strong>
                    </span>
                    <span className="font-mono">Q1 Wholesale Schedule</span>
                  </div>

                  {outboxMode === "editing" ? (
                    <textarea
                      rows={2}
                      value={draftText}
                      onChange={(e) => setDraftText(e.target.value)}
                      aria-label="Edit scheduled Outbox message"
                      className="mt-2 w-full rounded-xl border border-primary-300 bg-white p-2.5 text-[13px] leading-relaxed text-carbon-900 focus:outline-none"
                    />
                  ) : (
                    <p className="mt-2 text-[13px] leading-relaxed text-carbon-800">
                      {draftText}
                    </p>
                  )}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  {outboxMode !== "editing" ? (
                    <button
                      type="button"
                      onClick={() => setOutboxMode("editing")}
                      className="rounded-xl border border-carbon-200 bg-white px-3.5 py-2 text-[13px] font-bold text-carbon-900 transition-colors hover:border-primary-300 hover:text-primary-1000"
                    >
                      Edit in Outbox
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setOutboxMode("queued")}
                      className="rounded-xl bg-primary-1000 px-3.5 py-2 text-[13px] font-bold text-white"
                    >
                      Save &amp; Re-Queue
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOutboxMode("sent")}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-primary-50 px-3.5 py-2 text-[13px] font-bold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Immediately
                  </button>
                  {outboxMode !== "queued" && (
                    <button
                      type="button"
                      onClick={() => setOutboxMode("queued")}
                      className="ml-auto text-[13px] font-semibold text-carbon-500 hover:text-carbon-900"
                    >
                      Reset preview
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom 2 Bento Sub-Widgets */}
              <div data-stagger="85" className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-primary-100 bg-white p-4">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-extrabold text-amber-800">
                    <Bell className="h-3.5 w-3.5" />
                    Thread Follow-Up Reminder
                  </div>
                  <div className="mt-2.5 text-sm font-extrabold text-carbon-1000">
                    Linked straight back to the conversation
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    Set a separate reminder timestamp when sending—clicking the
                    alert reopens the exact customer thread so quotes never slip.
                  </p>
                </div>

                <div className="rounded-2xl border border-primary-100 bg-white p-4">
                  <div className="inline-flex items-center gap-1.5 rounded-lg bg-primary-50 px-2.5 py-1 text-[11px] font-extrabold text-primary-1000">
                    <MailFillIcon className="h-3.5 w-3.5" />
                    Snippets, Away &amp; Forwarding
                  </div>
                  <div className="mt-2.5 text-sm font-extrabold text-carbon-1000">
                    Standard answers &amp; verified cover
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                    Insert rich-text signatures &amp; reply snippets, schedule
                    out-of-office replies, and forward via rules exclusively to{" "}
                    <strong>verified addresses</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Narrative */}
            <div
              data-reveal="right"
              data-delay="90"
              className="order-1 lg:order-2 lg:col-span-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                <ClockFillIcon className="h-3.5 w-3.5 shrink-0" />
                Chapter 04 · Scheduler, Outbox &amp; Cover
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                Schedule in local time.{" "}
                <span className="text-primary-1000">
                  Revise freely before it leaves.
                </span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                Prepare quotes after hours and pick the exact morning send window
                in your buyer&apos;s timezone. Until delivery begins, every
                scheduled message lives in{" "}
                <strong className="text-carbon-1000">Outbox</strong>—where you can
                update pricing, attach a revised PDF, cancel, or dispatch
                immediately.
              </p>

              <ul className="mt-6 space-y-2.5 text-[13px] font-semibold text-carbon-800">
                {[
                  "Local-timezone picker prevents midnight customer pings",
                  "Edit body, recipients, or attachments in Outbox before dispatch",
                  "Independent follow-up reminders linked directly to the thread",
                  "Reusable snippets, HTML signatures & verified rule-based forwarding",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
