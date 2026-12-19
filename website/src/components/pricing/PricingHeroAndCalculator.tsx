"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, Calculator } from "lucide-react";
import { BRAND, PRICING_TIERS } from "@/lib/brand";
import {
  LayersFillIcon,
  SparklesFillIcon,
  CheckCircleFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

interface TeamPreset {
  id: string;
  label: string;
  tag: string;
  starter: number;
  growth: number;
  business: number;
  freeAdmins: number;
  archivedMailboxes: number;
}

const TEAM_PRESETS: TeamPreset[] = [
  {
    id: "studio",
    label: "6-Person Office + Design",
    tag: "$38/mo",
    starter: 4,
    growth: 0,
    business: 2,
    freeAdmins: 1,
    archivedMailboxes: 1,
  },
  {
    id: "sales-desk",
    label: "10-Person Sales & Orders",
    tag: "$48/mo",
    starter: 4,
    growth: 5,
    business: 1,
    freeAdmins: 1,
    archivedMailboxes: 2,
  },
  {
    id: "growing-ops",
    label: "25-Person Operations",
    tag: "$113/mo",
    starter: 14,
    growth: 8,
    business: 3,
    freeAdmins: 2,
    archivedMailboxes: 3,
  },
  {
    id: "founder-team",
    label: "3-Person Small Team",
    tag: "$12/mo",
    starter: 1,
    growth: 2,
    business: 0,
    freeAdmins: 1,
    archivedMailboxes: 0,
  },
];

export function PricingHeroAndCalculator() {
  const [yearly, setYearly] = useState(false);

  const [starterSeats, setStarterSeats] = useState(4);
  const [growthSeats, setGrowthSeats] = useState(5);
  const [businessSeats, setBusinessSeats] = useState(1);
  const [freeAdminRoles, setFreeAdminRoles] = useState(1);
  const [preservedArchives, setPreservedArchives] = useState(2);

  const paidSeats = starterSeats + growthSeats + businessSeats;

  const starterUnit = yearly ? 20 / 12 : 2;
  const growthUnit = yearly ? 50 / 12 : 5;
  const businessUnit = yearly ? 150 / 12 : 15;

  const monthlyEquivalent =
    starterSeats * starterUnit +
    growthSeats * growthUnit +
    businessSeats * businessUnit;

  const annualInvoiceTotal =
    starterSeats * 20 + growthSeats * 50 + businessSeats * 150;

  const uniformHighTierMonthly = paidSeats * businessUnit;
  const monthlySavedVsUniform = Math.max(
    0,
    uniformHighTierMonthly - monthlyEquivalent
  );

  // Derived workspace capabilities unlocked by the chosen seat mix
  const totalStorageGb =
    starterSeats * 5 + growthSeats * 15 + businessSeats * 50;
  const groupAddressesUnlocked =
    businessSeats > 0
      ? "Up to 10 Group Mail addresses"
      : growthSeats > 0
        ? "Up to 3 Group Mail addresses"
        : "Add 1+ Growth or Business seat for Group Mail";
  const sharedRecipientPool =
    businessSeats > 0
      ? "50,000 recipients / mo"
      : growthSeats > 0
        ? "10,000 recipients / mo"
        : paidSeats > 0
          ? "3,000 recipients / mo"
          : "0 recipients / mo";

  return (
    <>
      {/* SECTION 1: Distinct Commercial Split Header + Immediate Above-the-Fold 4-Tier Deck */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-b from-white via-primary-50/40 to-primary-50/70 pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Split Commercial Header Bar */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div
                data-reveal="up"
                data-delay="0"
                className="flex flex-wrap items-center gap-2.5 text-[13px] font-semibold text-carbon-500"
              >
                <Link
                  href="/"
                  className="transition-colors hover:text-primary-1000"
                >
                  AirSend Platform
                </Link>
                <span className="text-carbon-300">/</span>
                <span className="font-bold text-carbon-900">
                  Pricing &amp; Seat Plans
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80">
                  <LayersFillIcon className="h-3 w-3 shrink-0" />
                  Mix Plans in One Workspace
                </span>
              </div>

              <h1
                data-reveal="up"
                data-delay="85"
                className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
              >
                A seat for each employee,{" "}
                <span className="text-primary-1000">
                  on the exact plan their work needs.
                </span>
              </h1>

              <p
                data-reveal="up"
                data-delay="165"
                className="mt-4 text-base leading-relaxed text-carbon-700"
              >
                Combine{" "}
                <strong className="font-semibold text-carbon-1000">
                  $2, $5, and $15 mailbox seats
                </strong>{" "}
                on a single workspace invoice. Keep ex-employee correspondence at{" "}
                <strong className="font-semibold text-carbon-1000">
                  $0 archive fee
                </strong>{" "}
                and assign non-mailbox admin roles free.
              </p>
            </div>

            {/* Right Billing Interval & Commercial Clarity Control */}
            <div
              data-reveal="right"
              data-delay="140"
              className="airsend-soft-shadow flex flex-col items-start gap-3 rounded-2xl border border-primary-100 bg-white p-4 sm:items-end"
            >
              <div className="inline-flex items-center gap-1 rounded-xl bg-primary-50/80 p-1">
                <button
                  type="button"
                  onClick={() => setYearly(false)}
                  className={`rounded-lg px-4 py-2 text-[13px] font-extrabold transition-all sm:text-sm ${
                    !yearly
                      ? "bg-primary-1000 text-white shadow-xs"
                      : "text-carbon-700 hover:text-carbon-1000"
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setYearly(true)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-extrabold transition-all sm:text-sm ${
                    yearly
                      ? "bg-primary-1000 text-white shadow-xs"
                      : "text-carbon-700 hover:text-carbon-1000"
                  }`}
                >
                  Yearly
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      yearly
                        ? "bg-white/20 text-white"
                        : "bg-white text-primary-1000"
                    }`}
                  >
                    Save 16%
                  </span>
                </button>
              </div>
              <div className="text-[11px] font-medium text-carbon-500">
                Prices in USD · Taxes calculated at checkout · Prorated mid-cycle
                adds
              </div>
            </div>
          </div>

          {/* 4-Tier Detailed Pricing Cards */}
          <div
            data-stagger="85"
            className="mt-12 grid items-stretch gap-5 lg:grid-cols-4"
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
                    {/* Tier Title & Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-extrabold">{tier.name}</h2>
                      {tier.badge && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            isFeatured
                              ? "bg-white text-primary-1000"
                              : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          {isFeatured && (
                            <SparklesFillIcon className="h-3 w-3 shrink-0" />
                          )}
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

                    {/* Price Display */}
                    <div className="mt-5 border-b border-current/12 pb-5">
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
                                isFeatured
                                  ? "text-primary-100"
                                  : "text-carbon-500"
                              }`}
                            >
                              / seat / mo
                            </span>
                          </div>
                          <div
                            className={`mt-1 font-mono text-[11px] font-medium ${
                              isFeatured
                                ? "text-primary-100"
                                : "text-carbon-500"
                            }`}
                          >
                            {yearly
                              ? `Billed $${tier.yearlyPrice}/seat yearly`
                              : `$${tier.monthlyPrice}/mo or $${tier.yearlyPrice}/yr (-16%)`}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-4xl font-extrabold tracking-tight">
                            Custom
                          </div>
                          <div className="mt-1 font-mono text-[11px] font-medium text-carbon-500">
                            Annual or multi-year agreement
                          </div>
                        </>
                      )}
                    </div>

                    {/* Structured Quota Spec Pills */}
                    <div
                      className={`mt-4 space-y-1.5 rounded-2xl p-3 text-[11px] font-semibold ${
                        isFeatured
                          ? "border border-white/15 bg-white/10 text-white"
                          : "border border-carbon-100 bg-carbon-50/55 text-carbon-700"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={isFeatured ? "text-primary-100" : "text-carbon-500"}>
                          Storage:
                        </span>
                        <span className="font-mono font-bold">
                          {tier.storage.replace(" storage", "")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={isFeatured ? "text-primary-100" : "text-carbon-500"}>
                          Pool:
                        </span>
                        <span className="font-mono font-bold">
                          {tier.monthlyRecipients}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={isFeatured ? "text-primary-100" : "text-carbon-500"}>
                          Groups:
                        </span>
                        <span className="font-bold">
                          {tier.groupAddresses
                            .replace(" team addresses", "")
                            .replace(" included", "")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={isFeatured ? "text-primary-100" : "text-carbon-500"}>
                          AI Limit:
                        </span>
                        <span className="font-mono font-bold">
                          {tier.aiAllowance.replace("AI assistant ", "")}
                        </span>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    <ul className="mt-4 space-y-2 text-[13px]">
                      {tier.highlights.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircleFillIcon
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

                  {tier.ctaHref.startsWith("/") ? (
                    <Link
                      href={tier.ctaHref}
                      className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-carbon-1000 px-4 py-3 text-[13px] font-extrabold text-white transition-all hover:bg-carbon-900 sm:text-sm"
                    >
                      {tier.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  ) : (
                    <a
                      href={tier.ctaHref}
                      className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-[13px] font-extrabold transition-all sm:text-sm ${
                        isFeatured
                          ? "bg-white text-primary-1000 shadow-md hover:bg-primary-50"
                          : "bg-primary-1000 text-white hover:bg-primary-900"
                      }`}
                    >
                      {tier.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Trust Micro-Strip under Tier Cards */}
          <div
            data-reveal="up"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[13px] font-semibold text-carbon-600"
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheckFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
              Zero ad profiling or personal data resale on every tier
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UsersFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
              Free non-mailbox admin roles (Billing, Support Engineer)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
              $0 archive fee for unassigned ex-employee mailboxes
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 2: Interactive Mixed-Plan Workspace Budget & Invoice Simulator */}
      <section
        id="calculator"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <Calculator className="h-3.5 w-3.5 shrink-0" />
              Mixed-Seat Workspace Calculator
            </span>
            <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Simulate your exact{" "}
              <span className="text-primary-1000">per-employee bill.</span>
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-carbon-700">
              Pick a real team preset or adjust each seat tier below to see your
              itemized workspace subtotal, unlocked shared pools, and savings
              against uniform-tier suites.
            </p>
          </div>

          {/* 4 Team Archetype Presets */}
          <div data-reveal="right" className="flex flex-wrap gap-2">
            {TEAM_PRESETS.map((preset) => {
              const isCurrent =
                starterSeats === preset.starter &&
                growthSeats === preset.growth &&
                businessSeats === preset.business;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setStarterSeats(preset.starter);
                    setGrowthSeats(preset.growth);
                    setBusinessSeats(preset.business);
                    setFreeAdminRoles(preset.freeAdmins);
                    setPreservedArchives(preset.archivedMailboxes);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-[13px] font-bold transition-all ${
                    isCurrent
                      ? "border-primary-1000 bg-primary-1000 text-white shadow-xs"
                      : "border-primary-200 bg-primary-50/70 text-primary-1000 hover:bg-primary-100"
                  }`}
                >
                  <span>{preset.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isCurrent
                        ? "bg-white/20 text-white"
                        : "bg-white text-primary-1000"
                    }`}
                  >
                    {preset.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Paid Seat Controls + $0 Decoupled Roles & Archives */}
          <div
            data-reveal="left"
            className="flex flex-col justify-between space-y-4 lg:col-span-7"
          >
            <div className="space-y-3.5">
              {[
                {
                  id: "starter",
                  title: "Starter Mailbox Seats",
                  priceTag: yearly ? "$1.67/mo ($20/yr)" : "$2 / seat / mo",
                  desc: "5 GB storage · Everyday correspondence · Webmail, Desktop & IMAP",
                  count: starterSeats,
                  setCount: setStarterSeats,
                  maxSlider: 40,
                },
                {
                  id: "growth",
                  title: "Growth Mailbox Seats",
                  priceTag: yearly ? "$4.17/mo ($50/yr)" : "$5 / seat / mo",
                  desc: "15 GB storage · Group Mail (orders@, sales@) · Branded Webmail · AI 20/min",
                  count: growthSeats,
                  setCount: setGrowthSeats,
                  maxSlider: 40,
                  popular: true,
                },
                {
                  id: "business",
                  title: "Business Mailbox Seats",
                  priceTag: yearly ? "$12.50/mo ($150/yr)" : "$15 / seat / mo",
                  desc: "50 GB storage · Large print/CAD attachments · API, Webhooks & Dedicated IP",
                  count: businessSeats,
                  setCount: setBusinessSeats,
                  maxSlider: 25,
                },
              ].map((row) => (
                <div
                  key={row.id}
                  className={`rounded-3xl border p-5 transition-all ${
                    row.popular
                      ? "border-primary-200 bg-primary-50/45"
                      : "border-carbon-100 bg-white"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-base font-extrabold text-carbon-1000">
                          {row.title}
                        </span>
                        <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                          {row.priceTag}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-carbon-600">{row.desc}</p>
                    </div>

                    {/* Stepper Controls */}
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-carbon-200 bg-white p-1.5 shadow-2xs">
                      <button
                        type="button"
                        onClick={() => row.setCount(Math.max(0, row.count - 1))}
                        aria-label={`Decrease ${row.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-xl bg-carbon-50 text-carbon-800 transition-colors hover:bg-primary-50 hover:text-primary-1000"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-9 text-center font-mono text-lg font-extrabold text-carbon-1000">
                        {row.count}
                      </span>
                      <button
                        type="button"
                        onClick={() => row.setCount(row.count + 1)}
                        aria-label={`Increase ${row.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Smooth Range Slider */}
                  <div className="mt-3.5">
                    <input
                      type="range"
                      min={0}
                      max={row.maxSlider}
                      value={Math.min(row.count, row.maxSlider)}
                      onChange={(e) => row.setCount(Number(e.target.value))}
                      aria-label={`${row.title} slider`}
                      className="h-1.5 w-full cursor-pointer accent-primary-1000"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Decoupled $0 Rows: Free Non-Mailbox Admins & Preserved Ex-Employee Archives */}
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[13px] font-extrabold text-carbon-1000">
                      Non-Mailbox Admin Roles
                    </div>
                    <div className="text-[11px] text-carbon-600">
                      Accountant, Support Engineer ($0)
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-carbon-200 bg-white p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setFreeAdminRoles(Math.max(0, freeAdminRoles - 1))
                      }
                      aria-label="Decrease free admin roles"
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-carbon-50 text-carbon-700 hover:text-primary-1000"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center font-mono text-[13px] font-extrabold">
                      {freeAdminRoles}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFreeAdminRoles(freeAdminRoles + 1)}
                      aria-label="Increase free admin roles"
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary-50 text-primary-1000"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-primary-200 bg-primary-50/40 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[13px] font-extrabold text-carbon-1000">
                      Unassigned Ex-Staff Mailboxes
                    </div>
                    <div className="text-[11px] text-carbon-600">
                      Stored history preserved ($0)
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-carbon-200 bg-white p-1">
                    <button
                      type="button"
                      onClick={() =>
                        setPreservedArchives(Math.max(0, preservedArchives - 1))
                      }
                      aria-label="Decrease preserved ex-staff mailboxes"
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-carbon-50 text-carbon-700 hover:text-primary-1000"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center font-mono text-[13px] font-extrabold">
                      {preservedArchives}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setPreservedArchives(preservedArchives + 1)
                      }
                      aria-label="Increase preserved ex-staff mailboxes"
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary-50 text-primary-1000"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Full-Height Itemized Workspace Quote & Unlocked Pool Summary */}
          <div
            data-reveal="showcase"
            data-delay="110"
            className="flex flex-col lg:col-span-5"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-200 bg-white p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between border-b border-carbon-100 pb-4">
                  <div>
                    <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                      Live Workspace Estimate
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                      {paidSeats} Paid {paidSeats === 1 ? "Seat" : "Seats"} ·{" "}
                      {yearly ? "Annual Cycle (-16%)" : "Monthly Cycle"}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setYearly((prev) => !prev)}
                    className="rounded-xl bg-primary-50 px-3 py-1.5 text-[11px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-100"
                  >
                    {yearly ? "Viewing Yearly" : "Switch to Yearly (-16%)"}
                  </button>
                </div>

                {/* Big Total */}
                <div className="mt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-extrabold tracking-tight text-carbon-1000 sm:text-5xl">
                      ${monthlyEquivalent.toFixed(yearly ? 2 : 0)}
                    </span>
                    <span className="text-sm font-semibold text-carbon-500">
                      / month equivalent
                    </span>
                  </div>
                  <div className="mt-1 text-[13px] font-medium text-carbon-600">
                    {yearly
                      ? `Billed as $${annualInvoiceTotal}/year on one workspace invoice`
                      : `Or $${annualInvoiceTotal}/year if billed annually (save $${Math.max(0, paidSeats > 0 ? starterSeats * 4 + growthSeats * 10 + businessSeats * 30 : 0)}/yr)`}
                  </div>

                  {monthlySavedVsUniform > 0 && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1.5 text-[13px] font-extrabold text-emerald-800">
                      <CheckCircleFillIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      Saves ${monthlySavedVsUniform.toFixed(0)}/mo vs. putting all{" "}
                      {paidSeats} staff on $15 plans
                    </div>
                  )}
                </div>

                {/* Itemized Line Items */}
                <div className="mt-5 space-y-2 border-t border-carbon-100 pt-4 text-[13px]">
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                    Itemized Invoice Breakdown
                  </div>
                  <div className="flex items-center justify-between text-carbon-700">
                    <span>Starter Seats ({starterSeats} × {yearly ? "$1.67" : "$2"})</span>
                    <span className="font-mono font-bold text-carbon-1000">
                      ${(starterSeats * starterUnit).toFixed(yearly ? 2 : 0)}/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-carbon-700">
                    <span>Growth Seats ({growthSeats} × {yearly ? "$4.17" : "$5"})</span>
                    <span className="font-mono font-bold text-carbon-1000">
                      ${(growthSeats * growthUnit).toFixed(yearly ? 2 : 0)}/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-carbon-700">
                    <span>Business Seats ({businessSeats} × {yearly ? "$12.50" : "$15"})</span>
                    <span className="font-mono font-bold text-carbon-1000">
                      ${(businessSeats * businessUnit).toFixed(yearly ? 2 : 0)}/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Non-Mailbox Admin Roles ({freeAdminRoles})</span>
                    <span className="font-mono font-extrabold">$0/mo</span>
                  </div>
                  <div className="flex items-center justify-between text-emerald-700">
                    <span>Unassigned Ex-Staff Archives ({preservedArchives})</span>
                    <span className="font-mono font-extrabold">$0/mo</span>
                  </div>
                </div>

                {/* Unlocked Workspace Pool Summary */}
                <div className="mt-5 space-y-1.5 rounded-2xl border border-primary-100 bg-primary-50/55 p-4 text-[13px]">
                  <div className="text-[10px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    Workspace Capacity Unlocked
                  </div>
                  <div className="flex items-center justify-between text-carbon-700">
                    <span>Combined Mailbox Storage:</span>
                    <strong className="font-mono text-carbon-1000">
                      {totalStorageGb} GB
                    </strong>
                  </div>
                  <div className="flex items-center justify-between text-carbon-700">
                    <span>Shared Recipient Pool:</span>
                    <strong className="font-mono text-carbon-1000">
                      {sharedRecipientPool}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-carbon-700">
                    <span>Team Group Mail:</span>
                    <strong className="text-right text-carbon-1000">
                      {groupAddressesUnlocked}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.45)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  Create Workspace With This Mix
                  <ArrowRight className="h-4 w-4" />
                </a>
                <div className="text-center text-[11px] font-medium text-carbon-500">
                  Adjust seat quantities anytime in{" "}
                  <strong className="text-carbon-700">Billing &amp; Plan</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
