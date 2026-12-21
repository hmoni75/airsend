"use client";

import React, { useState } from "react";
import { UserPlus, ArrowUpRight, SlidersHorizontal, UserMinus } from "lucide-react";
import {
  MailFillIcon,
  LayersFillIcon,
  ShieldCheckFillIcon,
  DashboardFillIcon,
  CheckCircleFillIcon,
} from "@/components/icons/FillIcons";

type ScenarioKey = "joins" | "role" | "plan" | "leaves";

interface ArchitectureScenario {
  id: ScenarioKey;
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  employee: {
    initials: string;
    avatarBg: string;
    name: string;
    title: string;
    eventBadge: string;
  };
  mailbox: {
    stateTag: string;
    changed: boolean;
    value: string;
    detail: string;
  };
  paidSeat: {
    stateTag: string;
    changed: boolean;
    value: string;
    detail: string;
  };
  adminRole: {
    stateTag: string;
    changed: boolean;
    value: string;
    detail: string;
  };
  takeaway: string;
}

const ARCHITECTURE_SCENARIOS: ArchitectureScenario[] = [
  {
    id: "joins",
    tabLabel: "New employee joins",
    icon: UserPlus,
    employee: {
      initials: "TP",
      avatarBg: "bg-emerald-600",
      name: "Theo Patel",
      title: "Customer Order Coordinator",
      eventBadge: "Onboarding · 60 Seconds",
    },
    mailbox: {
      stateTag: "Created",
      changed: true,
      value: "theo@kestrelsupply.com",
      detail: "Personal login + Authenticator MFA ready",
    },
    paidSeat: {
      stateTag: "Assigned",
      changed: true,
      value: "Growth · 15 GB ($5/mo)",
      detail: "Pulled from existing workspace seat pool",
    },
    adminRole: {
      stateTag: "Standard",
      changed: false,
      value: "Employee + orders@ Replier",
      detail: "Replies as orders@ with zero console access",
    },
    takeaway:
      "Email identity, storage plan, and shared inbox cover are provisioned independently in one step.",
  },
  {
    id: "role",
    tabLabel: "Changes responsibilities",
    icon: SlidersHorizontal,
    employee: {
      initials: "ML",
      avatarBg: "bg-indigo-600",
      name: "Maya Lin",
      title: "Promoted to Office Manager",
      eventBadge: "Role Update · Zero Disruption",
    },
    mailbox: {
      stateTag: "Unchanged",
      changed: false,
      value: "maya@kestrelsupply.com",
      detail: "Existing inbox, contacts & threads untouched",
    },
    paidSeat: {
      stateTag: "Unchanged",
      changed: false,
      value: "Growth · 15 GB ($5/mo)",
      detail: "No forced upgrade to an expensive admin tier",
    },
    adminRole: {
      stateTag: "Updated",
      changed: true,
      value: "Office Manager Scope",
      detail: "Can manage users & Group Mail (no inbox peeking)",
    },
    takeaway:
      "Granting administrative permissions never forces a mailbox migration or higher seat price.",
  },
  {
    id: "plan",
    tabLabel: "Needs different mailbox plan",
    icon: ArrowUpRight,
    employee: {
      initials: "ER",
      avatarBg: "bg-primary-1000",
      name: "Elena Rostova",
      title: "Packaging & Print Lead",
      eventBadge: "1-Seat Upgrade · Large Files",
    },
    mailbox: {
      stateTag: "Unchanged",
      changed: false,
      value: "elena@kestrelsupply.com",
      detail: "Zero downtime or folder export required",
    },
    paidSeat: {
      stateTag: "Resized",
      changed: true,
      value: "Growth ($5) → Business 50 GB ($15)",
      detail: "Higher storage & attachment limits immediately",
    },
    adminRole: {
      stateTag: "Unchanged",
      changed: false,
      value: "Employee + sales@ Replier",
      detail: "Colleagues stay on $2 Starter & $5 Growth plans",
    },
    takeaway:
      "Upgrade only the one colleague who handles large files while every other seat stays on its current plan.",
  },
  {
    id: "leaves",
    tabLabel: "Leaves the organization",
    icon: UserMinus,
    employee: {
      initials: "SK",
      avatarBg: "bg-carbon-700",
      name: "Samira Khan",
      title: "Departed Account Specialist",
      eventBadge: "Offboarding · Seat Reclaimed",
    },
    mailbox: {
      stateTag: "Preserved ($0)",
      changed: true,
      value: "samira@kestrelsupply.com",
      detail: "Sign-in closed; stored history kept at $0/mo",
    },
    paidSeat: {
      stateTag: "Freed to Pool",
      changed: true,
      value: "1 Paid Seat Available",
      detail: "Reassign immediately to your next hire",
    },
    adminRole: {
      stateTag: "Cleared",
      changed: true,
      value: "All Roles & Tokens Revoked",
      detail: "Sessions, app passwords & group rosters cleared",
    },
    takeaway:
      "Preserve historical business correspondence at $0/mo while reusing the paid seat for a new colleague.",
  },
];

export function WorkspaceArchitectureSection() {
  const [selectedId, setSelectedId] = useState<ScenarioKey>("joins");

  const activeScenario =
    ARCHITECTURE_SCENARIOS.find((s) => s.id === selectedId) ??
    ARCHITECTURE_SCENARIOS[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      {/* Centered Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span
          data-reveal="up"
          className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
        >
          Flexible Workspace Architecture
        </span>
        <h2
          data-reveal="up"
          data-delay="80"
          className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
        >
          Mailbox, paid seat, and admin role are{" "}
          <span className="text-primary-1000">three separate decisions.</span>
        </h2>
        <p
          data-reveal="up"
          data-delay="130"
          className="mt-3 text-base leading-relaxed text-carbon-700"
        >
          Manage email identity, subscription assignments, and administrative
          permissions independently.
        </p>
      </div>

      {/* PART 1: Connected 3-Concept Architectural Diagram */}
      <div
        data-reveal="showcase"
        data-delay="160"
        className="mx-auto mt-10 max-w-6xl rounded-[30px] border border-primary-100 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_62%)] p-5 shadow-2xs sm:p-8"
      >
        {/* Top Central Organization Node + Branching SVG Connector Lines */}
        <div className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-primary-200 bg-white px-5 py-2.5 shadow-xs">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-1000 text-white">
              <DashboardFillIcon className="h-4 w-4" />
            </span>
            <div className="text-left">
              <div className="text-[13px] font-extrabold text-carbon-1000">
                AirSend Workspace Member Record
              </div>
              <div className="font-mono text-[10px] font-semibold text-primary-1000">
                3 Decoupled Control Layers
              </div>
            </div>
          </div>

          {/* Desktop 3-Way Branching Diagram Lines */}
          <div className="hidden w-full max-w-3xl lg:block" aria-hidden="true">
            <svg
              viewBox="0 0 720 48"
              fill="none"
              className="h-12 w-full overflow-visible"
            >
              <path
                d="M360 0 V22 M120 22 H600 M120 22 V46 M360 22 V46 M600 22 V46"
                stroke="#80B0FF"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle cx="360" cy="22" r="4" fill="#0061FF" />
              <circle cx="120" cy="46" r="4" fill="#0061FF" />
              <circle cx="360" cy="46" r="4" fill="#0061FF" />
              <circle cx="600" cy="46" r="4" fill="#0061FF" />
            </svg>
          </div>
        </div>

        {/* 3 Independent Architectural Pillar Cards */}
        <div className="mt-4 grid gap-4 lg:mt-0 lg:grid-cols-3">
          {/* Concept 1: Mailbox */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                <MailFillIcon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                01 · Identity Layer
              </span>
            </div>
            <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
              Mailbox
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-carbon-600">
              Represents the employee&apos;s business email identity.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-carbon-100 pt-3 font-mono text-[11px] font-bold">
              <span className="rounded-lg bg-[#F4F8FF] px-2.5 py-1 text-primary-1000">
                name@company.com
              </span>
              <span className="rounded-lg bg-carbon-50 px-2.5 py-1 text-carbon-700">
                Stored Threads
              </span>
            </div>
          </div>

          {/* Concept 2: Paid Seat */}
          <div className="rounded-2xl border border-primary-200 bg-white p-5 shadow-[0_12px_30px_-12px_rgba(0,97,255,0.18)]">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000 text-white">
                <LayersFillIcon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-primary-1000 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                02 · Subscription Layer
              </span>
            </div>
            <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
              Paid Seat
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-carbon-600">
              Represents the assigned subscription and mailbox allowance.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-carbon-100 pt-3 font-mono text-[11px] font-bold">
              <span className="rounded-lg bg-emerald-50 px-2 py-1 text-emerald-800">
                5 GB ($2)
              </span>
              <span className="rounded-lg bg-indigo-50 px-2 py-1 text-indigo-700">
                15 GB ($5)
              </span>
              <span className="rounded-lg bg-primary-50 px-2 py-1 text-primary-1000">
                50 GB ($15)
              </span>
            </div>
          </div>

          {/* Concept 3: Admin Role */}
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <ShieldCheckFillIcon className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-indigo-700">
                03 · Permission Layer
              </span>
            </div>
            <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
              Admin Role
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-carbon-600">
              Defines the employee&apos;s administrative responsibilities and
              permissions.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-carbon-100 pt-3 font-mono text-[11px] font-bold">
              <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-indigo-700">
                Owner / Manager
              </span>
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-800">
                Support / Finance ($0)
              </span>
            </div>
          </div>
        </div>

        {/* PART 2: Interactive 4-Scenario Employee Lifecycle Demonstration */}
        <div className="mt-7 rounded-2xl border border-[#E7E7E7] bg-white p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-[13px] font-extrabold text-carbon-900">
              Interactive Employee Scenario — See What Changes vs. Stays Intact:
            </div>

            {/* 4 Practical Scenario Buttons */}
            <div
              role="tablist"
              aria-label="Employee lifecycle scenarios"
              className="flex flex-wrap gap-1.5"
            >
              {ARCHITECTURE_SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                const active = sc.id === selectedId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(sc.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[13px] font-extrabold transition-all ${
                      active
                        ? "border-primary-1000 bg-primary-1000 text-white shadow-xs"
                        : "border-[#E7E7E7] bg-[#FAFBFD] text-carbon-800 hover:border-primary-300 hover:text-primary-1000"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span>{sc.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Employee State Matrix */}
          <div key={activeScenario.id} className="airsend-panel-enter mt-5">
            {/* Employee Profile Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-100 bg-[#F6F9FF] px-4 py-3">
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-white ${activeScenario.employee.avatarBg}`}
                >
                  {activeScenario.employee.initials}
                </span>
                <div>
                  <div className="text-sm font-extrabold text-carbon-1000">
                    {activeScenario.employee.name}
                  </div>
                  <div className="text-[13px] text-carbon-600">
                    {activeScenario.employee.title}
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200">
                {activeScenario.employee.eventBadge}
              </span>
            </div>

            {/* 3 Independent State Columns */}
            <div className="mt-3.5 grid gap-3.5 lg:grid-cols-3">
              {[
                {
                  label: "Mailbox",
                  icon: MailFillIcon,
                  data: activeScenario.mailbox,
                },
                {
                  label: "Paid Seat",
                  icon: LayersFillIcon,
                  data: activeScenario.paidSeat,
                },
                {
                  label: "Admin Role",
                  icon: ShieldCheckFillIcon,
                  data: activeScenario.adminRole,
                },
              ].map((col) => {
                const ColIcon = col.icon;
                return (
                  <div
                    key={col.label}
                    className={`rounded-2xl border p-4 transition-colors ${
                      col.data.changed
                        ? "border-primary-300 bg-primary-50/45"
                        : "border-[#E7E7E7] bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-carbon-900">
                        <ColIcon className="h-4 w-4 text-primary-1000" />
                        {col.label}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
                          col.data.changed
                            ? "bg-primary-1000 text-white"
                            : "bg-carbon-100 text-carbon-600"
                        }`}
                      >
                        {col.data.stateTag}
                      </span>
                    </div>
                    <div className="mt-2 font-mono text-[13px] font-extrabold text-carbon-1000">
                      {col.data.value}
                    </div>
                    <div className="mt-1 text-[13px] text-carbon-600">
                      {col.data.detail}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Concise Outcome Bar */}
            <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-emerald-50/85 px-4 py-2.5 text-[13px] font-bold text-emerald-900">
              <CheckCircleFillIcon className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{activeScenario.takeaway}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
