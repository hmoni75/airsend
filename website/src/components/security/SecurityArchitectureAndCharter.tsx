"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  Smartphone,
  Link2,
  AlertTriangle,
  RotateCcw,
  KeyRound,
  Laptop,
  ArrowDown,
  ShieldAlert,
  Check,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ShieldCheckFillIcon,
  LockFillIcon,
  EyeOffFillIcon,
  FileCheckFillIcon,
  SparklesFillIcon,
  GlobeFillIcon,
  MailFillIcon,
  ClockFillIcon,
} from "@/components/icons/FillIcons";

export function SecurityArchitectureAndCharter() {
  const [tamperSimulated, setTamperSimulated] = useState(false);
  const [ctaDemoRevoked, setCtaDemoRevoked] = useState(false);

  return (
    <>
      {/* =====================================================================
          SECTION 03 — LAYERED DEFENSE ARCHITECTURE (Cohesive 4-Layer System)
         ===================================================================== */}
      <section
        id="layered-defense"
        className="scroll-mt-28 border-y border-primary-100 bg-[linear-gradient(180deg,#F4F8FF_0%,#EEF3FF_50%,#F6F9FF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              4-Layer Defense Architecture
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Built into storage, sessions,{" "}
              <span className="text-primary-1000">
                and cryptographic logs.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Every workspace combines database-level tenant isolation,
              device-revocable authentication, encrypted storage, and
              tamper-evident audit chains.
            </p>
          </div>

          {/* Unifying 4-Layer Architecture Connector Ribbon */}
          <div
            data-reveal="up"
            data-delay="155"
            className="mx-auto mt-8 max-w-5xl rounded-2xl border border-primary-100 bg-white/90 px-4 py-3 shadow-2xs"
          >
            <div className="grid grid-cols-2 gap-2.5 text-[13px] font-extrabold lg:grid-cols-4">
              {[
                { num: "01", name: "Infrastructure", tone: "bg-primary-1000 text-white" },
                { num: "02", name: "Access & Devices", tone: "bg-primary-50 text-primary-1000" },
                { num: "03", name: "Encryption", tone: "bg-indigo-50 text-indigo-700" },
                { num: "04", name: "Audit Trail", tone: "bg-carbon-1000 text-white" },
              ].map((l) => (
                <div
                  key={l.num}
                  className="flex items-center gap-2.5 rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-2"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] ${l.tone}`}
                  >
                    {l.num}
                  </span>
                  <span className="truncate text-carbon-900">{l.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ROW 1: Layer 01 Infrastructure (7 cols Blue) + Layer 02 Access & Devices (5 cols White) */}
          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            {/* LAYER 01 — Infrastructure (Signature AirSend Blue) */}
            <div
              data-reveal="left"
              className="airsend-blue-card flex flex-col justify-between rounded-[28px] p-6 text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.4)] sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[13px] font-extrabold text-white ring-1 ring-white/25">
                    <Database className="h-3.5 w-3.5 shrink-0" />
                    Layer 01 · Infrastructure
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-50">
                    PostgreSQL RLS
                  </span>
                </div>

                <h3 className="mt-4 text-2xl leading-snug font-extrabold text-white">
                  Database tenant isolation &amp; three separated operating
                  surfaces
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-100">
                  Day-to-day inbox use, organization administration, and
                  partner provisioning run on separate role-scoped portals over
                  isolated tenant records:
                </p>

                {/* 3 Separated Operating Surfaces */}
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      portal: "Webmail",
                      host: "mail.airsend.org",
                      scope: "Employee inbox, contacts & Outbox",
                      tag: "Employee Surface",
                    },
                    {
                      portal: "Workspace",
                      host: "workspace.airsend.org",
                      scope: "Domains, seats, roles & SMTP traces",
                      tag: "Admin Surface",
                    },
                    {
                      portal: "Partner Console",
                      host: "partner.airsend.org",
                      scope: "Client provisioning & dual-gate support",
                      tag: "Reseller Surface",
                    },
                  ].map((s) => (
                    <div
                      key={s.portal}
                      className="rounded-2xl border border-white/20 bg-white/12 p-4"
                    >
                      <span className="inline-block rounded-md bg-white/20 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                        {s.tag}
                      </span>
                      <div className="mt-2 text-base font-extrabold text-white">
                        {s.portal}
                      </div>
                      <div className="font-mono text-[11px] font-semibold text-primary-100">
                        {s.host}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-snug text-white/95">
                        {s.scope}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Connected Database Isolation Boundary Bar */}
              <div className="mt-5 rounded-2xl bg-white p-4 text-carbon-1000 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-primary-1000">
                    <Database className="h-4 w-4 shrink-0" />
                    PostgreSQL Row-Level Security (RLS) Boundary
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                    Client-Owned Authority
                  </span>
                </div>
                <p className="mt-1 text-[13px] text-carbon-700">
                  Access policies enforce tenant record separation—even
                  partner-provisioned clients retain their own isolated
                  workspace and Owner control.
                </p>
              </div>
            </div>

            {/* LAYER 02 — Access & Devices (Crisp White Authentication Interface) */}
            <div
              data-reveal="right"
              data-delay="85"
              className="flex flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-[0_14px_36px_-16px_rgba(16,16,16,0.08)] sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-extrabold text-primary-1000">
                    <Smartphone className="h-3.5 w-3.5 shrink-0" />
                    Layer 02 · Access &amp; Devices
                  </span>
                  <span className="font-mono text-[11px] font-extrabold text-emerald-700">
                    Instant Revocation
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-extrabold text-carbon-1000">
                  Authenticator MFA, device sessions &amp; app passwords
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                  Enforce strong sign-in policies and revoke compromised
                  devices individually:
                </p>

                {/* Structured Security Control Cards */}
                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-primary-100 bg-[#F5F9FF] px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheckFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          Authenticator MFA Requirement
                        </div>
                        <div className="text-[11px] text-carbon-600">
                          TOTP verification across staff &amp; admins
                        </div>
                      </div>
                    </div>
                    <span className="rounded-lg bg-primary-1000 px-2.5 py-1 font-mono text-[10px] font-extrabold text-white">
                      Enforced
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <KeyRound className="h-4 w-4 shrink-0 text-indigo-600" />
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          Per-Device IMAP/SMTP App Passwords
                        </div>
                        <div className="text-[11px] text-carbon-600">
                          Revoke one token without breaking other apps
                        </div>
                      </div>
                    </div>
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-extrabold text-indigo-700">
                      Scoped
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-3">
                    <div className="flex items-center gap-2.5">
                      <Laptop className="h-4 w-4 shrink-0 text-emerald-700" />
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          Webmail Sessions &amp; Desktop Wipe
                        </div>
                        <div className="text-[11px] text-carbon-600">
                          Sign out browsers or wipe enrolled offline DB
                        </div>
                      </div>
                    </div>
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-extrabold text-emerald-700">
                      Ready
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 text-[11px] leading-relaxed text-carbon-600">
                <strong className="text-carbon-900">Transparent scope:</strong>{" "}
                Remote wipe clears the enrolled AirSend Desktop encrypted
                database; files exported separately to disk remain governed by
                OS disk encryption.
              </div>
            </div>
          </div>

          {/* ROW 2: Layer 03 Encryption Visualization (5 cols) + Layer 04 Dark Audit Trail (7 cols) */}
          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            {/* LAYER 03 — Encryption (Bespoke Data-Protection Visualization Replacing Stock Photo) */}
            <div
              data-reveal="left"
              className="flex flex-col justify-between rounded-[28px] border border-primary-200 bg-[linear-gradient(160deg,#EFF5FF_0%,#FFFFFF_55%,#F3F4FF_100%)] p-6 shadow-[0_16px_40px_-16px_rgba(0,97,255,0.16)] sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-1000 px-3 py-1 text-[13px] font-extrabold text-white">
                    <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Layer 03 · Encryption
                  </span>
                  <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                    Content &amp; File Shield
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-extrabold text-carbon-1000">
                  Encrypted before storage. Isolated when opened.
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                  Files and untrusted message markup pass through dedicated
                  protection layers before reaching storage or readers:
                </p>

                {/* Meaningful 3-Stage Data-Protection Architecture Diagram */}
                <div className="mt-4 space-y-2">
                  <div className="rounded-2xl border border-primary-100 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                        <ShieldCheckFillIcon className="h-4 w-4 text-emerald-600" />
                        1. Pipeline Attachment Scan
                      </span>
                      <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        Clean Verdict
                      </span>
                    </div>
                    <div className="mt-1 text-[13px] text-carbon-600">
                      Downloads wait until automated malware scanning completes
                    </div>
                  </div>

                  <div className="flex justify-center text-primary-400">
                    <ArrowDown className="h-4 w-4" />
                  </div>

                  <div className="rounded-2xl border border-primary-200 bg-primary-50/60 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                        <LockFillIcon className="h-4 w-4 text-primary-1000" />
                        2. Pre-Storage Encryption
                      </span>
                      <span className="rounded-md bg-primary-1000 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                        Encrypted Blob
                      </span>
                    </div>
                    <div className="mt-1 text-[13px] text-carbon-700">
                      Application encrypts attachments before writing to object
                      storage
                    </div>
                  </div>

                  <div className="flex justify-center text-primary-400">
                    <ArrowDown className="h-4 w-4" />
                  </div>

                  <div className="rounded-2xl border border-indigo-100 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                        <EyeOffFillIcon className="h-4 w-4 text-indigo-600" />
                        3. Isolated HTML &amp; Tracker Block
                      </span>
                      <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-indigo-700">
                        Sandboxed
                      </span>
                    </div>
                    <div className="mt-1 text-[13px] text-carbon-600">
                      Sanitised frame strips scripts and pauses remote spy
                      images
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* LAYER 04 — Cryptographic Audit Trail (Dark Contrast Panel) */}
            <div
              data-reveal="showcase"
              data-delay="95"
              className="airsend-carbon-card flex flex-col justify-between rounded-[28px] p-6 text-white shadow-[0_24px_60px_-16px_rgba(16,16,16,0.5)] sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-500/40 bg-primary-1000/20 px-3 py-1 text-[13px] font-extrabold text-primary-300">
                      <Link2 className="h-3.5 w-3.5 shrink-0" />
                      Layer 04 · Cryptographic Audit Trail
                    </span>
                    <h3 className="mt-2.5 text-xl font-extrabold text-white sm:text-2xl">
                      Tamper-evident linked-hash administrative history
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTamperSimulated((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-extrabold transition-all ${
                      tamperSimulated
                        ? "bg-white text-carbon-1000 shadow-sm"
                        : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {tamperSimulated ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Restore Valid Chain
                      </>
                    ) : (
                      <>
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                        Simulate Log Tamper Test
                      </>
                    )}
                  </button>
                </div>

                {/* Readable Chained Event Records */}
                <div className="mt-4 space-y-2.5">
                  {/* Entry 2081 */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-extrabold text-primary-300">
                        Entry #2081 · Grant Approved
                      </span>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300">
                        ✓ Hash Verified
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[13px] font-bold text-white">
                      mailbox_access.approved (target: samira@kestrelsupply.com)
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-carbon-300">
                      <span>prev_hash: 0x31a9...f402</span>
                      <span className="text-emerald-300">
                        entry_hash: 0x8f44...c19b
                      </span>
                    </div>
                  </div>

                  {/* Entry 2082 (Tamper Target) */}
                  <div
                    className={`rounded-2xl border p-4 transition-colors ${
                      tamperSimulated
                        ? "border-rose-500/80 bg-rose-950/50"
                        : "border-white/12 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-extrabold ${
                          tamperSimulated ? "text-rose-300" : "text-primary-300"
                        }`}
                      >
                        {tamperSimulated
                          ? "Entry #2082 · Altered Record Detected"
                          : "Entry #2082 · Read-Only Thread View"}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                          tamperSimulated
                            ? "bg-rose-500/25 text-rose-200"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {tamperSimulated
                          ? "✕ Hash Mismatch"
                          : "✓ Hash Verified"}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[13px] font-bold text-white">
                      {tamperSimulated
                        ? "mailbox_access.thread_viewed [duration edited: 38m → 0m]"
                        : "mailbox_access.thread_viewed (duration: 38m, read_only)"}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-carbon-300">
                      <span>prev_hash: 0x8f44...c19b</span>
                      <span
                        className={
                          tamperSimulated ? "text-rose-300" : "text-emerald-300"
                        }
                      >
                        {tamperSimulated
                          ? "computed 0x00e1...994d ≠ expected 0x6c12...7a80"
                          : "entry_hash: 0x6c12...7a80"}
                      </span>
                    </div>
                  </div>

                  {/* Entry 2083 (Downstream Link) */}
                  <div
                    className={`rounded-2xl border p-4 transition-colors ${
                      tamperSimulated
                        ? "border-amber-400/70 bg-amber-950/35"
                        : "border-white/12 bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-extrabold ${
                          tamperSimulated
                            ? "text-amber-300"
                            : "text-primary-300"
                        }`}
                      >
                        {tamperSimulated
                          ? "Entry #2083 · Downstream Link Broken"
                          : "Entry #2083 · Early Grant Revocation"}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                          tamperSimulated
                            ? "bg-amber-500/25 text-amber-200"
                            : "bg-emerald-500/20 text-emerald-300"
                        }`}
                      >
                        {tamperSimulated
                          ? "⚠ Chain Invalidated"
                          : "✓ Hash Verified"}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[13px] font-bold text-white">
                      mailbox_access.revoked_early (actor:
                      marcus@kestrelsupply.com)
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-carbon-300">
                      prev_hash: 0x6c12...7a80
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-carbon-200">
                Each audit entry hashes the record before it—making any silent
                edit or deletion immediately detectable across downstream
                entries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — DATA PRIVACY & TRANSPARENT COMMITMENTS
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
              <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
              Data Privacy &amp; AI Transparency Charter
            </span>
            <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]">
              Plain-English commitments on{" "}
              <span className="text-primary-1000">
                your mail, AI, and exit rights.
              </span>
            </h2>
          </div>

          <a
            data-reveal="right"
            href={`mailto:${BRAND.emails.privacy}`}
            className="inline-flex items-center gap-2 self-start rounded-2xl border border-primary-200 bg-primary-50/75 px-4 py-3 text-[13px] font-extrabold text-primary-1000 shadow-2xs transition-colors hover:bg-primary-1000 hover:text-white"
          >
            <MailFillIcon className="h-4 w-4 shrink-0" />
            Privacy Enquiries: {BRAND.emails.privacy}
          </a>
        </div>

        {/* 6 Refined Privacy Commitment Cards */}
        <div
          data-stagger="80"
          className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              num: "01",
              icon: LockFillIcon,
              title: "You Own Your Correspondence",
              body: "Your organisation and its correspondents retain rights in the emails, attachments, and contact records stored in your workspace.",
              tag: "Customer Ownership",
            },
            {
              num: "02",
              icon: ShieldCheckFillIcon,
              title: "Zero Data Selling or Ad Profiling",
              body: "AirSend's privacy policy strictly rules out selling personal data or scanning business messages for targeted advertising.",
              tag: "Zero Ad Resale",
            },
            {
              num: "03",
              icon: SparklesFillIcon,
              title: "Opt-In, Human-Reviewed AI Only",
              body: "Prompts and selected thread context go to the configured AI provider only when invoked on an enabled seat, and staff always review output before sending.",
              tag: "Never Auto-Sends",
            },
            {
              num: "04",
              icon: FileCheckFillIcon,
              title: "Trash Retention & Recovery",
              body: "Messages moved to Trash remain restorable within the stated retention window so accidental deletions can be recovered cleanly.",
              tag: "Safe Recovery Window",
            },
            {
              num: "05",
              icon: GlobeFillIcon,
              title: "100% Standard Export Portability",
              body: "While mailboxes remain active, copy messages via any standard IMAP client, export contacts as CSV or vCard (.vcf), and download invoices freely.",
              tag: "IMAP · CSV · vCard",
            },
            {
              num: "06",
              icon: MailFillIcon,
              title: "Direct Human Security Channel",
              body: `Open support tickets straight inside Webmail or Workspace, or reach our privacy and security team directly at ${BRAND.emails.privacy}.`,
              tag: BRAND.emails.privacy,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group flex flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-[0_12px_30px_-16px_rgba(16,16,16,0.08)] transition-all duration-250 hover:-translate-y-0.5 hover:border-primary-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[13px] font-extrabold text-carbon-400">
                      {card.num}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-carbon-700">
                    {card.body}
                  </p>
                </div>

                <div className="mt-5 border-t border-carbon-100 pt-3">
                  <span className="inline-block rounded-lg bg-[#F5F8FF] px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                    {card.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — SECURITY CONVERSION
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
            <ShieldCheckFillIcon className="h-3.5 w-3.5" />
            Verifiable Security &amp; Governance
          </span>

          <h2 className="mx-auto mt-1.5 max-w-3xl text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
            See how AirSend protects your business email.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-primary-100">
            Explore our mailbox access controls, security architecture, and
            privacy safeguards in action.
          </p>

          {/* 3 Conversion CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Secure Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/privacy"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Explore Security Details
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              Contact Security Team
            </Link>
          </div>

          {/* Compact Secondary Interactive 4-Hour Mailbox Access Demo Bar */}
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/25 bg-white/12 px-4 py-3 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 text-[13px]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
                  {ctaDemoRevoked ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ClockFillIcon className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <div className="font-extrabold text-white">
                    {ctaDemoRevoked
                      ? "4-Hour Grant Revoked Early · Audit Entry Sealed"
                      : "4-Hour Read-Only Mailbox Access Demo (#GA-409)"}
                  </div>
                  <div className="text-[11px] text-primary-100">
                    {ctaDemoRevoked
                      ? "Session closed immediately — inspect the full governance demo above"
                      : "Test early Owner revocation or jump to the full interactive inspector"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCtaDemoRevoked((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[11px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-50"
                >
                  {ctaDemoRevoked ? (
                    <>
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="h-3.5 w-3.5 text-amber-500" />
                      Test Revoke
                    </>
                  )}
                </button>
                <a
                  href="#grant-demo"
                  className="rounded-xl border border-white/30 px-3 py-1.5 text-[11px] font-extrabold text-white transition-colors hover:bg-white/15"
                >
                  Open Demo ↑
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
