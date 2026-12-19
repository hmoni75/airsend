import React from "react";
import Link from "next/link";
import {
  Layers,
  Users,
  ArchiveRestore,
  ArrowRight,
  UserPlus,
  HardDrive,
  PauseCircle,
  UserMinus,
  CheckCircle2,
} from "lucide-react";

const HEADACHE_CARDS = [
  {
    tag: "PROBLEM 01 · UNIFORM SEAT PRICING",
    title: "Overpaying top-tier prices for every single employee",
    problem:
      "Most email hosts force your whole company onto an expensive tier just because two people send large design proofs.",
    solution:
      "Buy and assign different plans in one workspace. Keep office staff on $2 Starter seats while designers use $15 Business seats.",
    pill: "Save up to 62% on mixed teams",
    icon: Layers,
  },
  {
    tag: "PROBLEM 02 · SHARED TEAM PASSWORDS",
    title: "Passing around one risky password for orders@ or sales@",
    problem:
      "Shared mailbox logins break accountability, complicate 2FA, and require password resets whenever someone leaves.",
    solution:
      "Group Mail delivers customer enquiries to authorised colleagues who reply as orders@ from their own personal login.",
    pill: "Personal MFA + group reply control",
    icon: Users,
  },
  {
    tag: "PROBLEM 03 · EX-EMPLOYEE ARCHIVE FEES",
    title: "Paying monthly seat bills just to keep former staff mail",
    problem:
      "Deleting a departed colleague loses customer history, while keeping their mailbox active drains budget every month.",
    solution:
      "Unassigning a colleague preserves their mailbox address and stored history while freeing the paid seat for your next hire.",
    pill: "$0 archive fee · Reuse the seat",
    icon: ArchiveRestore,
  },
];

const LIFECYCLE_STEPS = [
  {
    step: "01",
    title: "A new order handler joins",
    detail:
      "Assign a free seat under Users & Mailboxes, add them to orders@, and choose whether they can reply as the group.",
    badge: "Seat + Group Assigned",
    icon: UserPlus,
  },
  {
    step: "02",
    title: "An employee starts receiving larger files",
    detail:
      "Move only that mailbox to an available 50 GB Business seat. Every other colleague keeps their existing plan.",
    badge: "Single-Seat Upgrade",
    icon: HardDrive,
  },
  {
    step: "03",
    title: "Somebody covers a temporary absence",
    detail:
      "Update the group roster for cover and suspend sign-in temporarily if needed—the mailbox keeps its assigned seat.",
    badge: "Instant Team Cover",
    icon: PauseCircle,
  },
  {
    step: "04",
    title: "A colleague leaves permanently",
    detail:
      "Unassigning preserves the address and stored correspondence. Once mail-server access closes, reuse or release the seat.",
    badge: "Mail Kept · Seat Freed",
    icon: UserMinus,
  },
];

export function HeadachesAndMetrics() {
  return (
    <>
      {/* Section 3: Zoho-Inspired "Three Email Headaches. Finally Sorted." */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            Why Teams Move to AirSend
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Three everyday email headaches.{" "}
            <span className="text-primary-1000">Finally sorted.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base text-carbon-600"
          >
            Built around how real organisations hire, answer customers, and manage monthly software budgets.
          </p>
        </div>

        <div data-stagger="90" className="mt-10 grid gap-6 lg:grid-cols-3">
          {HEADACHE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.tag}
                className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-7 transition-transform duration-200 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-primary-1000">
                      {card.tag}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl leading-snug font-extrabold text-carbon-1000">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-carbon-600">
                    {card.problem}
                  </p>

                  <div className="mt-4 rounded-2xl border border-primary-100 bg-primary-50/60 p-4">
                    <div className="text-[11px] font-bold tracking-wider text-primary-1000 uppercase">
                      With AirSend
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed font-medium text-carbon-800">
                      {card.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-carbon-100 pt-4 text-[13px] font-bold text-primary-1000">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  {card.pill}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Reference A Split Proof + 4 Bold Metrics & Lifecycle Widget */}
      <section className="border-y border-primary-100 bg-primary-50/55 py-16 lg:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Narrative + Bold Metrics Row */}
          <div data-reveal="left" className="lg:col-span-5">
            <span className="inline-block rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              Decoupled Architecture
            </span>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
              Mailbox, seat, and admin role are{" "}
              <span className="text-primary-1000">three separate decisions.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-carbon-700">
              When someone joins, changes jobs, takes leave, or departs, you can adjust their seat capacity, group permissions, or admin role independently—without breaking customer addresses.
            </p>

            <div className="mt-6">
              <Link
                href="/workspace"
                className="inline-flex items-center gap-2 rounded-xl bg-primary-1000 px-5 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-4px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
              >
                Explore Workspace Controls
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* 4 Bold Operational Counters (Reference A Pattern) */}
            <div
              data-stagger="75"
              className="mt-9 grid grid-cols-2 gap-4 border-t border-primary-200/70 pt-7 sm:grid-cols-4 lg:grid-cols-2"
            >
              <div className="rounded-2xl border border-primary-100 bg-white p-4">
                <div className="text-2xl font-extrabold text-primary-1000 sm:text-3xl">
                  $2
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-carbon-600">
                  Entry seat / month
                </div>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-white p-4">
                <div className="text-2xl font-extrabold text-primary-1000 sm:text-3xl">
                  4 hrs
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-carbon-600">
                  Max audited access grant
                </div>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-white p-4">
                <div className="text-2xl font-extrabold text-primary-1000 sm:text-3xl">
                  18.0s
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-carbon-600">
                  Live SMTP event trace
                </div>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-white p-4">
                <div className="text-2xl font-extrabold text-primary-1000 sm:text-3xl">
                  100%
                </div>
                <div className="mt-0.5 text-[13px] font-semibold text-carbon-600">
                  IMAP &amp; CSV/vCard portable
                </div>
              </div>
            </div>
          </div>

          {/* Right Multi-Widget Staff Lifecycle Bento (Company Profile Page 6) */}
          <div data-reveal="right" className="lg:col-span-7">
            <div className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                <div>
                  <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                    Running the Team in Practice
                  </div>
                  <h3 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                    Adapt seats &amp; permissions without losing mail
                  </h3>
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 text-[13px] font-bold text-primary-1000">
                  Zero downtime changes
                </span>
              </div>

              <div
                data-stagger="75"
                data-stagger-variant="up"
                className="mt-5 space-y-3.5"
              >
                {LIFECYCLE_STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/50 p-4 transition-colors hover:border-primary-200 hover:bg-primary-50/40 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-1000 text-[13px] font-extrabold text-white">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-carbon-1000">
                            <span className="mr-1.5 font-mono text-[13px] text-primary-1000">
                              {item.step}.
                            </span>
                            {item.title}
                          </div>
                          <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex shrink-0 self-start rounded-lg border border-primary-200 bg-white px-2.5 py-1 text-[11px] font-bold text-primary-1000 sm:self-center">
                        {item.badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
