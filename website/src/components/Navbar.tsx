"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  LayersFillIcon,
  UsersFillIcon,
  ClockFillIcon,
  ContactFillIcon,
  GlobeFillIcon,
  SparklesFillIcon,
  ActivityFillIcon,
  ShieldCheckFillIcon,
  MailFillIcon,
  DashboardFillIcon,
  BriefcaseFillIcon,
} from "@/components/icons/FillIcons";

const FEATURE_MEGA_ITEMS = [
  {
    title: "Packages by Employee",
    description: "Mix $2, $5, and $15 seat plans in one workspace bill.",
    href: "/features#packages",
    icon: LayersFillIcon,
  },
  {
    title: "Group Mail (orders@, sales@)",
    description: "Shared team addresses with personal logins & reply rules.",
    href: "/features#group-mail",
    icon: UsersFillIcon,
  },
  {
    title: "Outbox Scheduler & Reminders",
    description: "Schedule in local time, edit in Outbox & set follow-ups.",
    href: "/features#scheduler",
    icon: ClockFillIcon,
  },
  {
    title: "Built-in Contact Manager",
    description: "Buyer notes, tags, duplicate merge, CSV & vCard sync.",
    href: "/features#contacts",
    icon: ContactFillIcon,
  },
  {
    title: "Domains & Branded Sign-In",
    description: "Custom webmail.yourdomain.com with guided SPF/DKIM/DMARC.",
    href: "/features#domains",
    icon: GlobeFillIcon,
  },
  {
    title: "AI Writing Assistant",
    description: "Opt-in thread summaries & drafts, always human-reviewed.",
    href: "/features#ai",
    icon: SparklesFillIcon,
  },
  {
    title: "SMTP Delivery & Integrations",
    description: "18-second event traces, scoped API keys, webhooks & IPs.",
    href: "/features#delivery",
    icon: ActivityFillIcon,
  },
  {
    title: "4-Hour Audited Governance",
    description: "Dual-gate read-only mailbox grants & linked-hash logs.",
    href: "/security",
    icon: ShieldCheckFillIcon,
  },
];

const PRIMARY_NAV = [
  { label: "Workspace Admin", href: "/workspace" },
  { label: "Pricing", href: "/pricing" },
  { label: "Security", href: "/security" },
  { label: "Migration", href: "/migration" },
  { label: "Apps", href: "/apps" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const featuresRef = useRef<HTMLDivElement>(null);
  const signInRef = useRef<HTMLDivElement>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (featuresRef.current && !featuresRef.current.contains(event.target as Node)) {
        setFeaturesOpen(false);
      }
      if (signInRef.current && !signInRef.current.contains(event.target as Node)) {
        setSignInOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    setFeaturesOpen(false);
    setSignInOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Zoho-inspired Top Utility & Portal Strip */}
      <div className="hidden border-b border-primary-100 bg-primary-50/95 backdrop-blur-sm xl:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-[13px] font-medium text-carbon-700">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center rounded-full bg-primary-1000 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white uppercase">
              Hosted Business Email
            </span>
            <span>
              Custom domains · Mix seat plans from <strong className="font-semibold text-carbon-1000">$2/mo</strong> · Zero ad tracking or data selling
            </span>
          </div>
          <div className="flex items-center gap-4 text-carbon-700">
            <a
              href={`mailto:${BRAND.emails.info}`}
              className="transition-colors hover:text-primary-1000"
            >
              {BRAND.emails.info}
            </a>
            <span className="text-carbon-200">|</span>
            <a
              href={BRAND.portals.webmail}
              className="transition-colors hover:text-primary-1000"
            >
              Webmail Sign In
            </a>
            <a
              href={BRAND.portals.workspaceLogin}
              className="transition-colors hover:text-primary-1000"
            >
              Workspace Console
            </a>
            <a
              href={BRAND.portals.partnerLogin}
              className="transition-colors hover:text-primary-1000"
            >
              Partner Console
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Product Bar */}
      <div
        className={`w-full border-b transition-all duration-200 ${
          scrolled
            ? "border-carbon-100 bg-white/95 shadow-[0_8px_30px_rgba(16,16,16,0.05)] backdrop-blur-md"
            : "border-carbon-100/80 bg-white"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Official Vector Wordmark Lockup */}
          <Link href="/" className="flex shrink-0 items-center gap-2 focus:outline-none">
            <img
              src="/brand/Logo_Dark.svg"
              alt="AirSend"
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Main Navigation">
            {/* Features Mega Dropdown */}
            <div
              ref={featuresRef}
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  if (!featuresOpen) hoverOpenedAtRef.current = Date.now();
                  setFeaturesOpen(true);
                }
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setFeaturesOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (featuresOpen && Date.now() - hoverOpenedAtRef.current < 450) {
                    return;
                  }
                  setFeaturesOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === "/features" || featuresOpen
                    ? "bg-primary-50 text-primary-1000"
                    : "text-carbon-800 hover:bg-carbon-50 hover:text-carbon-1000"
                }`}
                aria-expanded={featuresOpen}
              >
                Features
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    featuresOpen ? "rotate-180 text-primary-1000" : "text-carbon-500"
                  }`}
                />
              </button>

              {featuresOpen && (
                <div className="absolute top-full left-0 w-[680px] pt-2">
                  <div className="airsend-popover-enter overflow-hidden rounded-2xl border border-carbon-100 bg-white p-5 shadow-[0_24px_60px_-12px_rgba(16,16,16,0.14)]">
                    <div className="mb-3 flex items-center justify-between border-b border-carbon-100 pb-2.5">
                      <span className="text-[13px] font-semibold tracking-wider text-carbon-500 uppercase">
                        AirSend Email &amp; Workspace Platform
                      </span>
                      <Link
                        href="/features"
                        className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary-1000 hover:text-primary-900"
                      >
                        Browse full feature catalogue
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {FEATURE_MEGA_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-primary-50"
                          >
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                              <Icon className="h-[18px] w-[18px]" />
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-carbon-1000 group-hover:text-primary-1000">
                                {item.title}
                              </div>
                              <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                                {item.description}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {PRIMARY_NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary-50 font-semibold text-primary-1000"
                      : "text-carbon-800 hover:bg-carbon-50 hover:text-carbon-1000"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Consistent Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {/* Portal Sign-In Popover */}
            <div ref={signInRef} className="relative">
              <button
                type="button"
                onClick={() => setSignInOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-carbon-200 bg-white px-4 py-2.5 text-sm font-semibold text-carbon-900 transition-all hover:border-primary-300 hover:bg-primary-50/50 hover:text-primary-1000"
                aria-expanded={signInOpen}
              >
                Sign In
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    signInOpen ? "rotate-180 text-primary-1000" : "text-carbon-500"
                  }`}
                />
              </button>

              {signInOpen && (
                <div className="airsend-popover-enter absolute right-0 mt-2 w-80 rounded-2xl border border-carbon-100 bg-white p-2 shadow-[0_20px_50px_-12px_rgba(16,16,16,0.16)]">
                  <a
                    href={BRAND.portals.webmail}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-primary-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <MailFillIcon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-carbon-1000 group-hover:text-primary-1000">
                        AirSend Webmail
                      </div>
                      <div className="text-[13px] text-carbon-600">
                        Open your team inbox at mail.airsend.org
                      </div>
                    </div>
                  </a>
                  <a
                    href={BRAND.portals.workspaceLogin}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-primary-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <DashboardFillIcon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-carbon-1000 group-hover:text-primary-1000">
                        Workspace Admin
                      </div>
                      <div className="text-[13px] text-carbon-600">
                        Domains, seats, roles, logs &amp; billing
                      </div>
                    </div>
                  </a>
                  <a
                    href={BRAND.portals.partnerLogin}
                    className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-primary-50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                      <BriefcaseFillIcon className="h-[18px] w-[18px]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-carbon-1000 group-hover:text-primary-1000">
                        Partner Console
                      </div>
                      <div className="text-[13px] text-carbon-600">
                        Provision client workspaces &amp; payouts
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary-1000 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900 hover:shadow-[0_10px_24px_-4px_rgba(0,97,255,0.55)]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-carbon-200 p-2.5 text-carbon-900 xl:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-carbon-100 bg-white px-4 pt-3 pb-6 shadow-xl xl:hidden">
            <div className="grid gap-1">
              <Link
                href="/features"
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-carbon-900 hover:bg-primary-50 hover:text-primary-1000"
              >
                Features Catalogue
              </Link>
              {PRIMARY_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-carbon-900 hover:bg-primary-50 hover:text-primary-1000"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-4 grid gap-2.5 border-t border-carbon-100 pt-4 sm:grid-cols-2">
              <a
                href={BRAND.portals.webmail}
                className="inline-flex items-center justify-center rounded-xl border border-carbon-200 px-4 py-2.5 text-sm font-semibold text-carbon-900"
              >
                Webmail Sign In
              </a>
              <a
                href={BRAND.portals.workspaceRegister}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-4 py-2.5 text-sm font-semibold text-white"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
