"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  LayoutDashboard,
  Activity,
  Clock,
  Users,
  ShieldCheck,
  Paperclip,
  Send,
  Star,
  Bell,
  ChevronDown,
  Lock,
  Sparkles,
} from "lucide-react";
import { BRAND } from "@/lib/brand";

type ShowcaseTab = "webmail" | "workspace" | "delivery";

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("webmail");

  return (
    <section className="w-full px-4 pt-4 pb-12 sm:px-8 lg:px-12 lg:pt-6 lg:pb-16 xl:px-[64px]">
      <div className="airsend-hero-wash relative w-full overflow-hidden rounded-[32px] border border-primary-100 px-5 pt-10 pb-12 sm:px-10 lg:px-14 lg:pt-14 lg:pb-16">
        <div className="relative mx-auto max-w-6xl">
          {/* Left Floating Angled Callout Card — Anchored to 1st-Version Span */}
          <div
            data-reveal="left"
            data-delay="340"
            className="airsend-soft-shadow airsend-float-card pointer-events-none absolute top-[286px] -left-2 z-20 hidden w-[248px] -rotate-3 rounded-2xl border border-primary-100 bg-white/95 p-3.5 backdrop-blur-xs xl:block"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-carbon-500">
                  6-Person Mixed Budget
                </div>
                <div className="text-[13px] font-extrabold text-carbon-1000">
                  4 Starter + 2 Business ={" "}
                  <span className="text-primary-1000">$38/mo</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Floating Angled Verification Card — Anchored to 1st-Version Span */}
          <div
            data-reveal="right"
            data-delay="340"
            className="airsend-soft-shadow airsend-float-card-delayed pointer-events-none absolute top-[286px] -right-2 z-20 hidden w-[248px] rotate-3 rounded-2xl border border-primary-100 bg-white/95 p-3.5 backdrop-blur-xs xl:block"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div>
                <div className="text-[11px] font-semibold text-carbon-500">
                  Authenticated Domain
                </div>
                <div className="text-[13px] font-extrabold text-carbon-1000">
                  SPF · DKIM · DMARC{" "}
                  <span className="text-emerald-700">Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* Top Hero Copy */}
        <div className="mx-auto max-w-5xl text-center">
          <div
            data-reveal="up"
            data-delay="0"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-primary-1000 shadow-2xs"
          >
            <span className="h-2 w-2 rounded-full bg-primary-1000" />
            Hosted Business Email on Your Own Domain
          </div>

          <h1
            data-reveal="up"
            data-delay="85"
            className="mx-auto mt-6 max-w-4xl text-4xl leading-[1.1] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[60px]"
          >
            Business email for your team,{" "}
            <span className="inline-flex flex-wrap items-center justify-center gap-2.5">
              <span>priced</span>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-1000 text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.55)] sm:h-13 sm:w-13">
                <Send className="h-5 w-5 -rotate-12 sm:h-6 sm:w-6" />
              </span>
              <span className="text-primary-1000">person by person.</span>
            </span>
          </h1>

          <p
            data-reveal="up"
            data-delay="165"
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-carbon-700"
          >
            Use your domain for customer conversations. Mix{" "}
            <strong className="font-semibold text-carbon-1000">$2, $5, and $15 mailbox plans</strong>{" "}
            in one workspace, answer from{" "}
            <strong className="font-semibold text-carbon-1000">orders@</strong> or{" "}
            <strong className="font-semibold text-carbon-1000">sales@</strong> without shared
            passwords, and keep ex-employee mail without archive fees.
          </p>

          {/* Dual CTAs */}
          <div
            data-reveal="up"
            data-delay="235"
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-7 py-4 text-sm font-bold text-white shadow-[0_12px_28px_-6px_rgba(0,97,255,0.5)] transition-all hover:-translate-y-0.5 hover:bg-primary-900 sm:w-auto sm:text-base"
            >
              Create Your Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#pricing-calculator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-7 py-4 text-sm font-bold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000 sm:w-auto sm:text-base"
            >
              Estimate Your Team Bill
            </a>
          </div>

          {/* Micro Proof Row */}
          <div
            data-reveal="up"
            data-delay="295"
            className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-medium text-carbon-600"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary-1000" />
              Plans from <strong className="text-carbon-1000">$2/seat/mo</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary-1000" />
              Guided SPF, DKIM &amp; DMARC
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary-1000" />
              Webmail, Offline Desktop &amp; IMAP/SMTP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary-1000" />
              Free non-mailbox admin roles
            </span>
          </div>
        </div>

        {/* Interactive Surface Switcher Pills */}
        <div
          data-reveal="up"
          data-delay="200"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveTab("webmail")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all sm:text-sm ${
              activeTab === "webmail"
                ? "bg-primary-1000 text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.45)]"
                : "border border-primary-100 bg-white/90 text-carbon-700 hover:border-primary-300 hover:text-primary-1000"
            }`}
          >
            <Mail className="h-4 w-4" />
            AirSend Webmail
            <span
              className={`hidden rounded-md px-1.5 py-0.5 text-[11px] font-semibold sm:inline ${
                activeTab === "webmail"
                  ? "bg-white/20 text-white"
                  : "bg-primary-50 text-primary-1000"
              }`}
            >
              Group Reply &amp; Scheduler
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("workspace")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all sm:text-sm ${
              activeTab === "workspace"
                ? "bg-primary-1000 text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.45)]"
                : "border border-primary-100 bg-white/90 text-carbon-700 hover:border-primary-300 hover:text-primary-1000"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            Workspace Admin
            <span
              className={`hidden rounded-md px-1.5 py-0.5 text-[11px] font-semibold sm:inline ${
                activeTab === "workspace"
                  ? "bg-white/20 text-white"
                  : "bg-primary-50 text-primary-1000"
              }`}
            >
              Mixed Seats &amp; Roles
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("delivery")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-bold transition-all sm:text-sm ${
              activeTab === "delivery"
                ? "bg-primary-1000 text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.45)]"
                : "border border-primary-100 bg-white/90 text-carbon-700 hover:border-primary-300 hover:text-primary-1000"
            }`}
          >
            <Activity className="h-4 w-4" />
            SMTP Delivery Timeline
            <span
              className={`hidden rounded-md px-1.5 py-0.5 text-[11px] font-semibold sm:inline ${
                activeTab === "delivery"
                  ? "bg-white/20 text-white"
                  : "bg-primary-50 text-primary-1000"
              }`}
            >
              18.0s Event Trace
            </span>
          </button>
          </div>
        </div>

        {/* Layered Application Window — Exact 1st Version Width (max-w-6xl) & 550px Height (525–550px) */}
        <div
          data-reveal="showcase"
          data-delay="260"
          className="relative mx-auto mt-7 max-w-6xl"
        >
          {/* Main Application Chrome */}
          <div className="airsend-window-shadow overflow-hidden rounded-2xl border border-carbon-200/80 bg-white lg:flex lg:h-[550px] lg:flex-col">
            {/* Browser / App Titlebar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-carbon-50/90 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-carbon-200" />
                <span className="h-3 w-3 rounded-full bg-carbon-200" />
                <span className="h-3 w-3 rounded-full bg-carbon-200" />
                <div className="ml-2 flex items-center gap-1.5 rounded-lg border border-carbon-200/80 bg-white px-3 py-1 font-mono text-[13px] text-carbon-700">
                  <Lock className="h-3 w-3 text-emerald-600" />
                  {activeTab === "webmail" && "webmail.kestrelsupply.com"}
                  {activeTab === "workspace" && "workspace.airsend.org/kestrel-supply"}
                  {activeTab === "delivery" && "workspace.airsend.org/delivery/trace-1842"}
                </div>
              </div>
              <div className="flex items-center gap-2 text-[13px] font-medium text-carbon-600">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  TLS Encrypted · Synced
                </span>
                <span className="hidden sm:inline">maya@kestrelsupply.com</span>
              </div>
            </div>

            {/* TAB 1: AIRSEND WEBMAIL (Exact Company Profile Page 4 Workflow) */}
            {activeTab === "webmail" && (
              <div className="airsend-panel-enter grid grid-cols-1 divide-y divide-carbon-100 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Left Mailbox Sidebar */}
                <div className="flex flex-col justify-between bg-carbon-50/50 p-3.5 lg:col-span-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src="/brand/Fav.png" alt="" className="h-5 w-5" />
                        <span className="text-[13px] font-bold text-carbon-1000">
                          Kestrel Supply
                        </span>
                      </div>
                      <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-1000">
                        Growth Seat
                      </span>
                    </div>

                    <div className="mt-2.5 space-y-0.5 text-[13px]">
                      <div className="flex items-center justify-between rounded-lg bg-primary-1000 px-3 py-1.5 font-semibold text-white">
                        <span>Inbox</span>
                        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
                          6
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-3 py-1 font-medium text-carbon-700">
                        <span>Outbox · Scheduled</span>
                        <span className="rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-1000">
                          2
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-3 py-1 font-medium text-carbon-700">
                        <span>Drafts</span>
                        <span className="text-carbon-500">1</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-3 py-1 font-medium text-carbon-700">
                        <span>Sent Mail</span>
                        <span className="text-carbon-400">—</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-3 py-1 font-medium text-carbon-700">
                        <span>Follow-up Reminders</span>
                        <span className="text-carbon-500">1</span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg px-3 py-1 font-medium text-carbon-700">
                        <span>Saved: Repeat Buyers</span>
                        <Star className="h-3.5 w-3.5 text-amber-500" />
                      </div>
                    </div>

                    <div className="mt-2.5 border-t border-carbon-100 pt-2.5">
                      <div className="px-2 text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                        Group Mail Addresses
                      </div>
                      <div className="mt-1.5 space-y-1 text-[13px]">
                        <div className="flex items-center justify-between rounded-lg bg-primary-50/80 px-2.5 py-1 font-semibold text-primary-1000">
                          <span>orders@</span>
                          <span className="text-[10px]">Can reply · 3</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg px-2.5 py-1 font-medium text-carbon-700">
                          <span>sales@</span>
                          <span className="text-[10px] text-carbon-500">Can reply · 4</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg px-2.5 py-1 font-medium text-carbon-700">
                          <span>accounts@</span>
                          <span className="text-[10px] text-carbon-500">Read-only</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mailbox Quota Footer */}
                  <div className="mt-2.5 rounded-xl border border-carbon-200/70 bg-white p-2">
                    <div className="flex items-center justify-between text-[10px] font-semibold text-carbon-600">
                      <span>Seat Storage</span>
                      <span className="font-mono text-carbon-900">4.2 / 15 GB</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-primary-50">
                      <div className="airsend-meter-fill h-full w-[28%] rounded-full bg-primary-1000" />
                    </div>
                  </div>
                </div>

                {/* Middle Thread & Buyer Context */}
                <div className="flex flex-col justify-between p-3.5 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-carbon-1000">
                        Updated quote for order 1842
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-primary-200 bg-primary-50 px-2.5 py-1 text-[11px] font-semibold text-primary-1000">
                        <Bell className="h-3 w-3" />
                        Remind Fri 2:00 PM
                      </span>
                    </div>

                    {/* Group Delivery Context Pill */}
                    <div className="mt-2 flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-1 text-[11px] font-semibold text-primary-1000">
                      <span className="rounded bg-primary-1000 px-1.5 py-0.5 text-[10px] font-bold text-white uppercase">
                        ORDERS
                      </span>
                      <span>
                        Delivered through orders@kestrelsupply.com · 3 members
                      </span>
                    </div>

                    {/* Collapsed Earlier Thread Turn */}
                    <div className="mt-2 flex items-center justify-between rounded-xl border border-carbon-100 bg-white px-3 py-1.5 text-[11px] text-carbon-500">
                      <span>
                        <strong className="text-carbon-800">Sam Park (Orders)</strong> sent Q4 wholesale price list
                      </span>
                      <span>Dec 6</span>
                    </div>

                    {/* Incoming Buyer Message */}
                    <div className="mt-2 rounded-xl border border-carbon-100 bg-carbon-50/40 p-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-1000 text-[13px] font-bold text-white">
                            RC
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-[13px] font-bold text-carbon-1000">
                              Riley Chen
                              <span className="rounded border border-amber-200 bg-amber-50 px-1.5 py-0.2 text-[10px] font-semibold text-amber-800">
                                External
                              </span>
                            </div>
                            <div className="text-[11px] text-carbon-500">
                              riley.chen@meridianretail.co.uk → Orders
                            </div>
                          </div>
                        </div>
                        <span className="text-[11px] text-carbon-500">10:30 AM</span>
                      </div>

                      <p className="mt-2 text-[13px] leading-snug text-carbon-800">
                        Hello orders team — can you confirm the revised unit price for{" "}
                        <strong>24 cases</strong> before I approve purchase order #1842 at Friday&apos;s review?
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-1.5 rounded-lg border border-carbon-200 bg-white px-2.5 py-1 text-[11px] font-medium text-carbon-700">
                          <Paperclip className="h-3 w-3 text-primary-1000" />
                          PO_1842_Meridian.pdf · <span className="text-emerald-700">Scan clean</span>
                        </div>
                        <span className="rounded-lg bg-carbon-100/80 px-2 py-1 text-[10px] font-semibold text-carbon-600">
                          Isolated HTML · Trackers blocked
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Built-in Contact Card Context */}
                  <div className="mt-2 rounded-xl border border-primary-100 bg-primary-50/40 p-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-carbon-900">
                        Contact Card · Meridian Retail Purchasing
                      </span>
                      <span className="rounded bg-white px-2 py-0.5 font-semibold text-primary-1000">
                        Wholesale Tag
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-carbon-600">
                      Note: Reviews wholesale quotes every Friday morning. Prefers net-30 terms snippet.
                    </p>
                  </div>
                </div>

                {/* Right Group Reply & Outbox Scheduler */}
                <div className="flex flex-col justify-between bg-white p-3.5 lg:col-span-4">
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between border-b border-carbon-100 pb-2">
                      <span className="text-[13px] font-bold text-carbon-1000">
                        Reply as Authorised Group
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-semibold text-primary-1000">
                        <Sparkles className="h-3 w-3" />
                        Snippet inserted
                      </span>
                    </div>

                    <div className="mt-2 space-y-1.5 text-[13px]">
                      <div className="flex items-center justify-between rounded-lg border border-primary-200 bg-primary-50/60 px-3 py-1.5">
                        <span className="text-carbon-500">From:</span>
                        <span className="inline-flex items-center gap-1 font-bold text-primary-1000">
                          Orders &lt;orders@kestrelsupply.com&gt;
                          <ChevronDown className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg border border-carbon-100 px-3 py-1">
                        <span className="text-carbon-500">To:</span>
                        <span className="font-medium text-carbon-800">
                          riley.chen@meridianretail.co.uk
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-1 flex-col justify-between rounded-xl border border-carbon-100 bg-carbon-50/40 p-2.5 text-[13px] leading-snug text-carbon-800">
                      <div>
                        <p>Hi Riley,</p>
                        <p className="mt-1.5">
                          The revised unit price for 24 cases is <strong>$22.50/case</strong> (net-30 standard wholesale terms). I can hold that rate through Friday&apos;s review.
                        </p>
                        <p className="mt-1.5">Maya · Kestrel Orders Desk</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-carbon-200/60 pt-1.5 text-[10px] font-medium text-carbon-500">
                        <span>Signature: Orders Standard</span>
                        <span>Group cover active (3 members)</span>
                      </div>
                    </div>
                  </div>

                  {/* Outbox Schedule Bar */}
                  <div className="mt-2 rounded-xl border border-primary-100 bg-primary-50/70 p-2.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-bold text-primary-1000">
                        <Clock className="h-3.5 w-3.5" />
                        Scheduled: Fri, 8:30 AM (Local)
                      </span>
                      <span className="font-semibold text-carbon-600">
                        Editable in Outbox
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="inline-flex flex-1 items-center justify-center rounded-lg bg-primary-1000 py-1.5 text-[13px] font-bold text-white">
                        Queue in Outbox
                      </span>
                      <span className="inline-flex items-center justify-center rounded-lg border border-carbon-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-carbon-800">
                        Send Now
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: WORKSPACE ADMIN (Exact Company Profile Pages 5–7) */}
            {activeTab === "workspace" && (
              <div className="airsend-panel-enter grid grid-cols-1 divide-y divide-carbon-100 lg:min-h-0 lg:flex-1 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Left Role-Scoped Menu */}
                <div className="flex flex-col justify-between bg-carbon-50/60 p-3.5 lg:col-span-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Sending
                    </div>
                    <div className="mt-1 space-y-0.5 text-[13px] font-medium text-carbon-700">
                      <div className="rounded-lg px-2.5 py-1">Domains &amp; DNS (3)</div>
                      <div className="rounded-lg px-2.5 py-1">Mail Domains</div>
                      <div className="rounded-lg px-2.5 py-1">API Keys &amp; Webhooks</div>
                      <div className="rounded-lg px-2.5 py-1">Email Templates</div>
                    </div>
                    <div className="mt-2.5 text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Access Control
                    </div>
                    <div className="mt-1 space-y-0.5 text-[13px] font-medium text-carbon-700">
                      <div className="rounded-lg bg-primary-1000 px-2.5 py-1.5 font-semibold text-white">
                        Users &amp; Mailboxes
                      </div>
                      <div className="rounded-lg px-2.5 py-1">Group Mail (4)</div>
                      <div className="rounded-lg px-2.5 py-1">Team &amp; Roles</div>
                      <div className="rounded-lg px-2.5 py-1">Audit Log &amp; Mailbox Access</div>
                    </div>
                    <div className="mt-2.5 text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Operations &amp; Billing
                    </div>
                    <div className="mt-1 space-y-0.5 text-[13px] font-medium text-carbon-700">
                      <div className="rounded-lg px-2.5 py-1">Delivery &amp; Analytics</div>
                      <div className="rounded-lg px-2.5 py-1">Billing &amp; Plan · Invoices</div>
                    </div>
                  </div>

                  <div className="mt-2 rounded-xl border border-primary-100 bg-white px-3 py-1.5 text-[11px] font-semibold text-carbon-700">
                    Role: <strong className="text-primary-1000">Workspace Owner</strong>
                  </div>
                </div>

                {/* Right Mixed-Seat Roster */}
                <div className="flex flex-col justify-between p-3.5 lg:col-span-9">
                  <div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-carbon-100 bg-carbon-50/60 p-2.5">
                        <div className="text-[11px] font-semibold text-carbon-500">
                          Seats Assigned
                        </div>
                        <div className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                          6 Active Seats{" "}
                          <span className="text-[13px] font-semibold text-primary-1000">
                            (Mixed Plans)
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-primary-100 bg-primary-50/70 p-2.5">
                        <div className="text-[11px] font-semibold text-primary-1000">
                          Recurring Workspace Total
                        </div>
                        <div className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                          $38 / month{" "}
                          <span className="text-[13px] font-medium text-carbon-600">
                            single invoice
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl border border-carbon-100 bg-carbon-50/60 p-2.5">
                        <div className="text-[11px] font-semibold text-carbon-500">
                          Preserved Unassigned Mail
                        </div>
                        <div className="mt-0.5 text-lg font-extrabold text-emerald-700">
                          $0 Archive Fee
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 overflow-x-auto rounded-xl border border-carbon-100">
                      <table className="w-full text-left text-[13px]">
                        <thead className="border-b border-carbon-100 bg-carbon-50 text-[11px] font-bold text-carbon-600 uppercase">
                          <tr>
                            <th className="px-3.5 py-2">Employee &amp; Mailbox</th>
                            <th className="px-3.5 py-2">Assigned Seat Plan</th>
                            <th className="px-3.5 py-2">Group &amp; Admin Role</th>
                            <th className="px-3.5 py-2 text-right">Monthly</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-carbon-100">
                          <tr>
                            <td className="px-3.5 py-2 font-semibold text-carbon-1000">
                              Maya Lin · maya@kestrelsupply.com
                            </td>
                            <td className="px-3.5 py-2">
                              <span className="rounded-md bg-carbon-100 px-2 py-0.5 font-semibold text-carbon-800">
                                Starter · 5 GB
                              </span>
                            </td>
                            <td className="px-3.5 py-2 text-carbon-600">
                              Replies as orders@ · Office Admin
                            </td>
                            <td className="px-3.5 py-2 text-right font-bold text-carbon-1000">
                              $2
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3.5 py-2 font-semibold text-carbon-1000">
                              Sam Park · sam@kestrelsupply.com
                            </td>
                            <td className="px-3.5 py-2">
                              <span className="rounded-md bg-carbon-100 px-2 py-0.5 font-semibold text-carbon-800">
                                Starter · 5 GB
                              </span>
                            </td>
                            <td className="px-3.5 py-2 text-carbon-600">
                              Replies as sales@ &amp; orders@
                            </td>
                            <td className="px-3.5 py-2 text-right font-bold text-carbon-1000">
                              $2
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3.5 py-2 font-semibold text-carbon-1000">
                              Devon Brooks · devon@kestrelsupply.com
                            </td>
                            <td className="px-3.5 py-2">
                              <span className="rounded-md bg-primary-100 px-2 py-0.5 font-semibold text-primary-1000">
                                Business · 50 GB (Large Proofs)
                              </span>
                            </td>
                            <td className="px-3.5 py-2 text-carbon-600">
                              Lead Packaging Designer
                            </td>
                            <td className="px-3.5 py-2 text-right font-bold text-carbon-1000">
                              $15
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3.5 py-2 font-semibold text-carbon-1000">
                              Arjun Mehta · arjun@kestrelsupply.com
                            </td>
                            <td className="px-3.5 py-2">
                              <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                                No Mailbox Needed
                              </span>
                            </td>
                            <td className="px-3.5 py-2 text-carbon-600">
                              Support Engineer (Delivery Logs Only)
                            </td>
                            <td className="px-3.5 py-2 text-right font-bold text-emerald-700">
                              Free
                            </td>
                          </tr>
                          <tr className="bg-carbon-50/40">
                            <td className="px-3.5 py-2 font-medium text-carbon-600">
                              former.sales@kestrelsupply.com (Unassigned)
                            </td>
                            <td className="px-3.5 py-2">
                              <span className="rounded-md border border-carbon-200 bg-white px-2 py-0.5 font-medium text-carbon-600">
                                Seat Released &amp; Reassigned
                              </span>
                            </td>
                            <td className="px-3.5 py-2 text-carbon-500">
                              Stored mail preserved intact
                            </td>
                            <td className="px-3.5 py-2 text-right font-bold text-emerald-700">
                              $0
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Shared Workspace Pool Footer */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary-100 bg-primary-50/60 px-4 py-2 text-[13px]">
                    <span className="font-semibold text-carbon-800">
                      Shared Workspace Recipient Pool:{" "}
                      <strong className="text-primary-1000">14,200 / 112,000</strong> monthly units used
                    </span>
                    <span className="font-medium text-carbon-600">
                      Prorated mid-cycle seat additions active
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: SMTP DELIVERY TIMELINE (Exact Company Profile Page 8) */}
            {activeTab === "delivery" && (
              <div className="airsend-panel-enter flex flex-col justify-between p-5 lg:min-h-0 lg:flex-1">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[13px] font-bold text-emerald-800">
                          Delivered
                        </span>
                        <span className="text-[13px] font-medium text-carbon-500">
                          18.0 s total elapsed · Traced without opening employee mailbox
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-carbon-1000">
                        Re: Updated quote for order 1842
                      </h3>
                      <p className="text-[13px] text-carbon-600">
                        From: <strong>orders@kestrelsupply.com</strong> → To:{" "}
                        <strong>riley.chen@meridianretail.co.uk</strong>
                      </p>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold">
                      {["Created", "Queued", "Processing", "Delivered"].map((step) => (
                        <div
                          key={step}
                          className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800"
                        >
                          ✓ {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      {
                        step: "1. Draft created",
                        time: "10:41:00 AM",
                        delta: "Webmail",
                        detail:
                          "Authorised sender Maya prepared quote reply from orders@ group address.",
                      },
                      {
                        step: "2. Server received",
                        time: "10:41:12 AM",
                        delta: "+12.0 s · Webmail",
                        detail:
                          "DKIM cryptographic signature & outbound domain policy verified.",
                      },
                      {
                        step: "3. Delivery attempt",
                        time: "10:41:15 AM",
                        delta: "+3.0 s · Mail engine",
                        detail:
                          "Encrypted TLS 1.3 handshake completed with mx1.meridianretail.co.uk.",
                      },
                      {
                        step: "4. Delivered",
                        time: "10:41:18 AM",
                        delta: "+3.0 s · Mail engine",
                        detail:
                          "SMTP 250 2.0.0 OK — Receiving mail server accepted the message.",
                      },
                    ].map((ev) => (
                      <div
                        key={ev.step}
                        className="rounded-xl border border-carbon-100 bg-carbon-50/60 p-4"
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-carbon-1000">{ev.step}</span>
                          <span className="font-mono text-primary-1000">{ev.time}</span>
                        </div>
                        <div className="mt-0.5 text-[10px] font-semibold text-carbon-500">
                          {ev.delta}
                        </div>
                        <p className="mt-2.5 font-mono text-[11px] leading-relaxed text-carbon-700">
                          {ev.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Receiving Server & Webhook Integration Diagnostics Bar */}
                <div className="mt-5 grid gap-3 rounded-2xl border border-primary-100 bg-primary-50/60 p-4 text-[13px] sm:grid-cols-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Authentication Verdict
                    </div>
                    <div className="mt-1 font-mono font-bold text-emerald-700">
                      SPF Pass · DKIM Pass · TLS 1.3
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Webhook &amp; Scoped API
                    </div>
                    <div className="mt-1 font-mono font-semibold text-carbon-800">
                      POST 200 → erp.kestrelsupply.com
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
                      Privacy Oversight
                    </div>
                    <div className="mt-1 font-semibold text-primary-1000">
                      Employee mailbox content not opened
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Ecosystem & Client Compatibility Bar (Single Line on Desktop) */}
        <div
          data-reveal="up"
          className="mx-auto mt-9 max-w-6xl border-t border-primary-200/60 pt-6"
        >
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[13px] font-semibold text-carbon-700 lg:flex-nowrap">
            <span className="whitespace-nowrap text-[11px] font-bold tracking-wider text-carbon-500 uppercase">
              Works Seamlessly With:
            </span>
            <Link href="/apps" className="whitespace-nowrap hover:text-primary-1000">
              AirSend Webmail
            </Link>
            <Link href="/apps" className="whitespace-nowrap hover:text-primary-1000">
              AirSend Desktop (Offline DB)
            </Link>
            <Link href="/apps#imap" className="whitespace-nowrap hover:text-primary-1000">
              Microsoft Outlook
            </Link>
            <Link href="/apps#imap" className="whitespace-nowrap hover:text-primary-1000">
              Apple Mail
            </Link>
            <Link href="/apps#imap" className="whitespace-nowrap hover:text-primary-1000">
              Mozilla Thunderbird
            </Link>
            <Link href="/apps#imap" className="whitespace-nowrap hover:text-primary-1000">
              iOS &amp; Android Mail
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
