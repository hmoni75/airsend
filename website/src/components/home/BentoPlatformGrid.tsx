import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Globe,
  Contact,
  Sparkles,
  WifiOff,
  Activity,
  Bell,
} from "lucide-react";

export function BentoPlatformGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
      {/* Asymmetric Section Header (Reference A Pattern) */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div data-reveal="left" className="max-w-2xl">
          <span className="inline-block rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
            Complete Email Platform
          </span>
          <h2 className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
            All the tools your team needs.{" "}
            <span className="text-primary-1000">Minus the bloat.</span>
          </h2>
        </div>
        <div
          data-reveal="right"
          className="flex flex-col items-start gap-3 sm:flex-row sm:items-center"
        >
          <p className="max-w-md text-sm leading-relaxed text-carbon-600">
            Every mailbox combines fast threaded Webmail, built-in contact context, scheduled follow-ups, and offline desktop access.
          </p>
          <Link
            href="/features"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-carbon-200 bg-white px-4 py-2.5 text-[13px] font-bold text-carbon-900 transition-colors hover:border-primary-300 hover:text-primary-1000"
          >
            Browse All 12 Feature Areas
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Zoho Mail–Inspired Asymmetric Royal-Blue & Ice-Blue Bento Grid */}
      <div className="mt-10 grid gap-5 lg:grid-cols-12">
        {/* Card 1: Tall Left Solid #0061FF Electric Blue Card */}
        <div
          data-reveal="card"
          className="airsend-blue-card flex flex-col justify-between rounded-3xl p-7 text-white transition-transform duration-300 ease-out hover:-translate-y-1 lg:col-span-4 lg:row-span-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white">
                <Globe className="h-3.5 w-3.5" />
                Domains &amp; Branding
              </span>
              <Link
                href="/features#domains"
                aria-label="Domains and branding details"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <h3 className="mt-5 text-2xl leading-snug font-extrabold">
              Custom @yourdomain &amp; branded Webmail sign-in
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-primary-100">
              Connect unlimited domains, add aliases, and host your own branded sign-in page with guided DNS authentication.
            </p>
          </div>

          {/* Tangible Verified Domain UI Card */}
          <div className="mt-7 rounded-2xl bg-white p-4 text-carbon-1000 shadow-lg">
            <div className="text-[10px] font-bold tracking-wider text-carbon-500 uppercase">
              Branded Sign-In Hostname
            </div>
            <div className="mt-1.5 rounded-lg border border-primary-100 bg-primary-50 px-3 py-2 font-mono text-[13px] font-bold text-primary-1000">
              https://webmail.kestrelsupply.com
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px] font-bold">
              <div className="rounded-lg bg-emerald-50 py-1.5 text-emerald-700">
                ✓ SPF
              </div>
              <div className="rounded-lg bg-emerald-50 py-1.5 text-emerald-700">
                ✓ DKIM
              </div>
              <div className="rounded-lg bg-emerald-50 py-1.5 text-emerald-700">
                ✓ DMARC
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-carbon-600">
              <span>HTTPS Certificate</span>
              <span className="font-bold text-emerald-700">Active · Auto-renew</span>
            </div>
          </div>
        </div>

        {/* Card 2: Top Center Frosted Ice-Blue Card — Outbox Scheduler */}
        <div
          data-reveal="card"
          className="rounded-3xl border border-primary-100 bg-primary-50/75 p-6 transition-transform duration-300 ease-out hover:-translate-y-1 lg:col-span-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-primary-1000 shadow-2xs">
              <Clock className="h-5 w-5" />
            </div>
            <Link
              href="/features#scheduler"
              className="text-[13px] font-bold text-primary-1000 hover:underline"
            >
              Scheduler →
            </Link>
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
            Outbox Scheduler &amp; Reminders
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
            Pick a local send time, edit or cancel from Outbox before delivery begins, and set a separate follow-up reminder.
          </p>

          <div className="mt-4 rounded-2xl border border-primary-100 bg-white p-3.5">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-bold text-carbon-1000">Fri · 8:30 AM GMT</span>
              <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-1000">
                Queued in Outbox
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold">
              <span className="rounded-md border border-carbon-200 px-2 py-1 text-carbon-700">
                Edit draft
              </span>
              <span className="rounded-md border border-carbon-200 px-2 py-1 text-carbon-700">
                Send now
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-primary-1000">
                <Bell className="h-3 w-3" />
                +Remind
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Tall Right Solid #0061FF Electric Blue Card — Admin & Delivery */}
        <div
          data-reveal="card"
          className="airsend-blue-card flex flex-col justify-between rounded-3xl p-7 text-white transition-transform duration-300 ease-out hover:-translate-y-1 lg:col-span-4 lg:row-span-2"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white">
                <Activity className="h-3.5 w-3.5" />
                Delivery &amp; Integrations
              </span>
              <Link
                href="/workspace"
                aria-label="Workspace delivery and admin details"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <h3 className="mt-5 text-2xl leading-snug font-extrabold">
              Trace any email in seconds—without opening the inbox
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-primary-100">
              Support engineers inspect recipient-level SMTP acceptance and bounce reasons while private correspondence stays private.
            </p>
          </div>

          <div className="mt-7 space-y-2.5 rounded-2xl bg-carbon-1000/90 p-4 text-[13px] text-offwhite-1000">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-mono text-[11px] text-primary-300">
                SMTP 250 · Accepted
              </span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                18.0s Trace
              </span>
            </div>
            <div className="space-y-1.5 font-mono text-[11px] text-offwhite-800">
              <div>10:41:12 · DKIM signed outbound</div>
              <div>10:41:15 · TLS verified mx1.buyer</div>
              <div className="text-emerald-300">10:41:18 · 250 OK Delivered</div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[10px] font-semibold">
              <span className="rounded bg-white/10 px-2 py-0.5">Scoped API Keys</span>
              <span className="rounded bg-white/10 px-2 py-0.5">Webhooks</span>
              <span className="rounded bg-white/10 px-2 py-0.5">Dedicated IP</span>
            </div>
          </div>
        </div>

        {/* Card 4: Bottom Center-Left Ice-Blue Card — Contact Manager & Offline Desktop */}
        <div
          data-stagger="85"
          className="grid gap-5 sm:grid-cols-2 lg:col-span-4"
        >
          <div className="rounded-3xl border border-primary-100 bg-primary-50/75 p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary-1000 shadow-2xs">
              <Contact className="h-4 w-4" />
            </div>
            <h3 className="mt-3.5 text-base font-extrabold text-carbon-1000">
              Contact Manager
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
              Store company, role, buyer notes &amp; tags. Merge duplicates and import/export CSV &amp; vCard.
            </p>
          </div>

          <div className="rounded-3xl border border-primary-100 bg-primary-50/75 p-5">
            <div className="flex items-center justify-between">
              <img
                src="/brand/app-icon-blue.png"
                alt="AirSend Desktop Icon"
                className="h-9 w-9 rounded-xl shadow-xs"
              />
              <WifiOff className="h-4 w-4 text-primary-1000" />
            </div>
            <h3 className="mt-3.5 text-base font-extrabold text-carbon-1000">
              Offline Desktop App
            </h3>
            <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
              Encrypted local database on AirSend Desktop lets travelling staff search mail &amp; queue replies offline.
            </p>
          </div>
        </div>

        {/* Card 5: Full-Width Bottom #101010 Carbon Contrast Banner — Opt-In AI Assistant */}
        <div
          data-reveal="showcase"
          className="airsend-carbon-card rounded-3xl p-7 text-offwhite-1000 sm:p-9 lg:col-span-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-bold text-primary-300">
                <Sparkles className="h-3.5 w-3.5" />
                Opt-In AI Writing Assistant · Human-in-the-Loop
              </div>
              <h3 className="mt-4 text-2xl leading-snug font-extrabold text-white sm:text-3xl">
                Summarise long customer threads and draft faster—while your employee stays in control.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-offwhite-800">
                Available only when an administrator enables a provider and assigns a seat with AI allowance. Your employee always reviews, edits, and chooses what gets sent—nothing ever auto-sends.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-[13px] font-semibold text-offwhite-700">
                <span className="inline-flex items-center gap-1.5 text-primary-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Summarise multi-reply threads
                </span>
                <span className="inline-flex items-center gap-1.5 text-primary-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Draft &amp; rewrite tone for review
                </span>
                <span className="inline-flex items-center gap-1.5 text-primary-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Per-seat allowance governance
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/12 bg-offwhite-50/90 p-5 shadow-2xl">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="font-bold text-white">
                    AI Thread Summary · Order #1842
                  </span>
                  <span className="rounded-md bg-primary-1000/30 px-2 py-0.5 text-[10px] font-bold text-primary-300">
                    Review Required
                  </span>
                </div>
                <p className="mt-2.5 rounded-xl bg-black/40 p-3 text-[13px] leading-relaxed text-offwhite-800">
                  • Buyer requested unit pricing on 24 cases ahead of Friday review.
                  <br />• Draft prepared using wholesale net-30 terms at $22.50/case.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-bold">
                  <span className="rounded-lg bg-primary-1000 px-3.5 py-1.5 text-white">
                    Insert into Composer
                  </span>
                  <span className="rounded-lg border border-white/15 px-3 py-1.5 text-offwhite-800">
                    Make More Concise
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
