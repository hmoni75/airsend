"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

interface TermsClause {
  id: string;
  num: string;
  title: string;
  lead: string;
  bullets?: { label: string; detail: string }[];
  callout?: { badge: string; text: string };
}

const TERMS_SUMMARY_CARDS = [
  {
    title: "Client Workspace Ownership",
    body: "Your organisation retains its own workspace and Workspace Owner authority across both direct service and Approved Partner billing.",
    icon: BriefcaseFillIcon,
  },
  {
    title: "Single-Interval Mixed Seats",
    body: "Combine $2 Starter, $5 Growth, and $15 Business seats on one billing cycle with transparent prorated mid-cycle additions.",
    icon: LayersFillIcon,
  },
  {
    title: "Authenticated Domain Sending",
    body: "Guided SPF, DKIM, and DMARC verification, shared monthly recipient pools, and verified-destination rule forwarding.",
    icon: GlobeFillIcon,
  },
  {
    title: "100% Standard Portability",
    body: "Preserve unassigned ex-staff mail at $0 while active, and export correspondence via IMAP and contacts via CSV/vCard anytime.",
    icon: CheckCircleFillIcon,
  },
];

const TERMS_CLAUSES: TermsClause[] = [
  {
    id: "ownership-roles",
    num: "01",
    title: "Workspace Ownership & Decoupled Administrative Roles",
    lead: "AirSend separates an organisation's workspace ownership, paid mailbox seats, and administrative permissions into independent controls so staffing changes never lock out your business.",
    bullets: [
      {
        label: "Designated Workspace Owner",
        detail:
          "Each workspace has a customer-controlled Workspace Owner responsible for governance approvals, paid billing activation (in direct workspaces), and role delegation.",
      },
      {
        label: "Role-Scoped Console Access",
        detail:
          "Administrators (such as daily managers, Support Engineers, or finance/billing staff) see only the Workspace sections permitted by their assigned role and do not require a paid mailbox seat purely to administer domains, delivery logs, or invoices.",
      },
    ],
  },
  {
    id: "domains-branding",
    num: "02",
    title: "Customer Domains, DNS Verification & Branded Sign-In",
    lead: "AirSend hosts business email on domains your organisation owns or is authorised to operate.",
    bullets: [
      {
        label: "Domain Control & Authentication",
        detail:
          "Customers are responsible for maintaining domain registration and publishing guided verification, SPF, DKIM, DMARC, and MX records listed in Workspace → Domains & DNS.",
      },
      {
        label: "Branded Webmail Hostnames",
        detail:
          "On eligible plans (Growth, Business, and Enterprise), organisations may configure a custom sign-in hostname (such as webmail.yourdomain.com) backed by automated HTTPS and company branding alongside mail.airsend.org.",
      },
    ],
  },
  {
    id: "seats-billing",
    num: "03",
    title: "Seat Plans, 'Buy, Then Assign', Proration & Trials",
    lead: "AirSend's Packages by Employee model lets your organisation combine Starter ($2/mo), Growth ($5/mo), Business ($15/mo), or custom Enterprise seats inside one workspace.",
    bullets: [
      {
        label: "Buy, Then Assign Purchasing Flow",
        detail:
          "In a directly billed workspace, the Owner or billing administrator selects seat quantities in Billing & Plan. Once payment settles, prepaid seats unlock immediately for assignment in Users & Mailboxes.",
      },
      {
        label: "Per-Mailbox vs. Workspace-Shared Allowances",
        detail:
          "Storage quota, attachment size limit, personal alias count, and plan-specific features (such as AI request rate) apply per assigned mailbox; monthly recipient pools, Group Mail limits, API keys, and webhooks apply across the workspace.",
      },
      {
        label: "Unified Billing Interval, Proration & Trials",
        detail:
          "All seats in a workspace renew on a single billing interval (monthly or yearly). Mid-period seat additions are prorated for the remainder of the current cycle, and renewal quantities can be adjusted before the next renewal date. When offered, free trials cover the first seat for the stated trial window.",
      },
    ],
  },
  {
    id: "lifecycle-unassigned",
    num: "04",
    title: "Staffing Lifecycle, Unassigned Mailboxes & Seat Reuse",
    lead: "As employees join, change workloads, take temporary leave, or depart permanently, administrators can adjust mailboxes and seats without losing company correspondence.",
    bullets: [
      {
        label: "Temporary Suspension vs. Unassigning",
        detail:
          "Suspending an absent user temporarily blocks sign-in while keeping their paid seat attached. Unassigning a departed user removes live mail-server access, preserves the mailbox address and stored history while the workspace remains active, and frees the paid seat for another hire.",
      },
      {
        label: "Single-Seat Resizing",
        detail:
          "When one employee requires larger storage or higher attachment limits, administrators can move just that mailbox to an available higher-tier seat without upgrading unaffected colleagues.",
      },
    ],
  },
  {
    id: "partner-workspaces",
    num: "05",
    title: "Direct Service vs. Approved IT Partner Workspaces",
    lead: "Organisations may purchase AirSend directly or work through an Approved IT Partner, MSP, or digital agency operating via Partner Console.",
    bullets: [
      {
        label: "Preserved Client Sovereignty",
        detail:
          "When an Approved Partner provisions a client workspace and handles seat billing where applicable, the client organisation still retains its own isolated workspace and Workspace Owner authority.",
      },
      {
        label: "Audited Access Across Partner Boundaries",
        detail:
          "Partner status never bypasses Mailbox Access governance: any partner or AirSend support request to inspect mailbox contents remains subject to Dual-Gate Approval and the 4-hour read-only limit.",
      },
    ],
  },
  {
    id: "acceptable-sending",
    num: "06",
    title: "Acceptable Business Sending, Recipient Accounting & Forwarding",
    lead: "To protect inbox placement across every customer domain on AirSend, workspaces must be used for legitimate business correspondence and authenticated transactional mail.",
    bullets: [
      {
        label: "Prohibited Abuse",
        detail:
          "Unsolicited bulk spam, phishing, spoofed sender headers, malware distribution, or deceptive impersonation are strictly prohibited and may result in immediate sender or workspace suspension.",
      },
      {
        label: "Transparent Recipient Unit Accounting",
        detail:
          "Workspace monthly recipient allowances count total envelope recipients cleanly—for example, 1 message addressed to 10 recipients consumes 10 recipient units.",
      },
      {
        label: "Verified-Destination Rule Forwarding",
        detail:
          "Automated rule-based forwarding delivers solely to verified destination addresses so unapproved external redirection cannot jeopardise domain reputation or leak company mail.",
      },
    ],
  },
  {
    id: "security-devices",
    num: "07",
    title: "Credentials, Authenticator MFA & Remote Wipe Scope",
    lead: "Customers and employees share responsibility for safeguarding primary credentials and revoking lost or retired devices promptly.",
    bullets: [
      {
        label: "MFA & Per-Device App Passwords",
        detail:
          "Workspace administrators can enforce Authenticator MFA across team accounts. Third-party IMAP/SMTP mail clients authenticate with individually revocable per-device App Passwords.",
      },
      {
        label: "Enrolled AirSend Desktop Remote Wipe",
        detail:
          "Triggering Remote Wipe on an enrolled AirSend Desktop device clears the encrypted AirSend Desktop local database when the client next connects; files previously saved or exported separately onto the computer's filesystem remain outside the app database.",
      },
    ],
    callout: {
      badge: "Human Review on AI & API Integrations",
      text: "Customers are responsible for reviewing AI Writing Assistant drafts prior to sending and for rotating scoped API keys or webhook secrets configured under Sending integrations.",
    },
  },
  {
    id: "portability-termination",
    num: "08",
    title: "Data Portability, Trash Retention & Account Closure",
    lead: "AirSend never holds business correspondence hostage behind proprietary export formats.",
    bullets: [
      {
        label: "Full Export While Active",
        detail:
          "While mailboxes and workspaces remain active, customers can copy complete folder hierarchies via standard IMAP clients, export Contact Manager directories via CSV or vCard (.vcf), and download billing invoices.",
      },
      {
        label: "Trash Recovery Window",
        detail:
          "Messages deleted to Trash remain restorable within the applicable Trash retention window before permanent purge.",
      },
    ],
  },
  {
    id: "commercial-contact",
    num: "09",
    title: "Updates to Terms, Support Tickets & Official Notices",
    lead: "AirSend communicates material service or commercial updates clearly to Workspace Owners and provides built-in support ticketing directly inside both Webmail and Workspace.",
    callout: {
      badge: "Official Commercial & Support Desks",
      text: `For commercial terms, enterprise seat agreements, or general notices contact ${BRAND.emails.info}; for active workspace assistance open a console support ticket or email ${BRAND.emails.support}.`,
    },
  },
];

export function TermsOfServiceContent() {
  const [activeClause, setActiveClause] = useState<string>("ownership-roles");

  return (
    <>
      {/* SECTION 1: Distinct Editorial Commercial Charter Header */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_72%)] pt-8 pb-12 lg:pt-11 lg:pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <div
                data-reveal="up"
                data-delay="0"
                className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary-200/90 bg-white px-3.5 py-1 text-[13px] font-semibold text-carbon-600 shadow-2xs"
              >
                <Link
                  href="/"
                  className="transition-colors hover:text-primary-1000"
                >
                  AirSend Platform
                </Link>
                <span className="text-carbon-300">/</span>
                <span className="text-carbon-600">Legal &amp; Trust</span>
                <span className="text-carbon-300">/</span>
                <span className="font-bold text-carbon-900">
                  Terms of Service
                </span>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                  December 2026 Terms
                </span>
              </div>

              <h1
                data-reveal="up"
                data-delay="80"
                className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Commercial &amp; Workspace{" "}
                <span className="text-primary-1000">Terms of Service.</span>
              </h1>

              <p
                data-reveal="up"
                data-delay="150"
                className="mt-3.5 max-w-3xl text-base leading-relaxed text-carbon-700"
              >
                Clear, plain-English terms governing client workspace ownership,
                mixed employee seat subscriptions, responsible domain sending,
                and 100% open-standard data portability.
              </p>
            </div>

            {/* Companion Legal Document Switcher Card */}
            <div
              data-reveal="right"
              data-delay="180"
              className="lg:col-span-4"
            >
              <div className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-4">
                <div className="text-[13px] font-extrabold tracking-wider text-carbon-500 uppercase">
                  Legal Document Switcher
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-2xl bg-primary-50/80 p-1.5">
                  <Link
                    href="/privacy"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-bold text-carbon-700 transition-colors hover:bg-white hover:text-primary-1000"
                  >
                    <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    aria-current="page"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-3 py-2 text-[13px] font-extrabold text-white shadow-xs"
                  >
                    <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Terms of Service
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[13px] text-carbon-600">
                  <span>
                    Commercial desk:{" "}
                    <a
                      href={`mailto:${BRAND.emails.info}`}
                      className="font-mono font-bold text-primary-1000 hover:underline"
                    >
                      {BRAND.emails.info}
                    </a>
                  </span>
                  <Link
                    href="/faq"
                    className="font-bold text-carbon-800 hover:text-primary-1000"
                  >
                    Buyer FAQ →
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Plain-English Commercial Summary Cards */}
          <div
            data-stagger="80"
            className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {TERMS_SUMMARY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  data-reveal="card"
                  className="flex flex-col rounded-2xl border border-primary-100 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-3.5 text-sm font-extrabold text-carbon-1000">
                    {card.title}
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: Sticky Clause Table of Contents + 9 Structured Clauses */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns: Sticky Clause Directory + Commercial Contact Card */}
          <aside className="space-y-5 lg:sticky lg:top-[124px] lg:col-span-4">
            <div
              data-reveal="left"
              className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-4"
            >
              <div className="px-2 pb-2 text-[13px] font-extrabold tracking-wider text-carbon-500 uppercase">
                Service Clauses (01–09)
              </div>
              <nav aria-label="Terms of Service clauses" className="space-y-1">
                {TERMS_CLAUSES.map((clause) => {
                  const active = activeClause === clause.id;
                  return (
                    <a
                      key={clause.id}
                      href={`#${clause.id}`}
                      onClick={() => setActiveClause(clause.id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-bold transition-colors ${
                        active
                          ? "bg-primary-1000 text-white"
                          : "text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-extrabold ${
                          active ? "text-primary-100" : "text-primary-1000"
                        }`}
                      >
                        {clause.num}
                      </span>
                      <span className="line-clamp-1">{clause.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Direct Commercial & Billing Contact Card */}
            <div
              data-reveal="left"
              data-delay="90"
              className="rounded-3xl bg-carbon-1000 p-5 text-white shadow-lg"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-primary-200 uppercase">
                <FileCheckFillIcon className="h-3 w-3 text-primary-300" />
                Commercial &amp; Enterprise Desk
              </div>
              <h3 className="mt-2.5 text-base font-extrabold text-white">
                Need an Enterprise SLA or custom seat quote?
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-300">
                Contact our commercial team for volume mixed-seat schedules,
                partner workspace agreements, or guided migration scoping.
              </p>
              <div className="mt-4 space-y-2">
                <a
                  href={`mailto:${BRAND.emails.info}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-1000 px-4 py-2.5 font-mono text-[13px] font-extrabold text-white transition-colors hover:bg-primary-900"
                >
                  <Mail className="h-4 w-4" />
                  {BRAND.emails.info}
                </a>
                <a
                  href={`mailto:${BRAND.emails.support}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-[13px] font-bold text-carbon-100 transition-colors hover:bg-white/10"
                >
                  Support: {BRAND.emails.support}
                </a>
              </div>
              <div className="mt-3.5 flex items-center justify-between text-[13px] text-carbon-300">
                <Link
                  href="/pricing"
                  className="font-bold text-white hover:underline"
                >
                  Seat Pricing →
                </Link>
                <Link
                  href="/privacy"
                  className="font-bold text-white hover:underline"
                >
                  Privacy Policy →
                </Link>
              </div>
            </div>
          </aside>

          {/* Right 8 Columns: Structured Editorial Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {TERMS_CLAUSES.map((clause) => (
              <article
                key={clause.id}
                id={clause.id}
                data-reveal="up"
                className="scroll-mt-32 rounded-3xl border border-carbon-100 bg-white p-6 shadow-2xs transition-colors hover:border-primary-200 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                    Clause {clause.num}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-extrabold tracking-[-0.015em] text-carbon-1000 sm:text-2xl">
                  {clause.title}
                </h2>

                <p className="mt-2.5 text-sm leading-relaxed text-carbon-700">
                  {clause.lead}
                </p>

                {clause.bullets && (
                  <div className="mt-5 space-y-3">
                    {clause.bullets.map((b) => (
                      <div
                        key={b.label}
                        className="rounded-2xl border border-carbon-100 bg-carbon-50/45 p-4"
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
                          <div>
                            <div className="text-sm font-extrabold text-carbon-1000">
                              {b.label}
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-carbon-700">
                              {b.detail}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {clause.callout && (
                  <div className="mt-5 rounded-2xl border border-primary-200 bg-primary-50/65 p-4 sm:p-5">
                    <div className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      {clause.callout.badge}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed font-medium text-carbon-800">
                      {clause.callout.text}
                    </p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Separated Vibrant #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Fair Seat Economics · Zero Lock-In
          </span>
          <h2 className="mx-auto mt-1.5 max-w-3xl text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
            Mix only the mailbox plans your staff actually need on one clean
            invoice.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Estimate your mixed-seat bill in seconds, keep ex-employee history
            at $0 archive fee, and retain full IMAP &amp; CSV/vCard export
            freedom.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Your Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing#calculator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Estimate Mixed-Seat Bill
            </Link>
            <Link
              href="/privacy"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Read Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
