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
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ShieldCheckFillIcon,
  LockFillIcon,
  EyeOffFillIcon,
  FileCheckFillIcon,
  CheckCircleFillIcon,
  SparklesFillIcon,
  GlobeFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

export function SecurityArchitectureAndCharter() {
  const [tamperSimulated, setTamperSimulated] = useState(false);

  return (
    <>
      {/* SECTION 3: 4-Layer Technical Architecture Bento */}
      <section className="border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-block rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
            >
              4-Layer Defense Architecture
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              Built into storage, sessions,{" "}
              <span className="text-primary-1000">
                and cryptographic logs.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Every workspace combines database-level tenant isolation,
              device-revocable authentication, and tamper-evident audit chains.
            </p>
          </div>

          {/* Row 1: Layer 01 (7 cols Blue) + Layer 02 (5 cols White) */}
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Layer 01: Multi-Tenant PostgreSQL RLS & Surface Separation */}
            <div
              data-reveal="left"
              className="airsend-blue-card flex flex-col justify-between rounded-3xl p-6 text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.4)] sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[13px] font-extrabold text-white">
                    <Database className="h-3.5 w-3.5 shrink-0" />
                    Layer 01 · Multi-Tenant Isolation
                  </span>
                  <span className="font-mono text-[13px] font-bold text-primary-100">
                    PostgreSQL RLS
                  </span>
                </div>

                <h3 className="mt-4 text-2xl leading-snug font-extrabold text-white">
                  Database access policies &amp; three separated operating
                  surfaces
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-100">
                  Customer records are isolated at the database layer through
                  access policies, while day-to-day mail reading, workspace
                  administration, and reseller provisioning run across three
                  distinct, role-scoped portals:
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      portal: "Webmail",
                      host: "mail.airsend.org",
                      role: "Employee inbox, contacts & Outbox",
                    },
                    {
                      portal: "Workspace",
                      host: "workspace.airsend.org",
                      role: "Domains, seats, roles & SMTP traces",
                    },
                    {
                      portal: "Partner Console",
                      host: "partner.airsend.org",
                      role: "Client provisioning & dual-gate support",
                    },
                  ].map((s) => (
                    <div
                      key={s.portal}
                      className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                    >
                      <div className="text-[13px] font-extrabold text-white">
                        {s.portal}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] font-semibold text-primary-100">
                        {s.host}
                      </div>
                      <p className="mt-1.5 text-[11px] leading-snug text-white/90">
                        {s.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-[13px] font-semibold text-white">
                Partner-managed customers still retain their own isolated
                workspace and Workspace Owner authority.
              </div>
            </div>

            {/* Layer 02: Device MFA, App Passwords & Desktop Remote Wipe */}
            <div
              data-reveal="right"
              data-delay="95"
              className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[13px] font-extrabold text-primary-1000">
                    <Smartphone className="h-3.5 w-3.5 shrink-0" />
                    Layer 02 · Sessions &amp; Devices
                  </span>
                  <span className="font-mono text-[13px] font-bold text-carbon-500">
                    Instant Revocation
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-extrabold text-carbon-1000">
                  Authenticator MFA, per-device app passwords &amp; remote wipe
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-carbon-600 sm:text-sm">
                  Protect accounts across Webmail, laptops, and mobile IMAP apps
                  with granular revocation when a phone or laptop is lost:
                </p>

                <ul className="mt-4 space-y-2.5 text-[13px] text-carbon-800">
                  {[
                    "Require Authenticator MFA across employee and admin logins",
                    "Inspect and sign out active Webmail browser sessions remotely",
                    "Generate separate IMAP/SMTP app passwords per device and revoke one without breaking others",
                    "Trigger remote wipe on enrolled AirSend Desktop offline databases upon next connection",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircleFillIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-1000" />
                      <span className="leading-relaxed font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-2xl border border-carbon-100 bg-carbon-50/60 px-3.5 py-2.5 text-[11px] leading-snug text-carbon-600">
                <strong className="text-carbon-900">Transparent scope:</strong>{" "}
                Remote wipe clears the enrolled AirSend Desktop encrypted
                database; files exported separately to disk remain governed by
                your OS disk encryption.
              </div>
            </div>
          </div>

          {/* Row 2: Layer 03 (5 cols Editorial Photo + Webmail Shield) + Layer 04 (7 cols Carbon Interactive Hash Chain) */}
          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Layer 03: Workplace Photo + Isolated HTML & Attachment Encryption */}
            <div
              data-reveal="left"
              className="group airsend-soft-shadow relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl border border-primary-100 bg-white p-6 lg:col-span-5"
            >
              <img
                src="/images/security-workplace.jpg"
                alt="Team lead reviewing encrypted company correspondence"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-carbon-1000/90 via-carbon-1000/45 to-transparent"
              />

              <div className="relative z-10 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
                  <EyeOffFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Layer 03 · Content &amp; Attachment Shield
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-white">
                  Encrypted before storage. Isolated when opened.
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-100">
                  Attachments wait for a clean scan verdict and are encrypted
                  prior to object storage. Message HTML renders inside an
                  isolated frame with remote spy pixels blocked.
                </p>
              </div>
            </div>

            {/* Layer 04: Interactive Tamper-Evident Linked-Hash Audit Chain */}
            <div
              data-reveal="showcase"
              data-delay="95"
              className="airsend-carbon-card flex flex-col justify-between rounded-3xl p-6 text-white sm:p-8 lg:col-span-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold tracking-wider text-primary-400 uppercase">
                      <Link2 className="h-4 w-4 shrink-0" />
                      Layer 04 · Linked-Hash Audit Trail
                    </span>
                    <h3 className="mt-1 text-xl font-extrabold text-white">
                      Cryptographically chained administrative history
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setTamperSimulated((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-extrabold transition-all ${
                      tamperSimulated
                        ? "bg-white text-carbon-1000"
                        : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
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

                <div className="mt-4 space-y-2.5 font-mono text-[11px]">
                  {/* Entry 1 */}
                  <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-carbon-400">
                      <span className="font-bold text-primary-400">
                        Entry #2081 · Valid
                      </span>
                      <span>prev_hash: 0x31a9...f402</span>
                    </div>
                    <div className="mt-1 font-bold text-white">
                      mailbox_access.approved (target: samira@kestrelsupply.com)
                    </div>
                    <div className="mt-1 text-[10px] text-emerald-300">
                      entry_hash: 0x8f44...c19b ✓
                    </div>
                  </div>

                  {/* Entry 2 (Tamper Target) */}
                  <div
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      tamperSimulated
                        ? "border-rose-500/70 bg-rose-950/45"
                        : "border-white/10 bg-black/35"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                      <span
                        className={`font-bold ${
                          tamperSimulated ? "text-rose-300" : "text-primary-400"
                        }`}
                      >
                        {tamperSimulated
                          ? "Entry #2082 · ALTERED PAYLOAD DETECTED"
                          : "Entry #2082 · Valid"}
                      </span>
                      <span className="text-carbon-400">
                        prev_hash: 0x8f44...c19b
                      </span>
                    </div>
                    <div className="mt-1 font-bold text-white">
                      {tamperSimulated
                        ? "mailbox_access.thread_viewed [duration edited: 38m -> 0m]"
                        : "mailbox_access.thread_viewed (duration: 38m, read_only)"}
                    </div>
                    <div
                      className={`mt-1 text-[10px] ${
                        tamperSimulated ? "text-rose-300" : "text-emerald-300"
                      }`}
                    >
                      {tamperSimulated
                        ? "computed_hash: 0x00e1...994d ≠ expected 0x6c12...7a80 ✕"
                        : "entry_hash: 0x6c12...7a80 ✓"}
                    </div>
                  </div>

                  {/* Entry 3 (Downstream Chain Break Proof) */}
                  <div
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      tamperSimulated
                        ? "border-amber-400/60 bg-amber-950/30"
                        : "border-white/10 bg-black/35"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                      <span
                        className={`font-bold ${
                          tamperSimulated
                            ? "text-amber-300"
                            : "text-primary-400"
                        }`}
                      >
                        {tamperSimulated
                          ? "Entry #2083 · CHAIN LINK BROKEN"
                          : "Entry #2083 · Valid"}
                      </span>
                      <span className="text-carbon-400">
                        prev_hash: 0x6c12...7a80
                      </span>
                    </div>
                    <div className="mt-1 font-bold text-white">
                      mailbox_access.revoked_early (actor:
                      marcus@kestrelsupply.com)
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-carbon-300">
                Because each audit entry embeds the cryptographic hash of the
                entry before it, modifying or deleting any historical record
                breaks every downstream link.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Data Privacy, AI Transparency & Exit Portability Charter */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
              Data Privacy &amp; AI Transparency Charter
            </span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Plain-English commitments on{" "}
              <span className="text-primary-1000">
                your mail, AI, and exit rights.
              </span>
            </h2>
          </div>

          <a
            data-reveal="right"
            href={`mailto:${BRAND.emails.privacy}`}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-primary-200 bg-primary-50/70 px-4 py-2.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
          >
            <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
            Privacy Enquiries: {BRAND.emails.privacy}
          </a>
        </div>

        <div
          data-stagger="80"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              icon: LockFillIcon,
              title: "You Own Your Correspondence",
              body: "Your organisation and its correspondents retain rights in the emails, attachments, and contact records stored in your workspace.",
            },
            {
              icon: ShieldCheckFillIcon,
              title: "Zero Data Selling or Ad Profiling",
              body: "AirSend's privacy policy strictly rules out selling personal data or scanning business messages for targeted advertising.",
            },
            {
              icon: SparklesFillIcon,
              title: "Opt-In, Human-Reviewed AI Only",
              body: "Prompts and selected thread context go to the configured AI provider only when invoked on an enabled seat, and staff always review output before sending.",
            },
            {
              icon: FileCheckFillIcon,
              title: "Trash Retention & Recovery",
              body: "Messages moved to Trash remain restorable within the stated retention window so accidental deletions can be recovered cleanly.",
            },
            {
              icon: GlobeFillIcon,
              title: "100% Standard Exit Portability",
              body: "While mailboxes remain active, copy messages via any standard IMAP client, export contacts as CSV or vCard (.vcf), and download invoices freely.",
            },
            {
              icon: MailFillIcon,
              title: "Direct Human Security Channel",
              body: `Open support tickets straight inside Webmail or Workspace, or reach our privacy and security team directly at ${BRAND.emails.privacy}.`,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-carbon-1000">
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
      </section>

      {/* SECTION 5: Vibrant #0061FF Closing Security & Pilot CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Don&apos;t Take Our Word For It — Test Check #5 Live
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Audit a real 4-hour Mailbox Access grant and revoke it early on your
            own pilot workspace.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-primary-100 sm:text-base">
            Check #5 of AirSend&apos;s Team Pilot lets your Workspace Owner test
            request reasons, 4-hour expiry, linked-hash audit entries, and
            instant revocation before switching production mail.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Secure Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/privacy"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Read Privacy Policy
            </Link>
            <Link
              href="/migration"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              View 5-Check Team Pilot
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
