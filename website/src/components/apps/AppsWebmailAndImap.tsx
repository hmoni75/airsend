"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Download,
  KeyRound,
  Laptop,
  Mail,
  Monitor,
  RotateCcw,
  Smartphone,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type DeviceId = "mac" | "iphone" | "outlook";

interface ConnectedDeviceSpec {
  id: DeviceId;
  name: string;
  app: string;
  token: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CONNECTED_DEVICES: ConnectedDeviceSpec[] = [
  {
    id: "mac",
    name: "MacBook Pro",
    app: "Apple Mail (IMAP/SMTP TLS)",
    token: "as_app_mac_9f21",
    icon: Laptop,
  },
  {
    id: "iphone",
    name: "iPhone 16",
    app: "Mobile Mail Client",
    token: "as_app_ios_4c08",
    icon: Smartphone,
  },
  {
    id: "outlook",
    name: "Office Workstation",
    app: "Microsoft Outlook",
    token: "as_app_win_7d94",
    icon: Monitor,
  },
];

export function AppsWebmailAndImap() {
  const [brandedMode, setBrandedMode] = useState<boolean>(true);
  const [revokedDevices, setRevokedDevices] = useState<
    Record<DeviceId, boolean>
  >({
    mac: false,
    iphone: false,
    outlook: false,
  });

  const toggleDeviceRevoke = (id: DeviceId) => {
    setRevokedDevices((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const anyRevoked = Object.values(revokedDevices).some(Boolean);

  return (
    <>
      {/* =====================================================================
          SECTION 03 (#webmail) — CUSTOM-BRANDED WEBMAIL
         ===================================================================== */}
      <section
        id="webmail"
        className="scroll-mt-28 border-y border-primary-100 bg-[linear-gradient(180deg,#F3F7FF_0%,#FFFFFF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            data-reveal="showcase"
            className="airsend-blue-card overflow-hidden rounded-[32px] p-6 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.44)] sm:p-10 lg:p-12"
          >
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* LEFT 5 COLUMNS: Headline, Supporting Copy & 4 Concise Highlights */}
              <div className="min-w-0 lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                  <GlobeFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Custom-Branded Webmail
                </span>

                <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                  Your email experience. Your company identity.
                </h2>

                <p className="mt-3 text-base leading-relaxed text-primary-100">
                  Give your employees a branded email destination that reflects
                  your business identity, with a custom domain and a familiar
                  webmail experience.
                </p>

                {/* 4 Concise Supporting Capabilities */}
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    {
                      icon: UsersFillIcon,
                      title: "Group Mail From Sender",
                      desc: "Reply as orders@ or sales@ using personal logins",
                    },
                    {
                      icon: GlobeFillIcon,
                      title: "Custom Domain & DNS",
                      desc: "Guided CNAME & managed HTTPS on Growth+ plans",
                    },
                    {
                      icon: ContactFillIcon,
                      title: "Side-by-Side Contact Cards",
                      desc: "Customer roles, notes & threads in one view",
                    },
                    {
                      icon: SparklesFillIcon,
                      title: "Human-Reviewed Opt-In AI",
                      desc: "Draft & summarize faster when enabled on the seat",
                    },
                  ].map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <div
                        key={feat.title}
                        className="flex items-center gap-3 rounded-2xl border border-white/18 bg-white/10 px-3.5 py-2.5"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/18 text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13px] font-extrabold text-white">
                            {feat.title}
                          </div>
                          <div className="truncate text-[11px] text-primary-100">
                            {feat.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT 7 COLUMNS: URL Transformation Visual + Branded Browser Preview */}
              <div className="min-w-0 lg:col-span-7">
                {/* URL Transformation Card (Standard → Branded Company URL) */}
                <div className="rounded-2xl border border-white/25 bg-white/12 p-4 backdrop-blur-xs">
                  <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => setBrandedMode(false)}
                      className={`flex-1 rounded-xl border p-3 text-left transition-all ${
                        !brandedMode
                          ? "border-white bg-white text-carbon-1000 shadow-md"
                          : "border-white/20 bg-white/10 text-white hover:bg-white/18"
                      }`}
                    >
                      <div
                        className={`text-[10px] font-extrabold tracking-wider uppercase ${
                          !brandedMode ? "text-carbon-500" : "text-primary-100"
                        }`}
                      >
                        Standard AirSend Webmail
                      </div>
                      <div className="mt-0.5 font-mono text-[13px] font-extrabold">
                        mail.airsend.org
                      </div>
                    </button>

                    <div className="flex items-center justify-center text-white">
                      <ArrowRight className="hidden h-5 w-5 sm:block" />
                      <ArrowDown className="h-4 w-4 sm:hidden" />
                    </div>

                    <button
                      type="button"
                      onClick={() => setBrandedMode(true)}
                      className={`flex-1 rounded-xl border p-3 text-left transition-all ${
                        brandedMode
                          ? "border-white bg-white text-carbon-1000 shadow-md"
                          : "border-white/20 bg-white/10 text-white hover:bg-white/18"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-extrabold tracking-wider uppercase ${
                            brandedMode
                              ? "text-primary-1000"
                              : "text-primary-100"
                          }`}
                        >
                          Your Branded Webmail
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] font-extrabold ${
                            brandedMode
                              ? "bg-primary-50 text-primary-1000"
                              : "bg-white/20 text-white"
                          }`}
                        >
                          Growth+
                        </span>
                      </div>
                      <div
                        className={`mt-0.5 font-mono text-[13px] font-extrabold ${
                          brandedMode ? "text-primary-1000" : "text-white"
                        }`}
                      >
                        webmail.yourcompany.com
                      </div>
                    </button>
                  </div>
                </div>

                {/* Prominent Branded Webmail Browser Window */}
                <div className="mt-4 overflow-hidden rounded-[26px] border border-white/25 bg-white text-carbon-1000 shadow-2xl">
                  {/* Prominent Custom URL Address Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-4 py-3 sm:px-5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>

                    <div className="flex flex-1 items-center justify-center">
                      <div className="inline-flex max-w-full items-center gap-2 rounded-xl border border-primary-200 bg-white px-3.5 py-1.5 font-mono text-[13px] font-extrabold text-primary-1000 shadow-2xs">
                        <LockFillIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span className="truncate">
                          {brandedMode
                            ? "https://webmail.yourcompany.com"
                            : "https://mail.airsend.org"}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                      HTTPS Active
                    </span>
                  </div>

                  {/* Branded Company Identity & Webmail Preview */}
                  <div
                    key={brandedMode ? "branded" : "standard"}
                    className="airsend-panel-enter p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                      <div className="flex items-center gap-3">
                        {brandedMode ? (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-1000 text-sm font-extrabold text-white shadow-xs">
                            YC
                          </span>
                        ) : (
                          <img
                            src="/brand/app-icon-blue.png"
                            alt="AirSend"
                            className="h-11 w-11 shrink-0 rounded-2xl"
                          />
                        )}
                        <div>
                          <div className="text-base font-extrabold text-carbon-1000">
                            {brandedMode
                              ? "Your Company · Team Webmail"
                              : "AirSend Hosted Webmail"}
                          </div>
                          <div className="text-[13px] text-carbon-600">
                            {brandedMode
                              ? "Custom company logo & illustrative CNAME hostname"
                              : "Instant browser access across all plans"}
                          </div>
                        </div>
                      </div>

                      <span className="rounded-xl bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                        MFA Protected
                      </span>
                    </div>

                    {/* Realistic Branded Inbox Conversation Preview */}
                    <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                      <div className="rounded-2xl border border-primary-100 bg-primary-50/45 p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Shared Team Identity
                        </div>
                        <div className="mt-1 font-mono text-[13px] font-extrabold text-carbon-1000">
                          {brandedMode
                            ? "orders@yourcompany.com"
                            : "orders@kestrelsupply.com"}
                        </div>
                        <div className="mt-0.5 text-[11px] text-carbon-600">
                          Personal employee login · Zero shared password
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E7E7E7] bg-white p-3.5">
                        <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                          Webmail Safeguards
                        </div>
                        <div className="mt-1 text-[13px] font-extrabold text-emerald-700">
                          ✓ Isolated HTML &amp; Clean File Scan
                        </div>
                        <div className="mt-0.5 text-[11px] text-carbon-600">
                          Remote tracking images paused by default
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-3.5 text-[13px]">
                      <span className="text-carbon-500">
                        Works immediately in Chrome, Safari, Firefox &amp; Edge
                      </span>
                      <a
                        href={BRAND.portals.webmail}
                        className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
                      >
                        Open AirSend Webmail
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

      {/* =====================================================================
          SECTION 04 (#imap) — EMAIL APPS & SECURE CONNECTIVITY
         ===================================================================== */}
      <section
        id="imap"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
            Standard Mail Apps / Per-Device App Passwords
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Use the email apps{" "}
            <span className="text-primary-1000">your team already loves.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Connect AirSend with supported desktop and mobile email applications
            using standard email protocols and secure app-specific credentials.
          </p>
        </div>

        {/* PART A — Clean 6-Application Compatibility Grid */}
        <div
          data-stagger="70"
          className="mx-auto mt-10 grid max-w-6xl items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              name: "AirSend Webmail",
              platforms: "Chrome · Safari · Firefox · Edge",
              desc: "Full browser inbox with Group Mail replies, Outbox scheduler, and Contact Manager.",
              brandImg: "/brand/Fav.png",
            },
            {
              name: "AirSend Desktop",
              platforms: "macOS (Silicon/Intel) · Windows · Linux",
              desc: "Native app with encrypted offline storage, queued replies, and remote DB wipe.",
              brandImg: "/brand/app-icon-blue.png",
            },
            {
              name: "Microsoft Outlook",
              platforms: "Windows & macOS Desktop",
              desc: "Connect Outlook profiles over encrypted IMAP/SMTP using a workstation app password.",
              icon: Monitor,
            },
            {
              name: "Apple Mail",
              platforms: "macOS · iPhone · iPad",
              desc: "Native folder sync and vCard (.vcf) contact compatibility across Apple devices.",
              icon: Laptop,
            },
            {
              name: "Mozilla Thunderbird",
              platforms: "Linux · Windows · macOS",
              desc: "Open-standard IMAP/SMTP compatibility for power users and folder migrations.",
              icon: Mail,
            },
            {
              name: "iOS & Android Mail Apps",
              platforms: "iOS Mail · Gmail App · Thunderbird Mobile",
              desc: "Connect preferred mobile clients with an individually revocable phone credential.",
              icon: Smartphone,
            },
          ].map((app) => {
            const Icon = app.icon;
            return (
              <div
                key={app.name}
                className="group flex flex-col justify-between rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300"
              >
                <div>
                  <div className="flex items-center gap-3">
                    {app.brandImg ? (
                      <img
                        src={app.brandImg}
                        alt={app.name}
                        className="h-10 w-10 shrink-0 rounded-xl shadow-2xs"
                      />
                    ) : (
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                        {Icon && <Icon className="h-5 w-5" />}
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-extrabold text-carbon-1000">
                        {app.name}
                      </h3>
                      <div className="truncate font-mono text-[11px] font-semibold text-primary-1000">
                        {app.platforms}
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-carbon-600">
                    {app.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* PART B — Secure App Passwords & Connected Device Management */}
        <div className="mx-auto mt-12 max-w-6xl rounded-[30px] border border-primary-100 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] p-6 sm:p-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3 py-1 text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
              <KeyRound className="h-3.5 w-3.5" />
              App-Specific Credentials
            </span>
            <h3 className="mt-2 text-2xl leading-[1.18] font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-[32px]">
              One device lost?{" "}
              <span className="text-primary-1000">
                Revoke one device—keep the rest online.
              </span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-carbon-700 sm:text-base">
              Manage application-specific credentials and control connected
              devices without unnecessarily disrupting other employee devices.
            </p>
          </div>

          <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-12">
            {/* LEFT 7 COLUMNS: Interactive Connected Devices & App-Password Isolation */}
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs sm:p-6 lg:col-span-7">
              <div>
                {/* Primary Password vs App Credential Distinction Banner */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary-100 bg-[#F5F9FF] px-3.5 py-2.5 text-[13px]">
                  <span className="inline-flex items-center gap-2 font-bold text-carbon-900">
                    <ShieldCheckFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                    Primary Password + MFA stays isolated from IMAP apps
                  </span>
                  {anyRevoked && (
                    <button
                      type="button"
                      onClick={() =>
                        setRevokedDevices({
                          mac: false,
                          iphone: false,
                          outlook: false,
                        })
                      }
                      className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Restore All
                    </button>
                  )}
                </div>

                {/* 3 Connected Devices with Individual Revoke Controls */}
                <div className="mt-4 space-y-3">
                  {CONNECTED_DEVICES.map((dev) => {
                    const DevIcon = dev.icon;
                    const isRevoked = revokedDevices[dev.id];
                    return (
                      <div
                        key={dev.id}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-3.5 transition-colors ${
                          isRevoked
                            ? "border-rose-200 bg-rose-50/50"
                            : "border-[#E7E7E7] bg-[#FAFBFD]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                              isRevoked
                                ? "bg-rose-100 text-rose-700"
                                : "bg-primary-50 text-primary-1000"
                            }`}
                          >
                            <DevIcon className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-extrabold text-carbon-1000">
                              {dev.name} · {dev.app}
                            </div>
                            <div className="truncate font-mono text-[11px] text-carbon-500">
                              {isRevoked
                                ? `App token ${dev.token} revoked — access blocked`
                                : `App Password: ${dev.token} · Active`}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                              isRevoked
                                ? "bg-rose-100 text-rose-800"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {isRevoked ? "Revoked" : "Connected ✓"}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleDeviceRevoke(dev.id)}
                            className={`rounded-xl px-3 py-1.5 text-[11px] font-extrabold transition-colors ${
                              isRevoked
                                ? "border border-[#E7E7E7] bg-white text-carbon-800 hover:border-primary-300"
                                : "bg-carbon-1000 text-white hover:bg-carbon-900"
                            }`}
                          >
                            {isRevoked ? "Restore" : "Revoke"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-4 text-[13px] text-carbon-600">
                Revoking one device&apos;s app credential cuts off only that
                client while your other connected apps continue syncing without
                interruption.
              </p>
            </div>

            {/* RIGHT 5 COLUMNS: Dark Encrypted Protocols & App-Password Reference */}
            <div className="airsend-carbon-card flex min-w-0 flex-col justify-between rounded-2xl p-5 text-white sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-3.5">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-300 uppercase">
                    <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Encrypted Protocols
                  </span>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-300">
                    TLS Enforced
                  </span>
                </div>

                <div className="mt-4 space-y-2.5 text-[13px]">
                  {[
                    {
                      label: "IMAP (Incoming Sync)",
                      spec: "Port 993 · Implicit SSL/TLS",
                      sub: "Two-way folder & read-state sync",
                    },
                    {
                      label: "SMTP (Outgoing Mail)",
                      spec: "Port 465 (SSL/TLS) or 587 (STARTTLS)",
                      sub: "Authenticated DKIM-signed submission",
                    },
                    {
                      label: "App-Specific Passwords",
                      spec: "Generated per mail application",
                      sub: "Primary mailbox password never exposed to IMAP clients",
                    },
                    {
                      label: "Individual Revocation",
                      spec: "1-click token invalidation",
                      sub: "Manage anytime inside Webmail security settings",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/12 bg-white/[0.05] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-carbon-300">
                          {item.label}
                        </span>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      </div>
                      <div className="mt-0.5 font-mono text-[13px] font-extrabold text-white">
                        {item.spec}
                      </div>
                      <div className="mt-0.5 text-[11px] text-carbon-300">
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — Wide Blue-to-Purple Gradient Panel + Lightweight Devices
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0052DF_0%,#0061FF_52%,#5B3DF5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 8 Columns: Eyebrow, Headline, Copy & 3 Single-Row CTAs */}
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                <MailFillIcon className="h-3.5 w-3.5" />
                Browser / Offline Desktop / Standard IMAP-SMTP
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Give every employee the email app they work fastest in.
              </h2>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-primary-100">
                Combine branded Webmail, AirSend Desktop, and supported email
                applications in one connected business workspace.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Create Your Workspace
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/25"
                >
                  <Download className="h-4 w-4" />
                  Download AirSend App
                </Link>
                <a
                  href={BRAND.portals.webmail}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-5 py-3.5 text-sm font-bold text-primary-50 transition-all hover:border-white hover:bg-white/10 hover:text-white"
                >
                  Sign in to Webmail
                </a>
              </div>
            </div>

            {/* Right 4 Columns: Lightweight Laptop + Smartphone Sync Pair */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="relative flex items-end justify-end gap-3">
                {/* Lightweight Laptop Window */}
                <div className="flex-1 rounded-2xl border border-white/25 bg-white/14 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <Laptop className="h-4 w-4 text-primary-100" />
                      Webmail &amp; Desktop
                    </span>
                    <span className="rounded-full bg-emerald-400/25 px-2 py-0.5 font-mono text-[9px] text-emerald-100">
                      Offline Ready
                    </span>
                  </div>
                  <div className="mt-3 space-y-2 rounded-xl bg-white p-3 text-[11px] text-carbon-1000 shadow-sm">
                    <div className="flex items-center justify-between font-bold">
                      <span>orders@yourcompany.com</span>
                      <CheckCircleFillIcon className="h-3.5 w-3.5 text-emerald-600" />
                    </div>
                    <div className="font-mono text-[10px] text-carbon-500">
                      macOS · Windows · Linux · Browser
                    </div>
                  </div>
                </div>

                {/* Lightweight Smartphone Companion */}
                <div className="w-36 shrink-0 rounded-[24px] border-2 border-white/35 bg-[#131826] p-3 text-white shadow-xl">
                  <div className="mx-auto h-1.5 w-10 rounded-full bg-white/25" />
                  <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-extrabold text-primary-200">
                    <Smartphone className="h-3.5 w-3.5" />
                    <span>Mobile Mail</span>
                  </div>
                  <div className="mt-2 rounded-xl bg-white/10 p-2 text-[10px]">
                    <div className="font-bold text-white">TLS 993 / 465</div>
                    <div className="mt-0.5 text-[9px] text-emerald-300">
                      ✓ App Password
                    </div>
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
