"use client";

import React, { useState } from "react";
import { ArrowRight, RotateCcw, ShieldAlert, Check } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ShieldCheckFillIcon,
  LockFillIcon,
  ClockFillIcon,
  EyeOffFillIcon,
  FileCheckFillIcon,
  CheckCircleFillIcon,
  UsersFillIcon,
  BriefcaseFillIcon,
} from "@/components/icons/FillIcons";

type PipelineStageId = "tls" | "scan" | "encrypt" | "frame";

interface PipelineStage {
  id: PipelineStageId;
  step: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  technicalProof: string[];
}

const PIPELINE_STAGES: Record<PipelineStageId, PipelineStage> = {
  tls: {
    id: "tls",
    step: "01",
    title: "TLS Transport & Sender Verification",
    subtitle: "Encrypted connections + SPF, DKIM & DMARC",
    badge: "In Transit",
    icon: LockFillIcon,
    summary:
      "Webmail and IMAP/SMTP connections use modern TLS encryption while domain mail validates SPF, 2048-bit DKIM, and DMARC.",
    technicalProof: [
      "TLS encryption enforced across Webmail, IMAP, and SMTP",
      "Guided 2048-bit DKIM signing, SPF alignment & DMARC checks",
      "Branded webmail.yourdomain.com served over managed HTTPS",
    ],
  },
  scan: {
    id: "scan",
    step: "02",
    title: "Pipeline Attachment Scan Gate",
    subtitle: "Files held until automated scan returns clean",
    badge: "Pre-Delivery Gate",
    icon: ShieldCheckFillIcon,
    summary:
      "Incoming attachments remain gated in the pipeline until an automated scan verdict returns clean—blocking premature downloads.",
    technicalProof: [
      "Attachments wait for a clean scan verdict before user download",
      "Clear scan-verdict badge displayed directly inside Webmail threads",
      "Sender blocking and filter rules stop repeat unwanted senders",
    ],
  },
  encrypt: {
    id: "encrypt",
    step: "03",
    title: "Pre-Storage Encryption & Tenant Isolation",
    subtitle: "Encrypted files + PostgreSQL tenant policies",
    badge: "At Rest",
    icon: FileCheckFillIcon,
    summary:
      "Attachments are encrypted before writing to object storage, and PostgreSQL Row-Level Security isolates every workspace's records.",
    technicalProof: [
      "Application encrypts attachments prior to object storage",
      "PostgreSQL Row-Level Security enforces strict tenant separation",
      "Restorable Trash retention window protects against accidental loss",
    ],
  },
  frame: {
    id: "frame",
    step: "04",
    title: "Isolated HTML Frame & Tracker Shield",
    subtitle: "Sanitised HTML frame + remote trackers paused",
    badge: "In Webmail",
    icon: EyeOffFillIcon,
    summary:
      "Message HTML is sanitised inside an isolated browser frame with external tracking pixels and remote images blocked by default.",
    technicalProof: [
      "Unsafe scripts and active markup stripped prior to display",
      "Isolated rendering frame prevents cross-origin page access",
      "Remote images stay blocked until explicitly allowed by the reader",
    ],
  },
};

const HERO_HIGHLIGHTS = [
  {
    stat: "Max 4 hrs",
    label: "Read-only audited mailbox access cap",
    icon: ClockFillIcon,
  },
  {
    stat: "Dual-Gate",
    label: "AirSend reviewer + Owner approval",
    icon: ShieldCheckFillIcon,
  },
  {
    stat: "Linked-Hash",
    label: "Tamper-evident admin audit trail",
    icon: FileCheckFillIcon,
  },
  {
    stat: "0 Data Sold",
    label: "No ad profiling or personal data resale",
    icon: LockFillIcon,
  },
];

export function SecurityHeroAndSwimlane() {
  const [activeStage, setActiveStage] = useState<PipelineStageId>("scan");
  const [grantRevoked, setGrantRevoked] = useState(false);

  const currentStage = PIPELINE_STAGES[activeStage];

  return (
    <>
      {/* =====================================================================
          SECTION 01 — HERO: ENTERPRISE PROTECTION
         ===================================================================== */}
      <section className="border-b border-primary-100 bg-[radial-gradient(60%_55%_at_18%_0%,rgba(0,97,255,0.09)_0%,rgba(255,255,255,0)_70%),linear-gradient(180deg,#FFFFFF_0%,#F4F8FF_100%)] pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Security Positioning, CTAs & Prominent 4 Security Highlights */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <span
                  data-reveal="up"
                  className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
                >
                  <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                  Security &amp; Governance
                </span>

                <h1
                  data-reveal="up"
                  data-delay="75"
                  className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
                >
                  Enterprise protection and{" "}
                  <span className="text-primary-1000">
                    verifiable mailbox privacy.
                  </span>
                </h1>

                <p
                  data-reveal="up"
                  data-delay="140"
                  className="mt-4 text-base leading-relaxed text-carbon-700"
                >
                  AirSend enforces privacy through technical controls—not vague
                  assurances. Incoming files wait for a scan verdict and are
                  encrypted before object storage, tenant records are separated
                  by database access policies, and no administrator can silently
                  browse employee mail.
                </p>

                {/* Dual CTAs */}
                <div
                  data-reveal="up"
                  data-delay="195"
                  className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
                >
                  <a
                    href={BRAND.portals.workspaceRegister}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                  >
                    Create Secure Workspace
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#access-governance"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-3.5 text-sm font-extrabold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
                  >
                    Inspect 4-Hour Access Rule
                  </a>
                </div>
              </div>

              {/* Prominent 2x2 Hard Security Highlights */}
              <div
                data-stagger="75"
                className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                {HERO_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.stat}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-[0_10px_24px_-14px_rgba(0,97,255,0.14)]"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="font-mono text-xl font-extrabold tracking-tight text-primary-1000">
                          {item.stat}
                        </div>
                        <div className="mt-0.5 text-[13px] leading-snug font-semibold text-carbon-700">
                          {item.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: High-Readability Interactive 4-Stage Message Defense Pipeline */}
            <div
              data-reveal="showcase"
              data-delay="130"
              className="flex min-w-0 flex-col lg:col-span-6"
            >
              <div className="airsend-window-shadow flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-primary-100 bg-white">
                {/* Pipeline Window Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-6 py-4">
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Message Defense Pipeline
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                      Select any stage to inspect active safeguards
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-200/80">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    4 Stages Enforced
                  </span>
                </div>

                {/* 4 Connected Security Stages */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div className="flex flex-col">
                    {(Object.keys(PIPELINE_STAGES) as PipelineStageId[]).map(
                      (key, idx, arr) => {
                        const stage = PIPELINE_STAGES[key];
                        const Icon = stage.icon;
                        const selected = activeStage === key;
                        return (
                          <React.Fragment key={key}>
                            <button
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setActiveStage(key)}
                              className={`flex w-full flex-wrap items-center justify-between gap-2.5 rounded-2xl border p-4 text-left transition-all sm:flex-nowrap sm:gap-3 ${
                                selected
                                  ? "border-2 border-primary-1000 bg-primary-50/75 ring-4 ring-primary-1000/10 shadow-[0_12px_28px_-10px_rgba(0,97,255,0.28)]"
                                  : "border-[#E7E7E7] bg-white hover:border-primary-300 hover:bg-[#FAFBFD]"
                              }`}
                            >
                              <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-3.5">
                                <div
                                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                    selected
                                      ? "bg-primary-1000 text-white shadow-xs"
                                      : "bg-primary-50 text-primary-1000"
                                  }`}
                                >
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-[15px] font-extrabold text-carbon-1000">
                                    <span className="font-mono text-primary-1000">
                                      {stage.step} ·
                                    </span>{" "}
                                    {stage.title}
                                  </div>
                                  <div className="mt-0.5 text-[13px] text-carbon-600">
                                    {stage.subtitle}
                                  </div>
                                </div>
                              </div>

                              <span
                                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1 font-mono text-[11px] font-extrabold ${
                                  selected
                                    ? "bg-primary-1000 text-white"
                                    : "border border-emerald-200 bg-emerald-50 text-emerald-800"
                                }`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    selected ? "bg-white" : "bg-emerald-500"
                                  }`}
                                />
                                {stage.badge}
                              </span>
                            </button>

                            {idx < arr.length - 1 && (
                              <div
                                aria-hidden="true"
                                className="my-0.5 flex h-3.5 items-center"
                              >
                                <div
                                  style={{
                                    marginLeft: 35,
                                    width: 2,
                                    height: "100%",
                                    backgroundImage:
                                      "repeating-linear-gradient(to bottom, #80B0FF 0px, #80B0FF 3px, transparent 3px, transparent 6px)",
                                  }}
                                />
                              </div>
                            )}
                          </React.Fragment>
                        );
                      }
                    )}
                  </div>

                  {/* Active Stage Verification Panel */}
                  <div
                    key={activeStage}
                    className="airsend-panel-enter mt-5 rounded-2xl border border-primary-200 bg-[#F4F8FF] p-4 sm:p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-primary-1000">
                        Active Inspection · Stage {currentStage.step}:{" "}
                        {currentStage.title}
                      </span>
                      <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700 ring-1 ring-emerald-200">
                        ✓ {currentStage.badge}
                      </span>
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-carbon-800">
                      {currentStage.summary}
                    </p>

                    <ul className="mt-3 space-y-2 border-t border-primary-100 pt-3 text-[13px] font-semibold text-carbon-900">
                      {currentStage.technicalProof.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 (#access-governance) — MAILBOX ACCESS GOVERNANCE
         ===================================================================== */}
      <section
        id="access-governance"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
            The 4-Hour Mailbox Access Rule
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Who controls console access to company mail?{" "}
            <span className="text-primary-1000">Your organisation does.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Administrative roles manage domains, seats, and delivery—never
            unrestricted inbox reading. Every temporary mailbox view follows a
            strict four-step governance workflow:
          </p>
        </div>

        {/* Universal 4-Stage Access Governance Workflow Bar */}
        <div
          data-reveal="up"
          data-delay="155"
          className="mx-auto mt-8 max-w-5xl rounded-2xl border border-primary-100 bg-[#F5F8FF] p-3.5 sm:p-4"
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                label: "Access Request",
                note: "1 mailbox + written reason",
              },
              {
                num: "02",
                label: "Approval",
                note: "Owner or Dual-Gate sign-off",
              },
              {
                num: "03",
                label: "Temporary Access",
                note: "Read-only · ≤ 4 hours max",
              },
              {
                num: "04",
                label: "Audit Record",
                note: "Every viewed thread logged",
              },
            ].map((w, idx) => (
              <div
                key={w.num}
                className="relative flex items-center gap-3 rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2.5"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary-1000 font-mono text-[11px] font-extrabold text-white">
                  {w.num}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-extrabold text-carbon-1000">
                    {w.label}
                  </div>
                  <div className="truncate text-[11px] text-carbon-500">
                    {w.note}
                  </div>
                </div>
                {idx < 3 && (
                  <ArrowRight className="ml-auto hidden h-3.5 w-3.5 shrink-0 text-primary-400 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 3 Clear Administrative Role Permission Cards */}
        <div
          data-stagger="90"
          className="mt-7 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {[
            {
              roleNum: "01",
              actor: "Workspace Owner",
              icon: ShieldCheckFillIcon,
              gateBadge: "Recorded Owner Grant",
              gateColor: "bg-primary-50 text-primary-1000",
              summary:
                "Holds final authority over mailbox access approvals across the workspace.",
              rules: [
                {
                  stage: "Request",
                  text: "Selects 1 mailbox and records ticket or business reason",
                },
                {
                  stage: "Approval",
                  text: "Opens grant directly under Owner credentials & MFA",
                },
                {
                  stage: "Boundary",
                  text: "Read-only session auto-expires in ≤ 4 hours",
                },
              ],
              highlight: false,
            },
            {
              roleNum: "02",
              actor: "Authorised Administrator",
              icon: UsersFillIcon,
              gateBadge: "Owner Approval Required",
              gateColor: "bg-primary-1000 text-white",
              summary:
                "Manages daily email operations without automatic permission to open private mail.",
              rules: [
                {
                  stage: "Request",
                  text: "Submits a single-mailbox request with written reason",
                },
                {
                  stage: "Approval",
                  text: "Blocked until the Workspace Owner explicitly approves",
                },
                {
                  stage: "Boundary",
                  text: "Owner can revoke the 4-hour read-only grant anytime",
                },
              ],
              highlight: false,
            },
            {
              roleNum: "03",
              actor: "AirSend Staff or Reseller",
              icon: BriefcaseFillIcon,
              gateBadge: "Dual-Gate Approval",
              gateColor: "bg-white text-primary-1000",
              summary:
                "Support engineers and partners cannot view customer mail unilaterally.",
              rules: [
                {
                  stage: "Request",
                  text: "Requests diagnostic access for 1 specific mailbox",
                },
                {
                  stage: "Gate 1",
                  text: "An authorised AirSend reviewer must approve first",
                },
                {
                  stage: "Gate 2",
                  text: "Your Workspace Owner makes the final decision",
                },
              ],
              highlight: true,
            },
          ].map((lane) => {
            const RoleIcon = lane.icon;
            return (
              <div
                key={lane.actor}
                className={`flex flex-col justify-between rounded-[28px] p-6 sm:p-7 ${
                  lane.highlight
                    ? "airsend-blue-card text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.42)]"
                    : "border border-[#E7E7E7] bg-white text-carbon-1000 shadow-[0_12px_32px_-16px_rgba(16,16,16,0.08)]"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        lane.highlight
                          ? "bg-white/15 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      <RoleIcon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[11px] font-extrabold ${lane.gateColor}`}
                    >
                      {lane.gateBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold">
                    <span
                      className={`font-mono ${
                        lane.highlight ? "text-primary-100" : "text-primary-1000"
                      }`}
                    >
                      {lane.roleNum}.
                    </span>{" "}
                    {lane.actor}
                  </h3>

                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      lane.highlight ? "text-primary-100" : "text-carbon-600"
                    }`}
                  >
                    {lane.summary}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {lane.rules.map((r) => (
                      <div
                        key={r.stage}
                        className={`rounded-2xl p-3 text-[13px] ${
                          lane.highlight
                            ? "border border-white/15 bg-white/10 text-white"
                            : "border border-[#E7E7E7] bg-[#FAFBFD] text-carbon-800"
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] font-extrabold uppercase ${
                            lane.highlight
                              ? "text-primary-100"
                              : "text-primary-1000"
                          }`}
                        >
                          {r.stage}
                        </span>
                        <div className="mt-0.5 font-semibold">{r.text}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-5 flex items-center gap-2 border-t pt-4 text-[13px] font-bold ${
                    lane.highlight
                      ? "border-white/15 text-primary-100"
                      : "border-carbon-100 text-primary-1000"
                  }`}
                >
                  <ClockFillIcon className="h-4 w-4 shrink-0" />
                  <span>Read-only · 1 mailbox · Auto-expires ≤ 4 hrs</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prominent Interactive Grant Revocation Demo Console */}
        <div
          id="grant-demo"
          data-reveal="showcase"
          className="airsend-window-shadow mt-8 scroll-mt-28 overflow-hidden rounded-[28px] border border-primary-200 bg-white"
        >
          {/* Console Chrome Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F4F8FF] px-5 py-3.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white ${
                  grantRevoked ? "bg-carbon-900" : "bg-primary-1000"
                }`}
              >
                {grantRevoked ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <ClockFillIcon className="h-4 w-4" />
                )}
              </div>
              <div>
                <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                  Interactive Grant Revocation Demo
                </div>
                <div className="text-sm font-extrabold text-carbon-1000">
                  Temporary Mailbox Access Grant · #GA-409
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-extrabold ${
                  grantRevoked
                    ? "bg-carbon-100 text-carbon-800 ring-1 ring-carbon-300"
                    : "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    grantRevoked ? "bg-carbon-500" : "bg-emerald-500"
                  }`}
                />
                {grantRevoked
                  ? "REVOKED EARLY · SESSION TERMINATED"
                  : "ACTIVE READ-ONLY · 03h 21m LEFT"}
              </span>

              {!grantRevoked ? (
                <button
                  type="button"
                  onClick={() => setGrantRevoked(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-carbon-1000 px-4 py-2 text-[13px] font-extrabold text-white shadow-xs transition-all hover:bg-carbon-900"
                >
                  <ShieldAlert className="h-4 w-4 text-amber-400" />
                  Revoke Grant Early
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setGrantRevoked(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-white px-4 py-2 text-[13px] font-extrabold text-carbon-900 transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Grant
                </button>
              )}
            </div>
          </div>

          {/* Structured 5-Field Governance Inspector Body */}
          <div className="p-5 sm:p-6">
            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Requested By
                </div>
                <div className="mt-1 text-sm font-extrabold text-carbon-1000">
                  Maya Lin (Office Manager)
                </div>
                <div className="font-mono text-[11px] text-carbon-600">
                  maya@kestrelsupply.com
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Approved By
                </div>
                <div className="mt-1 text-sm font-extrabold text-carbon-1000">
                  Marcus Cole (Owner)
                </div>
                <div className="font-mono text-[11px] text-emerald-700">
                  ✓ Authenticator MFA Verified
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Target &amp; Business Reason
                </div>
                <div className="mt-1 font-mono text-[13px] font-extrabold text-carbon-1000">
                  samira@kestrelsupply.com
                </div>
                <div className="text-[11px] text-carbon-600">
                  Ticket #INC-204 · Supplier contract handover
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Access Duration
                </div>
                <div className="mt-1 text-sm font-extrabold text-carbon-1000">
                  {grantRevoked
                    ? "Closed at 38m 16s"
                    : "4 Hours Max (Read-Only)"}
                </div>
                <div className="text-[11px] text-carbon-600">
                  {grantRevoked
                    ? "Terminated early by Workspace Owner"
                    : "Auto-closes when 4h timer expires"}
                </div>
              </div>
            </div>

            {/* Recorded Audit Trail Outcome Strip */}
            <div
              className={`mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-[13px] transition-colors ${
                grantRevoked
                  ? "border-primary-200 bg-primary-50/65 text-carbon-900"
                  : "border-[#E7E7E7] bg-white text-carbon-700"
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                <span>
                  <strong className="text-carbon-1000">
                    Recorded Activity:
                  </strong>{" "}
                  {grantRevoked ? (
                    <>
                      Read-only session terminated immediately and event{" "}
                      <span className="font-mono font-bold text-primary-1000">
                        mailbox_access.revoked_early
                      </span>{" "}
                      sealed into the linked-hash audit log.
                    </>
                  ) : (
                    <>
                      1 thread viewed (Read-Only) — every grant opening, view,
                      and revocation is recorded permanently in the audit log.
                    </>
                  )}
                </span>
              </div>
              <span className="font-mono text-[11px] font-bold text-primary-1000">
                Audit Entry #2081–2083
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
