"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  RefreshCw,
  SlidersHorizontal,
  ReceiptText,
  KeyRound,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  DashboardFillIcon,
  UsersFillIcon,
  GlobeFillIcon,
  ShieldCheckFillIcon,
  MailFillIcon,
  LayersFillIcon,
  ActivityFillIcon,
  LockFillIcon,
  CheckCircleFillIcon,
} from "@/components/icons/FillIcons";

type HeroPlanKey = "starter" | "growth" | "business";

const HERO_PLAN_BADGES: Record<
  HeroPlanKey,
  { label: string; quotaGb: number; usedGb: number; pill: string; bar: string }
> = {
  business: {
    label: "Business · 50 GB ($15)",
    quotaGb: 50,
    usedGb: 31.4,
    pill: "bg-primary-1000 text-white",
    bar: "bg-primary-1000",
  },
  growth: {
    label: "Growth · 15 GB ($5)",
    quotaGb: 15,
    usedGb: 7.2,
    pill: "bg-indigo-100 text-indigo-700",
    bar: "bg-indigo-600",
  },
  starter: {
    label: "Starter · 5 GB ($2)",
    quotaGb: 5,
    usedGb: 1.6,
    pill: "bg-emerald-100 text-emerald-800",
    bar: "bg-emerald-600",
  },
};

const HERO_DELIVERY_DAYS = [
  { day: "Mon", pct: 68, count: "174" },
  { day: "Tue", pct: 80, count: "212" },
  { day: "Wed", pct: 74, count: "189" },
  { day: "Thu", pct: 96, count: "248" },
  { day: "Fri", pct: 88, count: "231" },
  { day: "Sat", pct: 54, count: "110" },
  { day: "Sun", pct: 46, count: "84" },
];

type ManagementModuleId =
  | "users"
  | "domains"
  | "roles"
  | "groups"
  | "billing"
  | "settings";

interface ManagementModuleMeta {
  id: ManagementModuleId;
  label: string;
  subLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
}

const MANAGEMENT_MODULES: ManagementModuleMeta[] = [
  {
    id: "users",
    label: "Users & Mailboxes",
    subLabel: "Employees, plans & storage",
    icon: UsersFillIcon,
    badge: "24 Active Mailboxes",
  },
  {
    id: "domains",
    label: "Domains & DNS",
    subLabel: "Verification & authentication",
    icon: GlobeFillIcon,
    badge: "3 Domains Verified",
  },
  {
    id: "roles",
    label: "Team & Roles",
    subLabel: "Scoped admin permissions",
    icon: ShieldCheckFillIcon,
    badge: "4 Scoped Roles",
  },
  {
    id: "groups",
    label: "Group Mail",
    subLabel: "Shared addresses & repliers",
    icon: MailFillIcon,
    badge: "6 Shared Addresses",
  },
  {
    id: "billing",
    label: "Billing & Plans",
    subLabel: "Seat pools & PDF invoices",
    icon: LayersFillIcon,
    badge: "1 Unified Invoice",
  },
  {
    id: "settings",
    label: "Organization Settings",
    subLabel: "MFA policy & branding",
    icon: SlidersHorizontal,
    badge: "TOTP MFA Enforced",
  },
];

export function WorkspaceHeroAndManagement() {
  const [heroSeatPlans, setHeroSeatPlans] = useState<
    Record<string, HeroPlanKey>
  >({
    elena: "business",
    maya: "growth",
    theo: "starter",
  });

  const [activeModule, setActiveModule] = useState<ManagementModuleId>("users");
  const [mfaRequired, setMfaRequired] = useState<boolean>(true);
  const [remoteImagesBlocked, setRemoteImagesBlocked] = useState<boolean>(true);

  const cycleHeroPlan = (key: string) => {
    const order: HeroPlanKey[] = ["starter", "growth", "business"];
    setHeroSeatPlans((prev) => {
      const curr = prev[key] ?? "growth";
      const next = order[(order.indexOf(curr) + 1) % order.length];
      return { ...prev, [key]: next };
    });
  };

  const currentModuleMeta =
    MANAGEMENT_MODULES.find((m) => m.id === activeModule) ??
    MANAGEMENT_MODULES[0];

  return (
    <>
      {/* =====================================================================
          SECTION 01 — HERO: Centered Enterprise Command Center + Dashboard Stage
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(64%_54%_at_50%_0%,rgba(0,97,255,0.11)_0%,rgba(109,90,255,0.06)_48%,rgba(255,255,255,0)_100%)] pt-10 pb-16 lg:pt-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="airsend-glow-drift pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-primary-200/35 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Centered Enterprise Control-Plane Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/95 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <DashboardFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
              AirSend Workspace Admin
            </span>

            <h1
              data-reveal="up"
              data-delay="70"
              className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
            >
              Your entire business email operation.{" "}
              <span className="text-primary-1000">Under control.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="130"
              className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Manage domains, employees, mailboxes, permissions, and email
              delivery from one centralized workspace.
            </p>

            <div
              data-reveal="up"
              data-delay="180"
              className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href={BRAND.portals.workspaceRegister}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
              >
                Create Your Workspace
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/features"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-3.5 text-sm font-extrabold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
              >
                Explore Features
              </Link>
            </div>
          </div>

          {/* Primary Visual: Wide Enterprise Workspace Admin Dashboard + 2 Floating Summary Cards */}
          <div
            data-reveal="showcase"
            data-delay="210"
            className="relative mx-auto mt-10 max-w-6xl pt-6 pb-6"
          >
            {/* Floating Summary Card 1 — Top Right (Non-overlapping outer edge) */}
            <div className="airsend-float-card absolute top-0 right-6 z-20 hidden items-center gap-2.5 rounded-2xl border border-primary-100 bg-white px-3.5 py-2 shadow-[0_16px_36px_-10px_rgba(0,97,255,0.22)] lg:inline-flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <ShieldCheckFillIcon className="h-4 w-4" />
              </span>
              <div className="text-left">
                <div className="text-[11px] font-extrabold text-carbon-1000">
                  3 Domains Authenticated
                </div>
                <div className="font-mono text-[10px] text-emerald-700">
                  SPF · 2048-bit DKIM · DMARC
                </div>
              </div>
            </div>

            {/* Floating Summary Card 2 — Bottom Left (Non-overlapping outer edge) */}
            <div className="airsend-float-card-delayed absolute bottom-0 left-6 z-20 hidden items-center gap-2.5 rounded-2xl border border-primary-100 bg-white px-3.5 py-2 shadow-[0_16px_36px_-10px_rgba(16,16,16,0.16)] lg:inline-flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                <LayersFillIcon className="h-4 w-4" />
              </span>
              <div className="text-left">
                <div className="text-[11px] font-extrabold text-carbon-1000">
                  Mixed Seat Pool Active
                </div>
                <div className="font-mono text-[10px] text-carbon-600">
                  $2 Starter · $5 Growth · $15 Business
                </div>
              </div>
            </div>

            {/* Main Enterprise Dashboard Frame */}
            <div className="airsend-window-shadow overflow-hidden rounded-[28px] border border-primary-100 bg-white">
              {/* Top Console Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <img
                    src="/brand/Logo_Dark.svg"
                    alt="AirSend"
                    className="ml-1.5 h-4 w-auto"
                  />
                  <span className="hidden rounded-lg border border-primary-100 bg-white px-2.5 py-0.5 font-mono text-[11px] font-bold text-carbon-700 sm:inline-block">
                    workspace.airsend.org · Kestrel Supply Ltd
                  </span>
                </div>

                <div className="flex items-center gap-2 lg:pr-68">
                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                    Owner: Marcus Cole
                  </span>
                </div>
              </div>

              {/* Dashboard Body */}
              <div className="bg-[linear-gradient(180deg,#FAFBFD_0%,#FFFFFF_100%)] p-5 sm:p-6">
                {/* 4 Organization Overview KPI Tiles */}
                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-carbon-600">
                        Active Domains
                      </span>
                      <GlobeFillIcon className="h-4 w-4 text-primary-1000" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-carbon-1000">
                        3
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        All Verified
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-carbon-500">
                      kestrelsupply.com + 2 brands
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-carbon-600">
                        Mailboxes &amp; Seats
                      </span>
                      <UsersFillIcon className="h-4 w-4 text-primary-1000" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-carbon-1000">
                        24
                      </span>
                      <span className="rounded-full bg-primary-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                        3 Plan Tiers
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-carbon-500">
                      22 assigned · 2 archived ($0/mo)
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-carbon-600">
                        Storage Utilization
                      </span>
                      <LayersFillIcon className="h-4 w-4 text-indigo-600" />
                    </div>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="font-mono text-2xl font-extrabold text-carbon-1000">
                        184 GB
                      </span>
                      <span className="font-mono text-[11px] font-bold text-carbon-500">
                        of 410 GB
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-carbon-100">
                      <div className="airsend-meter-fill h-full w-[45%] rounded-full bg-primary-1000" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-carbon-600">
                        Email Delivery (7d)
                      </span>
                      <ActivityFillIcon className="h-4 w-4 text-emerald-600" />
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-carbon-1000">
                        98.9%
                      </span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        SMTP 250
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-carbon-500">
                      1,248 delivered · 12 bounced
                    </div>
                  </div>
                </div>

                {/* Lower 2-Panel Split: Employee Mailbox Allocations + Domain & Delivery Overview */}
                <div className="mt-4 grid gap-4 lg:grid-cols-12">
                  {/* Left 7 Cols: Employee Mailbox Allocations (Interactive Plan Cycling) */}
                  <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-extrabold text-carbon-1000">
                          Employee Mailbox Allocations
                        </div>
                        <div className="text-[11px] text-carbon-500">
                          Click any plan pill to preview instant per-employee
                          seat resizing
                        </div>
                      </div>
                      <span className="rounded-lg bg-primary-50 px-2.5 py-1 font-mono text-[10px] font-extrabold text-primary-1000">
                        Packages by Employee
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      {[
                        {
                          key: "elena",
                          initials: "ER",
                          avatarTone: "bg-primary-1000",
                          name: "Elena Rostova",
                          email: "elena@kestrelsupply.com",
                          dept: "Design & Packaging",
                        },
                        {
                          key: "maya",
                          initials: "ML",
                          avatarTone: "bg-indigo-600",
                          name: "Maya Lin",
                          email: "maya@kestrelsupply.com",
                          dept: "Office Manager · orders@",
                        },
                        {
                          key: "theo",
                          initials: "TP",
                          avatarTone: "bg-emerald-600",
                          name: "Theo Patel",
                          email: "theo@kestrelsupply.com",
                          dept: "Order Desk · sales@",
                        },
                      ].map((emp) => {
                        const pKey = heroSeatPlans[emp.key] ?? "growth";
                        const plan = HERO_PLAN_BADGES[pKey];
                        const pct = Math.min(
                          94,
                          Math.round((plan.usedGb / plan.quotaGb) * 100)
                        );
                        return (
                          <div
                            key={emp.key}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white ${emp.avatarTone}`}
                              >
                                {emp.initials}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-[13px] font-extrabold text-carbon-1000">
                                    {emp.name}
                                  </span>
                                  <span className="hidden text-[11px] text-carbon-500 sm:inline">
                                    · {emp.dept}
                                  </span>
                                </div>
                                <div className="truncate font-mono text-[11px] text-carbon-500">
                                  {emp.email}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              <div className="hidden w-24 sm:block">
                                <div className="flex justify-between font-mono text-[10px] text-carbon-500">
                                  <span>{plan.usedGb} GB</span>
                                  <span>{plan.quotaGb} GB</span>
                                </div>
                                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-carbon-100">
                                  <div
                                    style={{ width: `${pct}%` }}
                                    className={`h-full rounded-full transition-all duration-300 ${plan.bar}`}
                                  />
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => cycleHeroPlan(emp.key)}
                                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[10px] font-extrabold transition-transform active:scale-95 ${plan.pill}`}
                              >
                                <span>{plan.label}</span>
                                <RefreshCw className="h-2.5 w-2.5 opacity-80" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right 5 Cols: Connected Domains + 7-Day Email Delivery Overview */}
                  <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
                    <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-extrabold text-carbon-1000">
                          Connected Organization Domains
                        </span>
                        <span className="font-mono text-[10px] font-extrabold text-emerald-700">
                          DNS Healthy
                        </span>
                      </div>
                      <div className="mt-2.5 space-y-1.5 text-[13px]">
                        {[
                          { d: "kestrelsupply.com", seats: "16 seats" },
                          { d: "kestrelpackaging.co.uk", seats: "6 seats" },
                          { d: "kestrelwholesale.com", seats: "2 seats" },
                        ].map((dom) => (
                          <div
                            key={dom.d}
                            className="flex items-center justify-between rounded-xl bg-[#F8FAFF] px-3 py-1.5"
                          >
                            <span className="font-mono text-[11px] font-bold text-carbon-900">
                              {dom.d}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] font-extrabold text-emerald-700">
                              <Check className="h-3 w-3" />
                              {dom.seats}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-extrabold text-carbon-1000">
                            Outbound Delivery Pulse
                          </div>
                          <div className="font-mono text-[10px] text-carbon-500">
                            Avg 10.8s remote MX acceptance
                          </div>
                        </div>
                        <Link
                          href="#delivery"
                          className="text-[11px] font-extrabold text-primary-1000 hover:underline"
                        >
                          Trace Logs →
                        </Link>
                      </div>

                      <div className="mt-3 flex h-14 items-end gap-2">
                        {HERO_DELIVERY_DAYS.map((b) => (
                          <div
                            key={b.day}
                            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                          >
                            <div
                              style={{ height: `${b.pct}%` }}
                              className="w-full rounded-t-md bg-[linear-gradient(180deg,#0061FF_0%,#7AAEFF_100%)]"
                            />
                            <span className="font-mono text-[9px] font-bold text-carbon-500">
                              {b.day}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — WORKSPACE MANAGEMENT: 6-Module Connected Admin Console
         ===================================================================== */}
      <section className="border-b border-primary-100/80 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              Centralized Organization Control
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Everything your organization{" "}
              <span className="text-primary-1000">needs to manage.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Manage people, domains, permissions, and subscriptions from one
              connected workspace.
            </p>
          </div>

          {/* Interactive 6-Module Workspace Administration Workbench */}
          <div
            data-reveal="showcase"
            data-delay="170"
            className="airsend-window-shadow mx-auto mt-10 max-w-6xl overflow-hidden rounded-[28px] border border-primary-100 bg-white"
          >
            {/* Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-carbon-700">
                  <LockFillIcon className="h-3 w-3 text-emerald-600" />
                  workspace.airsend.org / {currentModuleMeta.id}
                </span>
              </div>
              <span className="rounded-full bg-primary-50 px-3 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                {currentModuleMeta.badge}
              </span>
            </div>

            <div className="grid grid-cols-12">
              {/* Left Navigation Sidebar (6 Core Administration Modules) */}
              <div className="col-span-12 border-b border-carbon-100 bg-[#FAFBFD] p-4 md:col-span-4 md:border-r md:border-b-0 lg:col-span-4">
                <div className="px-2 text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                  Workspace Administration
                </div>
                <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2 md:grid-cols-1">
                  {MANAGEMENT_MODULES.map((mod) => {
                    const Icon = mod.icon;
                    const active = mod.id === activeModule;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveModule(mod.id)}
                        className={`flex items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all ${
                          active
                            ? "border-primary-1000 bg-primary-1000 text-white shadow-[0_10px_22px_-8px_rgba(0,97,255,0.48)]"
                            : "border-[#E7E7E7] bg-white text-carbon-900 hover:border-primary-300"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13px] font-extrabold">
                            {mod.label}
                          </div>
                          <div
                            className={`truncate text-[11px] ${
                              active ? "text-primary-100" : "text-carbon-500"
                            }`}
                          >
                            {mod.subLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Central Management Interface — Strictly Top-Aligned (justify-start) */}
              <div
                key={activeModule}
                className="airsend-panel-enter col-span-12 flex flex-col justify-start bg-white p-5 sm:p-6 md:col-span-8 lg:col-span-8"
              >
                {activeModule === "users" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Users &amp; Mailboxes
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Employee Mailboxes, Quotas &amp; Seat Assignments
                        </h3>
                      </div>
                      <span className="rounded-xl bg-primary-1000 px-3 py-1.5 text-[11px] font-extrabold text-white">
                        + Create Mailbox
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                        <div className="text-[11px] font-bold text-carbon-500">
                          Assigned Paid Seats
                        </div>
                        <div className="mt-1 font-mono text-xl font-extrabold text-carbon-1000">
                          22 / 24
                        </div>
                        <div className="text-[11px] font-semibold text-primary-1000">
                          2 spare in seat pool
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                        <div className="text-[11px] font-bold text-carbon-500">
                          Archived Mailboxes
                        </div>
                        <div className="mt-1 font-mono text-xl font-extrabold text-carbon-1000">
                          2 ($0/mo)
                        </div>
                        <div className="text-[11px] font-semibold text-emerald-700">
                          History preserved safely
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                        <div className="text-[11px] font-bold text-carbon-500">
                          Authenticator MFA
                        </div>
                        <div className="mt-1 font-mono text-xl font-extrabold text-carbon-1000">
                          100%
                        </div>
                        <div className="text-[11px] font-semibold text-emerald-700">
                          Enforced workspace-wide
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          name: "Elena Rostova",
                          addr: "elena@kestrelsupply.com",
                          plan: "Business · 50 GB",
                          quota: "31.4 / 50 GB · Large Attachments",
                          badgeTone: "bg-primary-1000 text-white",
                        },
                        {
                          name: "Maya Lin",
                          addr: "maya@kestrelsupply.com",
                          plan: "Growth · 15 GB",
                          quota: "7.2 / 15 GB · Office Manager",
                          badgeTone: "bg-indigo-100 text-indigo-700",
                        },
                        {
                          name: "Theo Patel",
                          addr: "theo@kestrelsupply.com",
                          plan: "Starter · 5 GB",
                          quota: "1.6 / 5 GB · Everyday Mail",
                          badgeTone: "bg-emerald-100 text-emerald-800",
                        },
                        {
                          name: "Samira Khan (Former Staff)",
                          addr: "samira@kestrelsupply.com",
                          plan: "Unassigned · $0",
                          quota: "Sign-in closed · Stored threads retained",
                          badgeTone: "bg-carbon-100 text-carbon-700",
                        },
                      ].map((row) => (
                        <div
                          key={row.addr}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]"
                        >
                          <div>
                            <div className="font-extrabold text-carbon-1000">
                              {row.name}{" "}
                              <span className="font-mono text-[11px] font-normal text-carbon-500">
                                ({row.addr})
                              </span>
                            </div>
                            <div className="text-[11px] text-carbon-500">
                              {row.quota}
                            </div>
                          </div>
                          <span
                            className={`rounded-xl px-3 py-1 font-mono text-[11px] font-extrabold ${row.badgeTone}`}
                          >
                            {row.plan}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule === "domains" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Domains &amp; DNS
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Domain Verification &amp; Email Authentication
                        </h3>
                      </div>
                      <span className="rounded-xl bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                        Guided DNS Checker Active
                      </span>
                    </div>

                    <div className="rounded-2xl border border-primary-200 bg-primary-50/40 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-sm font-extrabold text-carbon-1000">
                            kestrelsupply.com
                          </div>
                          <div className="text-[11px] text-carbon-600">
                            Primary Organization Domain · Branded Sign-In:{" "}
                            <span className="font-mono font-bold text-primary-1000">
                              webmail.kestrelsupply.com
                            </span>
                          </div>
                        </div>
                        <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                          Verified
                        </span>
                      </div>

                      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] font-extrabold sm:grid-cols-4">
                        {[
                          "✓ MX Priority 10",
                          "✓ SPF Aligned",
                          "✓ DKIM 2048-bit",
                          "✓ DMARC Active",
                        ].map((rec) => (
                          <div
                            key={rec}
                            className="rounded-xl border border-emerald-200 bg-white px-2.5 py-2 text-center text-emerald-800"
                          >
                            {rec}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          dom: "kestrelpackaging.co.uk",
                          desc: "UK Packaging Division · 6 mailboxes · SPF, DKIM & DMARC aligned",
                          state: "Verified",
                          tone: "bg-emerald-50 text-emerald-700",
                        },
                        {
                          dom: "kestrelwholesale.com",
                          desc: "B2B Trade Portal · 2 mailboxes + orders@ shared address",
                          state: "Verified",
                          tone: "bg-emerald-50 text-emerald-700",
                        },
                      ].map((d) => (
                        <div
                          key={d.dom}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]"
                        >
                          <div>
                            <div className="font-mono font-extrabold text-carbon-1000">
                              {d.dom}
                            </div>
                            <div className="text-[11px] text-carbon-500">
                              {d.desc}
                            </div>
                          </div>
                          <span
                            className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-extrabold ${d.tone}`}
                          >
                            {d.state}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule === "roles" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Team &amp; Roles
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Role-Scoped Administrative Permissions
                        </h3>
                      </div>
                      <span className="rounded-xl bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                        $0 Non-Mailbox Admin Roles Supported
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          role: "Workspace Owner",
                          person: "Marcus Cole",
                          scope:
                            "Domains, users, billing, audit chain & Mailbox Access grant approvals",
                          seatNote: "Full Governance",
                          tone: "bg-primary-1000 text-white",
                        },
                        {
                          role: "Office Manager",
                          person: "Maya Lin",
                          scope:
                            "User onboarding, seat assignments & Group Mail rosters (no silent inbox reading)",
                          seatNote: "Scoped Operations",
                          tone: "bg-indigo-100 text-indigo-700",
                        },
                        {
                          role: "Support Engineer",
                          person: "Dev Malik",
                          scope:
                            "Delivery timelines, SMTP bounce diagnostics, DNS checks & webhooks only",
                          seatNote: "$0 Admin-Only Login",
                          tone: "bg-emerald-100 text-emerald-800",
                        },
                        {
                          role: "Finance & Billing",
                          person: "Priya Nair",
                          scope:
                            "Seat quantities, proration quotes, renewal cycle & PDF tax invoices only",
                          seatNote: "$0 Admin-Only Login",
                          tone: "bg-emerald-100 text-emerald-800",
                        },
                      ].map((r) => (
                        <div
                          key={r.role}
                          className="rounded-2xl border border-[#E7E7E7] bg-white p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-sm font-extrabold text-carbon-1000">
                                {r.role}
                              </span>
                              <span className="ml-2 text-[11px] font-semibold text-carbon-500">
                                · {r.person}
                              </span>
                            </div>
                            <span
                              className={`rounded-lg px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${r.tone}`}
                            >
                              {r.seatNote}
                            </span>
                          </div>
                          <div className="mt-1 text-[13px] text-carbon-600">
                            {r.scope}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule === "groups" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Group Mail Administration
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Shared Business Addresses Without Shared Passwords
                        </h3>
                      </div>
                      <span className="rounded-xl bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                        Growth · Business · Enterprise
                      </span>
                    </div>

                    <div className="space-y-3">
                      {[
                        {
                          addr: "orders@kestrelsupply.com",
                          members: "Maya Lin, Theo Patel, Hannah Brooks",
                          perm: "3 Receive · 2 Authorised to Reply As orders@",
                        },
                        {
                          addr: "sales@kestrelsupply.com",
                          members: "Elena Rostova, Maya Lin, Theo Patel, Marcus Cole",
                          perm: "4 Receive · 3 Authorised to Reply As sales@",
                        },
                        {
                          addr: "support@kestrelsupply.com",
                          members: "Theo Patel, Hannah Brooks, Dev Malik",
                          perm: "3 Receive · 2 Authorised to Reply As support@",
                        },
                      ].map((g) => (
                        <div
                          key={g.addr}
                          className="rounded-2xl border border-[#E7E7E7] bg-white p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-sm font-extrabold text-primary-1000">
                              {g.addr}
                            </span>
                            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-extrabold text-emerald-700">
                              {g.perm}
                            </span>
                          </div>
                          <div className="mt-1.5 text-[13px] text-carbon-600">
                            Assigned team: {g.members}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule === "billing" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Billing &amp; Plans
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Mixed-Seat Subscription Pool &amp; Invoices
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                        <ReceiptText className="h-3.5 w-3.5" />
                        Annual Billing · Save 16%
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                        <div className="text-[11px] font-bold text-carbon-500">
                          Starter Seats (5 GB)
                        </div>
                        <div className="mt-1 font-mono text-lg font-extrabold text-carbon-1000">
                          8 × $2/mo
                        </div>
                        <div className="text-[11px] text-carbon-500">
                          8 assigned · 0 spare
                        </div>
                      </div>
                      <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-3.5">
                        <div className="text-[11px] font-bold text-primary-1000">
                          Growth Seats (15 GB)
                        </div>
                        <div className="mt-1 font-mono text-lg font-extrabold text-carbon-1000">
                          12 × $5/mo
                        </div>
                        <div className="text-[11px] text-carbon-600">
                          10 assigned · 2 spare
                        </div>
                      </div>
                      <div className="rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                        <div className="text-[11px] font-bold text-carbon-500">
                          Business Seats (50 GB)
                        </div>
                        <div className="mt-1 font-mono text-lg font-extrabold text-carbon-1000">
                          4 × $15/mo
                        </div>
                        <div className="text-[11px] text-carbon-500">
                          4 assigned · API &amp; Large Files
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          inv: "Invoice #INV-2026-12",
                          detail: "24 Mixed Workspace Seats · Unified Statement",
                          amount: "$136.00 · Paid (PDF)",
                        },
                        {
                          inv: "Mid-Cycle Seat Proration",
                          detail:
                            "Adding seats mid-term charges only the remaining days of the cycle",
                          amount: "Automatic Proration",
                        },
                      ].map((item) => (
                        <div
                          key={item.inv}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]"
                        >
                          <div>
                            <div className="font-extrabold text-carbon-1000">
                              {item.inv}
                            </div>
                            <div className="text-[11px] text-carbon-500">
                              {item.detail}
                            </div>
                          </div>
                          <span className="rounded-lg bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                            {item.amount}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeModule === "settings" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3.5">
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                          Organization Settings
                        </div>
                        <h3 className="text-lg font-extrabold text-carbon-1000">
                          Security Baselines, Sessions &amp; Branded Portal
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
                        <CheckCircleFillIcon className="h-3.5 w-3.5" />
                        Policies Synced
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-4">
                        <div>
                          <div className="text-sm font-extrabold text-carbon-1000">
                            Require Authenticator MFA for All Employees
                          </div>
                          <div className="text-[13px] text-carbon-600">
                            Enforces TOTP verification before Webmail or
                            Workspace access
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setMfaRequired((v) => !v)}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-extrabold transition-colors ${
                            mfaRequired
                              ? "bg-primary-1000 text-white"
                              : "bg-carbon-100 text-carbon-600"
                          }`}
                        >
                          {mfaRequired ? "Enforced" : "Optional"}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-4">
                        <div>
                          <div className="text-sm font-extrabold text-carbon-1000">
                            Default Remote Image &amp; Attachment Shield
                          </div>
                          <div className="text-[13px] text-carbon-600">
                            Blocks tracking pixels by default and gates
                            downloads on clean scan verdicts
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setRemoteImagesBlocked((v) => !v)}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-extrabold transition-colors ${
                            remoteImagesBlocked
                              ? "bg-emerald-600 text-white"
                              : "bg-carbon-100 text-carbon-600"
                          }`}
                        >
                          {remoteImagesBlocked ? "Protected" : "Standard"}
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4 text-[13px]">
                        <div className="flex items-center gap-2.5">
                          <KeyRound className="h-4 w-4 text-primary-1000" />
                          <div>
                            <div className="font-extrabold text-carbon-1000">
                              Scoped IMAP/SMTP App Passwords &amp; Device
                              Revocation
                            </div>
                            <div className="text-[11px] text-carbon-500">
                              Revoke lost laptops or mobile tokens individually
                              without resetting primary MFA
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                          Active
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
