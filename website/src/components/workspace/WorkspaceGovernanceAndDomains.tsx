"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  AlertCircle,
  Clock,
  LifeBuoy,
  MessageSquare,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ActivityFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
  GlobeFillIcon,
  BriefcaseFillIcon,
  DashboardFillIcon,
  CheckCircleFillIcon,
  UsersFillIcon,
  LayersFillIcon,
} from "@/components/icons/FillIcons";

type DeliveryCaseKey = "delivered" | "bounced";

interface DeliveryTraceCase {
  id: DeliveryCaseKey;
  statusBadge: string;
  isBounce: boolean;
  recipient: string;
  sender: string;
  messageId: string;
  elapsed: string;
  smtpSummary: string;
  troubleshooting: string;
  stages: {
    name: string;
    time: string;
    tag: string;
    smtpDetail: string;
  }[];
}

const DELIVERY_CASES: Record<DeliveryCaseKey, DeliveryTraceCase> = {
  delivered: {
    id: "delivered",
    statusBadge: "Delivered · SMTP 250 OK",
    isBounce: false,
    recipient: "clara@meridianretail.co",
    sender: "orders@kestrelsupply.com",
    messageId: "<as_msg_98412@kestrelsupply.com>",
    elapsed: "3.4s total",
    smtpSummary:
      "250 2.0.0 OK — mx1.meridianretail.co accepted message over TLS 1.3 (queue id 4X9kL209z).",
    troubleshooting:
      "Confirmed accepted by recipient mail server. Share queue ID 4X9kL209z with buyer IT if filtered locally—no employee inbox access required.",
    stages: [
      {
        name: "Created",
        time: "14:12:04.10 UTC",
        tag: "Authenticated",
        smtpDetail:
          "Submitted by orders@kestrelsupply.com via authenticated Webmail session.",
      },
      {
        name: "Queued",
        time: "14:12:04.42 UTC",
        tag: "DKIM Signed",
        smtpDetail:
          "2048-bit DKIM signature applied (selector s1); SPF & DMARC aligned.",
      },
      {
        name: "Processing",
        time: "14:12:05.89 UTC",
        tag: "TLS 1.3 MX",
        smtpDetail:
          "Connected to mx1.meridianretail.co:25 with Opportunistic TLS 1.3 encryption.",
      },
      {
        name: "Delivered",
        time: "14:12:07.51 UTC",
        tag: "SMTP 250 OK",
        smtpDetail:
          "250 2.0.0 OK — Remote MX accepted message (queue id 4X9kL209z).",
      },
    ],
  },
  bounced: {
    id: "bounced",
    statusBadge: "Bounced · SMTP 550 Rejected",
    isBounce: true,
    recipient: "r.chen@meridianretial.co.uk",
    sender: "sales@kestrelsupply.com",
    messageId: "<as_msg_98451@kestrelsupply.com>",
    elapsed: "1.9s verdict",
    smtpSummary:
      "550 5.1.1 User or domain unknown — Remote gateway rejected misspelled domain meridianretial.co.uk.",
    troubleshooting:
      "Address typo detected from delivery metadata alone ('meridianretial' → 'meridianretail'). Ask sender to update contact card and resend.",
    stages: [
      {
        name: "Created",
        time: "15:02:19.11 UTC",
        tag: "Authenticated",
        smtpDetail:
          "Submitted by sales@kestrelsupply.com via authenticated session.",
      },
      {
        name: "Queued",
        time: "15:02:19.38 UTC",
        tag: "DKIM Signed",
        smtpDetail:
          "2048-bit DKIM signature applied and routed to outbound worker.",
      },
      {
        name: "Processing",
        time: "15:02:20.04 UTC",
        tag: "MX / RCPT Check",
        smtpDetail:
          "Target MX lookup and RCPT TO verification against meridianretial.co.uk.",
      },
      {
        name: "Bounced",
        time: "15:02:21.02 UTC",
        tag: "SMTP 550",
        smtpDetail:
          "550 5.1.1 Recipient rejected: domain or user unknown (permanent bounce).",
      },
    ],
  },
};

interface ManagedDomainRecord {
  domain: string;
  roleLabel: string;
  mailboxesCount: string;
  webmailHost: string;
  verification: string;
  dkimSelector: string;
  dmarcPolicy: string;
  dnsRows: {
    type: string;
    host: string;
    value: string;
    status: string;
  }[];
}

const MANAGED_DOMAINS: ManagedDomainRecord[] = [
  {
    domain: "kestrelsupply.com",
    roleLabel: "Primary Organization Domain",
    mailboxesCount: "16 Mailboxes · 4 Group Addresses",
    webmailHost: "webmail.kestrelsupply.com",
    verification: "Verified",
    dkimSelector: "s1._domainkey (2048-bit)",
    dmarcPolicy: "p=quarantine; pct=100",
    dnsRows: [
      {
        type: "MX",
        host: "@",
        value: "10 mx.airsend.org",
        status: "Verified",
      },
      {
        type: "TXT (SPF)",
        host: "@",
        value: "v=spf1 include:spf.airsend.org ~all",
        status: "Aligned",
      },
      {
        type: "CNAME (DKIM)",
        host: "s1._domainkey",
        value: "s1.dkim.airsend.org (2048-bit RSA)",
        status: "Active",
      },
      {
        type: "CNAME (Portal)",
        host: "webmail",
        value: "portal.airsend.org (Auto HTTPS)",
        status: "Live",
      },
    ],
  },
  {
    domain: "kestrelpackaging.co.uk",
    roleLabel: "UK Packaging Brand",
    mailboxesCount: "6 Mailboxes · 1 Group Address",
    webmailHost: "webmail.kestrelpackaging.co.uk",
    verification: "Verified",
    dkimSelector: "s1._domainkey (2048-bit)",
    dmarcPolicy: "p=quarantine; pct=100",
    dnsRows: [
      {
        type: "MX",
        host: "@",
        value: "10 mx.airsend.org",
        status: "Verified",
      },
      {
        type: "TXT (SPF)",
        host: "@",
        value: "v=spf1 include:spf.airsend.org ~all",
        status: "Aligned",
      },
      {
        type: "CNAME (DKIM)",
        host: "s1._domainkey",
        value: "s1.dkim.airsend.org (2048-bit RSA)",
        status: "Active",
      },
      {
        type: "TXT (DMARC)",
        host: "_dmarc",
        value: "v=DMARC1; p=quarantine; rua=mailto:dmarc@kestrelsupply.com",
        status: "Aligned",
      },
    ],
  },
  {
    domain: "kestrelwholesale.com",
    roleLabel: "B2B Trade Ordering Domain",
    mailboxesCount: "2 Mailboxes · 1 Group Address",
    webmailHost: "webmail.kestrelwholesale.com",
    verification: "Verified",
    dkimSelector: "s2._domainkey (2048-bit)",
    dmarcPolicy: "p=reject; pct=100",
    dnsRows: [
      {
        type: "MX",
        host: "@",
        value: "10 mx.airsend.org",
        status: "Verified",
      },
      {
        type: "TXT (SPF)",
        host: "@",
        value: "v=spf1 include:spf.airsend.org -all",
        status: "Aligned",
      },
      {
        type: "CNAME (DKIM)",
        host: "s2._domainkey",
        value: "s2.dkim.airsend.org (2048-bit RSA)",
        status: "Active",
      },
      {
        type: "TXT (DMARC)",
        host: "_dmarc",
        value: "v=DMARC1; p=reject; pct=100",
        status: "Enforced",
      },
    ],
  },
];

export function WorkspaceGovernanceAndDomains() {
  const [deliveryCase, setDeliveryCase] =
    useState<DeliveryCaseKey>("delivered");
  const [focusedStageIdx, setFocusedStageIdx] = useState<number>(3);
  const [grantRevoked, setGrantRevoked] = useState<boolean>(false);
  const [selectedDomainIdx, setSelectedDomainIdx] = useState<number>(0);

  const trace = DELIVERY_CASES[deliveryCase];
  const focusedStage = trace.stages[focusedStageIdx] ?? trace.stages[3];
  const activeDomain = MANAGED_DOMAINS[selectedDomainIdx] ?? MANAGED_DOMAINS[0];

  return (
    <>
      {/* =====================================================================
          SECTION 04 — EMAIL OPERATIONS & GOVERNANCE (#delivery)
          Part A: Email Delivery Diagnostics + Part B: Dark Audited Mailbox Access
         ===================================================================== */}
      <section
        id="delivery"
        className="scroll-mt-28 border-y border-primary-100 bg-[linear-gradient(180deg,#F4F8FF_0%,#EEF3FF_52%,#F7F9FF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              Delivery Visibility &amp; Privacy
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Complete visibility.{" "}
              <span className="text-primary-1000">Controlled access.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Understand email delivery events while keeping mailbox access
              permission-based and auditable.
            </p>
          </div>

          {/* PART A — Email Delivery Diagnostics Interface */}
          <div
            data-reveal="showcase"
            data-delay="160"
            className="airsend-window-shadow mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-primary-100 bg-white"
          >
            {/* Window Bar + Successful / Bounced State Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3.5">
              <div className="flex items-center gap-2.5">
                <ActivityFillIcon className="h-4 w-4 text-primary-1000" />
                <span className="text-sm font-extrabold text-carbon-1000">
                  Email Delivery Diagnostics
                </span>
                <span className="hidden rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700 sm:inline-block">
                  Employee Inbox Unopened
                </span>
              </div>

              <div className="inline-flex rounded-xl border border-[#E7E7E7] bg-white p-1 text-[11px] font-extrabold">
                <button
                  type="button"
                  onClick={() => {
                    setDeliveryCase("delivered");
                    setFocusedStageIdx(3);
                  }}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    deliveryCase === "delivered"
                      ? "bg-primary-1000 text-white shadow-2xs"
                      : "text-carbon-700 hover:text-primary-1000"
                  }`}
                >
                  ✓ Delivered (SMTP 250)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeliveryCase("bounced");
                    setFocusedStageIdx(3);
                  }}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    deliveryCase === "bounced"
                      ? "bg-rose-600 text-white shadow-2xs"
                      : "text-carbon-700 hover:text-rose-600"
                  }`}
                >
                  ✕ Bounced (SMTP 550)
                </button>
              </div>
            </div>

            <div key={deliveryCase} className="airsend-panel-enter p-5 sm:p-7">
              {/* Recipient Metadata Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] px-4 py-3">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px]">
                  <div>
                    <span className="text-carbon-500">Recipient:</span>{" "}
                    <span className="font-mono font-extrabold text-carbon-1000">
                      {trace.recipient}
                    </span>
                  </div>
                  <div>
                    <span className="text-carbon-500">Sender:</span>{" "}
                    <span className="font-mono font-bold text-carbon-800">
                      {trace.sender}
                    </span>
                  </div>
                  <div className="hidden font-mono text-[11px] text-carbon-500 xl:block">
                    {trace.messageId}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-carbon-500">
                    {trace.elapsed}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-extrabold ${
                      trace.isBounce
                        ? "bg-rose-50 text-rose-700 ring-1 ring-rose-200"
                        : "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    }`}
                  >
                    {trace.statusBadge}
                  </span>
                </div>
              </div>

              {/* Connected 4-Stage Visual Delivery Pipeline */}
              <div className="airsend-blue-card mt-4 rounded-3xl p-5 text-white shadow-[0_18px_40px_-14px_rgba(0,97,255,0.42)] sm:p-6">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute top-4 right-12 left-12 hidden h-0.5 bg-white/30 sm:block"
                  />
                  <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 sm:text-center">
                    {trace.stages.map((st, idx) => {
                      const isErrNode = trace.isBounce && idx === 3;
                      const isSelected = focusedStageIdx === idx;
                      return (
                        <button
                          key={st.name}
                          type="button"
                          onClick={() => setFocusedStageIdx(idx)}
                          className="group flex flex-col items-start text-left focus:outline-none sm:items-center sm:text-center"
                        >
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-transform group-hover:scale-105 ${
                              isErrNode
                                ? "bg-rose-500 text-white ring-4 ring-white/25"
                                : "bg-white text-emerald-600 ring-4 ring-white/20"
                            } ${isSelected ? "scale-105 ring-white/60" : ""}`}
                          >
                            {isErrNode ? (
                              <AlertCircle className="h-4 w-4" />
                            ) : (
                              <Check className="h-4 w-4 stroke-[2.75]" />
                            )}
                          </span>
                          <div className="mt-2 text-sm font-extrabold text-white">
                            {st.name}
                          </div>
                          <div className="font-mono text-[11px] text-primary-100">
                            {st.time}
                          </div>
                          <span
                            className={`mt-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold ring-1 ${
                              isSelected
                                ? "bg-white text-primary-1000 ring-white"
                                : "bg-white/15 text-white ring-white/25"
                            }`}
                          >
                            {st.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SMTP Response & Troubleshooting Inspector */}
                <div className="mt-5 grid gap-3.5 lg:grid-cols-12">
                  <div className="rounded-2xl bg-white p-4 text-carbon-1000 shadow-sm lg:col-span-7">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-extrabold ${
                          trace.isBounce && focusedStageIdx === 3
                            ? "text-rose-600"
                            : "text-primary-1000"
                        }`}
                      >
                        Stage 0{focusedStageIdx + 1} · {focusedStage.name} —
                        SMTP Response
                      </span>
                      <span className="font-mono text-[10px] text-carbon-500">
                        {focusedStage.time}
                      </span>
                    </div>
                    <div className="mt-1.5 font-mono text-[13px] font-semibold text-carbon-900">
                      {focusedStage.smtpDetail}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/14 p-4 text-white ring-1 ring-white/25 lg:col-span-5">
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                      Troubleshooting Guidance
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-white">
                      {trace.troubleshooting}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Connector Pill Linking Part A (Metadata Visibility) to Part B (Controlled Access) */}
          <div className="mx-auto flex max-w-md flex-col items-center py-3">
            <div className="h-4 w-0.5 bg-primary-300" />
            <span className="rounded-full border border-primary-200 bg-white px-3.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000 shadow-2xs">
              When rare inbox recovery is genuinely needed ↓
            </span>
            <div className="h-4 w-0.5 bg-primary-300" />
          </div>

          {/* PART B — Contrasting Dark Panel: Audited Mailbox Access */}
          <div
            data-reveal="showcase"
            data-delay="180"
            className="mx-auto max-w-6xl overflow-hidden rounded-[30px] border border-white/12 bg-[radial-gradient(58%_85%_at_88%_12%,rgba(0,97,255,0.26)_0%,rgba(0,97,255,0)_72%),linear-gradient(165deg,#131826_0%,#0E1015_100%)] p-6 text-white shadow-[0_28px_72px_-16px_rgba(14,16,21,0.6)] sm:p-9"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left 5 Columns: Headline + 4-Stage Controlled Access Workflow */}
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3 py-1 text-[11px] font-extrabold tracking-wider text-primary-300 uppercase">
                  <LockFillIcon className="h-3.5 w-3.5" />
                  Audited Mailbox Access
                </span>

                <h3 className="mt-2.5 text-2xl leading-[1.18] font-extrabold tracking-[-0.02em] text-white sm:text-[32px]">
                  Administrative power never means{" "}
                  <span className="text-primary-500">
                    unrestricted inbox access.
                  </span>
                </h3>

                {/* 4-Step Controlled Access Workflow Stepper */}
                <div className="mt-6 space-y-2.5">
                  {[
                    {
                      num: "01",
                      title: "Access Request",
                      sub: "Scoped to a single mailbox with written business reason",
                    },
                    {
                      num: "02",
                      title: "Authorization",
                      sub: "Workspace Owner approval (dual-gate for partners/staff)",
                    },
                    {
                      num: "03",
                      title: "Temporary Access",
                      sub: "Read-only session automatically capped at 4 hours max",
                    },
                    {
                      num: "04",
                      title: "Audit Record",
                      sub: "Every viewed thread recorded in tamper-evident history",
                    },
                  ].map((step) => (
                    <div
                      key={step.num}
                      className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.05] px-3.5 py-2.5"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-primary-1000 font-mono text-[11px] font-extrabold text-white">
                        {step.num}
                      </span>
                      <div>
                        <div className="text-[13px] font-extrabold text-white">
                          {step.title}
                        </div>
                        <div className="text-[11px] text-carbon-300">
                          {step.sub}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 7 Columns: Realistic Access-Management UI Card */}
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#171C2B] shadow-2xl">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <ShieldCheckFillIcon className="h-4 w-4 text-primary-400" />
                      <span className="text-sm font-extrabold text-white">
                        Mailbox Access Grant · #MA-204
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 font-mono text-[11px] font-extrabold ${
                        grantRevoked
                          ? "bg-carbon-700 text-carbon-200"
                          : "bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30"
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {grantRevoked
                        ? "Grant Closed Early"
                        : "Read-Only · 02h 18m Left"}
                    </span>
                  </div>

                  {/* Structured Access Details UI */}
                  <div className="space-y-3.5 p-5">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                          Requested By
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-white">
                          Maya Lin
                        </div>
                        <div className="font-mono text-[11px] text-primary-300">
                          Office Manager · Ticket #INC-204
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                          Approved By
                        </div>
                        <div className="mt-1 text-sm font-extrabold text-white">
                          Marcus Cole
                        </div>
                        <div className="font-mono text-[11px] text-emerald-300">
                          Workspace Owner · TOTP Verified
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                          Target Mailbox
                        </div>
                        <div className="mt-1 font-mono text-[13px] font-extrabold text-white">
                          samira@kestrelsupply.com
                        </div>
                        <div className="text-[11px] text-carbon-300">
                          Departed Staff · Single-Mailbox Scope
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                          Access Duration
                        </div>
                        <div className="mt-1 text-[13px] font-extrabold text-white">
                          4 Hours Maximum (Read-Only)
                        </div>
                        <div className="text-[11px] text-carbon-300">
                          {grantRevoked
                            ? "Revoked after 01h 42m by Owner"
                            : "Auto-expires at 18:30 UTC"}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                      <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                        Reason for Access
                      </div>
                      <div className="mt-1 text-[13px] text-carbon-100">
                        Retrieve signed Q4 packaging supplier agreement during
                        post-departure handover.
                      </div>
                    </div>

                    {/* Recorded Activity + Interactive Early Revoke Control */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary-500/30 bg-primary-1000/15 px-4 py-3">
                      <div>
                        <div className="text-[10px] font-extrabold tracking-wider text-primary-300 uppercase">
                          Recorded Activity
                        </div>
                        <div className="mt-0.5 text-[13px] font-semibold text-white">
                          2 threads viewed (Read-Only) · Audit record #1043
                          sealed
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setGrantRevoked((v) => !v)}
                        className={`rounded-xl px-3.5 py-2 text-[11px] font-extrabold transition-colors ${
                          grantRevoked
                            ? "bg-white/15 text-white hover:bg-white/25"
                            : "bg-rose-500 text-white hover:bg-rose-600"
                        }`}
                      >
                        {grantRevoked
                          ? "Restore Demo State"
                          : "Revoke Access Early"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 — DOMAINS & PARTNER MANAGEMENT
          Multi-Domain Console + 2 Supporting Enterprise Cards
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            Built for Growing Organizations
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Built for businesses that manage{" "}
            <span className="text-primary-1000">more than one domain.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Manage multiple business domains, partner workspaces, and support
            operations from one administration platform.
          </p>
        </div>

        {/* Main Visual: Realistic Multi-Domain Administration Interface */}
        <div
          data-reveal="showcase"
          data-delay="160"
          className="airsend-window-shadow mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-primary-100 bg-white"
        >
          {/* Console Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3.5">
            <div className="flex items-center gap-2">
              <GlobeFillIcon className="h-4 w-4 text-primary-1000" />
              <span className="text-sm font-extrabold text-carbon-1000">
                Multi-Domain &amp; DNS Administration
              </span>
            </div>
            <span className="rounded-xl bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
              + Connect Domain
            </span>
          </div>

          <div className="grid grid-cols-12">
            {/* Left 5 Cols: Connected Business Domains Selector */}
            <div className="col-span-12 border-b border-carbon-100 bg-[#FAFBFD] p-4 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="px-1 text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                Connected Business Domains (3)
              </div>
              <div className="mt-2.5 space-y-2.5">
                {MANAGED_DOMAINS.map((item, idx) => {
                  const active = idx === selectedDomainIdx;
                  return (
                    <button
                      key={item.domain}
                      type="button"
                      onClick={() => setSelectedDomainIdx(idx)}
                      className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-primary-1000 bg-white ring-2 ring-primary-1000/15 shadow-xs"
                          : "border-[#E7E7E7] bg-white hover:border-primary-300"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-sm font-extrabold text-carbon-1000">
                          {item.domain}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                          <Check className="h-3 w-3" />
                          {item.verification}
                        </span>
                      </div>
                      <div className="mt-1 text-[13px] font-semibold text-carbon-700">
                        {item.roleLabel}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-carbon-500">
                        {item.mailboxesCount}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 7 Cols: Live DNS Configuration, Authentication & Controls (Top-Aligned) */}
            <div
              key={activeDomain.domain}
              className="airsend-panel-enter col-span-12 flex flex-col justify-start p-5 sm:p-6 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                <div>
                  <div className="font-mono text-base font-extrabold text-carbon-1000">
                    {activeDomain.domain}
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Branded Webmail:{" "}
                    <span className="font-mono font-bold text-primary-1000">
                      https://{activeDomain.webmailHost}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 font-mono text-[10px] font-extrabold">
                  <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-primary-1000">
                    Guided DNS Setup
                  </span>
                  <span className="rounded-lg border border-[#E7E7E7] bg-[#FAFBFD] px-2.5 py-1 text-carbon-700">
                    Rotate DKIM
                  </span>
                </div>
              </div>

              {/* DNS & Email Authentication Records */}
              <div className="mt-4 space-y-2">
                {activeDomain.dnsRows.map((rec) => (
                  <div
                    key={`${rec.type}-${rec.host}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 font-mono text-[11px]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="rounded-md bg-primary-50 px-2 py-0.5 font-extrabold text-primary-1000">
                        {rec.type}
                      </span>
                      <span className="truncate text-carbon-700">
                        {rec.value}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700">
                      <CheckCircleFillIcon className="h-3.5 w-3.5 text-emerald-600" />
                      {rec.status}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-primary-50/60 px-3.5 py-2.5 font-mono text-[11px] font-bold text-carbon-800">
                <span>DKIM: {activeDomain.dkimSelector}</span>
                <span>DMARC: {activeDomain.dmarcPolicy}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two Compact Supporting Feature Cards Integrated Below */}
        <div
          data-stagger="90"
          className="mx-auto mt-6 grid max-w-6xl gap-6 lg:grid-cols-2"
        >
          {/* Supporting Card 1: Client-Owned Partner Workspaces */}
          <div
            data-reveal="card"
            className="flex flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-2xs transition-colors hover:border-primary-200"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                    <BriefcaseFillIcon className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-extrabold text-carbon-1000">
                    Client-Owned Partner Workspaces
                  </h3>
                </div>
                <Link
                  href="/partners"
                  className="text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  Partners →
                </Link>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-carbon-600">
                Support client-owned workspaces while keeping organization
                ownership clearly defined.
              </p>

              {/* Relationship Diagram: Approved Partner → Multiple Client-Owned Workspaces */}
              <div className="mt-4 rounded-2xl border border-primary-100 bg-[linear-gradient(180deg,#F6F9FF_0%,#FFFFFF_100%)] p-4">
                <div className="flex flex-col items-center">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow-xs">
                    <BriefcaseFillIcon className="h-3.5 w-3.5" />
                    <span>Approved IT Partner · Northbridge MSP</span>
                  </div>

                  <svg
                    viewBox="0 0 420 32"
                    fill="none"
                    aria-hidden="true"
                    className="h-8 w-full max-w-sm"
                  >
                    <path
                      d="M210 0 V15 M70 15 H350 M70 15 V30 M210 15 V30 M350 15 V30"
                      stroke="#80B0FF"
                      strokeWidth="1.75"
                      strokeDasharray="3 3"
                    />
                    <circle cx="70" cy="30" r="3" fill="#0061FF" />
                    <circle cx="210" cy="30" r="3" fill="#0061FF" />
                    <circle cx="350" cy="30" r="3" fill="#0061FF" />
                  </svg>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { org: "Kestrel Supply", seats: "24 seats" },
                    { org: "Meridian Retail", seats: "38 seats" },
                    { org: "Harbour Freight", seats: "15 seats" },
                  ].map((client) => (
                    <div
                      key={client.org}
                      className="rounded-xl border border-[#E7E7E7] bg-white p-2.5"
                    >
                      <div className="truncate text-[11px] font-extrabold text-carbon-1000">
                        {client.org}
                      </div>
                      <div className="font-mono text-[10px] text-carbon-500">
                        {client.seats}
                      </div>
                      <span className="mt-1 inline-block rounded bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-emerald-700">
                        Client Owned
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Supporting Card 2: Built-in Console Support Tickets */}
          <div
            data-reveal="card"
            className="flex flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-2xs transition-colors hover:border-primary-200"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                    <LifeBuoy className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-extrabold text-carbon-1000">
                    Built-in Console Support Tickets
                  </h3>
                </div>
                <Link
                  href="/contact"
                  className="text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  Support →
                </Link>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-carbon-600">
                Keep workspace support requests and troubleshooting organized.
              </p>

              {/* Compact Support Ticket Interface Preview */}
              <div className="mt-4 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-2.5">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-3.5 w-3.5 text-primary-1000" />
                    <span className="font-mono text-[11px] font-extrabold text-carbon-1000">
                      #SUP-418 · Secondary domain cutover check
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                    Answered · 14m ago
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-[11px]">
                  <div className="rounded-xl border border-[#E7E7E7] bg-white px-3 py-2">
                    <div className="flex justify-between font-bold text-carbon-900">
                      <span>Marcus Cole (Owner)</span>
                      <span className="font-mono text-[10px] text-carbon-400">
                        10:08 AM
                      </span>
                    </div>
                    <div className="mt-0.5 text-carbon-600">
                      Added MX &amp; DKIM for kestrelwholesale.com—can you
                      confirm alignment before cutover?
                    </div>
                  </div>

                  <div className="rounded-xl border border-primary-200 bg-primary-50/55 px-3 py-2">
                    <div className="flex justify-between font-bold text-primary-1000">
                      <span>AirSend Support Engineering</span>
                      <span className="font-mono text-[10px] text-primary-700">
                        10:22 AM
                      </span>
                    </div>
                    <div className="mt-0.5 text-carbon-800">
                      Verified: 2048-bit DKIM selector s2 and DMARC p=reject are
                      live across all nameservers.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — Blue-to-Purple Gradient Conversion Panel + Compact Console
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0052DF_0%,#0061FF_50%,#5B3DF5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 6 Columns: Headline + Supporting Sentence + Dual CTAs */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Take control of your business email operations.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-primary-100">
                Manage your domains, people, mailboxes, and email delivery from
                one connected workspace.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Create Your Workspace
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/25"
                >
                  Explore Pricing
                </Link>
              </div>
            </div>

            {/* Right 6 Columns: Compact Workspace Dashboard Preview */}
            <div className="relative hidden lg:col-span-6 lg:block">
              <div className="airsend-float-card absolute -top-3 left-3 z-20 flex h-11 w-11 -rotate-6 items-center justify-center rounded-2xl bg-white text-primary-1000 shadow-xl">
                <DashboardFillIcon className="h-5 w-5" />
              </div>

              <div className="airsend-float-card-delayed absolute right-3 -bottom-4 z-20 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-[11px] font-extrabold text-carbon-1000 shadow-xl">
                <ShieldCheckFillIcon className="h-4 w-4 text-emerald-600" />
                <span>Audited Governance · 98.9% SMTP 250</span>
              </div>

              <div className="ml-10 -rotate-1 overflow-hidden rounded-2xl border border-white/25 bg-white text-carbon-1000 shadow-2xl">
                <div className="flex items-center justify-between border-b border-carbon-100 bg-[#F8FAFF] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <img
                      src="/brand/Logo_Dark.svg"
                      alt="AirSend"
                      className="ml-1.5 h-3.5 w-auto"
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-carbon-600">
                    workspace.airsend.org
                  </span>
                </div>

                <div className="space-y-2.5 p-4 pb-6 text-[11px]">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] p-2.5">
                      <div className="flex items-center justify-between text-carbon-500">
                        <span>Domains</span>
                        <GlobeFillIcon className="h-3 w-3 text-primary-1000" />
                      </div>
                      <div className="mt-1 font-mono text-sm font-extrabold text-carbon-1000">
                        3 Verified
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] p-2.5">
                      <div className="flex items-center justify-between text-carbon-500">
                        <span>Mailboxes</span>
                        <UsersFillIcon className="h-3 w-3 text-primary-1000" />
                      </div>
                      <div className="mt-1 font-mono text-sm font-extrabold text-carbon-1000">
                        24 Active
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] p-2.5">
                      <div className="flex items-center justify-between text-carbon-500">
                        <span>Seat Plans</span>
                        <LayersFillIcon className="h-3 w-3 text-indigo-600" />
                      </div>
                      <div className="mt-1 font-mono text-sm font-extrabold text-primary-1000">
                        $2 · $5 · $15
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-primary-100 bg-primary-50/50 px-3 py-2">
                    <span className="font-bold text-carbon-900">
                      Role-Scoped Admin &amp; Delivery Trace
                    </span>
                    <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                      Connected
                    </span>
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
