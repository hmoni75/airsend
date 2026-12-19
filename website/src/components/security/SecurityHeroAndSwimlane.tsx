"use client";

import React, { useState } from "react";
import Link from "next/link";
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
} from "@/components/icons/FillIcons";

type PipelineStageId = "tls" | "scan" | "encrypt" | "frame";

interface PipelineStage {
  id: PipelineStageId;
  step: string;
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  technicalProof: string[];
}

const PIPELINE_STAGES: Record<PipelineStageId, PipelineStage> = {
  tls: {
    id: "tls",
    step: "01",
    title: "TLS Transport & Sender Authentication",
    badge: "In Transit",
    icon: LockFillIcon,
    summary:
      "Every browser Webmail session and IMAP/SMTP client connection negotiates modern TLS encryption while inbound/outbound domains validate SPF, DKIM, and DMARC.",
    technicalProof: [
      "TLS encryption enforced on Webmail, IMAP, and SMTP endpoints",
      "Guided 2048-bit DKIM signing, SPF alignment & DMARC verification",
      "Custom webmail.yourdomain.com served over managed HTTPS",
    ],
  },
  scan: {
    id: "scan",
    step: "02",
    title: "Pipeline Attachment Scan Verdict",
    badge: "Pre-Delivery Gate",
    icon: ShieldCheckFillIcon,
    summary:
      "Incoming attachments are held in the processing pipeline until an automated security scan verdict returns clean—preventing premature download of unverified payloads.",
    technicalProof: [
      "Attachments wait for pipeline scan verdict before user download",
      "Clear scan-status badge surfaced directly inside Webmail threads",
      "Sender blocking & incoming filter rules stop repeat abuse",
    ],
  },
  encrypt: {
    id: "encrypt",
    step: "03",
    title: "Pre-Storage Encryption & PostgreSQL RLS",
    badge: "At Rest",
    icon: FileCheckFillIcon,
    summary:
      "Application-managed attachments are encrypted before being written to object storage, while PostgreSQL Row-Level Security (RLS) policies isolate every tenant's metadata.",
    technicalProof: [
      "Attachments encrypted by the application prior to object storage",
      "Database access policies enforce strict multi-tenant record isolation",
      "Restorable Trash retention window protects against accidental deletion",
    ],
  },
  frame: {
    id: "frame",
    step: "04",
    title: "Sanitised Isolated Frame & Tracker Block",
    badge: "In Webmail",
    icon: EyeOffFillIcon,
    summary:
      "Untrusted email HTML is sanitised and rendered inside an isolated browser frame, pausing remote spy pixels and external tracking images by default.",
    technicalProof: [
      "Active scripts & unsafe markup stripped before rendering",
      "Isolated HTML frame prevents cross-origin DOM access",
      "Remote tracking images blocked until explicitly allowed by the reader",
    ],
  },
};

export function SecurityHeroAndSwimlane() {
  const [activeStage, setActiveStage] = useState<PipelineStageId>("scan");
  const [grantRevoked, setGrantRevoked] = useState(false);

  const currentStage = PIPELINE_STAGES[activeStage];

  return (
    <>
      {/* SECTION 1: Distinct High-Trust Split Security Hero + Interactive 4-Stage Message Defense Pipeline */}
      <section className="border-b border-primary-100 bg-gradient-to-b from-white via-primary-50/30 to-primary-50/65 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Security Positioning, CTAs & 4-Pillar Trust Ledger */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-semibold text-carbon-500">
                  <Link
                    href="/"
                    className="transition-colors hover:text-primary-1000"
                  >
                    AirSend Platform
                  </Link>
                  <span className="text-carbon-300">/</span>
                  <span className="font-bold text-carbon-900">
                    Security &amp; Governance
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80">
                    <ShieldCheckFillIcon className="h-3 w-3 shrink-0" />
                    Verifiable Oversight
                  </span>
                </div>

                <h1
                  data-reveal="up"
                  data-delay="85"
                  className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
                >
                  Enterprise protection and{" "}
                  <span className="text-primary-1000">
                    verifiable mailbox privacy.
                  </span>
                </h1>

                <p
                  data-reveal="up"
                  data-delay="165"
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
                  data-delay="235"
                  className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
                >
                  <a
                    href={BRAND.portals.workspaceRegister}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                  >
                    Create Secure Workspace
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#access-governance"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-6 py-3.5 text-sm font-bold text-carbon-900 transition-all hover:border-primary-300 hover:text-primary-1000"
                  >
                    Inspect 4-Hour Access Rule
                  </a>
                </div>
              </div>

              {/* Bottom-Left 2x2 Hard Security Invariants */}
              <div
                data-stagger="75"
                className="mt-8 grid grid-cols-2 gap-3.5"
              >
                {[
                  {
                    stat: "Max 4 hrs",
                    label: "Read-only audited mailbox access window",
                  },
                  {
                    stat: "Dual-Gate",
                    label: "AirSend reviewer + Owner staff approval",
                  },
                  {
                    stat: "Linked-Hash",
                    label: "Tamper-evident admin audit history",
                  },
                  {
                    stat: "0 Data Sold",
                    label: "No ad targeting or personal data resale",
                  },
                ].map((item) => (
                  <div
                    key={item.stat}
                    className="rounded-2xl border border-primary-100 bg-white p-4 shadow-2xs"
                  >
                    <div className="font-mono text-lg font-extrabold text-primary-1000 sm:text-xl">
                      {item.stat}
                    </div>
                    <div className="mt-0.5 text-[13px] leading-snug font-medium text-carbon-600">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Full-Height Interactive 4-Stage Message Defense Pipeline */}
            <div
              data-reveal="showcase"
              data-delay="140"
              className="flex flex-col lg:col-span-6"
            >
              <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        End-to-End Message Defense Pipeline
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                        Click any defense stage to inspect active safeguards
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                      4 Layers Active
                    </span>
                  </div>

                  {/* 4 Connected Pipeline Steps with Centered Vertical Dotted Lines */}
                  <div className="mt-4 flex flex-col">
                    {(Object.keys(PIPELINE_STAGES) as PipelineStageId[]).map(
                      (key, idx, arr) => {
                        const stage = PIPELINE_STAGES[key];
                        const Icon = stage.icon;
                        const selected = activeStage === key;
                        return (
                          <React.Fragment key={key}>
                            <button
                              type="button"
                              onClick={() => setActiveStage(key)}
                              className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all ${
                                selected
                                  ? "border-primary-1000 bg-primary-50/75 shadow-2xs"
                                  : "border-carbon-100 bg-carbon-50/35 hover:border-primary-200 hover:bg-white"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                                    selected
                                      ? "bg-primary-1000 text-white"
                                      : "bg-primary-50 text-primary-1000"
                                  }`}
                                >
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-[13px] font-extrabold text-carbon-1000">
                                    <span className="font-mono text-primary-1000">
                                      {stage.step} ·
                                    </span>{" "}
                                    {stage.title}
                                  </div>
                                </div>
                              </div>
                              <span
                                className={`shrink-0 rounded-lg px-2.5 py-1 text-[10px] font-extrabold ${
                                  selected
                                    ? "bg-primary-1000 text-white"
                                    : "bg-white text-carbon-600"
                                }`}
                              >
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
                                    marginLeft: 32,
                                    width: 2,
                                    height: "100%",
                                    backgroundImage:
                                      "repeating-linear-gradient(to bottom, #99C0FF 0px, #99C0FF 3px, transparent 3px, transparent 6px)",
                                  }}
                                />
                              </div>
                            )}
                          </React.Fragment>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* Selected Stage Technical Proof Detail Panel */}
                <div
                  key={activeStage}
                  className="airsend-panel-enter mt-4 rounded-2xl border border-primary-100 bg-primary-50/55 p-4"
                >
                  <div className="flex items-center justify-between text-[13px] font-extrabold text-primary-1000">
                    <span>
                      Stage {currentStage.step} · {currentStage.title}
                    </span>
                    <span className="font-mono text-[10px] uppercase">
                      {currentStage.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-700">
                    {currentStage.summary}
                  </p>
                  <ul className="mt-3 space-y-1.5 text-[11px] font-semibold text-carbon-900">
                    {currentStage.technicalProof.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <CheckCircleFillIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (#access-governance): Visual Swimlane — "Who Controls Access to Company Mail?" */}
      <section
        id="access-governance"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
            The 4-Hour Mailbox Access Rule
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Who controls console access to company mail?{" "}
            <span className="text-primary-1000">Your organisation does.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Administrative roles manage domains, seats, and delivery diagnostics
            —they do <strong>not</strong> automatically grant permission to read
            employee inboxes. Every console mailbox view must pass one of three
            audited approval paths:
          </p>
        </div>

        {/* 3 Equal-Height Governance Swimlane Cards */}
        <div
          data-stagger="95"
          className="mt-10 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {[
            {
              path: "Path 01 · Direct Owner Governance",
              actor: "Workspace Owner",
              gateBadge: "1-Step Recorded Grant",
              gateColor: "bg-primary-50 text-primary-1000",
              steps: [
                "Owner selects 1 target mailbox in Workspace → Mailbox Access",
                "Enters mandatory support ticket / business reason & window (≤ 4h)",
                "Read-only session opens and logs every thread access",
              ],
              highlight: false,
            },
            {
              path: "Path 02 · Internal Admin Request",
              actor: "Authorised Administrator",
              gateBadge: "Owner Approval Gate",
              gateColor: "bg-primary-1000 text-white",
              steps: [
                "Admin submits a scoped request for 1 specific mailbox + reason",
                "Gate: Workspace Owner reviews and explicitly approves or declines",
                "If approved, read-only access expires automatically in ≤ 4 hours",
              ],
              highlight: false,
            },
            {
              path: "Path 03 · Vendor or Partner Support",
              actor: "AirSend Staff or Reseller",
              gateBadge: "Dual-Gate Approval",
              gateColor: "bg-white text-primary-1000",
              steps: [
                "Support / partner requests temporary diagnostic view for 1 mailbox",
                "Gate 1: An authorised AirSend reviewer must approve first",
                "Gate 2: Your Workspace Owner makes the final approval decision",
              ],
              highlight: true,
            },
          ].map((lane) => (
            <div
              key={lane.actor}
              className={`flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                lane.highlight
                  ? "airsend-blue-card text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.42)]"
                  : "airsend-soft-shadow border border-carbon-100 bg-white text-carbon-1000"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`text-[11px] font-extrabold tracking-wider uppercase ${
                      lane.highlight ? "text-primary-100" : "text-carbon-500"
                    }`}
                  >
                    {lane.path}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${lane.gateColor}`}
                  >
                    {lane.gateBadge}
                  </span>
                </div>

                <h3 className="mt-3 flex items-center gap-2 text-xl font-extrabold">
                  <UsersFillIcon
                    className={`h-5 w-5 shrink-0 ${
                      lane.highlight ? "text-white" : "text-primary-1000"
                    }`}
                  />
                  {lane.actor}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {lane.steps.map((st, i) => (
                    <div
                      key={st}
                      className={`flex items-start gap-2.5 rounded-2xl p-3 text-[13px] leading-relaxed ${
                        lane.highlight
                          ? "border border-white/15 bg-white/10 text-white"
                          : "border border-carbon-100 bg-carbon-50/45 text-carbon-800"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-extrabold ${
                          lane.highlight
                            ? "bg-white text-primary-1000"
                            : "bg-primary-100 text-primary-1000"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="font-medium">{st}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`mt-5 flex items-center gap-1.5 border-t pt-4 text-[13px] font-bold ${
                  lane.highlight
                    ? "border-white/15 text-primary-100"
                    : "border-carbon-100 text-primary-1000"
                }`}
              >
                <ClockFillIcon className="h-3.5 w-3.5 shrink-0" />
                Read-only · 1 mailbox · Auto-expires ≤ 4h
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Live Grant & Early Revocation Bar */}
        <div
          data-reveal="showcase"
          className="airsend-soft-shadow mt-8 rounded-3xl border border-primary-200 bg-primary-50/55 p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                  grantRevoked
                    ? "bg-carbon-900 text-white"
                    : "bg-primary-1000 text-white"
                }`}
              >
                {grantRevoked ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <ClockFillIcon className="h-5 w-5" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    Interactive Grant Revocation Demo
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                      grantRevoked
                        ? "bg-carbon-200 text-carbon-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {grantRevoked
                      ? "GRANT CLOSED EARLY · SESSION TERMINATED"
                      : "ACTIVE READ-ONLY GRANT · 03:21:44 LEFT"}
                  </span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-carbon-700 sm:text-sm">
                  {grantRevoked ? (
                    <>
                      Console session to{" "}
                      <strong className="font-mono text-carbon-1000">
                        samira@kestrelsupply.com
                      </strong>{" "}
                      closed immediately at <strong>38m 16s</strong>. Event{" "}
                      <span className="font-mono font-semibold text-primary-1000">
                        mailbox_access.revoked_early
                      </span>{" "}
                      sealed into the linked-hash audit log.
                    </>
                  ) : (
                    <>
                      Grant <strong>#GA-409</strong> · Requester:{" "}
                      <span className="font-mono">maya@kestrelsupply.com</span>{" "}
                      → Mailbox:{" "}
                      <span className="font-mono">
                        samira@kestrelsupply.com
                      </span>{" "}
                      · Ticket <strong>#INC-204</strong> (Owner-approved).
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {!grantRevoked ? (
                <button
                  type="button"
                  onClick={() => setGrantRevoked(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-carbon-1000 px-4 py-2.5 text-[13px] font-extrabold text-white transition-all hover:bg-carbon-900"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
                  Revoke Grant Early
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setGrantRevoked(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-carbon-200 bg-white px-4 py-2.5 text-[13px] font-extrabold text-carbon-900 transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Grant
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
