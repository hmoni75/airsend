"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check } from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type ClientFilterId = "all" | "partner_billed" | "direct_referral";

interface ManagedClientRow {
  name: string;
  domain: string;
  seatMix: string;
  totalSeats: number;
  billingMode: "partner_billed" | "direct_referral";
  billingBadge: string;
  dnsState: string;
  ownerStatus: string;
  monthlyValue: string;
}

const CLIENT_PORTFOLIO: ManagedClientRow[] = [
  {
    name: "Kestrel Supply Ltd",
    domain: "kestrelsupply.com",
    seatMix: "8 Starter · 4 Growth · 2 Business",
    totalSeats: 14,
    billingMode: "partner_billed",
    billingBadge: "Partner-Billed",
    dnsState: "SPF · DKIM · DMARC ✓",
    ownerStatus: "Client Owner Active",
    monthlyValue: "$66/mo seats",
  },
  {
    name: "Northgate Freight Co",
    domain: "northgatefreight.co.uk",
    seatMix: "16 Starter · 8 Growth · 2 Business",
    totalSeats: 26,
    billingMode: "partner_billed",
    billingBadge: "Partner-Billed",
    dnsState: "SPF · DKIM · DMARC ✓",
    ownerStatus: "Client Owner Active",
    monthlyValue: "$102/mo seats",
  },
  {
    name: "Harbour Legal LLP",
    domain: "harbourlegal.uk",
    seatMix: "4 Growth · 5 Business",
    totalSeats: 9,
    billingMode: "direct_referral",
    billingBadge: "Client-Direct Referral",
    dnsState: "Branded CNAME + TLS ✓",
    ownerStatus: "Client Owner Active",
    monthlyValue: "Commission Active",
  },
];

export function PartnersHeroAndModels() {
  const [clientFilter, setClientFilter] = useState<ClientFilterId>("all");

  const visibleClients =
    clientFilter === "all"
      ? CLIENT_PORTFOLIO
      : CLIENT_PORTFOLIO.filter((c) => c.billingMode === clientFilter);

  return (
    <>
      {/* SECTION 1: Distinct Editorial Magazine Split Header + 4/8 Partner Console Topology Stage */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-b from-white via-primary-50/35 to-primary-50/75 pt-8 pb-14 lg:pt-11 lg:pb-20">
        <div
          aria-hidden="true"
          className="airsend-glow-drift pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[480px] rounded-full bg-primary-100/55 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Top Editorial Magazine Split Row (H1 Left · 16px Lead + CTAs Right) */}
          <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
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
                <span className="font-bold text-carbon-900">
                  IT Partners, MSPs &amp; Agencies
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80">
                  <BriefcaseFillIcon className="h-3 w-3 shrink-0" />
                  Partner Console
                </span>
              </div>

              <h1
                data-reveal="up"
                data-delay="85"
                className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[48px]"
              >
                Provision client email from one console—
                <span className="text-primary-1000">
                  while every client owns their workspace.
                </span>
              </h1>
            </div>

            <div className="lg:col-span-5">
              <p
                data-reveal="up"
                data-delay="145"
                className="text-base leading-relaxed text-carbon-700"
              >
                Built for MSPs, IT consultants, and web agencies. Set up
                isolated client domains, mix{" "}
                <strong className="font-semibold text-carbon-1000">
                  $2, $5, and $15 seats
                </strong>{" "}
                per client employee, and track recurring commission payouts in{" "}
                <span className="font-mono text-sm font-semibold text-carbon-900">
                  partner.airsend.org
                </span>
                .
              </p>

              <div
                data-reveal="up"
                data-delay="210"
                className="mt-5 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  Apply as Approved Partner
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.portals.partnerLogin}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-carbon-200 bg-white px-5 py-3 text-sm font-bold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  Partner Console
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom 12-Column Partner Architecture Stage (4-Col Blue Topology + 8-Col Multi-Client Console) */}
          <div className="mt-9 grid items-stretch gap-5 lg:grid-cols-12">
            {/* Left 4 Columns: Royal Blue Client-Ownership & Dual-Gate Topology Card */}
            <div
              data-reveal="left"
              data-delay="180"
              className="airsend-blue-card flex flex-col justify-between rounded-3xl p-6 text-white shadow-[0_22px_54px_-14px_rgba(0,97,255,0.42)] lg:col-span-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-3 py-1 text-[11px] font-extrabold tracking-wide text-white uppercase">
                    <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                    Tenant Isolation Rule
                  </span>
                  <span className="font-mono text-[11px] font-bold text-primary-100">
                    PostgreSQL RLS
                  </span>
                </div>

                <h2 className="mt-4 text-xl leading-snug font-extrabold text-white">
                  1 Partner Console → Separate client-owned workspaces
                </h2>

                {/* Visual Topology Stack */}
                <div className="mt-4 space-y-2">
                  <div className="rounded-2xl border border-white/25 bg-white px-3.5 py-2.5 text-carbon-1000 shadow-sm">
                    <div className="flex items-center justify-between text-[11px] font-extrabold text-primary-1000 uppercase">
                      <span>Approved Partner</span>
                      <span>partner.airsend.org</span>
                    </div>
                    <div className="mt-0.5 text-[13px] font-extrabold">
                      Northstar Managed IT Ltd
                    </div>
                  </div>

                  <div className="space-y-1.5 pl-3 border-l-2 border-dashed border-white/35">
                    {[
                      "Kestrel Supply · Isolated Owner ✓",
                      "Northgate Freight · Isolated Owner ✓",
                      "Harbour Legal · Isolated Owner ✓",
                    ].map((tenant) => (
                      <div
                        key={tenant}
                        className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[13px] font-semibold text-white"
                      >
                        {tenant}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-[13px] leading-snug text-primary-50">
                <strong className="text-white">Dual-Gate Support:</strong>{" "}
                Partner mailbox access requires both AirSend reviewer &amp;
                client Owner approval (≤ 4h).
              </div>
            </div>

            {/* Right 8 Columns: Interactive Partner Console Multi-Client & Payout Ledger */}
            <div
              data-reveal="showcase"
              data-delay="230"
              className="airsend-window-shadow flex flex-col justify-between overflow-hidden rounded-3xl border border-carbon-200/85 bg-white lg:col-span-8"
            >
              <div>
                {/* Console Window Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-carbon-50/90 px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                    <span className="ml-1.5 inline-flex items-center gap-1.5 rounded-lg border border-carbon-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-carbon-800">
                      <LockFillIcon className="h-3 w-3 text-emerald-600" />
                      partner.airsend.org/northstar-msp
                    </span>
                  </div>

                  {/* Interactive Billing Mode Filter */}
                  <div className="inline-flex rounded-xl border border-carbon-200/80 bg-white p-1">
                    {(
                      [
                        { id: "all", label: "All Clients (3)" },
                        { id: "partner_billed", label: "Partner-Billed (2)" },
                        { id: "direct_referral", label: "Referral (1)" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setClientFilter(tab.id)}
                        className={`rounded-lg px-2.5 py-1 text-[13px] font-bold transition-all ${
                          clientFilter === tab.id
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "text-carbon-600 hover:text-primary-1000"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3 Partner KPI Strip */}
                <div className="grid grid-cols-3 divide-x divide-carbon-100 border-b border-carbon-100 bg-primary-50/35 px-4 py-3 text-center sm:text-left">
                  <div className="px-2">
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      Managed Client Seats
                    </div>
                    <div className="mt-0.5 font-mono text-base font-extrabold text-carbon-1000">
                      49 Active Seats
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      Client Workspaces
                    </div>
                    <div className="mt-0.5 font-mono text-base font-extrabold text-primary-1000">
                      3 Verified Domains
                    </div>
                  </div>
                  <div className="px-3">
                    <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                      Commission &amp; Payouts
                    </div>
                    <div className="mt-0.5 font-mono text-base font-extrabold text-emerald-700">
                      Statement Ready ✓
                    </div>
                  </div>
                </div>

                {/* Filtered Client Portfolio Rows */}
                <div
                  key={clientFilter}
                  className="airsend-panel-enter divide-y divide-carbon-100 px-5 py-2"
                >
                  {visibleClients.map((client) => (
                    <div
                      key={client.domain}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                          <Building2 className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-extrabold text-carbon-1000">
                              {client.name}
                            </span>
                            <span className="font-mono text-[11px] font-semibold text-carbon-500">
                              {client.domain}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[13px] text-carbon-600">
                            {client.seatMix} ({client.totalSeats} seats) ·{" "}
                            <span className="font-semibold text-emerald-700">
                              {client.dnsState}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-right">
                        <span
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                            client.billingMode === "partner_billed"
                              ? "bg-primary-50 text-primary-1000"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {client.billingBadge}
                        </span>
                        <span className="rounded-lg border border-carbon-200/80 bg-carbon-50 px-2.5 py-1 font-mono text-[11px] font-bold text-carbon-800">
                          {client.monthlyValue}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Console Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 bg-carbon-50/60 px-5 py-3 text-[13px]">
                <span className="font-semibold text-carbon-700">
                  Provision new client workspace, invite client Owner &amp;
                  download payout statements
                </span>
                <a
                  href="#apply"
                  className="font-extrabold text-primary-1000 hover:underline"
                >
                  Request Partner Access →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 (#models): Direct vs. Approved Partner vs. Agency Operating Models */}
      <section
        id="models"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
          >
            <LayersFillIcon className="h-3.5 w-3.5 shrink-0" />
            Three Transparent Operating Models
          </span>
          <h2
            data-reveal="up"
            data-delay="85"
            className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
          >
            Flexible billing for MSPs and agencies.{" "}
            <span className="text-primary-1000">
              Guaranteed ownership for clients.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="165"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Whether an organisation buys directly, works through a managed IT
            provider, or hires a web agency for initial setup, AirSend keeps
            workspace ownership and audit boundaries crystal clear.
          </p>
        </div>

        {/* 3 Equal-Height Operating Model Cards */}
        <div
          data-stagger="90"
          className="mt-10 grid items-stretch gap-6 lg:grid-cols-3"
        >
          {[
            {
              tag: "Model 01 · Self-Managed",
              title: "Direct Organisation Service",
              icon: DashboardFillIcon,
              featured: false,
              summary:
                "For companies with an internal IT lead or operations manager running domains and billing in-house.",
              points: [
                "Organisation registers & bills directly in Workspace",
                "Internal Workspace Owner holds sole approval authority",
                "Assign $0 non-mailbox roles to external DNS or accounting helpers",
                "Full direct ticket support inside Workspace & Webmail",
              ],
              footer: "Direct Workspace Billing",
            },
            {
              tag: "Model 02 · Managed MSP / Reseller",
              title: "Approved Partner Provisioned",
              icon: BriefcaseFillIcon,
              featured: true,
              summary:
                "For MSPs and IT providers managing ongoing domain health, seat changes, and consolidated client billing.",
              points: [
                "Partner provisions client workspace via Partner Console",
                "Partner invites client Owner — client retains workspace ownership",
                "Partner handles seat quantities & billing where applicable",
                "First-line partner support backed by dual-gate audited access",
              ],
              footer: "Partner Console + Consolidated Seats",
            },
            {
              tag: "Model 03 · Web Studio / Consultant",
              title: "Agency Setup & Referral Payouts",
              icon: GlobeFillIcon,
              featured: false,
              summary:
                "For digital agencies and migration consultants setting up branded business mail alongside client websites.",
              points: [
                "Configure client SPF/DKIM/DMARC, Group Mail & Branded CNAME",
                "Hand direct seat billing cleanly to the client's Workspace Owner",
                "Track active referred client seats in Partner Console",
                "Download transparent commission & payout statements",
              ],
              footer: "Client-Billed + Partner Commission",
            },
          ].map((model) => {
            const Icon = model.icon;
            return (
              <div
                key={model.title}
                className={`group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 sm:p-7 ${
                  model.featured
                    ? "airsend-blue-card text-white shadow-[0_24px_60px_-14px_rgba(0,97,255,0.45)] hover:-translate-y-1.5"
                    : "airsend-soft-shadow border border-carbon-100 bg-white text-carbon-1000 hover:-translate-y-1 hover:border-primary-200"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        model.featured
                          ? "bg-white text-primary-1000"
                          : "bg-primary-50 text-primary-1000 group-hover:bg-primary-1000 group-hover:text-white"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                        model.featured
                          ? "bg-white/18 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      {model.featured && (
                        <SparklesFillIcon className="h-3 w-3 shrink-0" />
                      )}
                      {model.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold">{model.title}</h3>
                  <p
                    className={`mt-2 text-[13px] leading-relaxed ${
                      model.featured ? "text-primary-100" : "text-carbon-600"
                    }`}
                  >
                    {model.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[13px]">
                    {model.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            model.featured
                              ? "text-emerald-300"
                              : "text-primary-1000"
                          }`}
                        />
                        <span
                          className={
                            model.featured ? "text-white/95" : "text-carbon-700"
                          }
                        >
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-6 flex items-center justify-between border-t pt-4 text-[13px] font-extrabold ${
                    model.featured
                      ? "border-white/15 text-white"
                      : "border-carbon-100 text-primary-1000"
                  }`}
                >
                  <span>{model.footer}</span>
                  <CheckCircleFillIcon
                    className={`h-4 w-4 ${
                      model.featured ? "text-emerald-300" : "text-emerald-600"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Governance & Ownership Clarity Strip */}
        <div
          data-reveal="showcase"
          className="airsend-soft-shadow mt-8 overflow-hidden rounded-3xl border border-primary-100 bg-primary-50/50 p-6 sm:p-7"
        >
          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                q: "Who owns the workspace?",
                a: "Always the client organisation. Even when partner-provisioned, each client has an isolated workspace and invited Workspace Owner.",
              },
              {
                q: "Can techs troubleshoot bounces?",
                a: "Yes—via 18-second SMTP 250 delivery timelines in Workspace Delivery without opening private employee mailboxes.",
              },
              {
                q: "What if inbox view is needed?",
                a: "Dual-Gate rule: an authorised AirSend reviewer approves first, then the client's Workspace Owner decides (read-only, ≤ 4 hours).",
              },
              {
                q: "Is the client ever locked in?",
                a: "Never. Clients retain standard IMAP TLS folder access, CSV/vCard contact export, and clean billing handover options.",
              },
            ].map((item) => (
              <div key={item.q} className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000">
                  <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
                  {item.q}
                </div>
                <p className="text-[13px] leading-relaxed text-carbon-700">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
