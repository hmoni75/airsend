"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Check,
  ChevronRight,
  Inbox,
  Search,
  Send,
} from "lucide-react";
import { BRAND, PRICING_TIERS } from "@/lib/brand";
import {
  ActivityFillIcon,
  CheckCircleFillIcon,
  DashboardFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

const DELIVERY_STAGES = [
  { label: "Created", time: "10:24:02 AM", detail: "Authenticated" },
  { label: "Queued", time: "10:24:03 AM", detail: "DKIM Signed" },
  { label: "Processing", time: "10:24:08 AM", detail: "TLS 1.3 MX" },
  { label: "Delivered", time: "10:24:14 AM", detail: "SMTP 250 OK" },
];

const COMPACT_PLAN_SPECS: Record<
  string,
  {
    storageShort: string;
    attachmentsShort: string;
    sendingShort: string;
    keyFeature: string;
  }
> = {
  starter: {
    storageShort: "5 GB mailbox storage",
    attachmentsShort: "Standard business attachments",
    sendingShort: "300/day · 3,000 recipients/mo",
    keyFeature: "Custom domain, Webmail & IMAP",
  },
  growth: {
    storageShort: "15 GB mailbox storage",
    attachmentsShort: "Expanded team attachments",
    sendingShort: "1,000/day · 10,000 recipients/mo",
    keyFeature: "3 Group Mail addresses & Branded URL",
  },
  business: {
    storageShort: "50 GB mailbox storage",
    attachmentsShort: "Large attachment allowance",
    sendingShort: "5,000/day · 50,000 recipients/mo",
    keyFeature: "10 Group Mail, API, Webhooks & Dedicated IP",
  },
  enterprise: {
    storageShort: "Custom storage quotas",
    attachmentsShort: "Custom attachment limits",
    sendingShort: "Custom throughput & pools",
    keyFeature: "Unlimited Group Mail, SLA & Guided Cutover",
  },
};

export function HomeDeliveryPricingCta() {
  const [showBounceRecord, setShowBounceRecord] = useState<boolean>(true);
  const [yearly, setYearly] = useState<boolean>(false);

  return (
    <>
      {/* =====================================================================
          SECTION 05 — EMAIL DELIVERY & SECURITY: Timeline + Bounce + 3 Pillars
         ===================================================================== */}
      <section className="border-y border-primary-100/80 bg-[linear-gradient(180deg,#F7FAFF_0%,#FFFFFF_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1.45fr_1.08fr] lg:gap-9">
            {/* LEFT COLUMN: Section Headline */}
            <div>
              <span
                data-reveal="up"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3 py-1 text-[13px] font-extrabold text-primary-1000"
              >
                Delivery &amp; Governance
              </span>
              <h2
                data-reveal="up"
                data-delay="80"
                className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
              >
                Know what&apos;s happening{" "}
                <span className="text-primary-1000">with every email.</span>
              </h2>
              <p
                data-reveal="up"
                data-delay="140"
                className="mt-3 text-base leading-relaxed text-carbon-700"
              >
                Track delivery events, investigate bounces, and keep access
                auditable without opening private employee mailboxes.
              </p>
            </div>

            {/* CENTER COLUMN: Signature AirSend Blue Delivery Timeline + Bounced Scenario Card */}
            <div
              data-reveal="showcase"
              data-delay="120"
            >
              <div className="airsend-blue-card rounded-[28px] p-5 text-white shadow-[0_24px_56px_-14px_rgba(0,97,255,0.48)] sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                    Delivery Event Timeline
                  </span>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white ring-1 ring-white/25">
                    Elapsed: 12.0s
                  </span>
                </div>

                {/* 4-Stage Horizontal Connected Timeline */}
                <div className="relative mt-5">
                  <div
                    aria-hidden="true"
                    className="absolute top-4 right-8 left-8 h-0.5 bg-white/30"
                  />
                  <div className="relative grid grid-cols-4 gap-2 text-center">
                    {DELIVERY_STAGES.map((stage) => (
                      <div
                        key={stage.label}
                        className="flex flex-col items-center"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-600 shadow-md ring-4 ring-white/20">
                          <Check className="h-4 w-4 stroke-[2.75]" />
                        </span>
                        <div className="mt-2 text-[13px] font-extrabold text-white">
                          {stage.label}
                        </div>
                        <div className="font-mono text-[10px] text-primary-100">
                          {stage.time}
                        </div>
                        <span className="mt-1 rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white ring-1 ring-white/20">
                          {stage.detail}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bounced-Email Investigation Scenario (Crisp White Card Inside Blue Frame) */}
                <div className="mt-5 rounded-2xl border border-white/25 bg-white p-3.5 text-carbon-1000 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
                        <AlertCircle className="h-4 w-4" />
                      </span>
                      <div>
                        <div className="text-[13px] font-extrabold text-carbon-1000">
                          Delivery Failed (Bounce Record)
                        </div>
                        <div className="text-[11px] text-carbon-600">
                          Recipient address not found on remote server
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowBounceRecord((v) => !v)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-primary-50 px-2.5 py-1.5 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200 transition-colors hover:bg-primary-1000 hover:text-white"
                    >
                      {showBounceRecord ? "Hide Record" : "View Details"}
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-transform ${
                          showBounceRecord ? "rotate-90" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {showBounceRecord && (
                    <div className="airsend-panel-enter mt-3 rounded-xl border border-rose-100 bg-rose-50/55 p-3 font-mono text-[11px] text-carbon-700">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-rose-600">
                          SMTP 550 5.1.1 User Unknown
                        </span>
                        <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-200/80">
                          Inbox Unopened
                        </span>
                      </div>
                      <div className="mt-1 text-[10px] text-carbon-600">
                        To: typo-buyer@clientco.com · Diagnosed via Workspace
                        Delivery metadata without accessing employee mail.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: 3 Compact Visual Benefits */}
            <div
              data-stagger="80"
              className="space-y-3.5"
            >
              {[
                {
                  title: "Delivery Visibility",
                  desc: "Understand email delivery events.",
                  icon: ActivityFillIcon,
                  href: "/workspace#delivery",
                },
                {
                  title: "Account Security",
                  desc: "Manage sessions, authentication and app passwords.",
                  icon: ShieldCheckFillIcon,
                  href: "/security",
                },
                {
                  title: "Controlled Access",
                  desc: "Keep administrative access permission-based and auditable.",
                  icon: LockFillIcon,
                  href: "/security#access-governance",
                },
              ].map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <Link
                    key={benefit.title}
                    href={benefit.href}
                    data-reveal="right"
                    className="flex items-start gap-3.5 rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-carbon-1000">
                        {benefit.title}
                      </h3>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                        {benefit.desc}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 06 — FLEXIBLE PRICING: 4 Plans + Mixed-Team Visual Example
         ===================================================================== */}
      <section
        id="pricing"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:py-24"
      >
        {/* Top Row: Headline + Billing Interval Toggle */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              data-reveal="up"
              className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Only pay for what{" "}
              <span className="text-primary-1000">each colleague needs.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="80"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Build a mailbox setup that fits every role in your organization.
            </p>
          </div>

          <div
            data-reveal="up"
            data-delay="120"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-primary-100 bg-primary-50/70 p-1.5"
          >
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={`rounded-xl px-4 py-2 text-[13px] font-extrabold transition-all ${
                !yearly
                  ? "bg-primary-1000 text-white shadow-xs"
                  : "text-carbon-700 hover:text-primary-1000"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-extrabold transition-all ${
                yearly
                  ? "bg-primary-1000 text-white shadow-xs"
                  : "text-carbon-700 hover:text-primary-1000"
              }`}
            >
              <span>Yearly</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  yearly
                    ? "bg-white/20 text-white"
                    : "bg-emerald-100 text-emerald-800"
                }`}
              >
                Save 16%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Clean Plan Cards */}
        <div
          data-stagger="75"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRICING_TIERS.map((tier) => {
            const specs = COMPACT_PLAN_SPECS[tier.id];
            const isFeatured = Boolean(tier.featured);
            const displayPrice =
              tier.monthlyPrice === null
                ? "Custom"
                : yearly
                  ? `$${tier.yearlyMonthlyEquivalent}`
                  : `$${tier.monthlyPrice}`;

            return (
              <div
                key={tier.id}
                data-reveal="card"
                className={`relative flex flex-col justify-between rounded-[26px] p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isFeatured
                    ? "border-2 border-primary-1000 bg-white shadow-[0_20px_50px_-14px_rgba(0,97,255,0.22)]"
                    : "airsend-soft-shadow border border-primary-100 bg-white hover:border-primary-300"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-5 rounded-full bg-primary-1000 px-3 py-0.5 text-[11px] font-extrabold text-white shadow-xs">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-carbon-1000">
                      {tier.name}
                    </h3>
                    {tier.badge && !isFeatured && (
                      <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10px] font-extrabold text-primary-1000">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-[-0.03em] text-carbon-1000">
                      {displayPrice}
                    </span>
                    {tier.monthlyPrice !== null && (
                      <span className="text-[13px] font-semibold text-carbon-500">
                        /seat/mo
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-mono text-[11px] font-semibold text-carbon-500">
                    {tier.yearlyPrice !== null
                      ? yearly
                        ? `Billed $${tier.yearlyPrice}/seat/yr`
                        : `$${tier.yearlyPrice}/yr if billed annually`
                      : "Annual or multi-year agreement"}
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-carbon-100 pt-4 text-[13px] font-medium text-carbon-700">
                    <li className="flex items-start gap-2">
                      <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                      <span className="font-bold text-carbon-1000">
                        {specs.storageShort}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                      <span>{specs.attachmentsShort}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                      <span>{specs.sendingShort}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                      <span>{specs.keyFeature}</span>
                    </li>
                  </ul>
                </div>

                <div className="mt-6">
                  {tier.ctaHref.startsWith("/") ? (
                    <Link
                      href={tier.ctaHref}
                      className="flex w-full items-center justify-center rounded-xl border border-carbon-200 bg-white px-4 py-2.5 text-sm font-extrabold text-carbon-900 transition-colors hover:border-primary-300 hover:text-primary-1000"
                    >
                      Contact Sales
                    </Link>
                  ) : (
                    <a
                      href={tier.ctaHref}
                      className={`flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all ${
                        isFeatured
                          ? "bg-primary-1000 text-white shadow-[0_10px_22px_-6px_rgba(0,97,255,0.45)] hover:bg-primary-900"
                          : "border border-primary-200 bg-primary-50/70 text-primary-1000 hover:bg-primary-1000 hover:text-white"
                      }`}
                    >
                      Get Started
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Mixed-Team Workspace Example Bar */}
        <div
          data-reveal="up"
          data-delay="140"
          className="mt-8 rounded-[26px] border border-primary-100 bg-[linear-gradient(135deg,#F4F8FF_0%,#FFFFFF_55%,#F3F4FF_100%)] p-5 sm:p-6"
        >
          <div className="grid items-center gap-5 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                <LayersFillIcon className="h-4 w-4" />
                <span>Mixed Team Example</span>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                Combine plans freely inside one workspace instead of overpaying
                for every seat.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
              <div className="flex items-center justify-between rounded-2xl border border-primary-100 bg-white px-4 py-3 shadow-2xs">
                <div>
                  <div className="text-[13px] font-extrabold text-carbon-1000">
                    4 Employees
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Office Mailbox Plan
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                  Starter · $2
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-primary-100 bg-white px-4 py-3 shadow-2xs">
                <div>
                  <div className="text-[13px] font-extrabold text-carbon-1000">
                    2 Employees
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Higher-Capacity Plan
                  </div>
                </div>
                <span className="rounded-lg bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  Business · $15
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-indigo-100 bg-white px-4 py-3 shadow-2xs">
                <div>
                  <div className="text-[13px] font-extrabold text-carbon-1000">
                    Workspace
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    One Central Admin
                  </div>
                </div>
                <span className="rounded-lg bg-primary-1000 px-2.5 py-1 font-mono text-[11px] font-extrabold text-white">
                  $38/mo Total
                </span>
              </div>
            </div>

            <div className="lg:col-span-2 lg:text-right">
              <Link
                href="/pricing#calculator"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary-1000 hover:underline"
              >
                Open Calculator
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 07 — FINAL CTA: Product UI Composition Banner
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0055E6_0%,#0061FF_52%,#4F46E5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 6 Columns: Headline + Supporting Sentence + Dual CTAs */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Give your team a better way to handle business email.
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-primary-100">
                Bring your people, business addresses, and email management
                together with AirSend.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/25"
                >
                  Contact Sales
                </Link>
              </div>
            </div>

            {/* Right 6 Columns: Tilted Layered AirSend Product UI Composition */}
            <div className="relative hidden lg:col-span-6 lg:block">
              {/* Floating Mail Icon Pill */}
              <div className="airsend-float-card absolute -top-3 left-2 z-20 flex h-11 w-11 -rotate-6 items-center justify-center rounded-2xl bg-white text-primary-1000 shadow-xl">
                <MailFillIcon className="h-5 w-5" />
              </div>

              {/* Floating Group Badge */}
              <div className="airsend-float-card-delayed absolute right-3 -bottom-4 z-20 inline-flex items-center gap-2 rounded-2xl bg-white px-3.5 py-2 text-[11px] font-extrabold text-carbon-1000 shadow-xl">
                <UsersFillIcon className="h-4 w-4 text-primary-1000" />
                <span>orders@ · sales@ · Mixed Plans</span>
              </div>

              {/* Angled Product Preview Window */}
              <div className="ml-12 -rotate-2 overflow-hidden rounded-2xl border border-white/25 bg-white text-carbon-1000 shadow-2xl">
                <div className="flex items-center justify-between border-b border-carbon-100 bg-[#F8FAFF] px-3.5 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <img
                      src="/brand/Logo_Dark.svg"
                      alt="AirSend"
                      className="ml-1.5 h-3.5 w-auto"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-lg border border-primary-100 bg-white px-2.5 py-0.5 text-[10px] text-carbon-400">
                    <Search className="h-3 w-3 text-primary-1000" />
                    <span>Search in mail...</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-extrabold text-emerald-700">
                    <DashboardFillIcon className="h-2.5 w-2.5 text-primary-1000" />
                    Workspace Connected
                  </span>
                </div>

                <div className="grid grid-cols-12 text-[10px]">
                  <div className="col-span-4 border-r border-carbon-100 bg-[#FAFBFD] p-2.5 font-bold">
                    <div className="rounded-lg bg-primary-1000 py-1.5 text-center text-white">
                      + Compose
                    </div>
                    <div className="mt-2 space-y-1 text-carbon-600">
                      <div className="flex items-center justify-between rounded-md bg-primary-50 px-2 py-1 text-primary-1000">
                        <span className="inline-flex items-center gap-1">
                          <Inbox className="h-3 w-3" />
                          Inbox
                        </span>
                        <span>14</span>
                      </div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span>Group Mail</span>
                        <span className="text-indigo-600">6</span>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1">
                        <Send className="h-3 w-3" />
                        <span>Scheduled</span>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-8 divide-y divide-carbon-100 bg-white p-2.5 pb-7">
                    <div className="pb-2">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-carbon-1000">
                          Sales Team (sales@)
                        </span>
                        <span className="font-mono text-[9px] text-primary-1000">
                          10:24 AM
                        </span>
                      </div>
                      <div className="text-carbon-600">
                        New website enquiry — 24 mixed employee seats
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-carbon-1000">
                          Workspace Billing
                        </span>
                        <span className="rounded bg-emerald-50 px-1.5 py-0.2 font-mono text-[9px] font-bold text-emerald-700">
                          Active
                        </span>
                      </div>
                      <div className="text-carbon-600">
                        Starter ($2), Growth ($5) &amp; Business ($15) synced
                      </div>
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
