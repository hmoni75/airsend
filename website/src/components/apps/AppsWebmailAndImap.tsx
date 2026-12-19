"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Download,
  KeyRound,
  Laptop,
  Monitor,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

export function AppsWebmailAndImap() {
  const [brandedHost, setBrandedHost] = useState<boolean>(true);
  const [phoneRevoked, setPhoneRevoked] = useState<boolean>(false);

  return (
    <>
      {/* SECTION 3 (#webmail): Custom-Branded AirSend Webmail Showcase */}
      <section
        id="webmail"
        className="scroll-mt-28 border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            data-reveal="showcase"
            className="airsend-blue-card overflow-hidden rounded-[32px] p-6 text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.42)] sm:p-10 lg:p-12"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left Narrative */}
              <div data-reveal="left" data-delay="90" className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
                  <GlobeFillIcon className="h-3.5 w-3.5 shrink-0" />
                  AirSend Webmail · Instant Browser Inbox
                </span>
                <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                  Built for customer-facing teams—under your own company URL.
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-primary-100">
                  Every seat opens immediately at{" "}
                  <span className="font-mono font-semibold text-white">
                    mail.airsend.org
                  </span>
                  —and on Growth, Business, and Enterprise plans you can publish
                  a branded HTTPS Webmail portal at{" "}
                  <span className="font-mono font-semibold text-white">
                    webmail.yourdomain.com
                  </span>{" "}
                  with zero client setup.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      icon: UsersFillIcon,
                      title: "Group Mail From: Selector",
                      detail: "Answer as orders@ or sales@ from your personal login",
                    },
                    {
                      icon: ClockFillIcon,
                      title: "Outbox & Thread Reminders",
                      detail: "Schedule in local time, edit in Outbox & set nudges",
                    },
                    {
                      icon: ContactFillIcon,
                      title: "Side-by-Side Contact Cards",
                      detail: "Buyer notes, tags, duplicate merge & CSV/vCard",
                    },
                    {
                      icon: SparklesFillIcon,
                      title: "Human-Reviewed Opt-In AI",
                      detail: "Summarise threads & draft faster when enabled",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                      >
                        <div className="flex items-center gap-2 text-[13px] font-extrabold text-white">
                          <Icon className="h-4 w-4 shrink-0 text-primary-100" />
                          {item.title}
                        </div>
                        <div className="mt-1 text-[13px] leading-snug text-primary-100">
                          {item.detail}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Interactive Standard vs Branded Webmail Portal Card */}
              <div
                data-reveal="right"
                data-delay="160"
                className="lg:col-span-6"
              >
                <div className="overflow-hidden rounded-3xl border border-white/25 bg-white text-carbon-900 shadow-2xl">
                  {/* Hostname Mode Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-carbon-50 px-4 py-3">
                    <div className="inline-flex rounded-xl border border-carbon-200 bg-white p-1">
                      <button
                        type="button"
                        onClick={() => setBrandedHost(true)}
                        className={`rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                          brandedHost
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "text-carbon-700 hover:text-carbon-1000"
                        }`}
                      >
                        Branded Company URL
                      </button>
                      <button
                        type="button"
                        onClick={() => setBrandedHost(false)}
                        className={`rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                          !brandedHost
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "text-carbon-700 hover:text-carbon-1000"
                        }`}
                      >
                        Direct AirSend URL
                      </button>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                      Managed TLS 1.3
                    </span>
                  </div>

                  <div
                    key={brandedHost ? "branded" : "direct"}
                    className="airsend-panel-enter p-6 sm:p-7"
                  >
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-primary-100 bg-primary-50/70 px-3.5 py-2.5 font-mono text-[13px] font-bold text-primary-1000">
                      <span className="inline-flex items-center gap-2 truncate">
                        <LockFillIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        {brandedHost
                          ? "https://webmail.kestrelsupply.com"
                          : "https://mail.airsend.org"}
                      </span>
                      <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10px] font-extrabold text-primary-1000">
                        {brandedHost ? "Growth & Business" : "All Plans"}
                      </span>
                    </div>

                    <div className="mt-5 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {brandedHost ? (
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000 text-sm font-extrabold text-white">
                              KS
                            </div>
                          ) : (
                            <img
                              src="/brand/app-icon-blue.png"
                              alt="AirSend"
                              className="h-10 w-10 rounded-xl"
                            />
                          )}
                          <div>
                            <div className="text-sm font-extrabold text-carbon-1000">
                              {brandedHost
                                ? "Kestrel Supply Staff Webmail"
                                : "AirSend Hosted Webmail"}
                            </div>
                            <div className="text-[13px] text-carbon-500">
                              {brandedHost
                                ? "Custom CNAME + Company Sign-In Identity"
                                : "Instant Global Sign-In · Zero CNAME Needed"}
                            </div>
                          </div>
                        </div>
                        <span className="rounded-md bg-primary-50 px-2.5 py-1 text-[11px] font-bold text-primary-1000">
                          MFA Protected
                        </span>
                      </div>

                      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        <div className="rounded-xl border border-carbon-200/80 bg-white px-3 py-2 text-[13px]">
                          <div className="text-[10px] font-bold text-carbon-400 uppercase">
                            Employee Login
                          </div>
                          <div className="font-mono font-semibold text-carbon-900">
                            maya@kestrelsupply.com
                          </div>
                        </div>
                        <div className="rounded-xl border border-carbon-200/80 bg-white px-3 py-2 text-[13px]">
                          <div className="text-[10px] font-bold text-carbon-400 uppercase">
                            HTML &amp; Attachment Safety
                          </div>
                          <div className="font-semibold text-emerald-700">
                            Isolated Frame · Scan Clean
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="font-semibold text-carbon-600">
                        Active sessions inspectable &amp; revocable anytime
                      </span>
                      <a
                        href={BRAND.portals.webmail}
                        className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
                      >
                        Launch Webmail
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (#imap): Native IMAP/SMTP Apps & Interactive Per-Device App Passwords */}
      <section
        id="imap"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
            Standard IMAP/SMTP · Per-Device App Passwords
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Keep Outlook, Apple Mail, Thunderbird,{" "}
            <span className="text-primary-1000">and every phone app.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            AirSend supports standard encrypted IMAP and SMTP on every plan.
            Generate a separate{" "}
            <strong className="text-carbon-1000">App Password</strong> for each
            laptop or phone—so if a device is lost or retired, you revoke just
            that one credential without disrupting anything else.
          </p>
        </div>

        {/* 6-Client Ecosystem Compatibility Grid */}
        <div
          data-stagger="75"
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              title: "AirSend Webmail",
              platform: "Chrome · Safari · Firefox · Edge",
              tag: "Full Group Mail & Outbox",
              detail:
                "Complete native experience with Group Mail From: replies, Contact Manager notes, Outbox scheduler & opt-in AI.",
              brandIcon: "/brand/Fav.png",
            },
            {
              title: "AirSend Desktop",
              platform: "macOS (Silicon/Intel) · Windows · Linux",
              tag: "Encrypted Offline DB",
              detail:
                "Native local encrypted database for offline search, draft saving, queued replies, and enrolled remote wipe.",
              brandIcon: "/brand/app-icon-blue.png",
            },
            {
              title: "Microsoft Outlook",
              platform: "Windows & macOS Desktop",
              tag: "IMAP 993 · SMTP 465/587",
              detail:
                "Connect existing Outlook profiles over TLS using a dedicated per-workstation App Password.",
              lucide: Monitor,
            },
            {
              title: "Apple Mail",
              platform: "macOS, iPhone & iPad",
              tag: "Native macOS & iOS",
              detail:
                "Seamless encrypted folder sync and vCard (.vcf) address-book portability across Apple devices.",
              lucide: Laptop,
            },
            {
              title: "Mozilla Thunderbird",
              platform: "Linux, Windows & macOS",
              tag: "100% Open Standards",
              detail:
                "Ideal for multi-folder power users and dual-connected historical IMAP migrations.",
              lucide: InboxFillIcon,
            },
            {
              title: "iOS & Android Mail Apps",
              platform: "iOS Mail · Gmail App · Thunderbird Mobile",
              tag: "Individually Revocable",
              detail:
                "Issue a phone-only App Password so mobile access can be cut off cleanly in one click if a phone is lost.",
              lucide: Smartphone,
            },
          ].map((client) => {
            const LucideIcon = client.lucide;
            return (
              <div
                key={client.title}
                className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    {client.brandIcon ? (
                      <img
                        src={client.brandIcon}
                        alt={client.title}
                        className="h-10 w-10 rounded-xl shadow-2xs"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                        {LucideIcon && <LucideIcon className="h-5 w-5" />}
                      </div>
                    )}
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                      {client.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-carbon-1000">
                    {client.title}
                  </h3>
                  <div className="mt-0.5 text-[11px] font-bold text-carbon-500">
                    {client.platform}
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                    {client.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Split Interactive Per-Device App Password Demo + Carbon Server Specs */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Per-Device App Password Manager */}
          <div
            data-reveal="left"
            className="flex flex-col lg:col-span-7"
          >
            <div className="airsend-soft-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      <KeyRound className="h-4 w-4" />
                      Per-Device App Password Isolation
                    </div>
                    <div className="mt-0.5 text-base font-extrabold text-carbon-1000">
                      Lost a phone? Revoke one device—keep the rest online.
                    </div>
                  </div>

                  {phoneRevoked && (
                    <button
                      type="button"
                      onClick={() => setPhoneRevoked(false)}
                      className="inline-flex items-center gap-1 rounded-xl border border-carbon-200 bg-carbon-50 px-3 py-1.5 text-[13px] font-bold text-carbon-800 hover:border-primary-300 hover:text-primary-1000"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Restore Demo
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-3">
                  {/* Device 1: MacBook Air (Stays Active) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                        <Laptop className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          MacBook Air · Apple Mail (IMAP/SMTP)
                        </div>
                        <div className="font-mono text-[11px] text-carbon-500">
                          Token: as_app_mac_9f21 · Last sync: 1 min ago
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                      Connected ✓
                    </span>
                  </div>

                  {/* Device 2: iPhone (Interactive Revocation Target) */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors ${
                      phoneRevoked
                        ? "border-rose-200 bg-rose-50/55"
                        : "border-primary-200 bg-primary-50/45"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          phoneRevoked
                            ? "bg-rose-100 text-rose-700"
                            : "bg-primary-1000 text-white"
                        }`}
                      >
                        <Smartphone className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          iPhone 16 · Mobile Mail Client
                        </div>
                        <div className="font-mono text-[11px] text-carbon-600">
                          {phoneRevoked
                            ? "Token as_app_ios_4c08 permanently invalidated"
                            : "Token: as_app_ios_4c08 · Scoped IMAP/SMTP only"}
                        </div>
                      </div>
                    </div>

                    {!phoneRevoked ? (
                      <button
                        type="button"
                        onClick={() => setPhoneRevoked(true)}
                        className="rounded-xl bg-carbon-1000 px-3.5 py-2 text-[13px] font-extrabold text-white transition-colors hover:bg-carbon-900"
                      >
                        Revoke Lost Phone
                      </button>
                    ) : (
                      <span className="rounded-full bg-rose-100 px-3 py-1 font-mono text-[11px] font-extrabold text-rose-800">
                        Revoked Immediately
                      </span>
                    )}
                  </div>

                  {/* Device 3: Office Workstation (Stays Active) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                        <Monitor className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          Office Workstation · Microsoft Outlook
                        </div>
                        <div className="font-mono text-[11px] text-carbon-500">
                          Token: as_app_win_7d94 · Uninterrupted
                        </div>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                      Connected ✓
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-primary-50/70 px-4 py-3 text-[13px] font-semibold text-carbon-800">
                <strong className="text-primary-1000">Zero password reset chaos:</strong>{" "}
                Your main Webmail password and Authenticator MFA never enter
                third-party IMAP apps.
              </div>
            </div>
          </div>

          {/* Right: #101010 Carbon Open-Standard Encrypted Connection Card */}
          <div
            data-reveal="showcase"
            data-delay="110"
            className="flex flex-col lg:col-span-5"
          >
            <div className="airsend-carbon-card flex h-full flex-col justify-between rounded-3xl p-6 text-white sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold tracking-wider text-primary-400 uppercase">
                    <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Encrypted Protocol Reference
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                    TLS REQUIRED
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-[13px]">
                  {[
                    {
                      proto: "Incoming Mail (IMAP)",
                      endpoint: "Port 993 · Implicit SSL/TLS",
                      note: "Full folder sync across desktop & mobile clients",
                    },
                    {
                      proto: "Outgoing Mail (SMTP)",
                      endpoint: "Port 465 (SSL/TLS) or 587 (STARTTLS)",
                      note: "Authenticated DKIM-signed outbound submission",
                    },
                    {
                      proto: "Client Credential",
                      endpoint: "Scoped Per-Device App Password",
                      note: "Generated & revoked inside Webmail account security",
                    },
                    {
                      proto: "Address Book Portability",
                      endpoint: "Standard CSV & vCard (.vcf)",
                      note: "Two-way import and export with zero lock-in",
                    },
                  ].map((spec) => (
                    <div
                      key={spec.proto}
                      className="rounded-2xl border border-white/10 bg-black/35 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-carbon-400 uppercase">
                          {spec.proto}
                        </span>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <div className="mt-1 font-mono text-[13px] font-extrabold text-white">
                        {spec.endpoint}
                      </div>
                      <div className="mt-0.5 text-[11px] text-carbon-300">
                        {spec.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[13px]">
                <span className="text-carbon-300">
                  Looking for native desktop &amp; mobile installers?
                </span>
                <Link
                  href="/download"
                  className="inline-flex shrink-0 items-center gap-1 font-extrabold text-primary-400 hover:text-primary-300 hover:underline"
                >
                  Downloads
                  <ArrowRight className="h-3.5 w-3.5" />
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
            Browser · Offline Desktop · Standard IMAP/SMTP
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Give every employee the mail app they work fastest in—backed by one
            calm workspace.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Combine branded Webmail, offline-ready AirSend Desktop, and standard
            Outlook, Apple Mail, Thunderbird, or mobile clients on plans
            starting at $2/seat/month.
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
              href="/download"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download AirSend App
            </Link>
            <a
              href={BRAND.portals.webmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Sign In to Webmail
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
