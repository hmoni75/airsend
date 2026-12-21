"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  RotateCcw,
  AlertCircle,
  Clock,
  CircleDot,
} from "lucide-react";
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
type ValidationState =
  | "completed"
  | "in_progress"
  | "pending"
  | "needs_attention";

interface PilotCheckSpec {
  id: PilotCheckId;
  num: string;
  title: string;
  oneLine: string;
  employeeName: string;
  employeeRole: string;
  mailboxTarget: string;
  surface: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  testResults: { label: string; value: string; highlight?: boolean }[];
  attentionNote: string;
  passSummary: string;
}

const PILOT_CHECKS: PilotCheckSpec[] = [
  {
    id: "check1",
    num: "01",
    title: "Employee answers as shared group",
    oneLine: "Verify external From: header & personal login accountability",
    employeeName: "Maya Lin",
    employeeRole: "Authorised Group Member",
    mailboxTarget: "orders@kestrelsupply.com",
    surface: "AirSend Webmail",
    icon: UsersFillIcon,
    testResults: [
      {
        label: "External Buyer Sees",
        value: "From: Orders <orders@kestrelsupply.com>",
        highlight: true,
      },
      {
        label: "Employee Sign-In",
        value: "maya@kestrelsupply.com · Personal MFA (0 shared passwords)",
      },
      {
        label: "Team Continuity",
        value: "Incoming enquiry & reply synced to all 3 orders@ members",
      },
    ],
    attentionNote:
      "Confirm authorised From: reply permission is enabled for Maya Lin in Group Mail.",
    passSummary:
      "External buyers see your shared business address while staff keep individual logins.",
  },
  {
    id: "check2",
    num: "02",
    title: "Team schedules, edits Outbox & sets reminder",
    oneLine: "Test buyer contact note, queued Outbox edit & follow-up link",
    employeeName: "Theo Patel",
    employeeRole: "Sales & Order Coordinator",
    mailboxTarget: "theo@kestrelsupply.com",
    surface: "Webmail · Contacts & Outbox",
    icon: ClockFillIcon,
    testResults: [
      {
        label: "Saved Contact Card",
        value: "Riley Chen · Tag: Wholesale · Note: Friday quote review",
      },
      {
        label: "Outbox Queue Edit",
        value: "Revised attachment inside Outbox prior to scheduled send",
        highlight: true,
      },
      {
        label: "Follow-Up Reminder",
        value: "Alert links directly back to Thread #1842",
      },
    ],
    attentionNote:
      "Verify recipient timezone preview before scheduling Monday morning dispatch.",
    passSummary:
      "Scheduled emails remain editable in Outbox and reminders reopen the exact thread.",
  },
  {
    id: "check3",
    num: "03",
    title: "Admin sizes mixed employee seat plans",
    oneLine: "Compare Starter ($2), Growth ($5) & Business ($15) in one pool",
    employeeName: "Marcus Cole",
    employeeRole: "Workspace Owner",
    mailboxTarget: "Billing & Plan · Users & Mailboxes",
    surface: "Workspace Console",
    icon: LayersFillIcon,
    testResults: [
      {
        label: "Mixed Seat Allocation",
        value: "Starter (5 GB · $2) + Growth (15 GB · $5) + Business (50 GB · $15)",
        highlight: true,
      },
      {
        label: "Non-Mailbox Roles",
        value: "Support Engineer & Finance Viewer assigned at $0/mo",
      },
      {
        label: "Seat Reassignment",
        value: "Unassigned mailbox keeps stored history at $0 archive cost",
      },
    ],
    attentionNote:
      "Review storage requirements for heavy print/CAD staff before finalizing Business seat count.",
    passSummary:
      "Different employee plans run on one unified workspace invoice with $0 archive retention.",
  },
  {
    id: "check4",
    num: "04",
    title: "Support traces SMTP 250 delivery",
    oneLine: "Match per-recipient SMTP 250 timeline without opening user mail",
    employeeName: "Dev Malik",
    employeeRole: "Support Engineer ($0 Non-Mailbox Role)",
    mailboxTarget: "clara@meridianretail.co (Outbound Trace)",
    surface: "Workspace · Delivery",
    icon: ActivityFillIcon,
    testResults: [
      {
        label: "Delivery Pipeline",
        value: "Created → Queued → Processing TLS 1.3 → Delivered (3.4s)",
        highlight: true,
      },
      {
        label: "Remote MX Response",
        value: "250 2.0.0 OK — Accepted by mx1.meridianretail.co",
      },
      {
        label: "Privacy Boundary",
        value: "Employee inbox unopened — diagnosed via delivery metadata",
      },
    ],
    attentionNote:
      "Run one external recipient delivery check after SPF and 2048-bit DKIM alignment passes.",
    passSummary:
      "Support verifies exact remote server acceptance while employee inboxes remain private.",
  },
  {
    id: "check5",
    num: "05",
    title: "Owner audits & revokes 4-hour access grant",
    oneLine: "Verify written reason, ≤4h read-only cap & linked-hash audit log",
    employeeName: "Marcus Cole",
    employeeRole: "Workspace Owner · Governance Check",
    mailboxTarget: "Grant #GA-409 → samira@kestrelsupply.com",
    surface: "Workspace · Mailbox Access",
    icon: LockFillIcon,
    testResults: [
      {
        label: "Scoped Grant Rule",
        value: "Read-only · 1 requester → 1 mailbox · Max 4-hour cap",
      },
      {
        label: "Early Revocation",
        value: "Terminated immediately on Owner click (4m 12s elapsed)",
        highlight: true,
      },
      {
        label: "Audit Verification",
        value: "Linked-hash entry 0x9d4f...c81a sealed & verified",
      },
    ],
    attentionNote:
      "Owner sign-off required: test opening and revoking one temporary read-only grant before full rollout.",
    passSummary:
      "Your organization proves technically who can approve, audit, and revoke console mailbox access.",
  },
];

const INITIAL_PILOT_STATES: Record<PilotCheckId, ValidationState> = {
  check1: "completed",
  check2: "completed",
  check3: "in_progress",
  check4: "pending",
  check5: "needs_attention",
};

const STATE_META: Record<
  ValidationState,
  {
    label: string;
    pillClass: string;
    dotColor: string;
  }
> = {
  completed: {
    label: "Completed",
    pillClass: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    dotColor: "bg-emerald-500",
  },
  in_progress: {
    label: "In Progress",
    pillClass: "bg-primary-50 text-primary-1000 ring-1 ring-primary-200",
    dotColor: "bg-primary-1000",
  },
  pending: {
    label: "Pending",
    pillClass: "bg-carbon-100 text-carbon-700 ring-1 ring-carbon-200",
    dotColor: "bg-carbon-400",
  },
  needs_attention: {
    label: "Needs Attention",
    pillClass: "bg-amber-50 text-amber-800 ring-1 ring-amber-200",
    dotColor: "bg-amber-500",
  },
};

export function MigrationPilotAndPortability() {
  const [activeCheckId, setActiveCheckId] = useState<PilotCheckId>("check1");
  const [checkStates, setCheckStates] =
    useState<Record<PilotCheckId, ValidationState>>(INITIAL_PILOT_STATES);

  const activeCheck =
    PILOT_CHECKS.find((c) => c.id === activeCheckId) ?? PILOT_CHECKS[0];
  const activeIdx = PILOT_CHECKS.findIndex((c) => c.id === activeCheck.id);
  const currentState = checkStates[activeCheck.id];

  const completedCount = PILOT_CHECKS.filter(
    (c) => checkStates[c.id] === "completed"
  ).length;
  const progressPct = Math.round((completedCount / PILOT_CHECKS.length) * 100);

  const setCheckStatus = (id: PilotCheckId, next: ValidationState) => {
    setCheckStates((prev) => ({ ...prev, [id]: next }));
  };

  const markAllCompleted = () => {
    setCheckStates({
      check1: "completed",
      check2: "completed",
      check3: "completed",
      check4: "completed",
      check5: "completed",
    });
  };

  const resetPilotStates = () => {
    setCheckStates(INITIAL_PILOT_STATES);
  };

  return (
    <>
      {/* =====================================================================
          SECTION 03 (#pilot) — 5-CHECK TEAM PILOT (Elevated Visual Centerpiece)
         ===================================================================== */}
      <section
        id="pilot"
        className="scroll-mt-28 border-y border-primary-100 bg-[linear-gradient(180deg,#F2F7FF_0%,#ECF2FF_50%,#F6F9FF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Centered Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
              Pilot Before Full Organization Rollout
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Judge AirSend with our{" "}
              <span className="text-primary-1000">5-Check Team Pilot</span>{" "}
              before moving everyone.
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Validate your team&apos;s essential email workflows with a small
              pilot before proceeding with the wider migration.
            </p>
          </div>

          {/* Prominent Interactive Pilot Validation Console */}
          <div
            data-reveal="showcase"
            data-delay="160"
            className="airsend-window-shadow mx-auto mt-10 max-w-6xl overflow-hidden rounded-[30px] border border-primary-200 bg-white"
          >
            {/* Top Overall Pilot Progress Bar */}
            <div className="border-b border-carbon-100 bg-[#F8FAFF] px-5 py-4 sm:px-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-extrabold text-carbon-1000">
                    5-Check Pilot Validation Progress
                  </span>
                  <span className="rounded-full bg-primary-1000 px-3 py-0.5 font-mono text-[11px] font-extrabold text-white">
                    {completedCount} of 5 Completed ({progressPct}%)
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
                  {completedCount < PILOT_CHECKS.length ? (
                    <button
                      type="button"
                      onClick={markAllCompleted}
                      className="rounded-xl bg-primary-50 px-3 py-1.5 text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                    >
                      Approve All 5 Checks
                    </button>
                  ) : (
                    <span className="rounded-xl bg-emerald-50 px-3 py-1.5 text-emerald-700">
                      ✓ Ready for MX Cutover
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={resetPilotStates}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E7E7E7] bg-white px-3 py-1.5 text-carbon-700 transition-colors hover:border-primary-200 hover:text-primary-1000"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-primary-100">
                <div
                  style={{ width: `${progressPct}%` }}
                  className="h-full rounded-full bg-primary-1000 transition-all duration-300"
                />
              </div>
            </div>

            {/* Split Console Stage: Left 5-Check Vertical Checklist + Right Active Check Inspector */}
            <div className="grid grid-cols-12">
              {/* LEFT 5 COLUMNS: Five-Check Progress Panel */}
              <div className="col-span-12 border-b border-carbon-100 bg-[#FAFBFD] p-4 sm:p-5 lg:col-span-5 lg:border-r lg:border-b-0">
                <div className="space-y-2.5">
                  {PILOT_CHECKS.map((chk) => {
                    const selected = chk.id === activeCheck.id;
                    const st = checkStates[chk.id];
                    const meta = STATE_META[st];

                    return (
                      <div
                        key={chk.id}
                        className={`rounded-2xl border p-3.5 transition-all ${
                          selected
                            ? "border-2 border-primary-1000 bg-white ring-4 ring-primary-1000/10 shadow-xs"
                            : "border-[#E7E7E7] bg-white hover:border-primary-300"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <button
                            type="button"
                            onClick={() => setActiveCheckId(chk.id)}
                            className="flex min-w-0 flex-1 items-start gap-3 text-left"
                          >
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-[13px] font-extrabold ${
                                selected
                                  ? "bg-primary-1000 text-white"
                                  : st === "completed"
                                    ? "bg-emerald-50 text-emerald-700"
                                    : st === "needs_attention"
                                      ? "bg-amber-50 text-amber-800"
                                      : "bg-primary-50 text-primary-1000"
                              }`}
                            >
                              {chk.num}
                            </span>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-extrabold text-carbon-1000">
                                  {chk.title}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[13px] leading-snug text-carbon-600">
                                {chk.oneLine}
                              </p>
                              <span
                                className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${meta.pillClass}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${meta.dotColor}`}
                                />
                                {meta.label}
                              </span>
                            </div>
                          </button>

                          {/* Quick Completion Toggle */}
                          <button
                            type="button"
                            onClick={() =>
                              setCheckStatus(
                                chk.id,
                                st === "completed" ? "pending" : "completed"
                              )
                            }
                            aria-label={`Toggle Check ${chk.num} completion`}
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                              st === "completed"
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-carbon-300 bg-white text-transparent hover:border-primary-1000"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT 7 COLUMNS: Active Check Validation Interface (Top-Aligned) */}
              <div
                key={activeCheck.id}
                className="airsend-panel-enter col-span-12 flex flex-col justify-start bg-white p-5 sm:p-7 lg:col-span-7"
              >
                {/* Validation Header + Status State Switcher */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-carbon-100 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                        Validation Check {activeCheck.num}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${STATE_META[currentState].pillClass}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${STATE_META[currentState].dotColor}`}
                        />
                        {STATE_META[currentState].label}
                      </span>
                    </div>
                    <h3 className="mt-1 text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                      {activeCheck.title}
                    </h3>
                  </div>

                  {/* Interactive State Controls */}
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-extrabold">
                    {(
                      [
                        { id: "completed", label: "Completed", icon: Check },
                        {
                          id: "in_progress",
                          label: "In Progress",
                          icon: CircleDot,
                        },
                        { id: "pending", label: "Pending", icon: Clock },
                        {
                          id: "needs_attention",
                          label: "Needs Attention",
                          icon: AlertCircle,
                        },
                      ] as const
                    ).map((btn) => {
                      const BtnIcon = btn.icon;
                      const isCurrent = currentState === btn.id;
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => setCheckStatus(activeCheck.id, btn.id)}
                          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 transition-all ${
                            isCurrent
                              ? "border-primary-1000 bg-primary-1000 text-white"
                              : "border-[#E7E7E7] bg-[#FAFBFD] text-carbon-700 hover:border-primary-300"
                          }`}
                        >
                          <BtnIcon className="h-3 w-3" />
                          <span>{btn.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Employee, Role & Target Mailbox Strip */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      Pilot Evaluator &amp; Role
                    </div>
                    <div className="mt-1 text-sm font-extrabold text-carbon-1000">
                      {activeCheck.employeeName}
                    </div>
                    <div className="text-[13px] text-carbon-600">
                      {activeCheck.employeeRole}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      Mailbox &amp; Product Surface
                    </div>
                    <div className="mt-1 truncate font-mono text-[13px] font-extrabold text-primary-1000">
                      {activeCheck.mailboxTarget}
                    </div>
                    <div className="text-[13px] text-carbon-600">
                      {activeCheck.surface}
                    </div>
                  </div>
                </div>

                {/* Conditional Needs-Attention Guidance Banner */}
                {currentState === "needs_attention" && (
                  <div className="mt-3.5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-[13px] text-amber-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>
                      <strong>Action Before Approval:</strong>{" "}
                      {activeCheck.attentionNote}
                    </span>
                  </div>
                )}

                {/* Product Validation Test Results */}
                <div className="mt-4 rounded-2xl border border-primary-100 bg-[#F5F9FF] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary-100 pb-2.5">
                    <span className="text-[13px] font-extrabold text-carbon-1000">
                      Validation Output &amp; Test Results
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000 ring-1 ring-primary-200">
                      {activeCheck.surface}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {activeCheck.testResults.map((res) => (
                      <div
                        key={res.label}
                        className="flex flex-col justify-between gap-1 rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2.5 text-[13px] sm:flex-row sm:items-center"
                      >
                        <span className="font-semibold text-carbon-600">
                          {res.label}
                        </span>
                        <span
                          className={`font-mono text-[13px] ${
                            res.highlight
                              ? "font-extrabold text-primary-1000"
                              : "font-semibold text-carbon-900"
                          }`}
                        >
                          {res.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Confirmation & Next Check Action Bar */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-carbon-100 pt-4">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-carbon-700">
                    <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{activeCheck.passSummary}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCheckStatus(
                          activeCheck.id,
                          currentState === "completed" ? "pending" : "completed"
                        )
                      }
                      className={`rounded-xl px-4 py-2 text-[13px] font-extrabold transition-all ${
                        currentState === "completed"
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "bg-primary-1000 text-white shadow-xs hover:bg-primary-900"
                      }`}
                    >
                      {currentState === "completed"
                        ? "✓ Check Approved"
                        : "Approve Check"}
                    </button>

                    {activeIdx < PILOT_CHECKS.length - 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCheckId(PILOT_CHECKS[activeIdx + 1].id)
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2 text-[13px] font-extrabold text-carbon-900 transition-colors hover:border-primary-300 hover:text-primary-1000"
                      >
                        Next Check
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

      {/* =====================================================================
          SECTION 04 — MIGRATION HISTORY & GUIDED ASSISTANCE
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <GlobeFillIcon className="h-3.5 w-3.5 shrink-0" />
            Open Standards &amp; Data Portability
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Easy to bring your history in.{" "}
            <span className="text-primary-1000">
              Never locked in if you leave.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Keep control of your business communication with supported data
            migration, standard exports, and guided assistance.
          </p>
        </div>

        {/* PART A — Compact 6-Card "What You Can Bring" Grid */}
        <div
          data-stagger="75"
          className="mx-auto mt-10 grid max-w-6xl items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              icon: InboxFillIcon,
              tag: "Standard IMAP",
              title: "Historical Folders & Threads",
              desc: "Copy existing Inbox, Sent, and project folders via standard IMAP while both accounts stay open.",
            },
            {
              icon: ContactFillIcon,
              tag: "CSV & vCard",
              title: "Contacts, Roles & Buyer Notes",
              desc: "Import and export address books as CSV or vCard (.vcf) with one-click duplicate merging.",
            },
            {
              icon: UsersFillIcon,
              tag: "Group Mail",
              title: "Shared Team Addresses",
              desc: "Move orders@, sales@, and support@ into Group Mail with personal logins and reply permissions.",
            },
            {
              icon: MailFillIcon,
              tag: "Multi-Domain",
              title: "Personal Aliases & Brand Domains",
              desc: "Bring secondary domains and personal aliases with guided SPF, 2048-bit DKIM, and DMARC checks.",
            },
            {
              icon: ShieldCheckFillIcon,
              tag: "Verified Targets",
              title: "Signatures, Filters & Forwarding",
              desc: "Set up HTML signatures, reply snippets, label filters, and forwarding to verified addresses.",
            },
            {
              icon: LayersFillIcon,
              tag: "$0 Archive Fee",
              title: "Departed Staff Mail Archives",
              desc: "Import former employee correspondence once, then unassign the paid seat to preserve history at $0/mo.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-lg bg-[#F4F8FF] px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-extrabold text-carbon-1000">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                    {card.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* PART B — Contrasting Dark Guided Migration Assistance Panel */}
        <div
          data-reveal="showcase"
          data-delay="140"
          className="airsend-carbon-card mx-auto mt-8 max-w-6xl overflow-hidden rounded-[30px] p-6 text-white shadow-[0_24px_64px_-16px_rgba(16,16,16,0.5)] sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left 7 Columns: Guided Assistance Headline, Scope & Dual CTAs */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3 py-1 text-[11px] font-extrabold tracking-wider text-primary-300 uppercase">
                <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
                Guided Migration Assistance
              </span>

              <h3 className="mt-2.5 text-2xl leading-[1.18] font-extrabold text-white sm:text-3xl">
                Moving 15+ mailboxes or multiple domains?{" "}
                <span className="text-primary-500">
                  Plan the switch with our team.
                </span>
              </h3>

              <p className="mt-2.5 text-base leading-relaxed text-carbon-300">
                Our migration specialists can help assess your existing setup,
                plan the migration, and coordinate a smooth transition.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-[13px] font-semibold">
                {[
                  "Multi-Mailbox Sizing",
                  "Multi-Domain DNS Cutover",
                  "Pilot Rollout Planning",
                  "IT Provider / MSP Coordination",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-white/12 bg-white/[0.06] px-3 py-1.5 text-carbon-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition-all hover:bg-primary-900"
                >
                  Request Migration Plan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${BRAND.emails.sales}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  Talk to Our Team
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Compact Migration Assistance & Partner Scope Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="text-[13px] font-extrabold text-white">
                    Assisted Transition Plan
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300">
                    Client-Owned Workspace
                  </span>
                </div>

                <div className="mt-3.5 space-y-2.5 text-[13px]">
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                    <span className="text-carbon-300">Migration Scope</span>
                    <strong className="font-mono text-white">
                      15 – 500+ Mailboxes
                    </strong>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                    <span className="text-carbon-300">Domain Readiness</span>
                    <strong className="font-mono text-primary-300">
                      Multi-Domain SPF/DKIM
                    </strong>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-carbon-300">
                      <BriefcaseFillIcon className="h-3.5 w-3.5 text-primary-400" />
                      MSP / Agency Partner
                    </span>
                    <Link
                      href="/partners"
                      className="font-extrabold text-primary-300 hover:underline"
                    >
                      Supported →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — Wide Blue-to-Purple Gradient Conversion Panel
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0052DF_0%,#0061FF_52%,#5B3DF5_100%)] px-6 py-12 text-center text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-12 lg:py-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
            <ShieldCheckFillIcon className="h-3.5 w-3.5" />
            Zero-Downtime Cutover
          </span>

          <h2 className="mx-auto mt-1.5 max-w-3xl text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
            Ready to switch your business email with confidence?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-primary-100">
            Start with a pilot, verify your team&apos;s essential workflows, and
            move your organization when everything is ready.
          </p>

          {/* Subtle Source → Pilot → Cutover Progress Representation */}
          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-[13px] font-bold">
            <span className="rounded-xl bg-white/14 px-3.5 py-1.5 text-white ring-1 ring-white/20">
              1. Prepare Pilot Workspace
            </span>
            <ArrowRight className="hidden h-4 w-4 text-primary-200 sm:block" />
            <span className="rounded-xl bg-white/14 px-3.5 py-1.5 text-white ring-1 ring-white/20">
              2. Verify 5 Team Checks
            </span>
            <ArrowRight className="hidden h-4 w-4 text-primary-200 sm:block" />
            <span className="rounded-xl bg-emerald-400/20 px-3.5 py-1.5 text-emerald-100 ring-1 ring-emerald-300/35">
              ✓ 3. Switch MX Last
            </span>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Pilot Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing#calculator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Estimate Migration Plan
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              Talk to a Migration Expert
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
