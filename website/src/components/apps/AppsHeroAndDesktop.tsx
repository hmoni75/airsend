"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Laptop,
  Monitor,
  Plane,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  Smartphone,
  Wifi,
  WifiOff,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

export function AppsHeroAndDesktop() {
  const [offlineMode, setOfflineMode] = useState<boolean>(true);
  const [wipeQueued, setWipeQueued] = useState<boolean>(false);

  return (
    <>
      {/* SECTION 1: Distinct Centered 3-Icon Medallion + 3-Device Horizontal Triptych Hero */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-[radial-gradient(60%_55%_at_50%_0%,rgba(0,97,255,0.10)_0%,rgba(242,247,255,0.55)_52%,rgba(255,255,255,1)_100%)] pt-6 pb-12 lg:pt-7 lg:pb-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Top Centered Official App-Icon Medallion + Breadcrumb Pill */}
          <div className="mx-auto max-w-4xl text-center">
            <div
              data-reveal="up"
              data-delay="0"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200/90 bg-white/95 px-3.5 py-1 text-[13px] font-semibold text-carbon-600 shadow-2xs"
            >
              <Link href="/" className="transition-colors hover:text-primary-1000">
                AirSend Platform
              </Link>
              <span className="text-carbon-300">/</span>
              <span className="font-bold text-carbon-900">
                Webmail, Desktop &amp; Mobile Apps
              </span>
              <span className="ml-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                Zero Lock-In
              </span>
            </div>

            {/* 3 Official App Icon Variants Medallion Dock */}
            <div
              data-reveal="up"
              data-delay="65"
              className="mt-3.5 flex items-center justify-center"
            >
              <div className="inline-flex items-center gap-3 rounded-3xl border border-primary-100 bg-white/90 px-4 py-2 shadow-[0_14px_34px_-12px_rgba(0,97,255,0.20)] backdrop-blur-sm">
                <img
                  src="/brand/app-icon-light.png"
                  alt="AirSend Light App Icon"
                  className="h-10 w-10 -rotate-6 rounded-2xl border border-carbon-200/80 bg-white shadow-xs transition-transform duration-300 hover:-translate-y-0.5"
                />
                <img
                  src="/brand/app-icon-blue.png"
                  alt="AirSend Primary Blue App Icon"
                  className="h-12 w-12 -translate-y-0.5 rounded-2xl shadow-[0_10px_24px_-6px_rgba(0,97,255,0.55)] ring-2 ring-primary-200 transition-transform duration-300 hover:-translate-y-1"
                />
                <img
                  src="/brand/app-icon-dark.png"
                  alt="AirSend Carbon Dark App Icon"
                  className="h-10 w-10 rotate-6 rounded-2xl shadow-sm ring-1 ring-carbon-900/15 transition-transform duration-300 hover:-translate-y-0.5"
                />
              </div>
            </div>

            <h1
              data-reveal="up"
              data-delay="125"
              className="mx-auto mt-4 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[48px]"
            >
              One team inbox.{" "}
              <span className="text-primary-1000">
                Every screen—even offline.
              </span>
            </h1>

            <p
              data-reveal="up"
              data-delay="185"
              className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Open your branded inbox in any browser at{" "}
              <strong className="font-semibold text-carbon-1000">
                webmail.yourdomain.com
              </strong>
              , search and queue replies without Wi-Fi on{" "}
              <strong className="font-semibold text-carbon-1000">
                AirSend Desktop
              </strong>
              , or connect Outlook, Apple Mail, Thunderbird, iOS, and Android.
            </p>

            {/* Compact Centered Dual CTAs */}
            <div
              data-reveal="up"
              data-delay="240"
              className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <Link
                href="/download"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download AirSend App
              </Link>
              <a
                href={BRAND.portals.webmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-6 py-3 text-sm font-bold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000 sm:w-auto"
              >
                Open AirSend Webmail
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Distinct 3-Device Horizontal Triptych Stage (Browser · Elevated Carbon Desktop · Mobile & IMAP) */}
          <div
            data-stagger="90"
            className="mt-8 grid items-stretch gap-5 lg:grid-cols-3"
          >
            {/* Card 1: Browser Surface — Branded AirSend Webmail */}
            <a
              href="#webmail"
              className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300"
            >
              <div>
                {/* Mini Browser Chrome */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-carbon-100 bg-carbon-50/80 px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-carbon-200" />
                    <span className="h-2 w-2 rounded-full bg-carbon-200" />
                    <span className="h-2 w-2 rounded-full bg-carbon-200" />
                    <span className="ml-1 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-carbon-800">
                      <LockFillIcon className="h-3 w-3 text-emerald-600" />
                      webmail.kestrelsupply.com
                    </span>
                  </div>
                  <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-extrabold text-primary-1000">
                    Browser
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                    <GlobeFillIcon className="h-4 w-4 shrink-0" />
                    01 · AirSend Webmail
                  </span>
                  <span className="text-[11px] font-bold text-carbon-400">
                    Zero Install
                  </span>
                </div>

                <h2 className="mt-1.5 text-lg leading-snug font-extrabold text-carbon-1000">
                  Custom-branded browser inbox for daily customer cover
                </h2>

                {/* Mini UI Preview Box */}
                <div className="mt-3.5 space-y-2 rounded-2xl border border-primary-100 bg-primary-50/45 p-3.5 text-[13px]">
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 shadow-2xs">
                    <span className="text-[11px] font-semibold text-carbon-500">
                      From:
                    </span>
                    <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                      Orders &lt;orders@kestrel...&gt;
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-carbon-700">
                    <span>Outbox Scheduler &amp; Notes</span>
                    <span className="text-emerald-700">Isolated HTML ✓</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-carbon-100 pt-3.5 text-[13px] font-extrabold text-primary-1000">
                <span>mail.airsend.org + Custom CNAME</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </div>
            </a>

            {/* Card 2 (Center Elevated Flagship): #101010 Carbon Native AirSend Desktop */}
            <a
              href="#desktop"
              className="group airsend-carbon-card relative flex flex-col justify-between rounded-3xl p-5 text-white shadow-[0_26px_60px_-14px_rgba(16,16,16,0.42)] transition-all duration-300 hover:-translate-y-2 lg:-translate-y-2 lg:hover:-translate-y-3"
            >
              <div>
                {/* Mini Native OS Titlebar */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/8 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt=""
                      className="h-4 w-4 rounded"
                    />
                    <span className="font-mono text-[11px] font-semibold text-white">
                      AirSend Desktop · Native DB
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-300">
                    <Plane className="h-2.5 w-2.5" />
                    Offline Ready
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-400">
                    <Laptop className="h-4 w-4 shrink-0" />
                    02 · AirSend Desktop
                  </span>
                  <span className="rounded-full bg-primary-1000 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    Flagship App
                  </span>
                </div>

                <h2 className="mt-1.5 text-lg leading-snug font-extrabold text-white">
                  Encrypted local database for flights, trains &amp; field work
                </h2>

                {/* Mini Native Offline Search & Queue Widget */}
                <div className="mt-3.5 space-y-2 rounded-2xl border border-white/12 bg-black/35 p-3.5 text-[13px]">
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/6 px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-carbon-200">
                      <Search className="h-3 w-3 text-primary-400" />
                      PO #1842 · 18,420 cached
                    </span>
                    <span className="font-mono text-[10px] font-bold text-emerald-300">
                      11 ms
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-carbon-300">
                    <span>2 offline replies queued</span>
                    <span className="text-primary-300">Remote wipe ready</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/12 pt-3.5 text-[13px] font-extrabold text-primary-400">
                <span>macOS (Silicon/Intel) · Win · Linux</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </div>
            </a>

            {/* Card 3: Mobile & Standard IMAP/SMTP Clients */}
            <a
              href="#imap"
              className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-300"
            >
              <div>
                {/* Mini Protocol Header */}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-carbon-100 bg-carbon-50/80 px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-carbon-800">
                    <ShieldCheckFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                    IMAP 993 · SMTP 465 TLS
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    All Plans
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                    <Smartphone className="h-4 w-4 shrink-0" />
                    03 · Mobile &amp; IMAP Apps
                  </span>
                  <span className="text-[11px] font-bold text-carbon-400">
                    App Passwords
                  </span>
                </div>

                <h2 className="mt-1.5 text-lg leading-snug font-extrabold text-carbon-1000">
                  Keep Outlook, Apple Mail, Thunderbird, iOS &amp; Android
                </h2>

                {/* Mini Connected Device Tokens Stack */}
                <div className="mt-3.5 space-y-2 rounded-2xl border border-carbon-100 bg-carbon-50/45 p-3.5 text-[13px]">
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 shadow-2xs">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-carbon-800">
                      <Monitor className="h-3 w-3 text-primary-1000" />
                      Outlook · Apple · Thunderbird
                    </span>
                    <CheckCircleFillIcon className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-carbon-700">
                    <span>iOS &amp; Android Per-Device Token</span>
                    <span className="text-primary-1000">1-Click Revoke</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-carbon-100 pt-3.5 text-[13px] font-extrabold text-primary-1000">
                <span>Per-device token isolation</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2 (#desktop): AirSend Desktop — Encrypted Offline Database & Remote Wipe Spotlight */}
      <section
        id="desktop"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive AirSend Desktop Offline / Reconnect Simulator */}
          <div
            data-reveal="showcase"
            className="order-2 flex flex-col lg:order-1 lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-carbon-200/85 bg-white">
              <div>
                {/* Desktop Native Window Titlebar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-carbon-50/90 px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend Desktop"
                      className="h-7 w-7 rounded-lg shadow-2xs"
                    />
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        AirSend Desktop · macOS Apple Silicon
                      </div>
                      <div className="font-mono text-[11px] text-carbon-500">
                        maya@kestrelsupply.com · Encrypted Native DB
                      </div>
                    </div>
                  </div>

                  {/* Interactive Offline / Online Mode Switcher */}
                  <div className="inline-flex rounded-xl border border-carbon-200 bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setOfflineMode(true)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                        offlineMode
                          ? "bg-carbon-1000 text-white shadow-2xs"
                          : "text-carbon-600 hover:text-carbon-1000"
                      }`}
                    >
                      <Plane className="h-3.5 w-3.5" />
                      Offline Travel
                    </button>
                    <button
                      type="button"
                      onClick={() => setOfflineMode(false)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-bold transition-all ${
                        !offlineMode
                          ? "bg-emerald-600 text-white shadow-2xs"
                          : "text-carbon-600 hover:text-carbon-1000"
                      }`}
                    >
                      <Wifi className="h-3.5 w-3.5" />
                      Reconnected
                    </button>
                  </div>
                </div>

                {/* Connection Banner */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2.5 text-[13px] font-bold ${
                    offlineMode
                      ? "border-amber-200/80 bg-amber-50/75 text-amber-900"
                      : "border-emerald-200/80 bg-emerald-50/75 text-emerald-900"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {offlineMode ? (
                      <>
                        <WifiOff className="h-4 w-4 text-amber-700" />
                        No Network · Reading &amp; Searching Local Encrypted DB
                      </>
                    ) : (
                      <>
                        <RefreshCw className="h-4 w-4 text-emerald-700" />
                        TLS 1.3 Connected · Queued Replies Dispatched &amp; Synced
                      </>
                    )}
                  </span>
                  <span className="font-mono text-[11px]">
                    {offlineMode ? "18,420 msgs cached locally" : "SMTP 250 · Delta synced"}
                  </span>
                </div>

                {/* Dynamic Desktop Body */}
                <div
                  key={offlineMode ? "offline" : "online"}
                  className="airsend-panel-enter space-y-4 p-5 sm:p-6"
                >
                  {/* Local Instant Search Bar */}
                  <div className="rounded-2xl border border-carbon-200/80 bg-carbon-50/45 p-3.5">
                    <div className="flex items-center justify-between gap-2 text-[13px]">
                      <span className="inline-flex items-center gap-2 font-mono font-semibold text-carbon-900">
                        <Search className="h-4 w-4 text-primary-1000" />
                        from:meridianretail &quot;pallet quote&quot; has:attachment
                      </span>
                      <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-primary-1000 shadow-2xs">
                        {offlineMode ? "Local Index · 11 ms" : "Live + Local · 11 ms"}
                      </span>
                    </div>
                    <div className="mt-2.5 rounded-xl border border-carbon-100 bg-white p-3 text-[13px]">
                      <div className="flex items-center justify-between font-bold text-carbon-1000">
                        <span>Riley Chen · PO #1842 Revised Wholesale Rate</span>
                        <span className="font-mono text-[11px] text-emerald-700">
                          Cached Offline ✓
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        Full thread history, buyer contact notes, and previously
                        synced text open immediately without waiting on Wi-Fi.
                      </p>
                    </div>
                  </div>

                  {/* Offline Outbound Reply Queue vs Dispatched State */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-primary-100 bg-primary-50/45 p-4">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-primary-1000 uppercase">
                        <span>Outbound Reply #1</span>
                        <span>
                          {offlineMode ? "Queued Offline" : "Sent · SMTP 250 ✓"}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[13px] font-extrabold text-carbon-1000">
                        Re: Order #1842 (From: orders@)
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        {offlineMode
                          ? "Saved in encrypted local queue; dispatches automatically on reconnect."
                          : "Automatically transmitted over TLS 1.3 upon network restore."}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/45 p-4">
                      <div className="flex items-center justify-between text-[11px] font-extrabold text-carbon-500 uppercase">
                        <span>Rich-Text Draft #2</span>
                        <span className="text-emerald-700">
                          {offlineMode ? "Saved Locally" : "Synced to Webmail ✓"}
                        </span>
                      </div>
                      <div className="mt-1.5 text-[13px] font-extrabold text-carbon-1000">
                        Q1 Supplier Allocation Sheet
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        {offlineMode
                          ? "Edits written directly to local encrypted store with zero data loss."
                          : "Draft state synced across Webmail and mobile devices."}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enrolled Device Remote Wipe Bar */}
              <div className="border-t border-carbon-100 bg-carbon-50/75 px-5 py-4 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="max-w-md">
                    <div className="flex items-center gap-2 text-[13px] font-extrabold text-carbon-1000">
                      <LockFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                      Enrolled Desktop Remote Wipe
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                          wipeQueued
                            ? "bg-rose-100 text-rose-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {wipeQueued ? "WIPE ARMED ON CONNECT" : "ENROLLED · PROTECTED"}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] leading-snug text-carbon-600">
                      {wipeQueued
                        ? "Next time this laptop touches the internet, its local AirSend Desktop encrypted database wipes automatically."
                        : "Lost laptop? Trigger a remote wipe to clear the enrolled AirSend Desktop offline database on next connection."}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setWipeQueued((prev) => !prev)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-extrabold transition-all ${
                      wipeQueued
                        ? "border border-carbon-200 bg-white text-carbon-900 hover:border-primary-300"
                        : "bg-carbon-1000 text-white hover:bg-carbon-900"
                    }`}
                  >
                    {wipeQueued ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Cancel Demo Wipe
                      </>
                    ) : (
                      <>
                        <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
                        Test Remote Wipe
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Narrative: Offline Travel & Honest Security Scope */}
          <div
            data-reveal="right"
            data-delay="90"
            className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                <InboxFillIcon className="h-3.5 w-3.5 shrink-0" />
                AirSend Desktop · Offline Native DB
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                No Wi-Fi on the train or flight?{" "}
                <span className="text-primary-1000">
                  Keep reading, searching, and replying.
                </span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                Browser tabs stall when connectivity drops. Supported{" "}
                <strong className="text-carbon-1000">AirSend Desktop</strong>{" "}
                installations store synced mail in an encrypted native local
                database—so travelling staff can look up past quotes, save
                drafts, and queue outbound replies that transmit automatically
                once back online.
              </p>

              <div
                data-stagger="75"
                data-stagger-variant="up"
                className="mt-6 space-y-3"
              >
                {[
                  {
                    icon: ClockFillIcon,
                    title: "Queue replies offline, auto-send on reconnect",
                    body: "Write responses on the move; AirSend Desktop holds them safely and dispatches over TLS as soon as connectivity returns.",
                  },
                  {
                    icon: ContactFillIcon,
                    title: "Local search across synced threads & contacts",
                    body: "Find customer order numbers, contact notes, and historical threads locally without waiting on cellular signal.",
                  },
                  {
                    icon: ShieldCheckFillIcon,
                    title: "Transparent lost-device protection",
                    body: "Revoke sessions immediately and wipe the enrolled Desktop database upon reconnect (files saved separately to disk remain governed by OS disk encryption).",
                  },
                ].map((pt) => {
                  const PtIcon = pt.icon;
                  return (
                    <div
                      key={pt.title}
                      className="rounded-2xl border border-carbon-100 bg-white p-4 transition-colors hover:border-primary-200"
                    >
                      <div className="flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                        <PtIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                        {pt.title}
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                        {pt.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/60 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-[13px] font-bold text-carbon-900">
                  Installers for Mac, Windows, Linux &amp; Mobile
                </div>
                <Link
                  href="/download"
                  className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  View Download Hub
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
