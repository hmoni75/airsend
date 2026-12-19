"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bell, Tag } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  LayersFillIcon,
  UsersFillIcon,
  InboxFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  SparklesFillIcon,
  ActivityFillIcon,
  ShieldCheckFillIcon,
  CheckCircleFillIcon,
} from "@/components/icons/FillIcons";

export const FEATURE_CHAPTERS = [
  {
    id: "packages",
    shortLabel: "Packages",
    icon: LayersFillIcon,
  },
  {
    id: "group-mail",
    shortLabel: "Group Mail",
    icon: UsersFillIcon,
  },
  {
    id: "inbox",
    shortLabel: "Inbox & Search",
    icon: InboxFillIcon,
  },
  {
    id: "scheduler",
    shortLabel: "Scheduler & Cover",
    icon: ClockFillIcon,
  },
  {
    id: "contacts",
    shortLabel: "Contact Manager",
    icon: ContactFillIcon,
  },
  {
    id: "domains",
    shortLabel: "Domains & Sign-In",
    icon: GlobeFillIcon,
  },
  {
    id: "ai",
    shortLabel: "AI Assistant",
    icon: SparklesFillIcon,
  },
  {
    id: "delivery",
    shortLabel: "Delivery & APIs",
    icon: ActivityFillIcon,
  },
] as const;

export function FeaturesHeroAndNav() {
  const [activeChapter, setActiveChapter] = useState<string>("packages");

  useEffect(() => {
    let ticking = false;

    const syncActiveFromScroll = () => {
      const triggerLine = 220;
      let currentId: string = FEATURE_CHAPTERS[0].id;

      for (const chapter of FEATURE_CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentId = chapter.id;
        }
      }
      setActiveChapter(currentId);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(syncActiveFromScroll);
        ticking = true;
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace("#", "");
      if (FEATURE_CHAPTERS.some((c) => c.id === hash)) {
        setActiveChapter(hash);
      }
    };

    onHashChange();
    syncActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <>
      {/* Distinct Subpage Hero: 2-Column Editorial Split + Asymmetric Module Bento Mosaic */}
      <section className="relative overflow-hidden bg-white pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Subtle top-right ambient glow (no outer hero-wash box) */}
        <div
          aria-hidden="true"
          className="airsend-glow-drift pointer-events-none absolute -top-24 right-0 h-[460px] w-[540px] rounded-full bg-primary-100/55 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Left-Aligned Architectural Copy, CTAs & Hard Capability Metrics */}
            <div className="lg:col-span-6">
              {/* Breadcrumb + Suite Pill */}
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
                <span className="font-bold text-carbon-900">Features Suite</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000">
                  <LayersFillIcon className="h-3 w-3 shrink-0" />
                  12 Built-In Modules
                </span>
              </div>

              <h1
                data-reveal="up"
                data-delay="85"
                className="mt-5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Twelve everyday tools.{" "}
                <span className="block text-primary-1000">
                  One calm team inbox.
                </span>
              </h1>

              <p
                data-reveal="up"
                data-delay="165"
                className="mt-4 max-w-xl text-base leading-relaxed text-carbon-700"
              >
                Everything your staff need to run customer mail on your own
                domain—from{" "}
                <strong className="font-semibold text-carbon-1000">
                  mixable $2, $5, and $15 seats
                </strong>{" "}
                and shared{" "}
                <strong className="font-semibold text-carbon-1000">
                  orders@
                </strong>{" "}
                reply controls to Outbox scheduling, buyer contact notes, and
                18-second SMTP delivery traces.
              </p>

              {/* Left-Aligned Action Buttons */}
              <div
                data-reveal="up"
                data-delay="235"
                className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href={BRAND.portals.workspaceRegister}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  Create Your Workspace
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-white px-6 py-3.5 text-sm font-bold text-carbon-900 transition-all hover:border-primary-300 hover:bg-primary-50/40 hover:text-primary-1000"
                >
                  Compare Plans &amp; Quotas
                </Link>
              </div>

              {/* 3-Column Architectural Capability Ledger */}
              <div
                data-stagger="80"
                data-stagger-variant="up"
                className="mt-8 grid grid-cols-3 gap-4 border-t border-carbon-100 pt-6"
              >
                <div>
                  <div className="font-mono text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                    $2<span className="text-primary-1000">–$15</span>
                  </div>
                  <div className="mt-0.5 text-[13px] font-medium text-carbon-600">
                    Mix seat tiers on one bill
                  </div>
                </div>
                <div className="border-l border-carbon-100 pl-4">
                  <div className="font-mono text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                    0 <span className="text-primary-1000">Shared</span>
                  </div>
                  <div className="mt-0.5 text-[13px] font-medium text-carbon-600">
                    Group inbox passwords
                  </div>
                </div>
                <div className="border-l border-carbon-100 pl-4">
                  <div className="font-mono text-xl font-extrabold text-carbon-1000 sm:text-2xl">
                    18<span className="text-primary-1000">s</span>
                  </div>
                  <div className="mt-0.5 text-[13px] font-medium text-carbon-600">
                    SMTP 250 delivery trace
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Asymmetric 3-Card Bento Module Mosaic */}
            <div className="lg:col-span-6">
              <div data-stagger="95" className="grid gap-4 sm:grid-cols-2">
                {/* Top Full-Span Royal Blue Signature Card */}
                <a
                  href="#group-mail"
                  className="airsend-blue-card group relative overflow-hidden rounded-3xl p-5 text-white shadow-[0_20px_48px_-14px_rgba(0,97,255,0.42)] transition-all duration-300 hover:-translate-y-0.5 sm:col-span-2 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-3 py-1 text-[11px] font-extrabold tracking-wide text-white uppercase">
                      <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
                      Mixed Seats + Group Mail
                    </span>
                    <span className="inline-flex items-center gap-1 text-[13px] font-bold text-primary-100 transition-colors group-hover:text-white">
                      Inspect roster rules
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div className="mt-3.5 text-lg leading-snug font-extrabold text-white sm:text-xl">
                    Answer from{" "}
                    <span className="rounded-lg bg-white/18 px-2 py-0.5 font-mono text-base">
                      orders@kestrelsupply.com
                    </span>{" "}
                    using personal sign-ins &amp; MFA
                  </div>

                  {/* Mini Live Roster Chips */}
                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {[
                      {
                        person: "Maya Lin",
                        plan: "Growth · $5",
                        rule: "Replies as Orders",
                      },
                      {
                        person: "Elena Rostova",
                        plan: "Business · $15",
                        rule: "50 GB Print Proofs",
                      },
                      {
                        person: "Hannah Brooks",
                        plan: "Starter · $2",
                        rule: "Read-Only Cover",
                      },
                    ].map((chip) => (
                      <div
                        key={chip.person}
                        className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-xs"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[13px] font-extrabold text-white">
                            {chip.person}
                          </span>
                        </div>
                        <div className="mt-1 font-mono text-[10px] font-bold text-primary-100">
                          {chip.plan}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-white/90">
                          <CheckCircleFillIcon className="h-3 w-3 shrink-0 text-emerald-300" />
                          {chip.rule}
                        </div>
                      </div>
                    ))}
                  </div>
                </a>

                {/* Bottom-Left Crisp White Card: Outbox Scheduler & Follow-Up */}
                <a
                  href="#scheduler"
                  className="airsend-soft-shadow group flex flex-col justify-between rounded-3xl border border-carbon-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                        <ClockFillIcon className="h-[18px] w-[18px]" />
                      </div>
                      <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-800">
                        Outbox Editable
                      </span>
                    </div>

                    <div className="mt-3.5 text-sm font-extrabold text-carbon-1000 group-hover:text-primary-1000">
                      Local-Time Outbox &amp; Thread Reminders
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                      Edit or cancel queued mail before delivery starts, and attach
                      follow-up nudges.
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 rounded-2xl border border-carbon-100 bg-carbon-50/50 p-3 text-[11px]">
                    <div className="flex items-center justify-between font-semibold text-carbon-800">
                      <span>Send Mon 08:30 GMT</span>
                      <span className="font-mono text-[10px] text-primary-1000">
                        Queued
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 font-semibold text-amber-700">
                      <Bell className="h-3 w-3 shrink-0" />
                      <span>Follow-up · Thu 2:00 PM</span>
                    </div>
                  </div>
                </a>

                {/* Bottom-Right Ice-Blue Card: Contact Card + SMTP 250 + Opt-In AI */}
                <a
                  href="#delivery"
                  className="group flex flex-col justify-between rounded-3xl border border-primary-100 bg-primary-50/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-primary-50"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-primary-1000 shadow-2xs transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                        <ActivityFillIcon className="h-[18px] w-[18px]" />
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                        SMTP 250 · 3.4s
                      </span>
                    </div>

                    <div className="mt-3.5 text-sm font-extrabold text-carbon-1000 group-hover:text-primary-1000">
                      Buyer Notes, Opt-In AI &amp; Delivery Proof
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                      Portable CSV/vCard contacts, human-reviewed AI drafts, and
                      zero-peek delivery logs.
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5 rounded-2xl border border-primary-100 bg-white p-3 text-[11px] shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-carbon-900">
                        Meridian Retail
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-primary-50 px-1.5 py-0.5 text-[10px] font-bold text-primary-1000">
                        <Tag className="h-2.5 w-2.5" />
                        Net-30
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-semibold text-carbon-500">
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <ShieldCheckFillIcon className="h-3 w-3 shrink-0" />
                        4-hr max grant
                      </span>
                      <span className="inline-flex items-center gap-1 text-primary-1000">
                        <SparklesFillIcon className="h-3 w-3 shrink-0" />
                        Human-reviewed AI
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Horizontal Category Bar — Now Visible Directly Below the Compact Split Hero */}
      <div className="sticky top-[73px] z-40 border-y border-carbon-100 bg-white/95 backdrop-blur-md xl:top-[105px]">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2.5 no-scrollbar sm:px-6">
          {FEATURE_CHAPTERS.map((chapter) => {
            const Icon = chapter.icon;
            const isActive = activeChapter === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                onClick={() => setActiveChapter(chapter.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-bold transition-all ${
                  isActive
                    ? "bg-primary-1000 text-white shadow-[0_6px_16px_-4px_rgba(0,97,255,0.45)]"
                    : "text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {chapter.shortLabel}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
