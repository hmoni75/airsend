import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Palette,
  Briefcase,
} from "lucide-react";
import {
  ShieldCheckFillIcon,
  ClockFillIcon,
  FileCheckFillIcon,
  EyeOffFillIcon,
  LockFillIcon,
} from "@/components/icons/FillIcons";

const ACCESS_GOVERNANCE_ROWS = [
  {
    actor: "Workspace Owner",
    rule: "Can open a read-only grant directly—records ticket, reason, requester, and time window.",
  },
  {
    actor: "Authorised Administrator",
    rule: "Submits a request for one specific mailbox. The Workspace Owner approves or declines.",
  },
  {
    actor: "AirSend Staff or Reseller",
    rule: "Dual-gate approval: an authorised AirSend reviewer must approve before the Workspace Owner decides.",
  },
];

const TEAM_SCENARIOS = [
  {
    icon: Building2,
    tag: "Owner-Led Business",
    title: "Hand over sales enquiries without changing the customer address",
    description:
      "A second employee takes over sales@ or orders@ while buyers keep using the exact address printed on purchase orders. Every colleague signs in personally with MFA.",
    blueprint: [
      { label: "2 Office Staff (Growth)", cost: "2 × $5" },
      { label: "Shared sales@ & orders@", cost: "Included" },
      { label: "Total Monthly Bill", cost: "$10 / mo", highlight: true },
    ],
    href: "/features#group-mail",
    cta: "See Group Mail workflow",
  },
  {
    icon: Palette,
    tag: "Teams with Different Workloads",
    title: "Mix everyday office seats with high-capacity design seats",
    description:
      "Four office staff handling short correspondence stay on Starter seats while two designers receiving large print proofs use 50 GB Business seats on one invoice.",
    blueprint: [
      { label: "4 Office Staff (Starter)", cost: "4 × $2" },
      { label: "2 Designers (Business 50 GB)", cost: "2 × $15" },
      { label: "Total Monthly Bill", cost: "$38 / mo", highlight: true },
    ],
    href: "/pricing",
    cta: "Try the 6-person budget",
  },
  {
    icon: Briefcase,
    tag: "IT Providers & Agencies",
    title: "Support multiple client organisations from one Partner Console",
    description:
      "Approved resellers provision client workspaces, invite each client owner, and manage seat billing while every customer retains ownership of their own workspace.",
    blueprint: [
      { label: "Separate Client Workspaces", cost: "Client-owned" },
      { label: "Partner Seat & Payout Billing", cost: "Consolidated" },
      { label: "Support Access", cost: "Dual-gate audited", highlight: true },
    ],
    href: "/partners",
    cta: "Explore Partner Programme",
  },
];

export function SecurityAndTeams() {
  return (
    <>
      {/* Section 6: Proton + Infomaniak Style Security & Real Editorial Workplace Photo */}
      <section className="border-y border-primary-100 bg-primary-50/50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            {/* Left: Full-Height Editorial Workplace Photo + Tangible Floating Privacy Micro-Cards */}
            <div data-reveal="left" className="group relative flex flex-col lg:col-span-6">
              <div className="relative h-[400px] w-full overflow-hidden rounded-3xl border border-primary-100 bg-white shadow-xl sm:h-[460px] lg:h-full lg:min-h-[580px] lg:flex-1">
                <img
                  src="/images/security-workplace.jpg"
                  alt="Operations lead reviewing secure business correspondence on laptop"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.035] lg:absolute lg:inset-0"
                />
              </div>

              {/* Floating Card 1: Top-Left Tracker & HTML Shield */}
              <div
                data-reveal="up"
                data-delay="140"
                className="airsend-soft-shadow z-10 mt-4 rounded-2xl border border-primary-100 bg-white/95 p-3.5 backdrop-blur-md sm:absolute sm:top-6 sm:left-6 sm:mt-0 sm:max-w-[275px]"
              >
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-1000 text-white">
                    <EyeOffFillIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-extrabold text-carbon-1000">
                      Isolated HTML &amp; Tracker Block
                    </div>
                    <p className="mt-0.5 text-[11px] leading-snug text-carbon-600">
                      Remote tracking images paused. Attachments scanned &amp; encrypted before storage.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2: Bottom-Right 4-Hour Audited Access */}
              <div
                data-reveal="up"
                data-delay="220"
                className="airsend-soft-shadow z-10 mt-3 rounded-2xl border border-primary-100 bg-white/95 p-4 backdrop-blur-md sm:absolute sm:right-6 sm:bottom-6 sm:mt-0 sm:max-w-[315px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-primary-1000">
                    <ClockFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Read-Only Grant · Max 4 Hours
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    Linked-Hash Logged
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] font-semibold text-carbon-900">
                  1 requester · 1 mailbox · Owner-approved &amp; revocable early
                </p>
              </div>
            </div>

            {/* Right: "Who Controls Access to Company Mail?" Governance Story */}
            <div data-reveal="right" className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                Verifiable Security &amp; Oversight
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                Who controls access to company mail?{" "}
                <span className="text-primary-1000">Your organisation does.</span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                Administrative roles govern domains, seats, and delivery—not reading private inboxes. Viewing an employee&apos;s messages through an admin console requires a separate, time-capped grant recorded in a tamper-evident hash-chained audit trail.
              </p>

              <div
                data-stagger="80"
                data-stagger-variant="up"
                className="mt-6 space-y-3"
              >
                {ACCESS_GOVERNANCE_ROWS.map((row) => (
                  <div
                    key={row.actor}
                    className="rounded-2xl border border-primary-100 bg-white p-4"
                  >
                    <div className="flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                      <LockFillIcon className="h-4 w-4 shrink-0 text-primary-1000" />
                      {row.actor}
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                      {row.rule}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  href="/security"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
                >
                  Inspect Security Architecture
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-carbon-600">
                  <FileCheckFillIcon className="h-4 w-4 shrink-0 text-emerald-700" />
                  PostgreSQL RLS isolation · No personal data sold
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Where the Combination Pays Off (3 Real Business Archetypes) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            Built for Real Workloads
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Where per-employee plans &amp; Group Mail{" "}
            <span className="text-primary-1000">pay off immediately.</span>
          </h2>
        </div>

        <div data-stagger="90" className="mt-10 grid gap-6 lg:grid-cols-3">
          {TEAM_SCENARIOS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary-200 hover:shadow-[0_18px_44px_-12px_rgba(0,97,255,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-primary-50 px-3 py-1 text-[13px] font-bold text-primary-1000">
                      {item.tag}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors duration-300 group-hover:bg-primary-1000 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl leading-snug font-extrabold text-carbon-1000 transition-colors duration-200 group-hover:text-primary-1000">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-carbon-600">
                    {item.description}
                  </p>

                  {/* Concrete Seat & Cost Blueprint Widget */}
                  <div className="mt-5 space-y-2 rounded-2xl border border-primary-100 bg-primary-50/55 p-4 text-[13px] transition-colors duration-300 group-hover:border-primary-200 group-hover:bg-primary-50/85">
                    {item.blueprint.map((row) => (
                      <div
                        key={row.label}
                        className={`flex items-center justify-between ${
                          row.highlight
                            ? "border-t border-primary-200/70 pt-2 font-extrabold text-primary-1000"
                            : "font-medium text-carbon-700"
                        }`}
                      >
                        <span>{row.label}</span>
                        <span className="font-mono">{row.cost}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  {item.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
