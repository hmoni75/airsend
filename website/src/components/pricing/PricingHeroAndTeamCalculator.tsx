"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, RotateCcw } from "lucide-react";
import { BRAND, PRICING_TIERS } from "@/lib/brand";
import {
  LayersFillIcon,
  SparklesFillIcon,
  CheckCircleFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

const TIER_ALLOWANCE_SPECS: Record<
  "starter" | "growth" | "business" | "enterprise",
  {
    storageLabel: string;
    attachmentLabel: string;
    sendingLabel: string;
  }
> = {
  starter: {
    storageLabel: "5 GB / mailbox",
    attachmentLabel: "Standard office files",
    sendingLabel: "30/hr · 3,000/mo pool",
  },
  growth: {
    storageLabel: "15 GB / mailbox",
    attachmentLabel: "Extended business files",
    sendingLabel: "100/hr · 10,000/mo pool",
  },
  business: {
    storageLabel: "50 GB / mailbox",
    attachmentLabel: "Large print & CAD files",
    sendingLabel: "500/hr · 50,000/mo pool",
  },
  enterprise: {
    storageLabel: "Custom quota",
    attachmentLabel: "Custom file ceiling",
    sendingLabel: "Custom volume & SLA",
  },
};

interface CalculatorPreset {
  id: string;
  label: string;
  starter: number;
  growth: number;
  business: number;
}

const CALCULATOR_PRESETS: CalculatorPreset[] = [
  {
    id: "mixed-7",
    label: "7-Person Mixed Team",
    starter: 4,
    growth: 2,
    business: 1,
  },
  {
    id: "sales-12",
    label: "12-Person Sales & Ops",
    starter: 5,
    growth: 6,
    business: 1,
  },
  {
    id: "company-25",
    label: "25-Person Organization",
    starter: 14,
    growth: 8,
    business: 3,
  },
  {
    id: "small-3",
    label: "3-Person Startup",
    starter: 1,
    growth: 2,
    business: 0,
  },
];

export function PricingHeroAndTeamCalculator() {
  const [yearly, setYearly] = useState<boolean>(false);

  // Default to the exact 7-employee mixed example: 4 Starter, 2 Growth, 1 Business
  const [starterCount, setStarterCount] = useState<number>(4);
  const [growthCount, setGrowthCount] = useState<number>(2);
  const [businessCount, setBusinessCount] = useState<number>(1);

  const starterTier = PRICING_TIERS.find((t) => t.id === "starter")!;
  const growthTier = PRICING_TIERS.find((t) => t.id === "growth")!;
  const businessTier = PRICING_TIERS.find((t) => t.id === "business")!;

  const starterMonthlyRate = yearly
    ? (starterTier.yearlyPrice ?? 20) / 12
    : (starterTier.monthlyPrice ?? 2);
  const growthMonthlyRate = yearly
    ? (growthTier.yearlyPrice ?? 50) / 12
    : (growthTier.monthlyPrice ?? 5);
  const businessMonthlyRate = yearly
    ? (businessTier.yearlyPrice ?? 150) / 12
    : (businessTier.monthlyPrice ?? 15);

  const totalEmployees = starterCount + growthCount + businessCount;

  const starterSubtotal = starterCount * starterMonthlyRate;
  const growthSubtotal = growthCount * growthMonthlyRate;
  const businessSubtotal = businessCount * businessMonthlyRate;

  const estimatedMonthlyTotal =
    starterSubtotal + growthSubtotal + businessSubtotal;

  const estimatedYearlyTotal =
    starterCount * (starterTier.yearlyPrice ?? 20) +
    growthCount * (growthTier.yearlyPrice ?? 50) +
    businessCount * (businessTier.yearlyPrice ?? 150);

  const monthlyIfBilledMonthly =
    starterCount * (starterTier.monthlyPrice ?? 2) +
    growthCount * (growthTier.monthlyPrice ?? 5) +
    businessCount * (businessTier.monthlyPrice ?? 15);

  const annualSavings = Math.max(
    0,
    monthlyIfBilledMonthly * 12 - estimatedYearlyTotal
  );

  const totalStorageGb =
    starterCount * 5 + growthCount * 15 + businessCount * 50;

  const unlockedGroupMail =
    businessCount > 0
      ? "Up to 10 shared Group Mail addresses"
      : growthCount > 0
        ? "Up to 3 shared Group Mail addresses"
        : "Personal aliases (add Growth+ for Group Mail)";

  const unlockedRecipientPool =
    businessCount > 0
      ? "50,000 recipients / mo"
      : growthCount > 0
        ? "10,000 recipients / mo"
        : totalEmployees > 0
          ? "3,000 recipients / mo"
          : "0 recipients / mo";

  const formatMoney = (val: number) =>
    yearly ? `$${val.toFixed(2)}` : `$${Math.round(val)}`;

  return (
    <>
      {/* =====================================================================
          SECTION 01 — PRICING HERO: Plan Cards as the Immediate Primary Visual
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(62%_50%_at_50%_0%,rgba(0,97,255,0.09)_0%,rgba(109,90,255,0.05)_48%,rgba(255,255,255,0)_100%)] pt-10 pb-16 lg:pt-12 lg:pb-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Compact Centered Commercial Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <LayersFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
              AirSend Pricing
            </span>

            <h1
              data-reveal="up"
              data-delay="65"
              className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
            >
              Simple, flexible pricing{" "}
              <span className="text-primary-1000">for every team.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="120"
              className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Give every employee the mailbox plan they need, while managing
              your entire team from one workspace.
            </p>

            {/* Monthly / Yearly Billing Selector */}
            <div
              data-reveal="up"
              data-delay="160"
              className="mt-6 flex flex-col items-center justify-center gap-2"
            >
              <div
                role="group"
                aria-label="Select billing frequency"
                className="inline-flex items-center gap-1 rounded-2xl border border-[#E7E7E7] bg-white p-1.5 shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  className={`rounded-xl px-5 py-2 text-sm font-extrabold transition-all ${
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
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 text-sm font-extrabold transition-all ${
                    yearly
                      ? "bg-primary-1000 text-white shadow-xs"
                      : "text-carbon-700 hover:text-primary-1000"
                  }`}
                >
                  <span>Yearly</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-extrabold ${
                      yearly
                        ? "bg-white/20 text-white"
                        : "bg-emerald-50 text-emerald-700"
                    }`}
                  >
                    Save 16%
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Primary Visual: 4 Balanced AirSend Pricing Plan Cards */}
          <div
            data-stagger="75"
            className="mt-10 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PRICING_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);
              const specs = TIER_ALLOWANCE_SPECS[tier.id];
              const priceDisplay =
                tier.monthlyPrice === null
                  ? "Custom"
                  : yearly
                    ? `$${tier.yearlyMonthlyEquivalent}`
                    : `$${tier.monthlyPrice}`;

              return (
                <div
                  key={tier.id}
                  data-reveal="card"
                  className={`group relative flex flex-col justify-between rounded-[28px] bg-white p-6 transition-all duration-250 hover:-translate-y-1 ${
                    isFeatured
                      ? "border-2 border-primary-1000 shadow-[0_22px_52px_-14px_rgba(0,97,255,0.28)]"
                      : "border border-[#E7E7E7] shadow-[0_10px_28px_-14px_rgba(16,16,16,0.08)] hover:border-primary-300"
                  }`}
                >
                  {isFeatured && tier.badge && (
                    <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary-1000 px-3.5 py-1 text-[11px] font-extrabold whitespace-nowrap text-white shadow-sm">
                      <SparklesFillIcon className="h-3 w-3 shrink-0" />
                      {tier.badge}
                    </span>
                  )}

                  <div>
                    {/* Plan Name & Secondary Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-extrabold text-carbon-1000">
                        {tier.name}
                      </h3>
                      {!isFeatured && tier.badge && (
                        <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10px] font-extrabold text-primary-1000">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    {/* Short Plan Description */}
                    <p className="mt-1.5 min-h-[40px] text-[13px] leading-relaxed text-carbon-600">
                      {tier.summary}
                    </p>

                    {/* Price & Billing Frequency */}
                    <div className="mt-4 border-y border-carbon-100 py-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-extrabold tracking-[-0.03em] text-carbon-1000">
                          {priceDisplay}
                        </span>
                        {tier.monthlyPrice !== null && (
                          <span className="text-[13px] font-semibold text-carbon-500">
                            / employee / mo
                          </span>
                        )}
                      </div>
                      <div className="mt-1 font-mono text-[11px] font-semibold text-carbon-500">
                        {tier.yearlyPrice !== null
                          ? yearly
                            ? `Billed $${tier.yearlyPrice}/seat annually`
                            : `$${tier.monthlyPrice}/mo or $${tier.yearlyPrice}/yr (-16%)`
                          : "Annual or multi-year agreement"}
                      </div>
                    </div>

                    {/* Key Allowances Summary Box */}
                    <div
                      className={`mt-4 space-y-1.5 rounded-2xl border p-3 text-[11px] ${
                        isFeatured
                          ? "border-primary-100 bg-primary-50/55"
                          : "border-[#E7E7E7] bg-[#FAFBFD]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-carbon-500">
                          Storage
                        </span>
                        <span className="font-mono font-extrabold text-carbon-1000">
                          {specs.storageLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-carbon-500">
                          Attachments
                        </span>
                        <span className="font-bold text-carbon-900">
                          {specs.attachmentLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-carbon-500">
                          Sending
                        </span>
                        <span className="font-mono font-bold text-primary-1000">
                          {specs.sendingLabel}
                        </span>
                      </div>
                    </div>

                    {/* Primary Plan CTA */}
                    <div className="mt-4">
                      {tier.ctaHref.startsWith("/") ? (
                        <Link
                          href={tier.ctaHref}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-carbon-1000 px-4 py-2.5 text-sm font-extrabold text-white transition-colors hover:bg-carbon-900"
                        >
                          {tier.ctaLabel}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={tier.ctaHref}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-extrabold transition-all ${
                            isFeatured
                              ? "bg-primary-1000 text-white shadow-[0_12px_24px_-8px_rgba(0,97,255,0.5)] hover:bg-primary-900"
                              : "border border-primary-200 bg-primary-50/75 text-primary-1000 hover:bg-primary-1000 hover:text-white"
                          }`}
                        >
                          {tier.ctaLabel}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    {/* Compact List of Important Features */}
                    <ul className="mt-4 space-y-2 text-[13px] text-carbon-700">
                      {tier.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircleFillIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-1000" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Concise Commercial Clarity Strip */}
          <div
            data-reveal="up"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[13px] font-semibold text-carbon-600"
          >
            <span className="inline-flex items-center gap-1.5">
              <LayersFillIcon className="h-4 w-4 text-primary-1000" />
              Mix Starter, Growth &amp; Business in one workspace
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UsersFillIcon className="h-4 w-4 text-primary-1000" />
              $0 non-mailbox admin roles (Billing &amp; Support)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheckFillIcon className="h-4 w-4 text-emerald-600" />
              $0 archive fee for unassigned ex-employee mail
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — MIXED TEAM PRICING CALCULATOR (#calculator)
         ===================================================================== */}
      <section
        id="calculator"
        className="scroll-mt-28 border-b border-primary-100/80 bg-[linear-gradient(180deg,#F4F8FF_0%,#FFFFFF_100%)] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              Flexible Team Pricing
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Build your team&apos;s{" "}
              <span className="text-primary-1000">email plan.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Assign the right mailbox plan to each employee and see your
              estimated monthly cost instantly.
            </p>
          </div>

          {/* Quick Team Archetype Presets */}
          <div
            data-reveal="up"
            data-delay="160"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {CALCULATOR_PRESETS.map((preset) => {
              const active =
                starterCount === preset.starter &&
                growthCount === preset.growth &&
                businessCount === preset.business;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setStarterCount(preset.starter);
                    setGrowthCount(preset.growth);
                    setBusinessCount(preset.business);
                  }}
                  className={`rounded-xl border px-3.5 py-2 text-[13px] font-extrabold transition-all ${
                    active
                      ? "border-primary-1000 bg-primary-1000 text-white shadow-xs"
                      : "border-[#E7E7E7] bg-white text-carbon-800 hover:border-primary-300 hover:text-primary-1000"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setStarterCount(4);
                setGrowthCount(2);
                setBusinessCount(1);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-white px-3 py-2 text-[13px] font-bold text-carbon-600 transition-colors hover:border-primary-200 hover:text-primary-1000"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          {/* Split Calculator Stage: Left Controls + Right Prominent Billing Summary */}
          <div className="mx-auto mt-8 grid max-w-6xl items-stretch gap-7 lg:grid-cols-12">
            {/* LEFT 7 COLUMNS: Interactive Plan Allocation Controls */}
            <div
              data-reveal="left"
              className="flex flex-col justify-between space-y-4 rounded-[28px] border border-primary-100 bg-white p-5 shadow-2xs sm:p-7 lg:col-span-7"
            >
              {/* Visual Team Seat Allocation Strip */}
              <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span className="font-extrabold text-carbon-1000">
                    Team Seat Mix ({totalEmployees}{" "}
                    {totalEmployees === 1 ? "Employee" : "Employees"})
                  </span>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold">
                    <span className="inline-flex items-center gap-1.5 text-emerald-700">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      Starter: {starterCount}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-primary-1000">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary-1000" />
                      Growth: {growthCount}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-indigo-700">
                      <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
                      Business: {businessCount}
                    </span>
                  </div>
                </div>

                {/* Proportional Visual Bar */}
                <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-carbon-100">
                  {totalEmployees > 0 ? (
                    <>
                      {starterCount > 0 && (
                        <div
                          style={{
                            width: `${(starterCount / totalEmployees) * 100}%`,
                          }}
                          className="h-full bg-emerald-500 transition-all duration-300"
                        />
                      )}
                      {growthCount > 0 && (
                        <div
                          style={{
                            width: `${(growthCount / totalEmployees) * 100}%`,
                          }}
                          className="h-full bg-primary-1000 transition-all duration-300"
                        />
                      )}
                      {businessCount > 0 && (
                        <div
                          style={{
                            width: `${(businessCount / totalEmployees) * 100}%`,
                          }}
                          className="h-full bg-indigo-600 transition-all duration-300"
                        />
                      )}
                    </>
                  ) : (
                    <div className="h-full w-full bg-carbon-200" />
                  )}
                </div>
              </div>

              {/* 3 Interactive Mailbox Plan Allocators */}
              <div className="space-y-3.5">
                {[
                  {
                    id: "starter",
                    name: "Starter",
                    roleHint: "Everyday office & admin staff · 5 GB storage",
                    unitDisplay: yearly ? "$1.67/mo ($20/yr)" : "$2/employee/mo",
                    accentDot: "bg-emerald-500",
                    cardBorder: "border-[#E7E7E7] bg-white",
                    count: starterCount,
                    setCount: setStarterCount,
                    subtotal: starterSubtotal,
                    maxSlider: 50,
                  },
                  {
                    id: "growth",
                    name: "Growth",
                    roleHint:
                      "Customer-facing Group Mail (orders@, sales@) · 15 GB",
                    unitDisplay: yearly ? "$4.17/mo ($50/yr)" : "$5/employee/mo",
                    accentDot: "bg-primary-1000",
                    cardBorder: "border-primary-200 bg-primary-50/35",
                    badge: "Recommended",
                    count: growthCount,
                    setCount: setGrowthCount,
                    subtotal: growthSubtotal,
                    maxSlider: 50,
                  },
                  {
                    id: "business",
                    name: "Business",
                    roleHint:
                      "Managers, heavy attachments, API & Dedicated IP · 50 GB",
                    unitDisplay: yearly
                      ? "$12.50/mo ($150/yr)"
                      : "$15/employee/mo",
                    accentDot: "bg-indigo-600",
                    cardBorder: "border-[#E7E7E7] bg-white",
                    count: businessCount,
                    setCount: setBusinessCount,
                    subtotal: businessSubtotal,
                    maxSlider: 30,
                  },
                ].map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-2xl border p-4 transition-colors ${plan.cardBorder}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${plan.accentDot}`}
                          />
                          <span className="text-base font-extrabold text-carbon-1000">
                            {plan.name}
                          </span>
                          {plan.badge && (
                            <span className="rounded-full bg-primary-1000 px-2 py-0.5 text-[10px] font-extrabold text-white">
                              {plan.badge}
                            </span>
                          )}
                          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-carbon-700 ring-1 ring-carbon-200/70">
                            {plan.unitDisplay}
                          </span>
                        </div>
                        <div className="mt-1 text-[13px] text-carbon-600">
                          {plan.roleHint}
                        </div>
                      </div>

                      {/* Quantity Stepper + Per-Plan Cost */}
                      <div className="flex items-center gap-3">
                        <div className="text-right font-mono text-sm font-extrabold text-carbon-1000">
                          {formatMoney(plan.subtotal)}
                          <span className="text-[11px] font-semibold text-carbon-500">
                            /mo
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E7E7] bg-white p-1 shadow-2xs">
                          <button
                            type="button"
                            onClick={() =>
                              plan.setCount(Math.max(0, plan.count - 1))
                            }
                            aria-label={`Decrease ${plan.name} employees`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAFBFD] text-carbon-800 transition-colors hover:bg-primary-50 hover:text-primary-1000"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="number"
                            min={0}
                            max={500}
                            value={plan.count}
                            onChange={(e) => {
                              const next = Math.max(
                                0,
                                Math.min(500, Number(e.target.value) || 0)
                              );
                              plan.setCount(next);
                            }}
                            aria-label={`${plan.name} employee quantity`}
                            className="w-11 bg-transparent text-center font-mono text-base font-extrabold text-carbon-1000 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => plan.setCount(plan.count + 1)}
                            aria-label={`Increase ${plan.name} employees`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <input
                        type="range"
                        min={0}
                        max={plan.maxSlider}
                        value={Math.min(plan.count, plan.maxSlider)}
                        onChange={(e) => plan.setCount(Number(e.target.value))}
                        aria-label={`${plan.name} quantity slider`}
                        className="h-1.5 w-full cursor-pointer accent-primary-1000"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT 5 COLUMNS: Prominent Live Billing Summary Card */}
            <div
              data-reveal="showcase"
              data-delay="110"
              className="flex flex-col lg:col-span-5"
            >
              <div className="airsend-window-shadow flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-primary-200 bg-white">
                {/* Signature AirSend Blue Summary Header */}
                <div className="airsend-blue-card p-6 text-white">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                      Estimated Workspace Summary
                    </span>
                    <div className="inline-flex rounded-xl bg-white/15 p-0.5 text-[11px] font-extrabold ring-1 ring-white/25">
                      <button
                        type="button"
                        onClick={() => setYearly(false)}
                        className={`rounded-lg px-2.5 py-1 transition-colors ${
                          !yearly ? "bg-white text-primary-1000" : "text-white"
                        }`}
                      >
                        Monthly
                      </button>
                      <button
                        type="button"
                        onClick={() => setYearly(true)}
                        className={`rounded-lg px-2.5 py-1 transition-colors ${
                          yearly ? "bg-white text-primary-1000" : "text-white"
                        }`}
                      >
                        Yearly (-16%)
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-mono text-5xl font-extrabold tracking-[-0.03em] text-white">
                      {formatMoney(estimatedMonthlyTotal)}
                    </span>
                    <span className="text-sm font-semibold text-primary-100">
                      / month
                    </span>
                  </div>

                  <div className="mt-1.5 text-[13px] text-primary-100">
                    {yearly
                      ? `Billed $${estimatedYearlyTotal}/year across ${totalEmployees} ${totalEmployees === 1 ? "employee" : "employees"} (saves $${annualSavings}/yr)`
                      : `Or $${estimatedYearlyTotal}/year with annual billing (save $${annualSavings}/yr)`}
                  </div>
                </div>

                {/* Itemized Breakdown & Shared Workspace Capacity */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-4">
                    {/* Employee Count & Per-Plan Breakdown */}
                    <div>
                      <div className="flex items-center justify-between border-b border-carbon-100 pb-2.5 text-[13px]">
                        <span className="font-extrabold text-carbon-1000">
                          Total Employees
                        </span>
                        <span className="rounded-lg bg-primary-50 px-2.5 py-0.5 font-mono font-extrabold text-primary-1000">
                          {totalEmployees}{" "}
                          {totalEmployees === 1 ? "mailbox" : "mailboxes"}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2 text-[13px]">
                        <div className="flex items-center justify-between text-carbon-700">
                          <span>
                            Starter —{" "}
                            <strong className="text-carbon-1000">
                              {starterCount}
                            </strong>{" "}
                            {starterCount === 1 ? "employee" : "employees"}
                          </span>
                          <span className="font-mono font-bold text-carbon-1000">
                            {formatMoney(starterSubtotal)}/mo
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-carbon-700">
                          <span>
                            Growth —{" "}
                            <strong className="text-carbon-1000">
                              {growthCount}
                            </strong>{" "}
                            {growthCount === 1 ? "employee" : "employees"}
                          </span>
                          <span className="font-mono font-bold text-carbon-1000">
                            {formatMoney(growthSubtotal)}/mo
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-carbon-700">
                          <span>
                            Business —{" "}
                            <strong className="text-carbon-1000">
                              {businessCount}
                            </strong>{" "}
                            {businessCount === 1 ? "employee" : "employees"}
                          </span>
                          <span className="font-mono font-bold text-carbon-1000">
                            {formatMoney(businessSubtotal)}/mo
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-emerald-700">
                          <span>Centralized Workspace &amp; $0 Admin Roles</span>
                          <span className="font-mono font-extrabold">
                            Included
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Included Workspace Capacity Box */}
                    <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5 text-[13px]">
                      <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                        <MailFillIcon className="h-3.5 w-3.5" />
                        <span>Included With This Setup</span>
                      </div>
                      <div className="mt-2 space-y-1.5 text-[13px] text-carbon-700">
                        <div className="flex items-center justify-between">
                          <span>Combined Mailbox Storage</span>
                          <strong className="font-mono text-carbon-1000">
                            {totalStorageGb} GB
                          </strong>
                        </div>
                        <div className="flex items-center justify-between">
                          <span>Shared Recipient Pool</span>
                          <strong className="font-mono text-carbon-1000">
                            {unlockedRecipientPool}
                          </strong>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span>Group Mail</span>
                          <strong className="text-right text-[11px] text-carbon-1000">
                            {unlockedGroupMail}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action CTA & Transparent Tax / Proration Disclosure */}
                  <div className="mt-5 space-y-2.5">
                    <a
                      href={BRAND.portals.workspaceRegister}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-8px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                    >
                      Create Your Workspace
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <p className="text-center text-[11px] leading-relaxed text-carbon-500">
                      Estimated subscription subtotal in USD. Applicable local
                      taxes are calculated at checkout; mid-cycle seat additions
                      are prorated automatically.
                    </p>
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
