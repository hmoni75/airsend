"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  Plane,
  RefreshCw,
  RotateCcw,
  Search,
  Send,
  ShieldAlert,
  Wifi,
  WifiOff,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  InboxFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

type DesktopSyncStage = "offline" | "queued" | "synced";

const DESKTOP_SYNC_STATES: Record<
  DesktopSyncStage,
  {
    tabLabel: string;
    lifecycleStep: number;
    bannerTone: string;
    bannerTitle: string;
    bannerMeta: string;
    searchBadge: string;
    replyStatus: string;
    replyBadgeTone: string;
    replyDetail: string;
    draftStatus: string;
  }
> = {
  offline: {
    tabLabel: "Available Offline",
    lifecycleStep: 1,
    bannerTone: "border-amber-200 bg-amber-50/85 text-amber-900",
    bannerTitle: "Wi-Fi Disconnected · Reading Local Encrypted Store",
    bannerMeta: "Synced threads searchable locally",
    searchBadge: "Local Index · 11 ms",
    replyStatus: "Available Offline",
    replyBadgeTone: "bg-amber-100 text-amber-800",
    replyDetail:
      "Reading cached thread and preparing reply locally without internet.",
    draftStatus: "Saved to Local DB",
  },
  queued: {
    tabLabel: "Queued for Sync",
    lifecycleStep: 2,
    bannerTone: "border-primary-200 bg-primary-50/85 text-primary-1000",
    bannerTitle: "Offline Changes Queued · Waiting for Connection",
    bannerMeta: "2 outbound actions queued safely",
    searchBadge: "Offline Queue Active",
    replyStatus: "Queued for Sync",
    replyBadgeTone: "bg-primary-1000 text-white",
    replyDetail:
      "Reply encrypted in local outbox queue; auto-sends when connection returns.",
    draftStatus: "Queued for Delta Sync",
  },
  synced: {
    tabLabel: "Sync Complete",
    lifecycleStep: 4,
    bannerTone: "border-emerald-200 bg-emerald-50/85 text-emerald-900",
    bannerTitle: "Connection Restored · Queued Actions Synchronized",
    bannerMeta: "TLS 1.3 · All devices up to date",
    searchBadge: "Live + Local Synced",
    replyStatus: "Synchronization Complete",
    replyBadgeTone: "bg-emerald-100 text-emerald-800",
    replyDetail:
      "Queued reply dispatched over TLS and folder state synchronized with Webmail.",
    draftStatus: "Synced Across Devices ✓",
  },
};

export function AppsHeroAndDesktop() {
  const [syncStage, setSyncStage] = useState<DesktopSyncStage>("offline");
  const [wipeArmed, setWipeArmed] = useState<boolean>(false);

  const activeSync = DESKTOP_SYNC_STATES[syncStage];

  return (
    <>
      {/* =====================================================================
          SECTION 01 — MULTI-PLATFORM HERO: Connected 3-Device Inbox Stage
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(64%_54%_at_50%_0%,rgba(0,97,255,0.10)_0%,rgba(109,90,255,0.05)_48%,rgba(255,255,255,0)_100%)] pt-10 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Centered Header + Official App Icon Trio + Dual CTAs */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <MailFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
              AirSend Platforms / Webmail, Desktop &amp; Mobile Apps
            </span>

            <h1
              data-reveal="up"
              data-delay="70"
              className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
            >
              One team inbox.{" "}
              <span className="text-primary-1000">
                Every screen—even offline.
              </span>
            </h1>

            <p
              data-reveal="up"
              data-delay="130"
              className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Open your branded inbox in any browser or use AirSend Desktop and
              supported email applications to stay connected across your
              devices.
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              data-reveal="up"
              data-delay="175"
              className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
              >
                <Download className="h-4 w-4" />
                Download AirSend App
              </Link>
              <a
                href={BRAND.portals.webmail}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-3.5 text-sm font-extrabold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
              >
                Open AirSend Webmail
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Official App Icons + Supported OS Indicators */}
            <div
              data-reveal="up"
              data-delay="210"
              className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[13px] font-semibold text-carbon-600"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E7E7] bg-white px-3 py-1 shadow-2xs">
                <img
                  src="/brand/app-icon-light.png"
                  alt=""
                  className="h-4 w-4 rounded"
                />
                <img
                  src="/brand/app-icon-blue.png"
                  alt=""
                  className="h-4 w-4 rounded"
                />
                <img
                  src="/brand/app-icon-dark.png"
                  alt=""
                  className="h-4 w-4 rounded"
                />
                <span className="ml-1 font-bold text-carbon-900">
                  macOS · Windows · Linux
                </span>
              </span>
              <span className="rounded-full border border-[#E7E7E7] bg-white px-3 py-1">
                iOS &amp; Android
              </span>
              <span className="rounded-full border border-[#E7E7E7] bg-white px-3 py-1">
                Any Browser &amp; IMAP/SMTP
              </span>
            </div>
          </div>

          {/* MULTI-DEVICE PRODUCT SHOWCASE:
              01. Central Desktop Monitor (Branded Webmail)
              02. Native AirSend Desktop Window (Offline Indicator)
              03. Modern Smartphone (Synced Mobile Inbox) */}
          <div
            data-reveal="showcase"
            data-delay="230"
            className="relative mx-auto mt-10 max-w-6xl lg:px-12 lg:pb-10"
          >
            {/* 01. CENTRAL DESKTOP SCREEN — Branded AirSend Webmail */}
            <div className="airsend-window-shadow overflow-hidden rounded-[28px] border border-primary-100 bg-white">
              {/* Browser Window Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <img
                    src="/brand/Logo_Dark.svg"
                    alt="AirSend"
                    className="ml-1.5 h-4 w-auto"
                  />
                </div>

                <div className="flex items-center gap-1.5 rounded-xl border border-primary-100 bg-white px-3.5 py-1 font-mono text-[11px] font-bold text-carbon-800">
                  <LockFillIcon className="h-3 w-3 text-emerald-600" />
                  <span>https://webmail.kestrelsupply.com</span>
                </div>

                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                  01 · Branded Webmail
                </span>
              </div>

              {/* 3-Pane Synced Business Inbox */}
              <div className="grid min-h-[370px] grid-cols-12">
                {/* Sidebar */}
                <div className="hidden border-r border-carbon-100 bg-[#FAFBFD] p-4 text-[13px] font-bold md:col-span-3 md:block lg:pb-36">
                  <div className="rounded-xl bg-primary-1000 py-2 text-center text-white shadow-xs">
                    + Compose
                  </div>
                  <div className="mt-3.5 space-y-1.5 text-[13px] text-carbon-600">
                    <div className="flex items-center justify-between rounded-xl bg-primary-50 px-3 py-1.5 text-primary-1000">
                      <span>Inbox</span>
                      <span className="font-mono text-[11px]">14</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl px-3 py-1.5">
                      <span>orders@</span>
                      <span className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-indigo-700">
                        Group
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl px-3 py-1.5">
                      <span>Outbox</span>
                      <span className="font-mono text-[11px] text-primary-1000">
                        2
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl px-3 py-1.5">
                      <span>Contacts</span>
                      <span className="font-mono text-[11px] text-carbon-400">
                        128
                      </span>
                    </div>
                  </div>
                </div>

                {/* Conversation List */}
                <div className="col-span-12 border-b border-carbon-100 bg-white p-4 md:col-span-4 md:border-r md:border-b-0 lg:pb-24">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-carbon-500 uppercase">
                    <span>Team Conversations</span>
                    <span className="text-primary-1000">Synced</span>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {[
                      {
                        sender: "Clara Vance",
                        subj: "PO #1842 — Packaging Quote",
                        tag: "orders@",
                        time: "10:24 AM",
                        active: true,
                      },
                      {
                        sender: "Northstar Freight",
                        subj: "Monday pallet dispatch slot",
                        tag: "Supplier",
                        time: "9:15 AM",
                        active: false,
                      },
                      {
                        sender: "Studio Print Co.",
                        subj: "Approved carton die-line v3",
                        tag: "Attachment",
                        time: "Yesterday",
                        active: false,
                      },
                    ].map((msg) => (
                      <div
                        key={msg.subj}
                        className={`rounded-2xl border p-3 ${
                          msg.active
                            ? "border-primary-300 bg-primary-50/40 shadow-2xs"
                            : "border-[#E7E7E7] bg-white"
                        }`}
                      >
                        <div className="flex items-center justify-between text-[13px]">
                          <span className="font-extrabold text-carbon-1000">
                            {msg.sender}
                          </span>
                          <span className="font-mono text-[10px] text-carbon-500">
                            {msg.time}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[13px] font-medium text-carbon-700">
                          {msg.subj}
                        </div>
                        <span className="mt-1.5 inline-block rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-indigo-700">
                          {msg.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reading & Group Reply Pane */}
                <div className="col-span-12 bg-white p-5 md:col-span-5 lg:pr-52">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                      ✓ Scan Verdict: Clean
                    </span>
                    <span className="font-mono text-[10px] font-bold text-primary-1000">
                      Isolated HTML
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-extrabold text-carbon-1000">
                    PO #1842 — Packaging Quote Approved
                  </h3>

                  <div className="mt-1 font-mono text-[11px] text-carbon-500">
                    To: orders@kestrelsupply.com
                  </div>

                  <p className="mt-3 text-[13px] leading-relaxed text-carbon-700">
                    Hi Team — we confirmed the 4,000-unit carton run. Please
                    lock Monday morning dispatch and share tracking details.
                  </p>

                  <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-2 text-[11px]">
                    <FileText className="h-4 w-4 shrink-0 text-primary-1000" />
                    <span className="truncate font-bold text-carbon-900">
                      PO-1842.pdf · 1.8 MB
                    </span>
                  </div>

                  <div className="mt-3.5 rounded-xl border border-primary-100 bg-primary-50/55 px-3 py-2 text-[11px] font-bold text-primary-1000">
                    Replying as: Orders &lt;orders@kestrelsupply.com&gt;
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Devices Row on Mobile/Tablet, Layered Multi-Device Overlays on Desktop (lg+) */}
            <div className="mt-5 grid items-start gap-5 sm:grid-cols-2 lg:mt-0">
              {/* 02. AIRSEND DESKTOP NATIVE WINDOW (Offline Status Indicator) */}
              <div className="airsend-carbon-card overflow-hidden rounded-2xl border border-white/15 p-4 text-white shadow-[0_24px_54px_-12px_rgba(16,16,16,0.55)] lg:absolute lg:bottom-0 lg:left-0 lg:z-20 lg:w-[325px]">
                <div className="flex items-center justify-between gap-2 border-b border-white/12 pb-2.5">
                  <div className="flex items-center gap-2">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend Desktop"
                      className="h-5 w-5 rounded-md"
                    />
                    <span className="text-[13px] font-extrabold text-white">
                      02 · AirSend Desktop
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-amber-300">
                    <Plane className="h-3 w-3" />
                    Offline Ready
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-[11px]">
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-carbon-100">
                      <Search className="h-3.5 w-3.5 text-primary-400" />
                      PO #1842 (Local DB)
                    </span>
                    <span className="font-mono font-extrabold text-emerald-300">
                      11 ms
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-primary-500/30 bg-primary-1000/20 px-3 py-2">
                    <span className="font-semibold text-white">
                      Re: PO #1842 queued offline
                    </span>
                    <span className="font-mono text-[10px] font-extrabold text-primary-200">
                      Auto-Sync
                    </span>
                  </div>
                </div>
              </div>

              {/* 03. MODERN SMARTPHONE — Synced Mobile Inbox */}
              <div className="mx-auto w-full max-w-[270px] overflow-hidden rounded-[32px] border-[5px] border-[#151926] bg-white shadow-[0_26px_58px_-14px_rgba(16,16,16,0.38)] sm:max-w-none lg:absolute lg:right-0 lg:bottom-0 lg:z-20 lg:w-[232px]">
                {/* Phone Dynamic Island / Top Status */}
                <div className="flex items-center justify-between bg-[#F8FAFF] px-4 pt-2.5 pb-2">
                  <span className="font-mono text-[10px] font-extrabold text-carbon-800">
                    9:41
                  </span>
                  <span className="h-3 w-14 rounded-full bg-[#151926]" />
                  <span className="font-mono text-[10px] font-extrabold text-emerald-700">
                    TLS
                  </span>
                </div>

                {/* Mobile App Header */}
                <div className="flex items-center justify-between border-b border-carbon-100 bg-white px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <img
                      src="/brand/Fav.png"
                      alt="AirSend Mobile"
                      className="h-4 w-4 rounded"
                    />
                    <span className="text-[11px] font-extrabold text-carbon-1000">
                      03 · Mobile Inbox
                    </span>
                  </div>
                  <span className="rounded bg-primary-50 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-primary-1000">
                    orders@
                  </span>
                </div>

                {/* Synced Mobile Conversations */}
                <div className="space-y-2 p-3 text-[11px]">
                  <div className="rounded-xl border border-primary-200 bg-primary-50/45 p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-carbon-1000">
                        Clara Vance
                      </span>
                      <span className="font-mono text-[9px] text-primary-1000">
                        10:24 AM
                      </span>
                    </div>
                    <div className="truncate font-semibold text-carbon-800">
                      PO #1842 — Packaging Quote
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-mono text-[9px] font-bold text-emerald-700">
                      <Check className="h-2.5 w-2.5" />
                      Synced with Webmail
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-carbon-1000">
                        Northstar Freight
                      </span>
                      <span className="font-mono text-[9px] text-carbon-400">
                        9:15 AM
                      </span>
                    </div>
                    <div className="truncate text-carbon-600">
                      Monday pallet dispatch slot
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-1 rounded-xl bg-primary-1000 py-1.5 text-[10px] font-extrabold text-white">
                    <Send className="h-3 w-3" />
                    Reply as orders@
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 (#desktop) — AIRSEND DESKTOP: OFFLINE EXPERIENCE
         ===================================================================== */}
      <section
        id="desktop"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT 7 COLUMNS: Large Realistic AirSend Desktop Interface */}
          <div
            data-reveal="showcase"
            className="order-2 flex min-w-0 flex-col lg:order-1 lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-primary-100 bg-white">
              <div>
                {/* Native OS Titlebar + 3-State Offline/Sync Switcher */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend Desktop"
                      className="h-7 w-7 rounded-lg shadow-2xs"
                    />
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        AirSend Desktop · Native Local Store
                      </div>
                      <div className="font-mono text-[11px] text-carbon-500">
                        maya@kestrelsupply.com · macOS / Windows / Linux
                      </div>
                    </div>
                  </div>

                  {/* 3 Clear Visual States: Available Offline | Queued for Sync | Sync Complete */}
                  <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#E7E7E7] bg-white p-1 text-[11px] font-extrabold">
                    {(
                      Object.keys(DESKTOP_SYNC_STATES) as DesktopSyncStage[]
                    ).map((key) => {
                      const item = DESKTOP_SYNC_STATES[key];
                      const active = syncStage === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSyncStage(key)}
                          className={`rounded-lg px-2.5 py-1.5 transition-all ${
                            active
                              ? "bg-primary-1000 text-white shadow-2xs"
                              : "text-carbon-700 hover:text-primary-1000"
                          }`}
                        >
                          {item.tabLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Offline / Sync Status Banner */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 border-b px-5 py-2.5 text-[13px] font-bold transition-colors ${activeSync.bannerTone}`}
                >
                  <span className="inline-flex items-center gap-2">
                    {syncStage === "synced" ? (
                      <Wifi className="h-4 w-4 shrink-0" />
                    ) : syncStage === "queued" ? (
                      <RefreshCw className="h-4 w-4 shrink-0" />
                    ) : (
                      <WifiOff className="h-4 w-4 shrink-0" />
                    )}
                    <span>{activeSync.bannerTitle}</span>
                  </span>
                  <span className="font-mono text-[11px]">
                    {activeSync.bannerMeta}
                  </span>
                </div>

                {/* Desktop App Body */}
                <div
                  key={syncStage}
                  className="airsend-panel-enter space-y-4 p-5 sm:p-6"
                >
                  {/* Local Search + Synced Thread Reading */}
                  <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                      <span className="inline-flex items-center gap-2 font-mono font-bold text-carbon-900">
                        <Search className="h-4 w-4 text-primary-1000" />
                        from:meridianretail &quot;PO #1842&quot;
                      </span>
                      <span className="rounded-md bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-100">
                        {activeSync.searchBadge}
                      </span>
                    </div>

                    <div className="mt-3 rounded-xl border border-[#E7E7E7] bg-white p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-extrabold text-carbon-1000">
                          Clara Vance — PO #1842 Packaging Quote
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                          Available Offline
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        Previously synchronized messages, headers, and saved
                        contact context open locally without waiting on network
                        signal.
                      </p>
                    </div>
                  </div>

                  {/* Outgoing Reply Queue & Local Draft State */}
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-primary-200 bg-primary-50/45 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Prepared Reply
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${activeSync.replyBadgeTone}`}
                        >
                          {activeSync.replyStatus}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-extrabold text-carbon-1000">
                        Re: PO #1842 Dispatch Confirmed
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        {activeSync.replyDetail}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                          Local Draft Store
                        </span>
                        <span className="font-mono text-[10px] font-extrabold text-emerald-700">
                          {activeSync.draftStatus}
                        </span>
                      </div>
                      <div className="mt-1.5 text-sm font-extrabold text-carbon-1000">
                        Q1 Wholesale Price Schedule
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">
                        Draft edits stay protected inside the encrypted local
                        database on supported installations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enrolled Laptop Remote Wipe Control */}
              <div className="border-t border-carbon-100 bg-[#FAFBFD] px-5 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-[13px]">
                    <LockFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                    <div>
                      <span className="font-extrabold text-carbon-1000">
                        Enrolled Device Remote Wipe:
                      </span>{" "}
                      <span className="text-carbon-600">
                        {wipeArmed
                          ? "Local AirSend Desktop DB wipes on next internet connection."
                          : "Clear local Desktop DB remotely if a laptop is lost."}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setWipeArmed((v) => !v)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-[11px] font-extrabold transition-all ${
                      wipeArmed
                        ? "border border-[#E7E7E7] bg-white text-carbon-900 hover:border-primary-300"
                        : "bg-carbon-1000 text-white hover:bg-carbon-900"
                    }`}
                  >
                    {wipeArmed ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset Demo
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

          {/* RIGHT 5 COLUMNS: Headline, Compact Sync Lifecycle & 3 Benefit Cards */}
          <div
            data-reveal="right"
            data-delay="85"
            className="order-1 flex min-w-0 flex-col justify-between lg:order-2 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                <InboxFillIcon className="h-3.5 w-3.5 shrink-0" />
                AirSend Desktop / Offline Native Experience
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]">
                Your inbox doesn&apos;t stop{" "}
                <span className="text-primary-1000">when Wi-Fi does.</span>
              </h2>

              <p className="mt-3 text-base leading-relaxed text-carbon-700">
                Read, search, and prepare replies offline. AirSend Desktop keeps
                supported mailbox information available locally and synchronizes
                queued actions when connectivity returns.
              </p>

              {/* Compact 4-Stage Synchronization Lifecycle Visualization */}
              <div className="mt-5 rounded-2xl border border-primary-100 bg-[#F5F9FF] p-3.5">
                <div className="text-[10px] font-extrabold tracking-wider text-primary-1000 uppercase">
                  Synchronization Lifecycle
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1.5 text-[11px] font-extrabold sm:grid-cols-4">
                  {[
                    { step: 1, label: "Offline", target: "offline" as const },
                    {
                      step: 2,
                      label: "Queued",
                      target: "queued" as const,
                    },
                    {
                      step: 3,
                      label: "Restored",
                      target: "synced" as const,
                    },
                    { step: 4, label: "Synced", target: "synced" as const },
                  ].map((node) => {
                    const active =
                      (syncStage === "offline" && node.step === 1) ||
                      (syncStage === "queued" && node.step <= 2) ||
                      (syncStage === "synced" && node.step <= 4);
                    return (
                      <button
                        key={node.label}
                        type="button"
                        onClick={() => setSyncStage(node.target)}
                        className={`rounded-xl px-2 py-2 text-center transition-all ${
                          active
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "border border-[#E7E7E7] bg-white text-carbon-600 hover:border-primary-200"
                        }`}
                      >
                        {node.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Three Compact Supporting Benefit Cards */}
              <div className="mt-4 space-y-2.5">
                {[
                  {
                    num: "01",
                    icon: InboxFillIcon,
                    title: "Read & Search Offline",
                    desc: "Access supported locally stored mailbox information without an active internet connection.",
                  },
                  {
                    num: "02",
                    icon: ClockFillIcon,
                    title: "Prepare Replies",
                    desc: "Compose replies and queue supported actions for synchronization.",
                  },
                  {
                    num: "03",
                    icon: CheckCircleFillIcon,
                    title: "Sync When Connected",
                    desc: "Synchronize queued changes when an internet connection becomes available.",
                  },
                ].map((b) => {
                  const Icon = b.icon;
                  return (
                    <div
                      key={b.num}
                      className="flex items-start gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-3.5 shadow-2xs transition-colors hover:border-primary-200"
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-sm font-extrabold text-carbon-1000">
                          <span className="font-mono text-primary-1000">
                            {b.num}.
                          </span>{" "}
                          {b.title}
                        </div>
                        <p className="mt-0.5 text-[13px] leading-snug text-carbon-600">
                          {b.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] px-4 py-3 text-[13px]">
              <span className="inline-flex items-center gap-1.5 font-bold text-carbon-900">
                <ShieldCheckFillIcon className="h-4 w-4 text-primary-1000" />
                macOS, Windows &amp; Linux builds
              </span>
              <Link
                href="/download"
                className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
              >
                Download Installers
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
