"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  EyeOffFillIcon,
  FileCheckFillIcon,
  InboxFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
} from "@/components/icons/FillIcons";

interface PrivacyClause {
  id: string;
  num: string;
  title: string;
  lead: string;
  bullets?: { label: string; detail: string }[];
  callout?: { badge: string; text: string };
}

const PRIVACY_SUMMARY_CARDS = [
  {
    title: "You Own Your Correspondence",
    body: "Your organisation and its correspondents retain full rights in the emails, attachments, and buyer contact records you store in AirSend.",
    icon: InboxFillIcon,
  },
  {
    title: "Zero Data Selling or Ad Profiling",
    body: "AirSend strictly rules out selling personal information or scanning business correspondence to build advertising profiles.",
    icon: EyeOffFillIcon,
  },
  {
    title: "Pre-Storage Encryption & Scan Gate",
    body: "TLS protects mail in transit, incoming files wait for a pipeline scan verdict, and application-managed attachments are encrypted before object storage.",
    icon: LockFillIcon,
  },
  {
    title: "4-Hr Audited Grants & Opt-In AI",
    body: "Console mailbox reads require a logged ≤ 4-hour read-only grant; AI prompts run only when invoked and require human review before sending.",
    icon: ShieldCheckFillIcon,
  },
];

const PRIVACY_CLAUSES: PrivacyClause[] = [
  {
    id: "scope",
    num: "01",
    title: "Scope, Controller Relationship & Content Ownership",
    lead: "AirSend provides hosted business email infrastructure on domains controlled by customer organisations across Webmail, Workspace Admin Console, Partner Console, AirSend Desktop, and standard IMAP/SMTP endpoints.",
    bullets: [
      {
        label: "Customer Ownership of Content",
        detail:
          "Your organisation and your external correspondents retain rights in the messages, files, signatures, templates, and contact records transmitted or stored through your workspace.",
      },
      {
        label: "Workspace Governance Authority",
        detail:
          "Whether your workspace is billed directly or provisioned through an Approved IT Partner, your designated Workspace Owner controls domain routing, seat assignments, and mailbox access approvals.",
      },
    ],
  },
  {
    id: "data-processed",
    num: "02",
    title: "Categories of Business Information Processed",
    lead: "AirSend processes only the operational records required to route, secure, authenticate, and support your organisation's business email.",
    bullets: [
      {
        label: "Workspace & Account Identity",
        detail:
          "Administrator and employee names, assigned mailbox addresses, personal aliases, Group Mail memberships, Authenticator MFA status, and role permissions.",
      },
      {
        label: "Correspondence & Contact Directory",
        detail:
          "Inbound, outbound, draft, and scheduled Outbox messages, encrypted attachments, thread reminders, and Contact Manager records (company, role, notes, tags, CSV/vCard imports).",
      },
      {
        label: "Operational & Diagnostic Metadata",
        detail:
          "DNS verification states (SPF, DKIM, DMARC), active session/device tokens, SMTP delivery timelines (timestamps, elapsed seconds, remote server responses), and billing invoices.",
      },
    ],
  },
  {
    id: "encryption-storage",
    num: "03",
    title: "Transport Security, Attachment Scanning & Storage Isolation",
    lead: "Every message and attachment passes through layered transport and at-rest technical controls rather than relying on policy promises alone.",
    bullets: [
      {
        label: "Encrypted Transport Channels",
        detail:
          "Webmail sessions use HTTPS/TLS, custom branded hostnames (such as webmail.yourdomain.com) provision dedicated HTTPS certificates, and mail clients connect over encrypted IMAP (993) and SMTP (465/587).",
      },
      {
        label: "Incoming Pipeline Scan Verdict",
        detail:
          "Inbound attachments are held in the processing pipeline until an automated security scan verdict completes before being released to user downloads.",
      },
      {
        label: "Pre-Storage Encryption & Tenant Isolation",
        detail:
          "Application-managed attachments are encrypted prior to object storage, and multi-tenant database access policies strictly separate your workspace's records from every other organisation.",
      },
    ],
  },
  {
    id: "webmail-isolation",
    num: "04",
    title: "Webmail HTML Sanitisation & Tracker Blocking",
    lead: "Marketing and external emails routinely embed invisible tracking pixels and active markup. AirSend Webmail neutralises silent surveillance while keeping business layouts readable.",
    bullets: [
      {
        label: "Sanitised Isolated Frame Rendering",
        detail:
          "Incoming HTML bodies are sanitised to strip unsafe scripts and rendered inside an isolated browser frame separated from your authenticated Webmail application state.",
      },
      {
        label: "Remote Spy-Pixel & Image Blocking",
        detail:
          "Webmail supports blocking remote external images by default so third-party senders cannot silently detect when, where, or on what IP address your team opened an email.",
      },
    ],
  },
  {
    id: "audited-access",
    num: "05",
    title: "Mailbox Access Governance & Linked-Hash Audit Trail",
    lead: "Administrative roles in Workspace manage domains, seats, and SMTP diagnostics—they never grant silent permission to read employee inboxes. Viewing mailbox content through Workspace requires an explicit Mailbox Access grant:",
    bullets: [
      {
        label: "Workspace Owner Direct Grant",
        detail:
          "The Workspace Owner can open a temporary read-only grant directly, recording the ticket reference, business reason, requester identity, and bounded window.",
      },
      {
        label: "Authorised Admin Request",
        detail:
          "Another workspace administrator must submit a scoped request for a specific mailbox, which takes effect only if the Workspace Owner approves.",
      },
      {
        label: "AirSend Staff or Reseller (Dual-Gate Approval)",
        detail:
          "Neither AirSend engineers nor Approved Partners can open client mail unilaterally: an authorised AirSend reviewer must approve first before your Workspace Owner makes the final decision.",
      },
    ],
    callout: {
      badge: "Strict Technical Bounds",
      text: "Every Mailbox Access grant is read-only, scoped to 1 requester and 1 mailbox, capped at a maximum of 4 hours, logged on every access inside a linked-hash tamper-evident audit history, expires automatically, and can be revoked early at any second.",
    },
  },
  {
    id: "ai-privacy",
    num: "06",
    title: "Opt-In AI Writing Assistant & Human Review",
    lead: "AirSend does not run background AI indexing across your company's correspondence or transmit private mail to external models behind the scenes.",
    bullets: [
      {
        label: "Explicit Employee Invocation Only",
        detail:
          "Prompts and selected thread context are transmitted to the configured AI provider solely when a user on an eligible seat actively invokes Summarise, Draft, or Rewrite.",
      },
      {
        label: "Mandatory Human-in-the-Loop Review",
        detail:
          "Generated drafts and rewrites always populate into the composer for human inspection and editing—AirSend AI never dispatches outbound replies autonomously.",
      },
    ],
  },
  {
    id: "no-ad-selling",
    num: "07",
    title: "Strict Rule Against Data Selling & Targeted Advertising",
    lead: "AirSend is funded cleanly by transparent per-seat workspace subscriptions—never by monetising your staff's inbox activity or your customers' purchase discussions.",
    callout: {
      badge: "Zero Ad Monetisation Charter",
      text: "AirSend does not sell personal data to third parties, does not broker contact directories, and never scans or profiles business email content for targeted advertising.",
    },
  },
  {
    id: "devices-offline",
    num: "08",
    title: "Session Controls, App Passwords & Offline Desktop Wipe",
    lead: "Employees and administrators retain granular control over every browser and mail app connected to a company mailbox.",
    bullets: [
      {
        label: "Per-Device Revocation",
        detail:
          "Active Webmail sessions and per-device IMAP/SMTP App Passwords can be revoked individually without exposing or resetting the employee's primary Authenticator-protected login.",
      },
      {
        label: "Encrypted Offline Database & Remote Wipe Scope",
        detail:
          "Supported AirSend Desktop clients store synced mail inside an encrypted local database. Triggering Remote Wipe for an enrolled laptop clears that local AirSend Desktop database upon next connection (any files previously exported separately onto local disk remain governed by device OS encryption).",
      },
    ],
  },
  {
    id: "retention-portability",
    num: "09",
    title: "Retention, Unassigned Preservation, Portability & Contact",
    lead: "Your correspondence stays accessible when staff change roles and remains 100% portable in open internet formats whenever you need an external archive or exit.",
    bullets: [
      {
        label: "Trash Recovery & Unassigned Mailbox Preservation",
        detail:
          "Messages moved to Trash remain restorable within the stated retention window. Unassigning a departed employee closes live mail-server access while preserving their mailbox address and historical threads while your workspace remains active.",
      },
      {
        label: "Open-Standard Export Freedom",
        detail:
          "While mailboxes remain active, your team can copy complete message folders via any standard IMAP client, export all contacts and notes in CSV or vCard (.vcf) format, and download billing invoices.",
      },
      {
        label: "Direct Privacy Desk",
        detail: `Questions regarding data handling, security controls, or privacy rights can be sent directly to ${BRAND.emails.privacy}.`,
      },
    ],
  },
];

export function PrivacyPolicyContent() {
  const [activeClause, setActiveClause] = useState<string>("scope");

  return (
    <>
      {/* SECTION 1: Distinct Editorial Trust-Charter Header */}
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
                <span className="font-bold text-carbon-900">Privacy Policy</span>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                  December 2026 Charter
                </span>
              </div>

              <h1
                data-reveal="up"
                data-delay="80"
                className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Privacy Policy &amp;{" "}
                <span className="text-primary-1000">
                  Data Handling Charter.
                </span>
              </h1>

              <p
                data-reveal="up"
                data-delay="150"
                className="mt-3.5 max-w-3xl text-base leading-relaxed text-carbon-700"
              >
                Where your organisation&apos;s correspondence lives, the
                technical safeguards protecting messages and attachments in
                transit and at rest, and our strict rule against ad profiling or
                personal data resale.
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
                    aria-current="page"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary-1000 px-3 py-2 text-[13px] font-extrabold text-white shadow-xs"
                  >
                    <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-bold text-carbon-700 transition-colors hover:bg-white hover:text-primary-1000"
                  >
                    <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0 text-primary-1000" />
                    Terms of Service
                  </Link>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[13px] text-carbon-600">
                  <span>
                    Privacy desk:{" "}
                    <a
                      href={`mailto:${BRAND.emails.privacy}`}
                      className="font-mono font-bold text-primary-1000 hover:underline"
                    >
                      {BRAND.emails.privacy}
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

          {/* 4 Plain-English Privacy Commitments Strip */}
          <div
            data-stagger="80"
            className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {PRIVACY_SUMMARY_CARDS.map((card) => {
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
          {/* Left 4 Columns: Sticky Clause Directory + Privacy Desk Card */}
          <aside className="space-y-5 lg:sticky lg:top-[124px] lg:col-span-4">
            <div
              data-reveal="left"
              className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-4"
            >
              <div className="px-2 pb-2 text-[13px] font-extrabold tracking-wider text-carbon-500 uppercase">
                Charter Clauses (01–09)
              </div>
              <nav aria-label="Privacy Policy clauses" className="space-y-1">
                {PRIVACY_CLAUSES.map((clause) => {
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

            {/* Direct Privacy Contact Card */}
            <div
              data-reveal="left"
              data-delay="90"
              className="airsend-blue-card rounded-3xl p-5 text-white shadow-[0_18px_44px_-14px_rgba(0,97,255,0.38)]"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-extrabold tracking-wider text-white uppercase">
                <SparklesFillIcon className="h-3 w-3" />
                Dedicated Privacy Desk
              </div>
              <h3 className="mt-2.5 text-base font-extrabold text-white">
                Need security or data-handling clarification?
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-primary-100">
                Reach our privacy and governance team directly for customer
                security questionnaires, audit trail questions, or data
                requests.
              </p>
              <a
                href={`mailto:${BRAND.emails.privacy}`}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 font-mono text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-50"
              >
                <Mail className="h-4 w-4" />
                {BRAND.emails.privacy}
              </a>
              <div className="mt-3 flex items-center justify-between text-[13px] text-primary-100">
                <Link
                  href="/security"
                  className="font-bold text-white hover:underline"
                >
                  Security Architecture →
                </Link>
                <Link
                  href="/terms"
                  className="font-bold text-white hover:underline"
                >
                  Terms of Service →
                </Link>
              </div>
            </div>
          </aside>

          {/* Right 8 Columns: Structured Editorial Clauses */}
          <div className="space-y-6 lg:col-span-8">
            {PRIVACY_CLAUSES.map((clause) => (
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
            Verifiable Privacy · Zero Ad Monetisation
          </span>
          <h2 className="mx-auto mt-1.5 max-w-3xl text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
            Host your organisation&apos;s email under technical privacy controls
            you can verify yourself.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Test the 4-hour audited Mailbox Access flow, linked-hash audit
            history, and encrypted IMAP portability directly inside your own
            workspace.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Secure Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/security"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Inspect Security Architecture
            </Link>
            <Link
              href="/terms"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Read Terms of Service
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
