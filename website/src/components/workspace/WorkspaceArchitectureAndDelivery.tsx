"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  UserPlus,
  HardDrive,
  PauseCircle,
  UserMinus,
  Link2,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  LayersFillIcon,
  ActivityFillIcon,
  ShieldCheckFillIcon,
  LockFillIcon,
  CheckCircleFillIcon,
  MailFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  BriefcaseFillIcon,
} from "@/components/icons/FillIcons";

type LifecycleScenarioId = "join" | "upgrade" | "absence" | "depart";

interface LifecycleScenario {
  id: LifecycleScenarioId;
  step: string;
  title: string;
  trigger: string;
  icon: React.ComponentType<{ className?: string }>;
  mailboxState: {
    address: string;
    status: string;
    note: string;
  };
  seatState: {
    tier: string;
    cost: string;
    note: string;
  };
  roleState: {
    groupPerm: string;
    adminRole: string;
    note: string;
  };
  outcomeBanner: string;
}

const LIFECYCLE_SCENARIOS: Record<LifecycleScenarioId, LifecycleScenario> = {
  join: {
    id: "join",
    step: "01",
    title: "New order handler joins the team",
    trigger: "Assign seat + group cover in 60 seconds",
    icon: UserPlus,
    mailboxState: {
      address: "theo@kestrelsupply.com",
      status: "Active · Authenticator MFA Enrolled",
      note: "Webmail & per-device IMAP app password ready",
    },
    seatState: {
      tier: "Growth Seat Assigned",
      cost: "$5 / month (15 GB quota)",
      note: "Pulled from prepaid Billing & Plan pool",
    },
    roleState: {
      groupPerm: "orders@ (Receives + Can Reply From Group)",
      adminRole: "Standard Employee (No Console Role)",
      note: "Answers customers as Orders using personal sign-in",
    },
    outcomeBanner:
      "Customer-ready immediately—zero shared inbox passwords distributed.",
  },
  upgrade: {
    id: "upgrade",
    step: "02",
    title: "Employee starts receiving 40 MB print proofs",
    trigger: "Resize one seat without touching colleagues",
    icon: HardDrive,
    mailboxState: {
      address: "elena@kestrelsupply.com",
      status: "Unchanged · Zero Mail Migration",
      note: "Same inbox, threads, contacts, and aliases stay intact",
    },
    seatState: {
      tier: "Moved: Growth ($5) → Business ($15)",
      cost: "50 GB Quota + Large Attachment Ceiling",
      note: "Office teammates remain on $2 Starter & $5 Growth seats",
    },
    roleState: {
      groupPerm: "sales@ & orders@ unchanged",
      adminRole: "Standard Employee (Unchanged)",
      note: "Seat tier change never disrupts group or admin permissions",
    },
    outcomeBanner:
      "Only 1 seat upgrades to $15/mo—saving hundreds per year vs. uniform suites.",
  },
  absence: {
    id: "absence",
    step: "03",
    title: "Temporary parental or medical leave",
    trigger: "Cover customer threads & pause sign-in safely",
    icon: PauseCircle,
    mailboxState: {
      address: "maya@kestrelsupply.com",
      status: "Temporarily Suspended (Sign-In Blocked)",
      note: "Scheduled away reply active; incoming mail still retained",
    },
    seatState: {
      tier: "Growth Seat Retained ($5/mo)",
      cost: "15 GB Quota Reserved During Leave",
      note: "Ready to reactivate in one click on return",
    },
    roleState: {
      groupPerm: "Colleagues in orders@ cover live replies",
      adminRole: "Office Manager Role Paused",
      note: "Teammates already have the group thread history in Webmail",
    },
    outcomeBanner:
      "Buyers emailing orders@ receive seamless replies with zero password handoffs.",
  },
  depart: {
    id: "depart",
    step: "04",
    title: "Permanent departure preserving stored mail",
    trigger: "Keep history at $0 archive fee & reuse the seat",
    icon: UserMinus,
    mailboxState: {
      address: "samira@kestrelsupply.com",
      status: "Unassigned · Stored History Preserved",
      note: "Active sessions & app passwords revoked; mail-server closed",
    },
    seatState: {
      tier: "Seat Freed Back to Workspace Pool",
      cost: "$0 / month Archive Cost",
      note: "Assign freed seat to next hire or release before renewal",
    },
    roleState: {
      groupPerm: "Removed from all Group Mail rosters",
      adminRole: "All Admin Permissions Cleared",
      note: "Historical threads remain auditable via 4-hr Owner grant if needed",
    },
    outcomeBanner:
      "Historical correspondence stays safe at $0/mo while your paid seat is reused.",
  },
};

type TraceCaseId = "delivered" | "deferred" | "bounced";

const TRACE_CASES: Record<
  TraceCaseId,
  {
    badge: string;
    badgeTone: string;
    recipient: string;
    subjectHint: string;
    elapsed: string;
    diagnosis: string;
    events: {
      stage: string;
      timestamp: string;
      smtp: string;
      highlight?: "ok" | "warn" | "err";
    }[];
  }
> = {
  delivered: {
    badge: "SMTP 250 · Accepted",
    badgeTone: "bg-emerald-50 text-emerald-700",
    recipient: "riley.chen@meridianretail.co.uk",
    subjectHint: "From: orders@kestrelsupply.com · Message ID <as_98412>",
    elapsed: "3.4s total",
    diagnosis:
      "Remote server mx1.meridianretail.co.uk accepted the message over TLS 1.3 with code 250. Share the exact timestamp so the buyer's IT team can release or whitelist it locally—without opening your employee's inbox.",
    events: [
      {
        stage: "01 · Created",
        timestamp: "14:12:04.102 UTC",
        smtp: "Authenticated submission from orders@kestrelsupply.com",
      },
      {
        stage: "02 · Queued",
        timestamp: "14:12:04.418 UTC",
        smtp: "2048-bit DKIM signature applied · SPF & DMARC aligned",
      },
      {
        stage: "03 · Processing",
        timestamp: "14:12:05.890 UTC",
        smtp: "TLS 1.3 handshake with mx1.meridianretail.co.uk",
      },
      {
        stage: "04 · Delivered",
        timestamp: "14:12:07.512 UTC",
        smtp: "SMTP 250 2.0.0 Ok: queued as 4X9kL209z · Receiving server accepted",
        highlight: "ok",
      },
    ],
  },
  deferred: {
    badge: "451 Retry → 250 OK",
    badgeTone: "bg-amber-50 text-amber-800",
    recipient: "ap@harbourfreight.co.uk",
    subjectHint: "From: accounts@kestrelsupply.com · Message ID <as_98439>",
    elapsed: "44.8s with auto-retry",
    diagnosis:
      "Recipient gateway greylisted the first attempt (SMTP 451) and accepted AirSend's automatic retry 41 seconds later—no duplicate resend needed from staff.",
    events: [
      {
        stage: "01 · Created & Queued",
        timestamp: "14:18:10.040 UTC",
        smtp: "DKIM signed · Outbound queue worker assigned",
      },
      {
        stage: "02 · First Attempt Deferred",
        timestamp: "14:18:12.300 UTC",
        smtp: "SMTP 451 4.7.1 Greylisting in action, please come back later",
        highlight: "warn",
      },
      {
        stage: "03 · Automatic Backoff Retry",
        timestamp: "14:18:53.910 UTC",
        smtp: "Reconnected over TLS 1.3 to mx.harbourfreight.co.uk",
      },
      {
        stage: "04 · Delivered",
        timestamp: "14:18:54.880 UTC",
        smtp: "SMTP 250 2.0.0 Message accepted for delivery",
        highlight: "ok",
      },
    ],
  },
  bounced: {
    badge: "SMTP 550 · Typo Caught",
    badgeTone: "bg-rose-50 text-rose-700",
    recipient: "r.chen@meridianretial.co.uk",
    subjectHint: "From: sales@kestrelsupply.com · Message ID <as_98451>",
    elapsed: "1.9s instant verdict",
    diagnosis:
      "Support immediately spots the misspelled recipient domain (meridianretial.co.uk) from the SMTP 550 response and notifies Sales to correct the contact card.",
    events: [
      {
        stage: "01 · Created & Queued",
        timestamp: "15:02:19.115 UTC",
        smtp: "Authenticated submission · DKIM signed",
      },
      {
        stage: "02 · Processing DNS / MX",
        timestamp: "15:02:20.040 UTC",
        smtp: "Target host lookup & recipient RCPT TO check",
      },
      {
        stage: "03 · Bounced (Permanent)",
        timestamp: "15:02:21.018 UTC",
        smtp: "SMTP 550 5.1.1 Recipient address rejected: domain or user unknown",
        highlight: "err",
      },
    ],
  },
};

export function WorkspaceArchitectureAndDelivery() {
  const [scenarioId, setScenarioId] = useState<LifecycleScenarioId>("join");
  const [traceId, setTraceId] = useState<TraceCaseId>("delivered");

  const scenario = LIFECYCLE_SCENARIOS[scenarioId];
  const trace = TRACE_CASES[traceId];

  return (
    <>
      {/* SECTION 2: "Three Separate Decisions" Interactive Staffing Lifecycle Simulator */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
            Core Architectural Advantage
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Mailbox, paid seat, and admin role are{" "}
            <span className="text-primary-1000">three separate decisions.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Most email platforms tie identity, storage billing, and admin power
            into one rigid user account. AirSend decouples all three—click any
            staffing event below to see how Workspace adapts cleanly.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left 4 Staffing Scenarios Selector with Vertical Dotted Connectors */}
          <div data-reveal="left" className="flex flex-col lg:col-span-5">
            {(
              Object.keys(LIFECYCLE_SCENARIOS) as LifecycleScenarioId[]
            ).map((key, idx, arr) => {
              const item = LIFECYCLE_SCENARIOS[key];
              const Icon = item.icon;
              const active = scenarioId === key;
              return (
                <React.Fragment key={key}>
                  <button
                    type="button"
                    onClick={() => setScenarioId(key)}
                    className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? "border-primary-1000 bg-primary-50/75 shadow-[0_10px_28px_-10px_rgba(0,97,255,0.25)]"
                        : "border-carbon-100 bg-white hover:border-primary-200 hover:bg-primary-50/30"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-[13px] font-extrabold transition-colors ${
                        active
                          ? "bg-primary-1000 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                        Scenario {item.step}
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[13px] text-carbon-600">
                        {item.trigger}
                      </div>
                    </div>
                  </button>

                  {idx < arr.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="my-1 flex min-h-6 flex-1"
                    >
                      <div
                        style={{
                          marginLeft: 36,
                          width: 2,
                          backgroundImage:
                            "repeating-linear-gradient(to bottom, #99C0FF 0px, #99C0FF 4px, transparent 4px, transparent 8px)",
                        }}
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Right Full-Height 3-Decision Architectural State Diagram */}
          <div
            data-reveal="showcase"
            data-delay="100"
            className="flex flex-col lg:col-span-7"
          >
            <div className="airsend-soft-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                  <div>
                    <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                      Decoupled Workspace State · Scenario {scenario.step}
                    </div>
                    <h3 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      {scenario.title}
                    </h3>
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000">
                    3 Independent Controls
                  </span>
                </div>

                {/* 3 Decoupled Architectural Pillars */}
                <div
                  key={scenarioId}
                  className="airsend-panel-enter mt-4 space-y-3"
                >
                  {/* Pillar 1: Mailbox Identity */}
                  <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 uppercase">
                        <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
                        Decision 1 · Mailbox &amp; Stored History
                      </span>
                      <span className="font-mono text-[13px] font-extrabold text-carbon-1000">
                        {scenario.mailboxState.address}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-carbon-900">
                      {scenario.mailboxState.status}
                    </div>
                    <p className="mt-0.5 text-[13px] text-carbon-600">
                      {scenario.mailboxState.note}
                    </p>
                  </div>

                  {/* Pillar 2: Paid Seat Tier */}
                  <div className="rounded-2xl border border-primary-100 bg-primary-50/45 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 uppercase">
                        <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
                        Decision 2 · Paid Seat Assignment
                      </span>
                      <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[13px] font-extrabold text-primary-1000 shadow-2xs">
                        {scenario.seatState.cost}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-carbon-900">
                      {scenario.seatState.tier}
                    </div>
                    <p className="mt-0.5 text-[13px] text-carbon-600">
                      {scenario.seatState.note}
                    </p>
                  </div>

                  {/* Pillar 3: Group & Administrative Role */}
                  <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 uppercase">
                        <DashboardFillIcon className="h-3.5 w-3.5 shrink-0" />
                        Decision 3 · Group &amp; Admin Permissions
                      </span>
                      <span className="text-[13px] font-bold text-carbon-700">
                        {scenario.roleState.adminRole}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-carbon-900">
                      {scenario.roleState.groupPerm}
                    </div>
                    <p className="mt-0.5 text-[13px] text-carbon-600">
                      {scenario.roleState.note}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-[13px] font-extrabold text-emerald-800">
                <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
                <span>{scenario.outcomeBanner}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 (#delivery): Zero-Guesswork 18-Second SMTP 250 Delivery Diagnostics */}
      <section
        id="delivery"
        className="scroll-mt-28 border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left Narrative + 3 Diagnostic Case Selectors */}
            <div
              data-reveal="left"
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                  <ActivityFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Zero-Peek Delivery Diagnostics
                </span>
                <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                  Answer &ldquo;Did our email arrive?&rdquo;{" "}
                  <span className="text-primary-1000">
                    in 18 seconds—without opening the inbox.
                  </span>
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                  Support staff no longer need employee passwords or vague
                  guesses. Workspace <em>Delivery</em> traces every outbound
                  recipient step by step down to the exact remote{" "}
                  <strong className="text-carbon-1000">SMTP response</strong>{" "}
                  while private message bodies remain unopened.
                </p>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Inspect 3 Real Support Investigations
                </div>
                {(
                  [
                    {
                      id: "delivered",
                      title: "1. Accepted by buyer server (SMTP 250)",
                      sub: "Prove exact delivery timestamp in 3.4 seconds",
                    },
                    {
                      id: "deferred",
                      title: "2. Greylisted & auto-retried (451 → 250)",
                      sub: "See automatic TLS retry succeed without manual resend",
                    },
                    {
                      id: "bounced",
                      title: "3. Misspelled buyer domain caught (SMTP 550)",
                      sub: "Spot address typo immediately without reading thread",
                    },
                  ] as const
                ).map((item) => {
                  const active = traceId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTraceId(item.id)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-primary-1000 bg-white shadow-sm"
                          : "border-primary-100 bg-white/70 hover:border-primary-300 hover:bg-white"
                      }`}
                    >
                      <div
                        className={`text-[13px] font-extrabold ${
                          active ? "text-primary-1000" : "text-carbon-1000"
                        }`}
                      >
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-carbon-600">
                        {item.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Full-Height Live SMTP Timeline Inspector */}
            <div
              data-reveal="showcase"
              data-delay="100"
              className="flex flex-col lg:col-span-7"
            >
              <div className="airsend-soft-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Workspace · Delivery Event Timeline
                      </div>
                      <div className="mt-0.5 font-mono text-sm font-extrabold text-carbon-1000">
                        {trace.recipient}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-carbon-500">
                        {trace.subjectHint}
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-block rounded-full px-3 py-1 font-mono text-[13px] font-extrabold ${trace.badgeTone}`}
                      >
                        {trace.badge}
                      </span>
                      <div className="mt-1 font-mono text-[11px] font-semibold text-carbon-500">
                        {trace.elapsed}
                      </div>
                    </div>
                  </div>

                  {/* Step-by-Step SMTP Events */}
                  <div
                    key={traceId}
                    className="airsend-panel-enter mt-4 space-y-2.5"
                  >
                    {trace.events.map((ev) => (
                      <div
                        key={ev.stage}
                        className={`rounded-2xl border p-3.5 text-[13px] ${
                          ev.highlight === "ok"
                            ? "border-emerald-200 bg-emerald-50/50"
                            : ev.highlight === "warn"
                              ? "border-amber-200 bg-amber-50/50"
                              : ev.highlight === "err"
                                ? "border-rose-200 bg-rose-50/50"
                                : "border-carbon-100 bg-carbon-50/40"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-extrabold text-carbon-1000">
                            {ev.stage}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-carbon-500">
                            {ev.timestamp}
                          </span>
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-carbon-800">
                          {ev.smtp}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-primary-100 bg-primary-50/65 p-4 text-[13px] leading-relaxed text-carbon-800">
                  <strong className="font-extrabold text-primary-1000">
                    Support Resolution (Private Mailbox Unopened):
                  </strong>{" "}
                  {trace.diagnosis}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 4-Hour Audited Governance & Linked-Hash Audit Log Contrast Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div
          data-reveal="showcase"
          className="airsend-carbon-card overflow-hidden rounded-[32px] p-6 text-white sm:p-10 lg:p-12"
        >
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            {/* Left: 3-Tier Mailbox Access Gate */}
            <div
              data-reveal="left"
              data-delay="90"
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-400 uppercase">
                  <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Audited Mailbox Access Rule
                </span>
                <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                  Admin power never means{" "}
                  <span className="text-primary-500">
                    unlogged inbox reading.
                  </span>
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-carbon-300 sm:text-base">
                  When legal recovery or staff departure genuinely requires
                  viewing a mailbox through Workspace, access runs through a
                  dedicated, read-only{" "}
                  <strong className="text-white">Mailbox Access</strong> grant
                  scoped to one requester and one mailbox for{" "}
                  <strong className="text-white">up to 4 hours</strong>.
                </p>

                <div className="mt-6 space-y-2.5 text-[13px]">
                  {[
                    {
                      who: "Workspace Owner",
                      rule: "Opens a read-only grant directly—records ticket, reason, requester & 4-hr max window.",
                    },
                    {
                      who: "Authorised Administrator",
                      rule: "Submits a single-mailbox request; the Workspace Owner must approve before access opens.",
                    },
                    {
                      who: "AirSend Staff or Approved Partner",
                      rule: "Dual-gate approval: an authorised AirSend reviewer approves first, then the Workspace Owner decides.",
                    },
                  ].map((g) => (
                    <div
                      key={g.who}
                      className="rounded-2xl border border-white/12 bg-white/6 p-3.5"
                    >
                      <div className="font-extrabold text-white">{g.who}</div>
                      <div className="mt-0.5 text-carbon-300">{g.rule}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/security"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-[13px] font-extrabold text-white transition-all hover:bg-primary-900 sm:text-sm"
                >
                  Inspect Full Security &amp; Privacy Architecture
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Tamper-Evident Linked-Hash Audit Chain Visual */}
            <div
              data-reveal="right"
              data-delay="160"
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 p-5 backdrop-blur-md sm:p-6 lg:col-span-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <div className="inline-flex items-center gap-2 text-[13px] font-extrabold text-white">
                    <Link2 className="h-4 w-4 text-primary-400" />
                    Linked-Hash Audit Chain
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    Tamper-Evident Integrity
                  </span>
                </div>

                <div className="mt-4 space-y-3 font-mono text-[11px]">
                  {[
                    {
                      seq: "Block #1042",
                      action: "mailbox_access.opened (read_only, max=4h)",
                      meta: "target: samira@kestrelsupply.com · ticket: #INC-204",
                      prev: "0x7e83...11d4",
                      curr: "0x4b12...e09f",
                    },
                    {
                      seq: "Block #1043",
                      action: "mailbox_access.thread_viewed (PO-1790)",
                      meta: "viewer: marcus@kestrelsupply.com · mode: read_only",
                      prev: "0x4b12...e09f",
                      curr: "0x8c20...55a1",
                    },
                    {
                      seq: "Block #1044",
                      action: "mailbox_access.revoked_early (after 38m)",
                      meta: "actor: marcus@kestrelsupply.com · grant_closed: true",
                      prev: "0x8c20...55a1",
                      curr: "0x9d4f...c81a",
                    },
                  ].map((blk) => (
                    <div
                      key={blk.seq}
                      className="rounded-xl border border-white/10 bg-black/40 p-3.5"
                    >
                      <div className="flex items-center justify-between text-[10px] text-primary-400">
                        <span className="font-bold">{blk.seq}</span>
                        <span>prev: {blk.prev}</span>
                      </div>
                      <div className="mt-1 font-bold text-white">
                        {blk.action}
                      </div>
                      <div className="mt-0.5 font-sans text-[11px] text-carbon-300">
                        {blk.meta}
                      </div>
                      <div className="mt-1.5 text-[10px] text-emerald-300">
                        entry_hash: {blk.curr} ✓
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[13px] text-carbon-200">
                Every administrative event hashes the previous entry—making any
                silent deletion or alteration cryptographically detectable.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5A: Multi-Domain, Partner Ownership & Support Companion Cards */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
        <div data-stagger="90" className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: GlobeFillIcon,
              title: "Multi-Domain & Guided DNS",
              body: "Connect primary and secondary brand domains, verify senders, and follow step-by-step SPF, DKIM, DMARC, and branded Webmail CNAME checks.",
              href: "/features#domains",
              linkText: "See Domain Controls",
            },
            {
              icon: BriefcaseFillIcon,
              title: "Client-Owned Partner Workspaces",
              body: "When an approved MSP or agency provisions AirSend via Partner Console, your organisation still retains its own isolated workspace and Owner authority.",
              href: "/partners",
              linkText: "Explore Partner Model",
            },
            {
              icon: ShieldCheckFillIcon,
              title: "Built-In Console Support Tickets",
              body: "Open and track support requests straight from Workspace or Webmail, or contact our team directly at support@airsend.org.",
              href: "/contact",
              linkText: "Contact Our Team",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                    {card.body}
                  </p>
                </div>
                <Link
                  href={card.href}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  {card.linkText}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5B: Vibrant #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Calm Administration · Zero Suite Bloat
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Set up your workspace, verify DNS, and test all 5 pilot checks this
            afternoon.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            Start with a single seat on your own domain, assign free support or
            billing roles, and invite the rest of your team once you&apos;ve
            verified every workflow.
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
            <a
              href={BRAND.portals.workspaceLogin}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Sign In to Workspace Console
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
