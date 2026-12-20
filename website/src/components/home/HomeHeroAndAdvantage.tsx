"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronDown,
  Paperclip,
  Plus,
  Search,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  MailFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

const HERO_MESSAGES = [
  {
    id: "msg-1",
    sender: "Sales Team",
    badge: "sales@",
    subject: "New enquiry from your website",
    time: "10:24 AM",
    avatar: "ST",
    avatarBg: "bg-primary-1000 text-white",
    unread: true,
    via: "Delivered via sales@kestrelsupply.com · 4 team members",
    fromEmail: "Clara Vance <clara@meridianretail.co>",
    body: "Hi team — we'd like to move 28 regional staff onto custom domain email with shared orders@ and sales@ addresses before next month.",
  },
  {
    id: "msg-2",
    sender: "Rahim Uddin",
    badge: "orders@",
    subject: "Order confirmation #A1042",
    time: "9:15 AM",
    avatar: "RU",
    avatarBg: "bg-indigo-600 text-white",
    unread: false,
    via: "Delivered via orders@kestrelsupply.com · 3 team members",
    fromEmail: "Rahim Uddin <rahim@northstarprint.com>",
    body: "Confirmed artwork approval for PO #A1042. Please schedule dispatch confirmation for Monday morning.",
  },
  {
    id: "msg-3",
    sender: "Nusrat Jahan",
    subject: "Brand assets & Q1 catalogue",
    time: "Aug 28",
    avatar: "NJ",
    avatarBg: "bg-emerald-600 text-white",
    unread: false,
    via: "Direct to maya@kestrelsupply.com · 38 MB verified clean",
    fromEmail: "Nusrat Jahan <nusrat@kestrelsupply.com>",
    body: "Attached the high-resolution print proofs from my 50 GB Business mailbox so the sales desk has the latest spec sheet.",
  },
];

export function HomeHeroAndAdvantage() {
  const [selectedMsgId, setSelectedMsgId] = useState<string>("msg-1");
  const [composeOpen, setComposeOpen] = useState<boolean>(false);

  const activeMsg =
    HERO_MESSAGES.find((m) => m.id === selectedMsgId) ?? HERO_MESSAGES[0];

  return (
    <>
      {/* =====================================================================
          SECTION 01 — HERO: Split Copy + Layered Webmail & 3 Floating Visuals
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(55%_65%_at_76%_38%,rgba(0,97,255,0.12)_0%,rgba(129,140,248,0.09)_42%,rgba(255,255,255,0)_100%),linear-gradient(180deg,#F6F9FF_0%,#FFFFFF_100%)] pt-8 pb-20 lg:pt-14 lg:pb-26">
        {/* Subtle Ambient Blue/Lavender Halo */}
        <div
          aria-hidden="true"
          className="airsend-glow-drift pointer-events-none absolute -top-20 right-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.14)_0%,rgba(0,97,255,0.06)_52%,transparent_75%)] blur-2xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* LEFT 5 COLUMNS: Crisp Value Proposition */}
            <div className="lg:col-span-5">
              <div
                data-reveal="up"
                data-delay="0"
                className="inline-flex items-center gap-2 rounded-full border border-primary-200/90 bg-white/95 px-3.5 py-1.5 text-[13px] font-bold text-primary-1000 shadow-2xs"
              >
                <MailFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                <span>Hosted Business Email</span>
              </div>

              <h1
                data-reveal="up"
                data-delay="80"
                className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Business email for your team,{" "}
                <span className="text-primary-1000">priced per person.</span>
              </h1>

              <p
                data-reveal="up"
                data-delay="150"
                className="mt-3 max-w-md text-base leading-relaxed text-carbon-700"
              >
                Professional email on your domain, with flexible mailbox plans
                and powerful team management.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-reveal="up"
                data-delay="210"
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(0,97,255,0.52)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/features"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-6 py-3.5 text-sm font-bold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  Explore Features
                </Link>
              </div>

              {/* 3 Concise Trust Indicators */}
              <div
                data-reveal="up"
                data-delay="270"
                className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-bold text-carbon-700"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleFillIcon className="h-4 w-4 text-emerald-600" />
                  Your Domain
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleFillIcon className="h-4 w-4 text-emerald-600" />
                  Flexible Plans
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircleFillIcon className="h-4 w-4 text-emerald-600" />
                  Secure &amp; Private
                </span>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Layered AirSend Webmail Interface + 3 Floating Visual Cards */}
            <div
              data-reveal="showcase"
              data-delay="140"
              className="relative pt-6 pb-6 lg:col-span-7 lg:pl-4"
            >
              {/* FLOATING CARD 1 (Top-Right): Group Mail — positioned cleanly above reading subject */}
              <div className="airsend-soft-shadow airsend-float-card absolute -top-4 right-2 z-20 hidden rounded-2xl border border-indigo-100 bg-white/95 px-3.5 py-2.5 backdrop-blur-xs sm:block lg:-top-5 lg:-right-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <UsersFillIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[13px] font-extrabold text-carbon-1000">
                      sales@yourcompany.com
                    </div>
                    <div className="text-[11px] font-semibold text-indigo-600">
                      Group Mail · Authorised Reply
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <div className="flex -space-x-1.5">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-1000 text-[10px] font-extrabold text-white ring-2 ring-white">
                      ML
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-extrabold text-white ring-2 ring-white">
                      RU
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-extrabold text-white ring-2 ring-white">
                      NJ
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-50 text-[10px] font-extrabold text-primary-1000 ring-2 ring-white">
                      +3
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    Active Team
                  </span>
                </div>
              </div>

              {/* PRIMARY VISUAL: Realistic AirSend Webmail Window */}
              <div className="airsend-window-shadow relative overflow-hidden rounded-[26px] border border-primary-100/90 bg-white">
                {/* Browser / App Top Bar */}
                <div className="flex items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <img
                      src="/brand/Logo_Dark.svg"
                      alt="AirSend"
                      className="ml-2 h-4 w-auto"
                    />
                  </div>

                  <div className="flex max-w-[240px] flex-1 items-center gap-2 rounded-xl border border-primary-100 bg-white px-3 py-1 text-[11px] text-carbon-400">
                    <Search className="h-3.5 w-3.5 text-primary-1000" />
                    <span className="truncate">Search in mail...</span>
                  </div>

                  <div className="hidden items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-primary-1000 sm:inline-flex lg:mr-52">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    mail.airsend.org
                  </div>
                </div>

                {/* 3-Pane Webmail Workspace (Navigation + Message List + Reading & Compose) */}
                <div className="grid min-h-[395px] grid-cols-12">
                  {/* Pane 1: Mailbox Navigation */}
                  <div className="col-span-3 border-r border-carbon-100 bg-[#FAFBFD] p-3">
                    <button
                      type="button"
                      onClick={() => setComposeOpen((v) => !v)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-2.5 py-2 text-[11px] font-extrabold text-white shadow-xs transition-colors hover:bg-primary-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Compose</span>
                    </button>

                    <div className="mt-3 space-y-1 text-[11px] font-bold">
                      <div className="flex items-center justify-between rounded-lg bg-primary-50 px-2.5 py-1.5 text-primary-1000">
                        <span className="inline-flex items-center gap-1.5">
                          <InboxFillIcon className="h-3.5 w-3.5" />
                          Inbox
                        </span>
                        <span className="rounded-full bg-primary-1000 px-1.5 py-0.2 font-mono text-[10px] text-white">
                          14
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-carbon-600">
                        <span className="inline-flex items-center gap-1.5">
                          <UsersFillIcon className="h-3.5 w-3.5 text-indigo-500" />
                          Group Mail
                        </span>
                        <span className="font-mono text-[10px] text-indigo-600">
                          3
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-carbon-600">
                        <Star className="h-3.5 w-3.5 text-amber-500" />
                        Starred
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-carbon-600">
                        <span className="inline-flex items-center gap-1.5">
                          <ClockFillIcon className="h-3.5 w-3.5 text-primary-700" />
                          Outbox
                        </span>
                        <span className="font-mono text-[10px] text-primary-1000">
                          2
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-carbon-600">
                        <Send className="h-3.5 w-3.5 text-carbon-400" />
                        Sent
                      </div>
                    </div>
                  </div>

                  {/* Pane 2: Inbox Message List */}
                  <div className="col-span-4 border-r border-carbon-100 bg-white">
                    <div className="flex items-center gap-2 border-b border-carbon-100 px-3 py-2 text-[10px] font-extrabold">
                      <span className="rounded-md bg-primary-1000 px-2 py-0.5 text-white">
                        All
                      </span>
                      <span className="text-carbon-500">Unread</span>
                      <span className="text-indigo-600">Groups</span>
                    </div>

                    <div className="divide-y divide-carbon-100/80">
                      {HERO_MESSAGES.map((msg) => {
                        const active = msg.id === activeMsg.id;
                        return (
                          <button
                            key={msg.id}
                            type="button"
                            onClick={() => {
                              setSelectedMsgId(msg.id);
                              setComposeOpen(false);
                            }}
                            className={`block w-full px-3 py-2.5 text-left transition-colors ${
                              active
                                ? "bg-primary-50/75"
                                : "hover:bg-carbon-50/60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <div className="flex items-center gap-1.5 truncate">
                                <span
                                  className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold ${msg.avatarBg}`}
                                >
                                  {msg.avatar}
                                </span>
                                <span className="truncate text-[11px] font-extrabold text-carbon-1000">
                                  {msg.sender}
                                </span>
                              </div>
                              <span className="shrink-0 font-mono text-[9px] text-carbon-400">
                                {msg.time}
                              </span>
                            </div>
                            <div className="mt-1 flex items-center gap-1">
                              {msg.badge && (
                                <span className="rounded bg-indigo-50 px-1.5 py-0.2 font-mono text-[9px] font-extrabold text-indigo-700">
                                  {msg.badge}
                                </span>
                              )}
                              <span className="truncate text-[11px] font-semibold text-carbon-800">
                                {msg.subject}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Pane 3: Email Reading Panel + Quick Compose Interface */}
                  <div className="col-span-5 flex flex-col justify-between bg-white p-3.5 pt-5 pb-8">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="text-[13px] leading-snug font-extrabold text-carbon-1000">
                          {composeOpen
                            ? "New Business Message"
                            : activeMsg.subject}
                        </h2>
                        <span className="shrink-0 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700">
                          TLS · Clean
                        </span>
                      </div>

                      {!composeOpen ? (
                        <div
                          key={activeMsg.id}
                          className="airsend-panel-enter mt-2"
                        >
                          <div className="rounded-lg bg-indigo-50/70 px-2.5 py-1 text-[10px] font-bold text-indigo-700">
                            {activeMsg.via}
                          </div>
                          <div className="mt-2 text-[10px] font-semibold text-carbon-500">
                            From: {activeMsg.fromEmail}
                          </div>
                          <p className="mt-2 text-[11px] leading-relaxed text-carbon-700">
                            {activeMsg.body}
                          </p>
                        </div>
                      ) : (
                        <div className="airsend-panel-enter mt-2 space-y-1.5 text-[11px]">
                          <div className="rounded-lg border border-carbon-100 bg-carbon-50/50 px-2.5 py-1 text-[10px] text-carbon-600">
                            To:{" "}
                            <strong className="text-carbon-900">
                              clara@meridianretail.co
                            </strong>
                          </div>
                          <div className="rounded-lg border border-primary-100 bg-primary-50/35 p-2 text-[11px] text-carbon-800">
                            Hi Clara — happy to set up your 28 mixed seats and
                            shared sales@ / orders@ rosters today.
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Built-in Compose / Group Reply Dock */}
                    <div className="mt-3 rounded-xl border border-primary-100 bg-[#F8FAFF] p-2.5">
                      <div className="flex items-center justify-between gap-1 text-[10px]">
                        <span className="font-semibold text-carbon-500">
                          Reply From:
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-primary-1000 ring-1 ring-primary-200">
                          Sales &lt;sales@...&gt;
                          <ChevronDown className="h-3 w-3" />
                        </span>
                      </div>
                      <div className="mt-2 rounded-lg bg-white px-2.5 py-1.5 text-[10px] text-carbon-600 ring-1 ring-carbon-100">
                        Thanks — sending your mixed-seat quote &amp; DNS steps...
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-carbon-400">
                          <Paperclip className="h-3.5 w-3.5" />
                          <span className="inline-flex items-center gap-0.5 rounded bg-indigo-50 px-1.5 py-0.5 text-[9px] font-bold text-indigo-700">
                            <Sparkles className="h-2.5 w-2.5" />
                            AI Polish
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-primary-1000 px-2.5 py-1 text-[10px] font-extrabold text-white">
                          <SendFillIcon className="h-2.5 w-2.5" />
                          Send
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING CARD 2 (Bottom-Left): Employee Mailbox Plans */}
              <div className="airsend-soft-shadow airsend-float-card-delayed absolute -bottom-2 -left-2 z-20 hidden w-[215px] rounded-2xl border border-primary-100 bg-white/95 p-3.5 backdrop-blur-xs sm:block lg:-left-5">
                <div className="text-[11px] font-extrabold text-carbon-1000">
                  Mailbox Plans by Role
                </div>
                <div className="mt-2 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between rounded-lg bg-primary-50/80 px-2.5 py-1">
                    <span className="font-bold text-carbon-900">
                      Design Lead
                    </span>
                    <span className="rounded bg-primary-1000 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      50 GB · $15
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-indigo-50/80 px-2.5 py-1">
                    <span className="font-bold text-carbon-900">
                      Sales Desk
                    </span>
                    <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      15 GB · $5
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-emerald-50/80 px-2.5 py-1">
                    <span className="font-bold text-carbon-900">
                      Office Staff
                    </span>
                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                      5 GB · $2
                    </span>
                  </div>
                </div>
              </div>

              {/* FLOATING CARD 3 (Bottom-Right): Email Scheduling — sits cleanly below Send button */}
              <div className="airsend-soft-shadow airsend-float-card absolute right-3 -bottom-3 z-20 hidden rounded-2xl border border-primary-100 bg-white/95 px-4 py-2.5 backdrop-blur-xs sm:block lg:-right-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                    <CalendarClock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-extrabold text-carbon-1000">
                      Schedule Send
                    </div>
                    <div className="font-mono text-[11px] font-bold text-primary-1000">
                      Tomorrow, 10:00 AM
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — THE AIRSEND ADVANTAGE: 3 Visual Infographic Cards
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            data-reveal="up"
            className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Business email,{" "}
            <span className="text-primary-1000">built around your team.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="80"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Flexible per-person mailbox sizing, shared customer addresses, and
            centralized administration in one platform.
          </p>
        </div>

        <div
          data-stagger="85"
          className="mt-11 grid gap-6 lg:grid-cols-3"
        >
          {/* CARD 1: Flexible Plans for Every Employee */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow group flex flex-col rounded-[28px] border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            {/* Visual Infographic Area */}
            <div className="flex h-[256px] flex-col justify-center rounded-2xl border border-primary-100/80 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_100%)] p-4">
              <div className="space-y-2.5">
                {[
                  {
                    initials: "ER",
                    name: "Elena · Design Lead",
                    plan: "Business · $15",
                    quota: "50 GB",
                    barWidth: "w-full",
                    pillBg: "bg-primary-1000 text-white",
                    avatarBg: "bg-primary-1000",
                  },
                  {
                    initials: "ML",
                    name: "Maya · Sales Team",
                    plan: "Growth · $5",
                    quota: "15 GB",
                    barWidth: "w-3/5",
                    pillBg: "bg-indigo-100 text-indigo-700",
                    avatarBg: "bg-indigo-600",
                  },
                  {
                    initials: "TP",
                    name: "Theo · Operations",
                    plan: "Starter · $2",
                    quota: "5 GB",
                    barWidth: "w-1/3",
                    pillBg: "bg-emerald-100 text-emerald-800",
                    avatarBg: "bg-emerald-600",
                  },
                ].map((emp) => (
                  <div
                    key={emp.name}
                    className="rounded-xl border border-carbon-100 bg-white p-2.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white ${emp.avatarBg}`}
                        >
                          {emp.initials}
                        </span>
                        <div>
                          <div className="text-[13px] font-extrabold text-carbon-1000">
                            {emp.name}
                          </div>
                          <div className="text-[11px] font-semibold text-carbon-500">
                            {emp.plan}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-extrabold ${emp.pillBg}`}
                      >
                        {emp.quota}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-primary-50">
                      <div
                        className={`airsend-meter-fill h-full rounded-full bg-primary-1000 ${emp.barWidth}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-extrabold text-carbon-1000">
                Flexible Plans for Every Employee
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Give every employee the mailbox capacity they actually need.
              </p>
            </div>
          </div>

          {/* CARD 2: One Address. One Team. (SVG Group Mail Workflow) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow group flex flex-col rounded-[28px] border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            {/* Visual Infographic Area */}
            <div className="flex h-[256px] flex-col items-center justify-between rounded-2xl border border-indigo-100/90 bg-[linear-gradient(180deg,#F5F6FF_0%,#FFFFFF_100%)] px-4 py-5">
              {/* Shared Business Address Node */}
              <div className="inline-flex items-center gap-2.5 rounded-2xl border border-primary-200 bg-white px-4 py-2.5 shadow-xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-1000 text-white">
                  <MailFillIcon className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <div className="font-mono text-[13px] font-extrabold text-carbon-1000">
                    sales@yourcompany.com
                  </div>
                  <div className="text-[10px] font-bold text-primary-1000">
                    1 Shared Team Address
                  </div>
                </div>
              </div>

              {/* Custom SVG Routing Connector Lines */}
              <svg
                viewBox="0 0 260 48"
                className="my-1 h-12 w-full max-w-[250px]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M130 2 V18 M130 18 H42 V44 M130 18 V44 M130 18 H218 V44"
                  stroke="#66A0FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="3 3"
                />
                <circle cx="130" cy="18" r="3.5" fill="#0061FF" />
                <circle cx="42" cy="44" r="3" fill="#0061FF" />
                <circle cx="130" cy="44" r="3" fill="#0061FF" />
                <circle cx="218" cy="44" r="3" fill="#99C0FF" />
              </svg>

              {/* 3 Connected Team Members with Reply Permissions */}
              <div className="grid w-full grid-cols-3 gap-2 text-center">
                {[
                  {
                    initials: "ML",
                    name: "Maya",
                    perm: "Can Reply",
                    bg: "bg-primary-1000",
                    canReply: true,
                  },
                  {
                    initials: "NJ",
                    name: "Nusrat",
                    perm: "Can Reply",
                    bg: "bg-indigo-600",
                    canReply: true,
                  },
                  {
                    initials: "RU",
                    name: "Rahim",
                    perm: "Read Copy",
                    bg: "bg-carbon-700",
                    canReply: false,
                  },
                ].map((member) => (
                  <div
                    key={member.name}
                    className="rounded-xl border border-carbon-100 bg-white px-2 py-2.5 shadow-2xs"
                  >
                    <div className="relative mx-auto flex h-9 w-9 items-center justify-center">
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-extrabold text-white ${member.bg}`}
                      >
                        {member.initials}
                      </span>
                      {member.canReply && (
                        <span className="absolute -right-1 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary-1000 text-white ring-2 ring-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-[13px] font-extrabold text-carbon-1000">
                      {member.name}
                    </div>
                    <div
                      className={`mt-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                        member.canReply
                          ? "bg-primary-50 text-primary-1000"
                          : "bg-carbon-100 text-carbon-600"
                      }`}
                    >
                      {member.perm}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-extrabold text-carbon-1000">
                One Address. One Team.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Let your team manage customer enquiries together.
              </p>
            </div>
          </div>

          {/* CARD 3: Complete Workspace Control */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow group flex flex-col rounded-[28px] border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            {/* Visual Mini Workspace Dashboard */}
            <div className="flex h-[256px] flex-col justify-between rounded-2xl border border-primary-100/80 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_100%)] p-4">
              <div className="flex items-center justify-between border-b border-primary-100/80 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-carbon-1000">
                  <DashboardFillIcon className="h-4 w-4 text-primary-1000" />
                  Workspace
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                  3 Domains Active
                </span>
              </div>

              <div className="mt-3 grid grid-cols-12 gap-3">
                {/* Left Mini Nav */}
                <div className="col-span-5 space-y-1.5 text-[11px] font-bold">
                  <div className="flex items-center justify-between rounded-lg bg-primary-1000 px-2.5 py-1.5 text-white">
                    <span>Users</span>
                    <span className="font-mono text-[10px]">24</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-carbon-700 ring-1 ring-carbon-100">
                    <span>Groups</span>
                    <span className="font-mono text-[10px] text-primary-1000">
                      6
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-carbon-700 ring-1 ring-carbon-100">
                    <span>Domains</span>
                    <span className="font-mono text-[10px] text-primary-1000">
                      3
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-carbon-700 ring-1 ring-carbon-100">
                    <span>Billing</span>
                    <span className="font-mono text-[10px] text-emerald-700">
                      Paid
                    </span>
                  </div>
                </div>

                {/* Right Mini Analytics Card + SVG Sparkline */}
                <div className="col-span-7 flex flex-col justify-between rounded-xl border border-carbon-100 bg-white p-3">
                  <div>
                    <div className="text-[10px] font-bold text-carbon-400 uppercase">
                      Delivery Health
                    </div>
                    <div className="mt-0.5 font-mono text-lg font-extrabold text-carbon-1000">
                      98.9%
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 140 52"
                    className="mt-2 h-14 w-full"
                    fill="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient
                        id="wsAreaGrad"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#0061FF"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="100%"
                          stopColor="#0061FF"
                          stopOpacity="0.0"
                        />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2 40 C24 38, 34 22, 54 26 C74 30, 88 12, 110 15 C124 17, 130 8, 138 6 L138 50 L2 50 Z"
                      fill="url(#wsAreaGrad)"
                    />
                    <path
                      d="M2 40 C24 38, 34 22, 54 26 C74 30, 88 12, 110 15 C124 17, 130 8, 138 6"
                      stroke="#0061FF"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="flex items-center justify-between text-[10px] font-semibold text-carbon-500">
                    <span className="inline-flex items-center gap-1">
                      <GlobeFillIcon className="h-3 w-3 text-primary-1000" />
                      SPF · DKIM
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <ShieldCheckFillIcon className="h-3 w-3" />
                      Audited
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-extrabold text-carbon-1000">
                Complete Workspace Control
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Manage your entire email operation from one place.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
