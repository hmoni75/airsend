"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  MailFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";
import type { EnquiryTopicId } from "./ContactHubAndForm";

interface ContactQuickHelpAndCtaProps {
  activeTopic: EnquiryTopicId;
  onSelectTopic: (nextTopic: EnquiryTopicId) => void;
}

const CONVERSATION_CHANNELS: {
  id: EnquiryTopicId;
  label: string;
  email: string;
  note: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  {
    id: "sales",
    label: "Sales & Mixed-Seat Quotes",
    email: BRAND.emails.sales,
    note: "$2 / $5 / $15 plans & Enterprise",
    icon: LayersFillIcon,
  },
  {
    id: "migration",
    label: "General & Guided Migration",
    email: BRAND.emails.info,
    note: "Pilot & zero-downtime cutover",
    icon: GlobeFillIcon,
  },
  {
    id: "support",
    label: "Technical & Console Support",
    email: BRAND.emails.support,
    note: "DNS, Group Mail & delivery trace",
    icon: MailFillIcon,
  },
  {
    id: "privacy",
    label: "Privacy & Data Governance",
    email: BRAND.emails.privacy,
    note: "4-hour grants & privacy commitments",
    icon: ShieldCheckFillIcon,
  },
];

export function ContactQuickHelpAndCta({
  activeTopic,
  onSelectTopic,
}: ContactQuickHelpAndCtaProps) {
  return (
    <>
      {/* =====================================================================
          SECTION 03 — EXISTING CUSTOMERS & QUICK HELP
         ===================================================================== */}
      <section className="border-y border-primary-100 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <DashboardFillIcon className="h-3.5 w-3.5 shrink-0" />
              Faster Paths for Existing Teams &amp; Evaluators
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Already using AirSend?{" "}
              <span className="text-primary-1000">
                Get help from the right place.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Whether you&apos;re managing an existing Workspace, evaluating
              AirSend, or working as a partner, start with the appropriate
              destination.
            </p>
          </div>

          <div
            data-stagger="85"
            className="mt-10 grid items-stretch gap-5 lg:grid-cols-3"
          >
            {/* CARD 01 — EXISTING CUSTOMERS: Open Support Tickets */}
            <div className="group flex min-w-0 flex-col justify-between rounded-[28px] border border-[#E7E7E7] bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                    <MailFillIcon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                    Existing Customers
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
                  Open Support Tickets
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                  Get assistance directly from your Webmail or Workspace.
                  Existing customers can create and track support requests from
                  their authenticated environment.
                </p>

                {/* Compact Support-Ticket Interface Preview */}
                <div className="mt-4 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                      TICKET #TK-1084
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 ring-1 ring-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Domain Context Attached
                    </span>
                  </div>
                  <div className="mt-2 text-[13px] font-bold text-carbon-1000">
                    Custom DKIM &amp; Group Mail Routing Check
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-carbon-500">
                    <span>kestrelsupply.com · Console Desk</span>
                    <span className="font-semibold text-primary-1000">
                      Live Thread
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#E7E7E7] pt-4 sm:grid-cols-2">
                <a
                  href={BRAND.portals.workspaceLogin}
                  className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-primary-1000 px-2.5 py-2.5 text-[13px] font-extrabold text-white transition-colors hover:bg-primary-900"
                >
                  Workspace Sign In
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
                <a
                  href={BRAND.portals.webmail}
                  className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-[#E7E7E7] bg-carbon-50/60 px-2.5 py-2.5 text-[13px] font-extrabold text-carbon-900 transition-colors hover:border-primary-300 hover:bg-primary-50 hover:text-primary-1000"
                >
                  Webmail Sign In
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* CARD 02 — NEW CUSTOMERS & EVALUATORS: Run the 5-Check Team Pilot */}
            <div className="group flex min-w-0 flex-col justify-between rounded-[28px] border border-primary-200 bg-[linear-gradient(180deg,#F3F8FF_0%,#FFFFFF_100%)] p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-400 sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-1000 text-white shadow-2xs">
                    <UsersFillIcon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-primary-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                    New Evaluators
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
                  Run the 5-Check Team Pilot
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                  Evaluate AirSend&apos;s business email experience before
                  making your organization&apos;s switch.
                </p>

                {/* Compact Pilot Verification Workflow Preview */}
                <div className="mt-4 rounded-2xl border border-primary-100 bg-white p-3.5">
                  <div className="flex items-center justify-between text-[11px] font-extrabold">
                    <span className="text-carbon-900">
                      Pilot Validation Checklist
                    </span>
                    <span className="font-mono text-primary-1000">
                      5 Team Checks
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {[
                      "Group Mail shared reply & personal login",
                      "Employee-level Starter / Growth / Business mix",
                      "SMTP 250 delivery trace before MX switch",
                    ].map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[11px] font-semibold text-carbon-700"
                      >
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-primary-100 pt-4">
                <Link
                  href="/migration#pilot"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-primary-200 bg-primary-50 px-4 py-2.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                >
                  Open 5-Check Pilot Playbook
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* CARD 03 — PARTNERS & AGENCIES: Dark Navy Treatment */}
            <div className=" flex min-w-0 flex-col justify-between rounded-[28px] border border-white/10 bg-[radial-gradient(65%_90%_at_90%_12%,rgba(0,97,255,0.28)_0%,rgba(0,97,255,0)_70%),linear-gradient(165deg,#131A2E_0%,#0C101C_100%)] p-5 text-white shadow-[0_20px_48px_-16px_rgba(12,16,28,0.55)] sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-1000/25 text-primary-400 ring-1 ring-primary-500/35">
                    <BriefcaseFillIcon className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-300">
                    Partners &amp; Agencies
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-white">
                  Partner Desk &amp; Buyer FAQ
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-300">
                  Explore partner provisioning, client billing, referral
                  commissions, and operational guidelines.
                </p>

                {/* Compact Partner Console & FAQ Preview */}
                <div className="mt-4 rounded-2xl border border-white/12 bg-white/[0.06] p-3.5">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-extrabold text-primary-300">
                      partner.airsend.org
                    </span>
                    <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                      Client-Owned
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
                      <div className="font-bold text-white">3 Models</div>
                      <div className="text-[10px] text-carbon-300">
                        Direct, MSP &amp; Referral
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
                      <div className="font-bold text-white">Buyer FAQ</div>
                      <div className="text-[10px] text-carbon-300">
                        Instant policy answers
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2 border-t border-white/12 pt-4 sm:grid-cols-2">
                <Link
                  href="/partners"
                  className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-primary-1000 px-2 py-2.5 text-[13px] font-extrabold text-white transition-colors hover:bg-primary-900"
                >
                  Partner Programme
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
                <Link
                  href="/faq"
                  className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-white/18 bg-white/[0.08] px-2.5 py-2.5 text-[13px] font-extrabold text-white transition-colors hover:bg-white/15"
                >
                  Buyer FAQ
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 — CONTACT CONVERSION EXPERIENCE (Wide Blue-to-Purple Panel)
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-22">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[radial-gradient(52%_90%_at_92%_18%,rgba(168,85,247,0.38)_0%,rgba(168,85,247,0)_68%),linear-gradient(135deg,#0061FF_0%,#1D58F2_52%,#4F46E5_100%)] p-6 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.46)] sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Columns: Contact-Focused Conversion Messaging & Live Routing CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                <SendFillIcon className="h-3.5 w-3.5 shrink-0" />
                Let&apos;s Talk About Your Business
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Let&apos;s find the right solution for your business.
              </h2>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-primary-100">
                Whether you&apos;re planning a migration, exploring business
                email, or need technical guidance, our team is ready to help.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onSelectTopic("sales")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Contact Sales
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTopic("support")}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-xs transition-all hover:bg-white/22"
                >
                  Talk to Support
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right 5 Columns: Lightweight Interactive Department Selector Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[24px] border border-white/22 bg-white/12 p-4 backdrop-blur-md sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-3">
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                      Direct Department Router
                    </div>
                    <div className="text-sm font-extrabold text-white">
                      Select a desk to start your enquiry
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-100 ring-1 ring-emerald-300/40">
                    <CheckCircleFillIcon className="h-3 w-3" />
                    Human Desk
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {CONVERSATION_CHANNELS.map((channel) => {
                    const Icon = channel.icon;
                    const isSelected = activeTopic === channel.id;
                    return (
                      <button
                        key={channel.id}
                        type="button"
                        onClick={() => onSelectTopic(channel.id)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
                          isSelected
                            ? "border-white bg-white text-carbon-1000 shadow-sm"
                            : "border-white/18 bg-white/[0.08] text-white hover:bg-white/[0.16]"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              isSelected
                                ? "bg-primary-50 text-primary-1000"
                                : "bg-white/15 text-white"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-extrabold">
                              {channel.label}
                            </div>
                            <div
                              className={`truncate font-mono text-[11px] ${
                                isSelected
                                  ? "font-bold text-primary-1000"
                                  : "text-primary-100"
                              }`}
                            >
                              {channel.email} · {channel.note}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? "text-primary-1000" : "text-white/80"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
