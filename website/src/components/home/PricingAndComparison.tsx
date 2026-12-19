"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  X,
  Plus,
  Minus,
  ArrowRight,
  ChevronDown,
  Sparkles,
  CheckCircle2,
  Calculator,
  ClipboardCheck,
} from "lucide-react";
import { BRAND, PRICING_TIERS } from "@/lib/brand";

const PRESETS = [
  { label: "6-Person Office + Design Studio", starter: 4, growth: 0, business: 2 },
  { label: "10-Person Sales & Order Desk", starter: 4, growth: 5, business: 1 },
  { label: "18-Person Growing Company", starter: 10, growth: 6, business: 2 },
];

const MIGRATION_STEPS = [
  {
    num: "01",
    title: "Name the people responsible",
    detail:
      "Pick your Workspace Owner, DNS manager, historical mail copier, and cutover approver while keeping your old host open.",
  },
  {
    num: "02",
    title: "Prepare destination & DNS",
    detail:
      "Verify your domain, select mixed seats, configure Group Mail permissions, and publish guided SPF, DKIM, and DMARC records.",
  },
  {
    num: "03",
    title: "Copy mail & CSV/vCard contacts",
    detail:
      "Copy historical mail via any compatible IMAP client while both accounts are accessible, and import contacts & signatures.",
  },
  {
    num: "04",
    title: "Switch MX with zero missed mail",
    detail:
      "Update MX records, verify external inbound/outbound test replies, and optionally enable webmail.yourdomain.com.",
  },
];

const BENCHMARK_ROWS = [
  {
    criterion: "Per-Employee Plan Mixing",
    sub: "Match seat cost to each person's workload",
    airsend: "Mix $2, $5 & $15 seats",
    airsendNote: "One workspace & single invoice",
    suites: "Uniform tier across domain",
    hosting: "Fixed shared-server quota",
  },
  {
    criterion: "Team Addresses (orders@, sales@)",
    sub: "Answer customers as one department",
    airsend: "Group Mail + personal MFA",
    airsendNote: "Choose who receives & who replies",
    suites: "Basic distribution or paid add-on",
    hosting: "Shared IMAP password",
  },
  {
    criterion: "Ex-Employee Stored Mail",
    sub: "Keep history after someone leaves",
    airsend: "$0 preserved mailbox",
    airsendNote: "Unassign & reuse the paid seat",
    suites: "Paid archive or active seat fee",
    hosting: "Manual export before deletion",
  },
  {
    criterion: "Delivery & Bounce Diagnostics",
    sub: "When a buyer says mail never arrived",
    airsend: "18.0s live SMTP 250 trace",
    airsendNote: "No employee inbox access needed",
    suites: "Delayed enterprise log search",
    hosting: "Support ticket or raw server log",
  },
  {
    criterion: "Admin Mailbox Access Oversight",
    sub: "Governance over private correspondence",
    airsend: "Max 4-hr read-only grant",
    airsendNote: "Owner/dual-gate + linked-hash log",
    suites: "Broad super-admin delegation",
    hosting: "Unlogged password reset",
  },
  {
    criterion: "Offline Work & Portability",
    sub: "Travelling staff & exit freedom",
    airsend: "Encrypted offline Desktop + IMAP",
    airsendNote: "100% CSV, vCard & IMAP export",
    suites: "Heavy suite lock-in & ad ecosystem",
    hosting: "Basic browser webmail only",
  },
];

const HOME_FAQS = [
  {
    q: "Can we mix different seat plans inside the same workspace?",
    a: "Yes. You can purchase any combination of Starter ($2), Growth ($5), and Business ($15) seats on one workspace billing interval, then assign each employee the exact mailbox capacity and attachment allowance their role needs.",
  },
  {
    q: "Can people keep using Microsoft Outlook, Apple Mail, or Thunderbird?",
    a: "Yes. Any compatible mail client reads mail over encrypted IMAP and sends over SMTP using an individual per-device app password generated in Webmail, which can be revoked immediately when a laptop or phone is retired.",
  },
  {
    q: "What is the difference between an alias and a Group Mail address?",
    a: "An alias is an extra address routed to one individual mailbox. A Workspace Group Mail address (such as orders@ or support@) delivers enquiries to multiple colleagues and lets you choose which members are authorised to reply as the group.",
  },
  {
    q: "What happens to our bill and stored mail when an employee leaves?",
    a: "Unassigning a departed colleague removes their access while preserving the mailbox address and stored correspondence at no archive fee. Once mail-server access closes, that paid seat can be reassigned to your next hire or released in Billing & Plan before renewal.",
  },
  {
    q: "Can travelling employees work offline?",
    a: "Yes. Supported AirSend Desktop installations keep an encrypted native offline database so employees can search synced messages, save drafts, and queue replies offline that send automatically once reconnected.",
  },
  {
    q: "Can we take all our mail and contacts with us if we ever leave?",
    a: "Always. While mailboxes are accessible, copy messages with any standard IMAP client, export contacts as CSV or vCard, download attachments and invoices, and redirect MX delivery to your next provider.",
  },
];

export function PricingAndComparison() {
  const [yearly, setYearly] = useState(false);
  const [starterSeats, setStarterSeats] = useState(4);
  const [growthSeats, setGrowthSeats] = useState(0);
  const [businessSeats, setBusinessSeats] = useState(2);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const totalSeats = starterSeats + growthSeats + businessSeats;
  const monthlySubtotal =
    starterSeats * (yearly ? 20 / 12 : 2) +
    growthSeats * (yearly ? 50 / 12 : 5) +
    businessSeats * (yearly ? 150 / 12 : 15);
  const annualBilledTotal = starterSeats * 20 + growthSeats * 50 + businessSeats * 150;
  const uniformBusinessCost = totalSeats * (yearly ? 150 / 12 : 15);
  const monthlySavings = Math.max(0, uniformBusinessCost - monthlySubtotal);

  return (
    <>
      {/* Section 8: Reference A Elevated Pricing + Live Mixed-Seat Budget Builder */}
      <section
        id="pricing-calculator"
        className="border-t border-primary-100 bg-primary-50/55 py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-block rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
            >
              Honest Per-Employee Pricing
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              Buy only the capacity each colleague needs.{" "}
              <span className="text-primary-1000">Mix plans freely.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-base text-carbon-600"
            >
              One workspace, one billing interval, prorated mid-cycle additions, and free non-mailbox admin roles.
            </p>

            {/* Monthly / Yearly Toggle */}
            <div
              data-reveal="up"
              data-delay="220"
              className="mt-6 inline-flex items-center gap-1 rounded-2xl border border-primary-200 bg-white p-1.5 shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={`rounded-xl px-4 py-2 text-[13px] font-bold transition-all sm:text-sm ${
                  !yearly
                    ? "bg-primary-1000 text-white shadow-xs"
                    : "text-carbon-700 hover:text-carbon-1000"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-bold transition-all sm:text-sm ${
                  yearly
                    ? "bg-primary-1000 text-white shadow-xs"
                    : "text-carbon-700 hover:text-carbon-1000"
                }`}
              >
                Yearly Billing
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    yearly
                      ? "bg-white/20 text-white"
                      : "bg-primary-50 text-primary-1000"
                  }`}
                >
                  Save 16%
                </span>
              </button>
            </div>
          </div>

          {/* 4-Card Pricing Row with Reference A Solid #0061FF Center Highlight & Lite Hover */}
          <div
            data-stagger="85"
            className="mt-11 grid items-stretch gap-5 lg:grid-cols-4"
          >
            {PRICING_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);
              return (
                <div
                  key={tier.id}
                  className={`group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 ease-out sm:p-7 ${
                    isFeatured
                      ? "airsend-blue-card relative text-white shadow-[0_24px_60px_-12px_rgba(0,97,255,0.45)] hover:-translate-y-1.5 hover:shadow-[0_30px_68px_-12px_rgba(0,97,255,0.58)] lg:-translate-y-3 lg:hover:-translate-y-4"
                      : "airsend-soft-shadow border border-carbon-100 bg-white text-carbon-1000 hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_18px_44px_-12px_rgba(0,97,255,0.14)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold">{tier.name}</h3>
                      {tier.badge && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            isFeatured
                              ? "bg-white text-primary-1000"
                              : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          {isFeatured && <Sparkles className="h-3 w-3" />}
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-[13px] leading-relaxed ${
                        isFeatured ? "text-primary-100" : "text-carbon-600"
                      }`}
                    >
                      {tier.summary}
                    </p>

                    <div className="mt-5 border-b border-current/10 pb-5">
                      {tier.monthlyPrice !== null ? (
                        <>
                          <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-extrabold tracking-tight">
                              $
                              {yearly
                                ? tier.yearlyMonthlyEquivalent
                                : tier.monthlyPrice}
                            </span>
                            <span
                              className={`text-[13px] font-semibold ${
                                isFeatured ? "text-primary-100" : "text-carbon-500"
                              }`}
                            >
                              / seat / mo
                            </span>
                          </div>
                          <div
                            className={`mt-1 text-[11px] font-medium ${
                              isFeatured ? "text-primary-100" : "text-carbon-500"
                            }`}
                          >
                            {yearly
                              ? `Billed $${tier.yearlyPrice}/seat yearly`
                              : `Or $${tier.yearlyPrice}/seat billed yearly`}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-3xl font-extrabold tracking-tight">
                            Custom
                          </div>
                          <div className="mt-1 text-[11px] font-medium text-carbon-500">
                            Tailored seat pools &amp; SLAs
                          </div>
                        </>
                      )}
                    </div>

                    <ul className="mt-5 space-y-2.5 text-[13px]">
                      {tier.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isFeatured ? "text-white" : "text-primary-1000"
                            }`}
                          />
                          <span
                            className={
                              isFeatured ? "text-white/95" : "text-carbon-700"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={tier.ctaHref}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[13px] font-extrabold transition-all sm:text-sm ${
                      isFeatured
                        ? "bg-white text-primary-1000 shadow-md hover:bg-primary-50"
                        : "bg-primary-1000 text-white hover:bg-primary-900"
                    }`}
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Interactive Mixed-Seat Workspace Budget Builder (Company Profile Page 7) */}
          <div
            data-reveal="showcase"
            className="airsend-soft-shadow mt-12 rounded-3xl border border-primary-200 bg-white p-6 sm:p-9"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-carbon-100 pb-6 lg:flex-row lg:items-center">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                  <Calculator className="h-4 w-4" />
                  Interactive Mixed-Plan Budget Builder
                </div>
                <h3 className="mt-1 text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                  Build a mixed mailbox budget for your team
                </h3>
              </div>

              {/* 1-Click Team Presets */}
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setStarterSeats(preset.starter);
                      setGrowthSeats(preset.growth);
                      setBusinessSeats(preset.business);
                    }}
                    className="rounded-xl border border-primary-200 bg-primary-50/70 px-3 py-1.5 text-[13px] font-bold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid items-center gap-8 lg:grid-cols-12">
              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
                {[
                  {
                    name: "Starter Seats",
                    sub: "$2/mo · 5 GB Office Mail",
                    value: starterSeats,
                    set: setStarterSeats,
                  },
                  {
                    name: "Growth Seats",
                    sub: "$5/mo · 15 GB + Group Mail",
                    value: growthSeats,
                    set: setGrowthSeats,
                  },
                  {
                    name: "Business Seats",
                    sub: "$15/mo · 50 GB Large Files",
                    value: businessSeats,
                    set: setBusinessSeats,
                  },
                ].map((ctrl) => (
                  <div
                    key={ctrl.name}
                    className="rounded-2xl border border-carbon-100 bg-carbon-50/60 p-4 transition-all duration-200 hover:border-primary-200 hover:bg-primary-50/35"
                  >
                    <div className="text-sm font-extrabold text-carbon-1000">
                      {ctrl.name}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-carbon-500">
                      {ctrl.sub}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-carbon-200 bg-white p-1.5">
                      <button
                        type="button"
                        onClick={() => ctrl.set(Math.max(0, ctrl.value - 1))}
                        aria-label={`Decrease ${ctrl.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-carbon-50 text-carbon-800 hover:bg-primary-50 hover:text-primary-1000"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-mono text-lg font-extrabold text-carbon-1000">
                        {ctrl.value}
                      </span>
                      <button
                        type="button"
                        onClick={() => ctrl.set(ctrl.value + 1)}
                        aria-label={`Increase ${ctrl.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 hover:bg-primary-1000 hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Calculated Quote Summary */}
              <div className="rounded-2xl border border-primary-200 bg-primary-50/80 p-5 lg:col-span-4">
                <div className="flex items-center justify-between text-[13px] font-bold text-carbon-600">
                  <span>Estimated Total ({totalSeats} seats)</span>
                  <span className="text-primary-1000">
                    {yearly ? "Yearly (-16%)" : "Monthly"}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-carbon-1000 sm:text-4xl">
                    ${monthlySubtotal.toFixed(yearly ? 2 : 0)}
                  </span>
                  <span className="text-[13px] font-semibold text-carbon-600">
                    / month
                  </span>
                </div>
                {yearly && (
                  <div className="mt-1 text-[13px] font-medium text-carbon-600">
                    Billed ${annualBilledTotal} annually on one invoice
                  </div>
                )}
                {monthlySavings > 0 && (
                  <div className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
                    Save ${monthlySavings.toFixed(0)}/mo vs. putting all {totalSeats} staff on $15 plans
                  </div>
                )}
                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={BRAND.portals.workspaceRegister}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-4 py-2.5 text-[13px] font-extrabold text-white hover:bg-primary-900"
                  >
                    Start This Workspace
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/pricing"
                    className="rounded-xl border border-primary-200 bg-white px-3 py-2.5 text-[13px] font-bold text-primary-1000 hover:bg-primary-50"
                  >
                    Full Matrix
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Zoho-Inspired Connected 4-Step Migration Stepper + 5-Check Pilot */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              Zero-Downtime Switch
            </span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Move your existing addresses to AirSend{" "}
              <span className="text-primary-1000">in four calm steps.</span>
            </h2>
          </div>
          <Link
            href="/migration"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
          >
            <ClipboardCheck className="h-4 w-4" />
            View 5-Check Team Pilot Guide
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MIGRATION_STEPS.map((st, idx) => (
            <div
              key={st.num}
              className="relative rounded-3xl border border-carbon-100 bg-carbon-50/50 p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary-1000 font-mono text-sm font-extrabold text-white shadow-sm">
                  {st.num}
                </span>
                {idx < MIGRATION_STEPS.length - 1 && (
                  <div className="hidden h-0.5 flex-1 bg-primary-200 lg:block" />
                )}
              </div>
              <h3 className="mt-5 text-base font-extrabold text-carbon-1000">
                {st.title}
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                {st.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 10: Architectural 4-Column Platform Benchmark Matrix */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            Platform Benchmark
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Purpose-built for business email—{" "}
            <span className="text-primary-1000">
              not bloated suites or basic webhosts.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base text-carbon-600"
          >
            Compare how AirSend handles mixed seat budgets, shared customer addresses, and verifiable mailbox privacy against traditional options.
          </p>
        </div>

        <div
          data-reveal="showcase"
          className="airsend-soft-shadow mt-10 overflow-hidden rounded-3xl border border-carbon-200/80 bg-white"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-carbon-100">
                  <th className="w-[28%] px-6 py-5 text-[13px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Operational Requirement
                  </th>
                  <th className="w-[28%] border-x border-primary-100 bg-primary-50/80 px-6 py-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                        <img src="/brand/Fav.png" alt="" className="h-5 w-5" />
                        AirSend
                      </span>
                      <span className="rounded-full bg-primary-1000 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        Purpose-Built
                      </span>
                    </div>
                  </th>
                  <th className="w-[22%] bg-carbon-50/50 px-6 py-5 text-[13px] font-extrabold text-carbon-700">
                    Big-Tech Office Suites
                  </th>
                  <th className="w-[22%] bg-carbon-50/50 px-6 py-5 text-[13px] font-extrabold text-carbon-700">
                    Basic Shared Hosting
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-carbon-100 text-[13px]">
                {BENCHMARK_ROWS.map((row) => (
                  <tr
                    key={row.criterion}
                    className="group transition-colors duration-200 hover:bg-primary-50/30"
                  >
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-carbon-1000 transition-colors duration-200 group-hover:text-primary-1000">
                        {row.criterion}
                      </div>
                      <div className="mt-0.5 text-[11px] text-carbon-500">
                        {row.sub}
                      </div>
                    </td>
                    <td className="border-x border-primary-100 bg-primary-50/45 px-6 py-4 transition-colors duration-200 group-hover:bg-primary-100/55">
                      <div className="inline-flex items-center gap-1.5 font-extrabold text-primary-1000">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{row.airsend}</span>
                      </div>
                      <div className="mt-0.5 pl-5.5 text-[11px] font-medium text-carbon-700">
                        {row.airsendNote}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-carbon-600">
                      <span className="inline-flex items-start gap-1.5">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carbon-400" />
                        <span>{row.suites}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium text-carbon-600">
                      <span className="inline-flex items-start gap-1.5">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-carbon-400" />
                        <span>{row.hosting}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Bottom Pilot Evaluation Strip (Company Profile Page 12) */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-primary-100 bg-primary-50/60 px-6 py-4 sm:flex-row sm:items-center">
            <div className="text-[13px] text-carbon-700">
              <strong className="font-extrabold text-carbon-1000">
                Judge it with your own team first:
              </strong>{" "}
              Run a 30-minute pilot using 1 employee seat, 1 shared Group Mail address, and 1 external mailbox before moving everyone.
            </div>
            <Link
              href="/migration"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-primary-1000 px-4 py-2 text-[13px] font-extrabold text-white transition-colors hover:bg-primary-900"
            >
              See the 5-Check Pilot
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 11A: Buyer Questions Accordion */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="text-center">
          <span
            data-reveal="up"
            className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            Practical Questions Before You Commit
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl font-extrabold tracking-[-0.02em] text-carbon-1000"
          >
            Straight answers on seats, apps, and ownership
          </h2>
        </div>

        <div
          data-reveal="card"
          className="mt-8 divide-y divide-carbon-100 rounded-3xl border border-carbon-200/80 bg-white px-6"
        >
          {HOME_FAQS.map((item, idx) => {
            const expanded = openFaq === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left text-sm font-extrabold text-carbon-1000 sm:text-base"
                  aria-expanded={expanded}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary-1000 transition-transform ${
                      expanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded && (
                  <p className="airsend-panel-enter mt-3 text-sm leading-relaxed text-carbon-600">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 hover:underline"
          >
            Read all buyer questions &amp; technical answers
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Section 11B: Reference A & B Vibrant Solid #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-white sm:px-12 lg:py-16"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div data-reveal="left" data-delay="90" className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-bold text-white">
                Start with a 1-Seat + 1-Group Team Pilot
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] sm:text-4xl">
                Start with the way your team actually works.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-100 sm:text-base">
                Connect your domain, test Group Mail replies and Outbox scheduling with real correspondence, or talk directly with our team about moving existing mailboxes.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Create Your Workspace
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  Talk to Sales &amp; Migration
                </Link>
              </div>
            </div>

            {/* Right Angled Device / Pilot Verification Card (Reference B Pattern) */}
            <div data-reveal="right" data-delay="160" className="lg:col-span-5">
              <div className="rotate-1 rounded-2xl border border-white/20 bg-white p-5 text-carbon-1000 shadow-2xl">
                <div className="flex items-center justify-between border-b border-carbon-100 pb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend"
                      className="h-9 w-9 rounded-xl"
                    />
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        5-Check Team Pilot Ready
                      </div>
                      <div className="text-[11px] text-carbon-500">
                        www.airsend.org · {BRAND.emails.info}
                      </div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    Live Today
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2 text-[13px] font-semibold text-carbon-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary-1000" />
                    Reply from orders@ &amp; verify external From header
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary-1000" />
                    Schedule &amp; edit queued mail in Outbox
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary-1000" />
                    Trace SMTP 250 acceptance in Delivery timeline
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary-1000" />
                    Audit &amp; revoke a 4-hour test mailbox grant
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
