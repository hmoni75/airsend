"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  UserPlus,
  RefreshCw,
  CalendarCheck2,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  LayersFillIcon,
  CheckCircleFillIcon,
  UsersFillIcon,
  SparklesFillIcon,
} from "@/components/icons/FillIcons";

const LIFECYCLE_STAGES = [
  {
    step: "01",
    title: "Employee Joins",
    icon: UserPlus,
    tag: "Instant Provisioning",
    desc: "Create a company mailbox or assign an available spare seat from your workspace pool.",
  },
  {
    step: "02",
    title: "Mailbox & Plan Assigned",
    icon: LayersFillIcon,
    tag: "Starter · Growth · Business",
    desc: "Assign 5 GB, 15 GB, or 50 GB capacity to match each employee's actual daily role.",
  },
  {
    step: "03",
    title: "Employee Changes",
    icon: RefreshCw,
    tag: "Prorated Adds · $0 Archive",
    desc: "Resize a single seat mid-cycle or unassign departed staff at $0 archive cost to reuse the seat.",
  },
  {
    step: "04",
    title: "Subscription Updated or Renewed",
    icon: CalendarCheck2,
    tag: "One Unified Invoice",
    desc: "Update seat quantities in Billing & Plan anytime; all active seats renew on one billing date.",
  },
];

const PRICING_FAQS = [
  {
    q: "Can employees have different mailbox plans?",
    a: "Yes. AirSend lets you freely mix Starter ($2/mo), Growth ($5/mo), and Business ($15/mo) mailbox plans inside the same workspace so you only pay for higher storage or attachment allowances where needed.",
  },
  {
    q: "Can I change an employee's plan later?",
    a: "Yes. Administrators can reassign an employee to a different seat tier in Users & Mailboxes without migrating folders or changing teammates' plans. Mid-cycle seat additions are prorated for the remainder of your billing period.",
  },
  {
    q: "How does seat management work?",
    a: "AirSend uses a simple 'buy, then assign' model. You choose plan quantities in Billing & Plan, and once payment settles, seats unlock immediately to assign to employees or keep ready as spare seats for new hires. Non-mailbox admin roles such as Support Engineer or Finance & Billing cost $0.",
  },
  {
    q: "What happens when an employee leaves?",
    a: "Unassigning a departed employee in Users & Mailboxes closes active sign-in and server access while preserving their mailbox address and historical messages at $0 archive fee. The freed paid seat returns to your pool to assign to a replacement hire or release before renewal.",
  },
  {
    q: "How do renewals work?",
    a: "Each workspace operates on one unified billing interval—either Monthly or Yearly (saving 16%)—so every active seat renews together on a single invoice downloadable as a PDF in Billing & Plan. Approved IT partners can also manage billing via Partner Console while you retain workspace ownership.",
  },
  {
    q: "Can I get help migrating my existing business email?",
    a: "Yes. You can test your setup with a 5-Check Team Pilot before switching live MX records, import messages via standard IMAP, and request guided migration assistance for multi-mailbox or Enterprise cutovers through our Migration and Sales teams.",
  },
];

export function PricingLifecycleFaqAndCta() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <>
      {/* =====================================================================
          SECTION 05 — BILLING & SEAT MANAGEMENT + INTEGRATED PRICING FAQ
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            Flexible Subscription Management
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Your team changes.{" "}
            <span className="text-primary-1000">Your subscription adapts.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Manage employee changes, mailbox assignments, and subscription
            renewals without unnecessary complexity.
          </p>
        </div>

        {/* Connected 4-Stage Horizontal Subscription Lifecycle */}
        <div
          data-reveal="showcase"
          data-delay="160"
          className="relative mx-auto mt-10 max-w-6xl rounded-[30px] border border-primary-100 bg-[linear-gradient(180deg,#F5F8FF_0%,#FFFFFF_100%)] p-6 sm:p-8"
        >
          {/* Horizontal Connector Line on Desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[58px] right-24 left-24 hidden h-0.5 border-t-2 border-dashed border-primary-300 lg:block"
          />

          <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LIFECYCLE_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#E7E7E7] bg-white p-5 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000 text-white shadow-xs">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[13px] font-extrabold text-primary-1000">
                        Step {stage.step}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-base font-extrabold text-carbon-1000">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="mt-3.5 border-t border-carbon-100 pt-2.5">
                    <span className="inline-block rounded-lg bg-primary-50 px-2.5 py-1 font-mono text-[10px] font-extrabold text-primary-1000">
                      {stage.tag}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Integrated Compact Pricing FAQ Accordion */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3">
            <h3 className="text-lg font-extrabold text-carbon-1000">
              Frequently Asked Pricing Questions
            </h3>
            <Link
              href="/faq"
              className="text-[13px] font-extrabold text-primary-1000 hover:underline"
            >
              Browse Full FAQ →
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {PRICING_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-primary-300 bg-primary-50/35"
                      : "border-[#E7E7E7] bg-white hover:border-primary-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-extrabold text-carbon-1000"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-primary-1000 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="airsend-panel-enter px-5 pb-4 text-sm leading-relaxed text-carbon-700">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — Wide Blue-to-Purple Gradient Panel + Plan Allocation Card
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0052DF_0%,#0061FF_52%,#5B3DF5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/3 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 7 Columns: Headline + Supporting Copy + Primary/Secondary CTAs */}
            <div className="lg:col-span-7">
              <h2 className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Ready to build your team&apos;s email workspace?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-primary-100">
                Choose the right mailbox plans for your employees and manage
                everything from one place.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Create Your Workspace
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

            {/* Right 5 Columns: Compact Employee Plan Allocation Visual (Not a Large Dashboard) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="rounded-3xl border border-white/25 bg-white/12 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <UsersFillIcon className="h-3.5 w-3.5 text-white" />
                    Sample 7-Employee Mix
                  </span>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] text-white">
                    1 Workspace Bill
                  </span>
                </div>

                <div className="mt-3.5 space-y-2 text-[13px]">
                  <div className="flex items-center justify-between rounded-2xl bg-white px-3.5 py-2.5 text-carbon-1000 shadow-xs">
                    <span className="font-bold">4 × Starter Mailboxes</span>
                    <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                      5 GB · $8/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-3.5 py-2.5 text-carbon-1000 shadow-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold">
                      <SparklesFillIcon className="h-3.5 w-3.5 text-primary-1000" />
                      2 × Growth Mailboxes
                    </span>
                    <span className="rounded-lg bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                      15 GB · $10/mo
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-3.5 py-2.5 text-carbon-1000 shadow-xs">
                    <span className="font-bold">1 × Business Mailbox</span>
                    <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-indigo-700">
                      50 GB · $15/mo
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center justify-between border-t border-white/20 pt-3 text-[13px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-primary-100">
                    <CheckCircleFillIcon className="h-4 w-4 text-emerald-300" />
                    Workspace &amp; $0 Admins Included
                  </span>
                  <span className="font-mono text-base font-extrabold text-white">
                    $33/mo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
