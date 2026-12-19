import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  ShieldCheckFillIcon,
  GlobeFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

const FOOTER_COLUMNS = [
  {
    heading: "Product & Features",
    links: [
      { label: "Features Catalogue", href: "/features" },
      { label: "Packages by Employee", href: "/features#packages" },
      { label: "Group Mail", href: "/features#group-mail" },
      { label: "Outbox Email Scheduler", href: "/features#scheduler" },
      { label: "Contact Manager", href: "/features#contacts" },
      { label: "Opt-In AI Writing Assistant", href: "/features#ai" },
    ],
  },
  {
    heading: "Workspace & Apps",
    links: [
      { label: "Workspace Admin Console", href: "/workspace" },
      { label: "SMTP Delivery Timelines", href: "/workspace#delivery" },
      { label: "AirSend Desktop (Offline)", href: "/apps" },
      { label: "Outlook, Apple Mail & IMAP", href: "/apps#imap" },
      { label: "Branded Sign-In Hostname", href: "/features#domains" },
      { label: "API Keys, Webhooks & IPs", href: "/features#delivery" },
    ],
  },
  {
    heading: "Switch & Evaluate",
    links: [
      { label: "Plans & Seat Calculator", href: "/pricing" },
      { label: "Migration", href: "/migration" },
      { label: "Buyer FAQ", href: "/faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-carbon-100 bg-white text-carbon-900">
      {/* Top Zoho/Infomaniak-style Trust & Portal Bar */}
      <div className="border-b border-primary-100 bg-primary-50/70">
        <div
          data-stagger="85"
          className="mx-auto grid max-w-7xl gap-4 px-6 py-6 md:grid-cols-3"
        >
          <div className="flex items-start gap-3.5 rounded-2xl border border-primary-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
              <ShieldCheckFillIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-carbon-1000">
                Zero Data Selling or Ad Profiling
              </div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                Attachments scanned &amp; encrypted before storage. Hash-chained audit history on every admin grant.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-primary-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
              <GlobeFillIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-carbon-1000">
                100% Data Portability
              </div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                Standard IMAP/SMTP access plus full CSV &amp; vCard contact import and export whenever you need it.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-primary-100 bg-white p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
              <MailFillIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-carbon-1000">
                Direct Human &amp; Partner Support
              </div>
              <p className="mt-0.5 text-[13px] leading-relaxed text-carbon-600">
                Open tickets straight from Webmail or Workspace, or reach us at{" "}
                <a
                  href={`mailto:${BRAND.emails.support}`}
                  className="font-semibold text-primary-1000 hover:underline"
                >
                  {BRAND.emails.support}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Enterprise Sitemap */}
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Official Contact Column */}
          <div data-reveal="left" className="lg:col-span-5">
            <Link href="/" className="inline-block">
              <img
                src="/brand/Logo_Dark.svg"
                alt="AirSend"
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-carbon-600">
              Hosted business email on a domain your organisation controls. Give each employee the exact mailbox plan they need and decide who can answer for the business.
            </p>

            {/* Direct Official Emails */}
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-carbon-700">
                <span className="w-16 text-[13px] font-semibold tracking-wider text-carbon-500 uppercase">
                  General
                </span>
                <a
                  href={`mailto:${BRAND.emails.info}`}
                  className="font-semibold text-carbon-1000 underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
                >
                  {BRAND.emails.info}
                </a>
              </div>
              <div className="flex items-center gap-2 text-carbon-700">
                <span className="w-16 text-[13px] font-semibold tracking-wider text-carbon-500 uppercase">
                  Support
                </span>
                <a
                  href={`mailto:${BRAND.emails.support}`}
                  className="font-semibold text-carbon-1000 underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
                >
                  {BRAND.emails.support}
                </a>
              </div>
            </div>

            {/* Official Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AirSend on LinkedIn"
                className="inline-flex items-center gap-2 rounded-xl border border-carbon-200 bg-carbon-50 px-3.5 py-2 text-[13px] font-semibold text-carbon-800 transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-1000"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                </svg>
                LinkedIn
              </a>
              <a
                href={BRAND.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AirSend on Facebook"
                className="inline-flex items-center gap-2 rounded-xl border border-carbon-200 bg-carbon-50 px-3.5 py-2 text-[13px] font-semibold text-carbon-800 transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-1000"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
                </svg>
                Facebook
              </a>
            </div>
          </div>

          {/* 3 Structured Sitemap Columns */}
          <div
            data-stagger="85"
            data-stagger-variant="up"
            className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading} className="flex flex-col">
                <h3 className="text-[13px] font-bold tracking-wider text-carbon-1000 uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-carbon-600 underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {col.heading === "Switch & Evaluate" && (
                  <div className="mt-6">
                    <Link
                      href="/download"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-3.5 py-3 text-[13px] font-bold whitespace-nowrap text-white shadow-[0_6px_18px_-4px_rgba(0,97,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-900 hover:shadow-[0_10px_24px_-4px_rgba(0,97,255,0.55)] sm:w-auto"
                    >
                      <svg
                        className="h-4 w-4 shrink-0"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                      </svg>
                      Download AirSend App
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Portal Shortcuts Bar */}
        <div
          data-reveal="up"
          className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-carbon-100 bg-carbon-50/70 px-5 py-3.5 text-[13px]"
        >
          <div className="flex flex-wrap items-center gap-2 text-carbon-600">
            <span className="font-bold text-carbon-900">Direct Sign-In Portals:</span>
            <a
              href={BRAND.portals.webmail}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-semibold text-carbon-800 underline-offset-4 shadow-2xs transition-colors hover:text-primary-1000 hover:underline"
            >
              Webmail (mail.airsend.org)
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={BRAND.portals.workspaceLogin}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-semibold text-carbon-800 underline-offset-4 shadow-2xs transition-colors hover:text-primary-1000 hover:underline"
            >
              Workspace Admin
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={BRAND.portals.partnerLogin}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 font-semibold text-carbon-800 underline-offset-4 shadow-2xs transition-colors hover:text-primary-1000 hover:underline"
            >
              Partner Console
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <div className="font-medium text-carbon-600">
            Domain:{" "}
            <span className="font-semibold text-carbon-1000">{BRAND.domain}</span>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-carbon-100 pt-6 text-[13px] text-carbon-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AirSend ({BRAND.domain}). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy"
              className="underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
            >
              Terms of Service
            </Link>
            <Link
              href="/security"
              className="underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
            >
              Security &amp; Oversight
            </Link>
            <Link
              href="/faq"
              className="underline-offset-4 transition-colors hover:text-primary-1000 hover:underline"
            >
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
