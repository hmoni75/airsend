"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, RotateCcw } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ActivityFillIcon,
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type PilotCheckId = "check1" | "check2" | "check3" | "check4" | "check5";

interface PilotCheckSpec {
  id: PilotCheckId;
  num: string;
  actorRole: string;
  surface: string;
  title: string;
  shortGoal: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  summary: string;
  testSteps: string[];
  artifactHeading: string;
  artifactBadge: string;
  artifactLines: { key: string; val: string; accent?: boolean }[];
  passCriterion: string;
}

const PILOT_CHECKS: PilotCheckSpec[] = [
  {
    id: "check1",
    num: "01",
    actorRole: "Employee · Authorised Group Member",
    surface: "AirSend Webmail (mail.airsend.org)",
    title: "Employee answers as shared group",
    shortGoal: "Verify external From: header & internal group distribution",
    icon: UsersFillIcon,
    summary:
      "Send a test inquiry from an outside email account to your shared orders@ or sales@ group address, then have an authorised employee reply as the group using their personal login.",
    testSteps: [
      "Send an external test message to orders@yourdomain.com",
      "Confirm designated group members receive the thread in their personal inbox without sharing a password",
      "Reply selecting From: Orders <orders@yourdomain.com> and inspect the external buyer inbox",
    ],
    artifactHeading: "External Buyer Receipt · Header Inspection",
    artifactBadge: "SPF · DKIM · DMARC PASS",
    artifactLines: [
      {
        key: "Visible From Header",
        val: "Orders <orders@kestrelsupply.com>",
        accent: true,
      },
      {
        key: "Authenticated Sign-In",
        val: "maya@kestrelsupply.com (Personal MFA · 0 shared passwords)",
      },
      {
        key: "Internal Group Sync",
        val: "Thread & reply visible to all 3 orders@ members for leave cover",
      },
    ],
    passCriterion:
      "External recipient sees From: Orders <orders@...> while internal staff retain individual accountability.",
  },
  {
    id: "check2",
    num: "02",
    actorRole: "Sales / Operations Colleague",
    surface: "Webmail · Contacts, Outbox & Reminders",
    title: "Team schedules, edits Outbox & sets reminder",
    shortGoal: "Test buyer contact note, queued Outbox edit & thread reminder",
    icon: ClockFillIcon,
    summary:
      "Save the external test sender in Contact Manager with an operational note, schedule a timed reply, revise the queued message inside Outbox before dispatch, and test the follow-up reminder link.",
    testSteps: [
      "Save buyer contact card with company role, tag & order note (e.g. 'Net-30 Friday review')",
      "Schedule a reply in local time, open Outbox, edit the queued body before dispatch, and re-queue",
      "Attach a follow-up reminder timestamp and verify clicking the alert reopens the exact thread",
    ],
    artifactHeading: "Webmail Outbox & Contact Context Verification",
    artifactBadge: "EDITABLE BEFORE DISPATCH",
    artifactLines: [
      {
        key: "Saved Contact Context",
        val: "Riley Chen · Tag: Wholesale · Note: Friday AM quote review",
      },
      {
        key: "Outbox Queue State",
        val: "Edited pricing in Outbox → Dispatched cleanly at scheduled window",
        accent: true,
      },
      {
        key: "Follow-Up Reminder",
        val: "Notification deep-links straight back to Thread #1842",
      },
    ],
    passCriterion:
      "Queued mail remains editable/cancellable in Outbox until delivery starts, and reminders link directly to the conversation.",
  },
  {
    id: "check3",
    num: "03",
    actorRole: "Workspace Owner or Billing Admin",
    surface: "Workspace Console · Billing & Plan",
    title: "Admin sizes mixed employee seat plans",
    shortGoal: "Compare Starter ($2), Growth ($5) & Business ($15) on one quote",
    icon: LayersFillIcon,
    summary:
      "Open Workspace → Billing & Plan and Users & Mailboxes to compare two different seat tiers side by side—verifying storage quotas, attachment ceilings, coverage dates, and renewal totals.",
    testSteps: [
      "Compare Starter (5 GB, $2/mo), Growth (15 GB + Group Mail, $5/mo) & Business (50 GB, $15/mo)",
      "Inspect seat count, single workspace billing interval, and prorated mid-cycle addition quote",
      "Verify how unassigning a mailbox preserves stored mail at $0 while freeing the paid seat",
    ],
    artifactHeading: "Workspace · Billing & Plan Mixed-Seat Preview",
    artifactBadge: "SINGLE BILLING INTERVAL",
    artifactLines: [
      {
        key: "Tier Mix Verified",
        val: "Starter ($2 · 5 GB) + Growth ($5 · 15 GB) + Business ($15 · 50 GB)",
        accent: true,
      },
      {
        key: "Non-Mailbox Admin Role",
        val: "Support Engineer & Billing Viewer added at $0 / month",
      },
      {
        key: "Seat Reassignment Test",
        val: "Unassigned mailbox retained stored history · Freed seat ready for reuse",
      },
    ],
    passCriterion:
      "Different employee workloads coexist on one clean invoice without paying archive fees or uniform suite rates.",
  },
  {
    id: "check4",
    num: "04",
    actorRole: "Support Engineer ($0 Non-Mailbox Role)",
    surface: "Workspace Console · Delivery",
    title: "Support traces SMTP 250 delivery",
    shortGoal: "Match 18s SMTP 250 timeline with external receipt—zero inbox peek",
    icon: ActivityFillIcon,
    summary:
      "Sign in with a Support Engineer role (no paid mailbox required), locate the external test recipient in Delivery, and match AirSend's SMTP 250 acceptance timestamp against actual external delivery.",
    testSteps: [
      "Search the external pilot recipient address inside Workspace → Delivery",
      "Inspect the step-by-step Created → Queued → Processing TLS → Delivered event trace",
      "Confirm the exact remote SMTP 250 timestamp without opening any employee's private mailbox",
    ],
    artifactHeading: "Workspace · Delivery Event Trace (#PILOT-04)",
    artifactBadge: "SMTP 250 · 3.4s ELAPSED",
    artifactLines: [
      {
        key: "Remote Server Verdict",
        val: "250 2.0.0 OK — Accepted by external receiving MX over TLS 1.3",
        accent: true,
      },
      {
        key: "Cryptographic Alignment",
        val: "2048-bit DKIM signed · SPF pass · DMARC aligned",
      },
      {
        key: "Employee Privacy Check",
        val: "Message body never opened · Support diagnosed via metadata alone",
      },
    ],
    passCriterion:
      "Support proves exact external server acceptance in seconds while private correspondence stays private.",
  },
  {
    id: "check5",
    num: "05",
    actorRole: "Workspace Owner",
    surface: "Workspace Console · Mailbox Access & Audit Log",
    title: "Owner audits & revokes 4-hour access grant",
    shortGoal: "Verify reason, ≤4h cap, linked-hash audit log & early revocation",
    icon: LockFillIcon,
    summary:
      "Run a live test of AirSend's Mailbox Access governance: submit or open a scoped read-only grant for one pilot mailbox, inspect the linked-hash audit trail, and revoke the grant early.",
    testSteps: [
      "Open a test Mailbox Access grant recording ticket ID, business reason, 1 requester & 1 mailbox",
      "Confirm read-only enforcement and automatic ≤ 4-hour countdown timer",
      "Click Revoke Early and verify the cryptographically hash-chained audit entry in Audit Log",
    ],
    artifactHeading: "Workspace · Linked-Hash Audit Trail Verification",
    artifactBadge: "REVOKED EARLY · HASH SEALED",
    artifactLines: [
      {
        key: "Grant Scope & Cap",
        val: "Read-only · 1 requester → 1 mailbox · Max 4h window enforced",
      },
      {
        key: "Early Revocation Test",
        val: "Session terminated immediately upon Owner click (after 4m 12s)",
        accent: true,
      },
      {
        key: "Tamper-Evident Hash",
        val: "prev: 0x8c20...55a1 → entry_hash: 0x9d4f...c81a ✓ Verified",
      },
    ],
    passCriterion:
      "Your organisation proves technically—not just on paper—who can approve, audit, and terminate console mailbox access.",
  },
];

export function MigrationPilotAndPortability() {
  const [activeCheckId, setActiveCheckId] = useState<PilotCheckId>("check1");
  const [completedIds, setCompletedIds] = useState<PilotCheckId[]>([
    "check1",
    "check2",
  ]);

  const activeCheck =
    PILOT_CHECKS.find((c) => c.id === activeCheckId) ?? PILOT_CHECKS[0];
  const activeIdx = PILOT_CHECKS.findIndex((c) => c.id === activeCheck.id);
  const isCurrentDone = completedIds.includes(activeCheck.id);

  const toggleCompleted = (id: PilotCheckId) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const progressPct = Math.round(
    (completedIds.length / PILOT_CHECKS.length) * 100
  );

  return (
    <>
      {/* SECTION 3 (#pilot): Interactive 5-Check Team Pilot Playbook & Live Scorecard */}
      <section
        id="pilot"
        className="scroll-mt-28 border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span
                data-reveal="up"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
              >
                <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                30-Minute Evaluation Playbook
              </span>
              <h2
                data-reveal="up"
                data-delay="85"
                className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
              >
                Judge AirSend with our{" "}
                <span className="text-primary-1000">5-Check Team Pilot</span>{" "}
                before moving everyone.
              </h2>
              <p
                data-reveal="up"
                data-delay="165"
                className="mt-3 text-base leading-relaxed text-carbon-700"
              >
                You do not need a full company cutover to test real operations.
                Run all five checks below using{" "}
                <strong className="text-carbon-1000">1 employee seat</strong>,{" "}
                <strong className="text-carbon-1000">
                  1 shared Group Mail address
                </strong>
                , and{" "}
                <strong className="text-carbon-1000">
                  1 external mailbox
                </strong>
                .
              </p>
            </div>

            {/* Live Pilot Scorecard Progress Pill */}
            <div
              data-reveal="right"
              className="airsend-soft-shadow w-full rounded-2xl border border-primary-100 bg-white p-4 sm:w-auto sm:min-w-[300px]"
            >
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="font-extrabold text-carbon-1000">
                  Pilot Readiness Scorecard
                </span>
                <span className="font-mono font-extrabold text-primary-1000">
                  {completedIds.length} / 5 Verified ({progressPct}%)
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-primary-50">
                <div
                  className="h-full rounded-full bg-primary-1000 transition-all duration-300 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] font-semibold text-carbon-500">
                <span>Click any check to inspect &amp; verify</span>
                {completedIds.length < PILOT_CHECKS.length ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCompletedIds(PILOT_CHECKS.map((c) => c.id))
                    }
                    className="font-bold text-primary-1000 hover:underline"
                  >
                    Mark all 5 verified
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCompletedIds(["check1", "check2"])}
                    className="inline-flex items-center gap-1 font-bold text-carbon-600 hover:text-primary-1000"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left Column: 5 Connected Pilot Checks Selector with Vertical Dotted Lines */}
            <div
              data-reveal="left"
              className="flex flex-col justify-between lg:col-span-5"
            >
              {PILOT_CHECKS.map((chk, idx, arr) => {
                const Icon = chk.icon;
                const isSelected = chk.id === activeCheck.id;
                const isDone = completedIds.includes(chk.id);
                return (
                  <React.Fragment key={chk.id}>
                    <div
                      className={`flex items-start justify-between gap-3 rounded-2xl border p-4 transition-all ${
                        isSelected
                          ? "border-primary-1000 bg-white shadow-[0_12px_30px_-10px_rgba(0,97,255,0.22)]"
                          : "border-primary-100 bg-white/80 hover:border-primary-300 hover:bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveCheckId(chk.id)}
                        className="flex flex-1 items-start gap-3.5 text-left"
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isSelected
                              ? "bg-primary-1000 text-white"
                              : isDone
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                              Check {chk.num}
                            </span>
                            {isDone && (
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                                Verified ✓
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                            {chk.title}
                          </div>
                          <div className="mt-0.5 text-[13px] text-carbon-600">
                            {chk.shortGoal}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompleted(chk.id)}
                        aria-label={`Toggle Check ${chk.num} verified`}
                        className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isDone
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-carbon-300 bg-white text-transparent hover:border-primary-1000"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {idx < arr.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="my-1 flex min-h-3.5 flex-1"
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

            {/* Right Column: Full-Height Active Pilot Check Execution & Proof Panel */}
            <div
              data-reveal="showcase"
              data-delay="100"
              className="flex flex-col lg:col-span-7"
            >
              <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-8">
                <div key={activeCheck.id} className="airsend-panel-enter">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                        Check {activeCheck.num} · {activeCheck.actorRole}
                      </div>
                      <h3 className="mt-1 text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                        {activeCheck.title}
                      </h3>
                    </div>
                    <span className="rounded-xl bg-primary-50 px-3 py-1.5 font-mono text-[11px] font-extrabold text-primary-1000">
                      {activeCheck.surface}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-carbon-700">
                    {activeCheck.summary}
                  </p>

                  {/* 3-Step Hands-On Action Sequence */}
                  <div className="mt-5 space-y-2.5">
                    <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      How to Run This Check (Under 6 Minutes)
                    </div>
                    {activeCheck.testSteps.map((step, i) => (
                      <div
                        key={step}
                        className="flex items-start gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/45 p-3.5 text-[13px] text-carbon-800"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-primary-1000 font-mono text-[11px] font-extrabold text-white">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed font-medium">
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Expected Console / Inbox Output Artifact */}
                  <div className="mt-5 rounded-2xl border border-primary-100 bg-primary-50/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary-100 pb-2.5">
                      <span className="text-[13px] font-extrabold text-carbon-1000">
                        {activeCheck.artifactHeading}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-800">
                        {activeCheck.artifactBadge}
                      </span>
                    </div>
                    <div className="mt-3 space-y-2 text-[13px]">
                      {activeCheck.artifactLines.map((line) => (
                        <div
                          key={line.key}
                          className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                        >
                          <span className="font-semibold text-carbon-600">
                            {line.key}:
                          </span>
                          <span
                            className={`font-mono text-[13px] ${
                              line.accent
                                ? "font-extrabold text-primary-1000"
                                : "font-medium text-carbon-900"
                            }`}
                          >
                            {line.val}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Pass Criterion + Interactive Step Advancement Footer */}
                <div className="mt-6 flex flex-col justify-between gap-3 border-t border-carbon-100 pt-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-2 text-[13px] font-semibold text-emerald-800">
                    <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{activeCheck.passCriterion}</span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCompleted(activeCheck.id)}
                      className={`rounded-xl px-4 py-2.5 text-[13px] font-extrabold transition-all ${
                        isCurrentDone
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "bg-primary-1000 text-white shadow-xs hover:bg-primary-900"
                      }`}
                    >
                      {isCurrentDone ? "✓ Verified" : "Mark Check Verified"}
                    </button>
                    {activeIdx < PILOT_CHECKS.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCheckId(PILOT_CHECKS[activeIdx + 1].id)
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-carbon-200 bg-white px-3.5 py-2.5 text-[13px] font-bold text-carbon-900 transition-colors hover:border-primary-300 hover:text-primary-1000"
                      >
                        Next
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: What Carries Over + Two-Way Exit Portability & Assisted Onboarding */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <GlobeFillIcon className="h-3.5 w-3.5 shrink-0" />
            Open Standards In &amp; Out
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Easy to bring your history in.{" "}
            <span className="text-primary-1000">
              Never locked in if you leave.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Every migration into AirSend uses documented internet standards—the
            exact same IMAP, CSV, and vCard formats available whenever you
            export or back up your workspace.
          </p>
        </div>

        {/* 6-Card Migration & Portability Grid */}
        <div
          data-stagger="80"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              icon: InboxFillIcon,
              tag: "IMAP TLS 993",
              title: "Historical Folders & Threads",
              body: "Copy existing Inbox, Sent, and project folders via any standard IMAP client while old and new accounts stay open side by side.",
            },
            {
              icon: ContactFillIcon,
              tag: "CSV & vCard (.vcf)",
              title: "Contacts, Roles & Buyer Notes",
              body: "Import address books via standard CSV or vCard, merge duplicate customer cards in one click, and export anytime.",
            },
            {
              icon: UsersFillIcon,
              tag: "0 Shared Passwords",
              title: "Shared Team Addresses",
              body: "Upgrade fragile shared-password inboxes (orders@, sales@, support@) into Group Mail with personal logins and granular From: reply control.",
            },
            {
              icon: MailFillIcon,
              tag: "Multi-Domain Ready",
              title: "Personal Aliases & Brand Domains",
              body: "Carry over extra employee aliases (such as m.lin@) and secondary company domains with guided SPF, DKIM, and DMARC checks.",
            },
            {
              icon: ShieldCheckFillIcon,
              tag: "Verified Targets",
              title: "Signatures, Filters & Forwarding",
              body: "Recreate rich HTML signatures, reply snippets, incoming label filters, and rule-based forwarding to verified destination addresses.",
            },
            {
              icon: LayersFillIcon,
              tag: "$0 Archive Cost",
              title: "Departed Staff Mail Archives",
              body: "Copy historical mail for former employees once, then unassign the paid seat—preserving stored correspondence at $0/month.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                    {card.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* #101010 Carbon Assisted Cutover & Partner Onboarding Split Card */}
        <div
          data-reveal="showcase"
          className="airsend-carbon-card mt-10 overflow-hidden rounded-[32px] p-6 text-white sm:p-10"
        >
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left: Direct Onboarding & Migration Scoping */}
            <div
              data-reveal="left"
              data-delay="90"
              className="flex flex-col justify-between lg:col-span-7"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-400 uppercase">
                  <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Guided Cutover Assistance
                </span>
                <h3 className="mt-4 text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                  Moving 15+ mailboxes or multiple domains?{" "}
                  <span className="text-primary-500">
                    Plan the switch with our team.
                  </span>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-carbon-300">
                  Send us five quick details about how your team works today and
                  we will map your mixed-seat budget, Group Mail rosters, and
                  zero-downtime DNS cutover window:
                </p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {[
                    "1. Total active employee mailboxes",
                    "2. Staff handling large 25–50 MB files",
                    "3. Shared addresses (orders@, sales@, support@)",
                    "4. Current email provider & target switch date",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/10 bg-white/6 px-3.5 py-2.5 text-[13px] font-semibold text-carbon-100"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-sm font-extrabold text-white transition-all hover:bg-primary-900"
                >
                  Request Migration Plan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${BRAND.emails.sales}`}
                  className="rounded-xl border border-white/20 bg-white/8 px-4 py-3 font-mono text-[13px] font-bold text-white transition-colors hover:bg-white/15"
                >
                  {BRAND.emails.sales}
                </a>
              </div>
            </div>

            {/* Right: Approved IT Partner / MSP Option */}
            <div
              data-reveal="right"
              data-delay="160"
              className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 p-6 backdrop-blur-md lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000/25 text-primary-400">
                    <BriefcaseFillIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-300">
                    CLIENT-OWNED WORKSPACE
                  </span>
                </div>
                <h4 className="mt-4 text-xl font-extrabold text-white">
                  Migrating with an IT Provider, MSP, or Web Agency?
                </h4>
                <p className="mt-2.5 text-[13px] leading-relaxed text-carbon-300">
                  Approved AirSend partners can provision your destination
                  workspace, configure SPF/DKIM/DMARC, coordinate IMAP copies,
                  and handle seat billing through the{" "}
                  <strong className="text-white">Partner Console</strong>—while
                  your organisation keeps its own isolated workspace and full{" "}
                  <strong className="text-white">Workspace Owner</strong>{" "}
                  authority.
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-400 hover:text-primary-300 hover:underline"
                >
                  Explore Direct vs. Partner Operating Models
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Separated Vibrant #0061FF Closing Conversion Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Zero-Bounce Switchover · MX Changed Last
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Start with 1 pilot seat today—switch your MX records only when your
            team signs off.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Verify DNS authentication, test shared Group Mail replies and Outbox
            scheduling with real external mail, and cut over your team on a calm
            afternoon schedule.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Pilot Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Estimate Mixed-Seat Bill
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Talk to Migration Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
