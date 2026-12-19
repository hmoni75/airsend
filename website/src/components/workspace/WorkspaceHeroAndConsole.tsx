"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  KeyRound,
  Webhook,
  FileCode2,
  Receipt,
  CreditCard,
  BarChart3,
  History,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  DashboardFillIcon,
  GlobeFillIcon,
  UsersFillIcon,
  LayersFillIcon,
  ShieldCheckFillIcon,
  LockFillIcon,
  ActivityFillIcon,
  CheckCircleFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

type AdminRoleId = "owner" | "manager" | "support" | "finance";

type ConsoleSectionId =
  | "domains"
  | "api-webhooks"
  | "users-mailboxes"
  | "group-mail"
  | "team-roles"
  | "mailbox-access"
  | "audit-log"
  | "delivery"
  | "billing";

interface RoleProfile {
  id: AdminRoleId;
  label: string;
  costBadge: string;
  actorName: string;
  actorEmail: string;
  summary: string;
  defaultSection: ConsoleSectionId;
  permitted: ConsoleSectionId[];
}

const ADMIN_ROLES: Record<AdminRoleId, RoleProfile> = {
  owner: {
    id: "owner",
    label: "Workspace Owner",
    costBadge: "Full Governance",
    actorName: "Marcus Cole",
    actorEmail: "marcus@kestrelsupply.com",
    summary:
      "Full visibility across Sending, Access Control, Mailbox Access approvals, Linked-Hash Audit Logs, and Billing.",
    defaultSection: "users-mailboxes",
    permitted: [
      "domains",
      "api-webhooks",
      "users-mailboxes",
      "group-mail",
      "team-roles",
      "mailbox-access",
      "audit-log",
      "delivery",
      "billing",
    ],
  },
  manager: {
    id: "manager",
    label: "Office Manager",
    costBadge: "Daily Operations",
    actorName: "Maya Lin",
    actorEmail: "maya@kestrelsupply.com",
    summary:
      "Manages employee mailboxes, seat assignments, and Group Mail rosters. Cannot silently open private inboxes without Owner grant approval.",
    defaultSection: "group-mail",
    permitted: [
      "domains",
      "users-mailboxes",
      "group-mail",
      "mailbox-access",
      "delivery",
    ],
  },
  support: {
    id: "support",
    label: "Support Engineer",
    costBadge: "$0 Non-Mailbox Role",
    actorName: "Dev Malik",
    actorEmail: "dev.ops@kestrelsupply.com",
    summary:
      "Investigates SMTP 250 delivery timelines, bounce trends, DNS alignment, and webhooks—without consuming a paid mailbox seat.",
    defaultSection: "delivery",
    permitted: ["domains", "api-webhooks", "delivery"],
  },
  finance: {
    id: "finance",
    label: "Finance & Billing",
    costBadge: "$0 Non-Mailbox Role",
    actorName: "Priya Nair",
    actorEmail: "accounts-ext@kestrelsupply.com",
    summary:
      "Reviews seat quantities, renewal dates, proration quotes, and downloadable tax invoices—with zero access to mail or domains.",
    defaultSection: "billing",
    permitted: ["billing"],
  },
};

const SIDEBAR_GROUPS: {
  heading: string;
  items: {
    id: ConsoleSectionId;
    label: string;
    subMenuNote: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}[] = [
  {
    heading: "Sending",
    items: [
      {
        id: "domains",
        label: "Domains & DNS",
        subMenuNote: "Mail Domains · SPF/DKIM/DMARC",
        icon: GlobeFillIcon,
      },
      {
        id: "api-webhooks",
        label: "API Keys, Webhooks & Templates",
        subMenuNote: "Scoped Keys · Event Push · v4 Copy",
        icon: FileCode2,
      },
    ],
  },
  {
    heading: "Access Control",
    items: [
      {
        id: "users-mailboxes",
        label: "Users & Mailboxes",
        subMenuNote: "Seats · Quotas · Suspend / Unassign",
        icon: LayersFillIcon,
      },
      {
        id: "group-mail",
        label: "Group Mail",
        subMenuNote: "orders@ · Receive & From: Rules",
        icon: UsersFillIcon,
      },
      {
        id: "team-roles",
        label: "Team & Roles",
        subMenuNote: "Scoped Admin Permissions",
        icon: DashboardFillIcon,
      },
      {
        id: "mailbox-access",
        label: "Mailbox Access",
        subMenuNote: "Max 4-Hr Read-Only Grants",
        icon: LockFillIcon,
      },
      {
        id: "audit-log",
        label: "Audit Log & Activity",
        subMenuNote: "Linked-Hash Tamper Detection",
        icon: History,
      },
    ],
  },
  {
    heading: "Operations & Billing",
    items: [
      {
        id: "delivery",
        label: "Overview & Delivery",
        subMenuNote: "18s SMTP 250 Recipient Trace",
        icon: ActivityFillIcon,
      },
      {
        id: "billing",
        label: "Billing, Plan & Invoices",
        subMenuNote: "Mixed Seats · Proration · PDFs",
        icon: CreditCard,
      },
    ],
  },
];

export function WorkspaceHeroAndConsole() {
  const [activeRole, setActiveRole] = useState<AdminRoleId>("owner");
  const [activeSection, setActiveSection] =
    useState<ConsoleSectionId>("users-mailboxes");

  const roleProfile = ADMIN_ROLES[activeRole];

  const handleRoleSelect = (roleId: AdminRoleId) => {
    const nextRole = ADMIN_ROLES[roleId];
    setActiveRole(roleId);
    if (!nextRole.permitted.includes(activeSection)) {
      setActiveSection(nextRole.defaultSection);
    }
  };

  return (
    <section className="border-b border-primary-100 bg-gradient-to-b from-white via-primary-50/35 to-primary-50/75 pt-10 pb-16 lg:pt-14 lg:pb-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Distinct Command-Center Split Header + Role Persona Switcher */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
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
                Workspace Admin Console
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80">
                <DashboardFillIcon className="h-3 w-3 shrink-0" />
                Role-Scoped Control Plane
              </span>
            </div>

            <h1
              data-reveal="up"
              data-delay="85"
              className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
            >
              Run domains, seats, and delivery{" "}
              <span className="text-primary-1000">from one calm console.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="165"
              className="mt-4 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Workspace dynamically displays only the tools permitted by each
              administrator&apos;s role—so an Office Manager, Support Engineer,
              or Accountant does their job without buying an extra mailbox or
              browsing private employee correspondence.
            </p>
          </div>

          {/* Right Role-Scoping Switcher Card */}
          <div data-reveal="right" data-delay="140" className="lg:col-span-5">
            <div className="airsend-soft-shadow rounded-2xl border border-primary-100 bg-white p-4">
              <div className="flex items-center justify-between text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                <span>Preview Console As Role</span>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10px] font-bold text-primary-1000">
                  {roleProfile.permitted.length} of 9 modules visible
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                {(Object.keys(ADMIN_ROLES) as AdminRoleId[]).map((rKey) => {
                  const r = ADMIN_ROLES[rKey];
                  const selected = activeRole === rKey;
                  return (
                    <button
                      key={rKey}
                      type="button"
                      onClick={() => handleRoleSelect(rKey)}
                      className={`flex flex-col items-start rounded-xl border px-3 py-2 text-left transition-all ${
                        selected
                          ? "border-primary-1000 bg-primary-1000 text-white shadow-xs"
                          : "border-carbon-100 bg-carbon-50/50 text-carbon-800 hover:border-primary-200 hover:bg-primary-50/50"
                      }`}
                    >
                      <span className="text-[13px] font-extrabold">{r.label}</span>
                      <span
                        className={`mt-0.5 font-mono text-[10px] font-semibold ${
                          selected ? "text-primary-100" : "text-carbon-500"
                        }`}
                      >
                        {r.costBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Role-Scoped Workspace Admin Console Frame */}
        <div
          data-reveal="showcase"
          data-delay="210"
          className="airsend-window-shadow mt-10 overflow-hidden rounded-3xl border border-carbon-200/85 bg-white"
        >
          {/* Top Console Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 bg-carbon-50/85 px-5 py-3 text-[13px]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
                <span className="h-2.5 w-2.5 rounded-full bg-carbon-200" />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-carbon-200 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-carbon-800">
                <LockFillIcon className="h-3 w-3 shrink-0 text-emerald-600" />
                workspace.airsend.org · Kestrel Supply Ltd
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-1000">
                Signed in as <strong>{roleProfile.actorName}</strong> (
                {roleProfile.label})
              </span>
              <a
                href={BRAND.portals.workspaceRegister}
                className="inline-flex items-center gap-1 rounded-lg bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white transition-colors hover:bg-primary-900"
              >
                Create Workspace
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Role Scope Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary-100 bg-primary-50/60 px-5 py-2.5 text-[13px]">
            <span className="font-medium text-carbon-800">
              <strong className="font-extrabold text-primary-1000">
                Active Role Scope ({roleProfile.label}):
              </strong>{" "}
              {roleProfile.summary}
            </span>
            <span className="font-mono text-[11px] font-semibold text-carbon-500">
              {roleProfile.actorEmail}
            </span>
          </div>

          {/* Main 2-Column Console Body */}
          <div className="grid divide-y divide-carbon-100 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Dynamic Role-Scoped Navigation Tree */}
            <div className="bg-carbon-50/35 p-4 lg:col-span-4">
              <div className="space-y-4">
                {SIDEBAR_GROUPS.map((group) => (
                  <div key={group.heading}>
                    <div className="px-2.5 text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                      {group.heading}
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const allowed = roleProfile.permitted.includes(item.id);
                        const active = activeSection === item.id && allowed;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            disabled={!allowed}
                            onClick={() => allowed && setActiveSection(item.id)}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-all ${
                              active
                                ? "bg-primary-1000 text-white shadow-xs"
                                : allowed
                                  ? "text-carbon-900 hover:bg-primary-50 hover:text-primary-1000"
                                  : "cursor-not-allowed opacity-40"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  active
                                    ? "text-white"
                                    : allowed
                                      ? "text-primary-1000"
                                      : "text-carbon-400"
                                }`}
                              />
                              <div>
                                <div className="text-[13px] font-extrabold">
                                  {item.label}
                                </div>
                                <div
                                  className={`text-[10px] ${
                                    active
                                      ? "text-primary-100"
                                      : "text-carbon-500"
                                  }`}
                                >
                                  {item.subMenuNote}
                                </div>
                              </div>
                            </div>
                            {!allowed && (
                              <span className="rounded bg-carbon-100 px-1.5 py-0.5 text-[9px] font-bold text-carbon-500 uppercase">
                                Hidden
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Active Workspace Module View */}
            <div
              key={`${activeRole}-${activeSection}`}
              className="airsend-panel-enter flex flex-col justify-between p-5 sm:p-7 lg:col-span-8"
            >
              {activeSection === "users-mailboxes" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Access Control · Users &amp; Mailboxes
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Mailboxes, Assigned Seats &amp; Storage Quotas
                      </h2>
                    </div>
                    <span className="rounded-xl bg-primary-50 px-3 py-1.5 font-mono text-[13px] font-extrabold text-primary-1000">
                      10 Paid Seats · 2 Spare · 2 Preserved ($0)
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {[
                      {
                        user: "Maya Lin",
                        addr: "maya@kestrelsupply.com",
                        plan: "Growth ($5)",
                        usage: "6.2 / 15 GB",
                        state: "Active · MFA On",
                        pillClass: "bg-primary-50 text-primary-1000",
                      },
                      {
                        user: "Elena Rostova",
                        addr: "elena@kestrelsupply.com",
                        plan: "Business ($15)",
                        usage: "28.4 / 50 GB",
                        state: "Active · Large Files",
                        pillClass: "bg-primary-1000 text-white",
                      },
                      {
                        user: "Theo Patel",
                        addr: "theo@kestrelsupply.com",
                        plan: "Starter ($2)",
                        usage: "1.1 / 5 GB",
                        state: "Active · MFA On",
                        pillClass: "bg-carbon-100 text-carbon-800",
                      },
                      {
                        user: "Samira Khan (Departed)",
                        addr: "samira@kestrelsupply.com",
                        plan: "Unassigned ($0)",
                        usage: "4.3 GB Preserved",
                        state: "Server Closed · History Kept",
                        pillClass: "bg-emerald-50 text-emerald-700",
                      },
                    ].map((row) => (
                      <div
                        key={row.addr}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-carbon-100 bg-carbon-50/35 p-3.5 text-[13px]"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-carbon-1000">
                              {row.user}
                            </span>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${row.pillClass}`}
                            >
                              {row.plan}
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-carbon-600">
                            {row.addr}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-mono font-bold text-carbon-900">
                            {row.usage}
                          </div>
                          <div className="text-[11px] text-carbon-500">
                            {row.state}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "domains" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Sending · Domains &amp; DNS
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Connected Domains, Authentication &amp; Custom Webmail
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[13px] font-extrabold text-emerald-700">
                      <CheckCircleFillIcon className="h-3.5 w-3.5" />
                      All DNS Records Verified
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        rec: "SPF Record",
                        host: "kestrelsupply.com",
                        val: "v=spf1 include:spf.airsend.org -all",
                      },
                      {
                        rec: "DKIM (2048-bit)",
                        host: "as1._domainkey.kestrelsupply.com",
                        val: "Active cryptographic signing key",
                      },
                      {
                        rec: "DMARC Alignment",
                        host: "_dmarc.kestrelsupply.com",
                        val: "v=DMARC1; p=quarantine; pct=100",
                      },
                      {
                        rec: "Branded Webmail Hostname",
                        host: "webmail.kestrelsupply.com",
                        val: "Managed TLS Certificate · Logo Active",
                      },
                    ].map((dns) => (
                      <div
                        key={dns.rec}
                        className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[13px] font-extrabold text-carbon-1000">
                            {dns.rec}
                          </span>
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                            Verified
                          </span>
                        </div>
                        <div className="mt-1 font-mono text-[11px] font-semibold text-primary-1000">
                          {dns.host}
                        </div>
                        <div className="mt-1 font-mono text-[10px] text-carbon-600">
                          {dns.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "api-webhooks" && (
                <div>
                  <div className="border-b border-carbon-100 pb-4">
                    <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                      Sending · API Keys, Webhooks &amp; Templates
                    </div>
                    <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      Scoped Credentials, Event Push &amp; Versioned Copy
                    </h2>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4 text-[13px]">
                      <div className="flex items-center gap-2.5">
                        <KeyRound className="h-4 w-4 text-primary-1000" />
                        <div>
                          <div className="font-extrabold text-carbon-1000">
                            ERP Order Dispatch Key
                          </div>
                          <div className="font-mono text-[11px] text-carbon-600">
                            ask_live_kestrel_erp_9f2a · Scope: send:templates
                          </div>
                        </div>
                      </div>
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        Domain-Locked
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-carbon-50/40 p-4 text-[13px]">
                      <div className="flex items-center gap-2.5">
                        <Webhook className="h-4 w-4 text-primary-1000" />
                        <div>
                          <div className="font-extrabold text-carbon-1000">
                            https://erp.kestrelsupply.com/webhooks/airsend
                          </div>
                          <div className="text-[11px] text-carbon-600">
                            Events: message.delivered, message.bounced,
                            message.deferred
                          </div>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-primary-1000">
                        HTTP 200 (99.98%)
                      </span>
                    </div>

                    <div className="rounded-2xl border border-primary-100 bg-primary-50/45 p-4 text-[13px]">
                      <span className="font-extrabold text-carbon-1000">
                        Email Templates:
                      </span>{" "}
                      <span className="text-carbon-700">
                        4 versioned operational templates active (
                        <span className="font-mono">
                          dispatch-confirmation v4
                        </span>
                        , <span className="font-mono">invoice-pdf v2</span>).
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "group-mail" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Access Control · Group Mail
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Shared Team Addresses Without Shared Passwords
                      </h2>
                    </div>
                    <span className="rounded-full bg-primary-50 px-3 py-1 text-[13px] font-extrabold text-primary-1000">
                      3 Active Groups
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {[
                      {
                        addr: "orders@kestrelsupply.com",
                        recv: "4 members receive",
                        send: "3 authorised to reply From: Orders",
                      },
                      {
                        addr: "sales@kestrelsupply.com",
                        recv: "3 members receive",
                        send: "2 authorised to reply From: Sales",
                      },
                      {
                        addr: "support@kestrelsupply.com",
                        recv: "2 members receive",
                        send: "2 authorised to reply From: Support",
                      },
                    ].map((g) => (
                      <div
                        key={g.addr}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-carbon-50/35 p-4 text-[13px]"
                      >
                        <div className="font-mono font-extrabold text-carbon-1000">
                          {g.addr}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 font-bold">
                          <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-primary-1000">
                            {g.recv}
                          </span>
                          <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700">
                            {g.send}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "team-roles" && (
                <div>
                  <div className="border-b border-carbon-100 pb-4">
                    <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                      Access Control · Team &amp; Roles
                    </div>
                    <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      Least-Privilege Admin Assignments (Including $0 Roles)
                    </h2>
                  </div>

                  <div className="mt-4 space-y-2.5 text-[13px]">
                    {[
                      {
                        person: "Marcus Cole",
                        role: "Workspace Owner",
                        seat: "Growth Seat ($5)",
                        scope: "Full workspace, billing & access-grant decisions",
                      },
                      {
                        person: "Maya Lin",
                        role: "Office Manager",
                        seat: "Growth Seat ($5)",
                        scope: "Mailboxes, seat moves & Group Mail rosters",
                      },
                      {
                        person: "Dev Malik",
                        role: "Support Engineer",
                        seat: "No Mailbox ($0)",
                        scope: "SMTP delivery logs, bounces, DNS & webhooks",
                      },
                      {
                        person: "Priya Nair",
                        role: "Billing & Invoices",
                        seat: "No Mailbox ($0)",
                        scope: "Plan quantities, renewal quotes & PDF invoices",
                      },
                    ].map((r) => (
                      <div
                        key={r.person}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-carbon-50/35 p-3.5"
                      >
                        <div>
                          <span className="font-extrabold text-carbon-1000">
                            {r.person}
                          </span>{" "}
                          <span className="rounded-md bg-primary-50 px-2 py-0.5 text-[10px] font-extrabold text-primary-1000">
                            {r.role}
                          </span>
                          <div className="mt-0.5 text-[11px] text-carbon-600">
                            {r.scope}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-bold text-emerald-700">
                          {r.seat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "mailbox-access" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Access Control · Mailbox Access
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Time-Capped Read-Only Grants (Max 4 Hours)
                      </h2>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[13px] font-extrabold text-emerald-700">
                      0 Active Grants Right Now
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-[13px]">
                    <div className="rounded-2xl border border-primary-100 bg-primary-50/50 p-4">
                      <div className="font-extrabold text-carbon-1000">
                        Strict Console Governance Rule
                      </div>
                      <p className="mt-1 leading-relaxed text-carbon-700">
                        Admin roles never grant silent inbox reading. Opening a
                        mailbox in Workspace requires a single-mailbox,
                        read-only grant capped at <strong>4 hours</strong>,
                        approved by the Workspace Owner (with{" "}
                        <strong>dual-gate AirSend reviewer + Owner</strong>{" "}
                        approval for any staff/partner support request) and
                        revocable early at any second.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-carbon-900">
                          Last Grant · Ticket #INC-204 (samira@kestrelsupply.com)
                        </span>
                        <span className="rounded bg-carbon-200/70 px-2 py-0.5 font-mono text-[10px] font-bold text-carbon-700">
                          Revoked Early (38m)
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-carbon-600">
                        Approved by Marcus Cole · Reason: Retrieve signed Q3
                        supplier addendum · Recorded in Linked-Hash Audit Log.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "audit-log" && (
                <div>
                  <div className="border-b border-carbon-100 pb-4">
                    <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                      Access Control · Audit Log &amp; Activity
                    </div>
                    <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      Tamper-Evident Linked-Hash Administrative Trail
                    </h2>
                  </div>

                  <div className="mt-4 space-y-2.5 font-mono text-[11px]">
                    {[
                      {
                        evt: "mailbox_access.revoked_early",
                        actor: "marcus@kestrelsupply.com",
                        hash: "sha256:9d4f...c81a <- prev:4b12...e09f",
                      },
                      {
                        evt: "mailbox.seat_upgraded (Growth -> Business)",
                        actor: "maya@kestrelsupply.com",
                        hash: "sha256:4b12...e09f <- prev:7e83...11d4",
                      },
                      {
                        evt: "domain.dmarc_verified (kestrelsupply.com)",
                        actor: "dev.ops@kestrelsupply.com",
                        hash: "sha256:7e83...11d4 <- prev:1a05...88b2",
                      },
                    ].map((log) => (
                      <div
                        key={log.hash}
                        className="rounded-2xl border border-carbon-100 bg-carbon-50/45 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-carbon-1000">
                            {log.evt}
                          </span>
                          <span className="text-primary-1000">{log.actor}</span>
                        </div>
                        <div className="mt-1 text-[10px] text-emerald-700">
                          Chain Integrity Verified · {log.hash}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "delivery" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Operations · Overview &amp; Delivery
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Workspace Sending Health &amp; Recipient SMTP Traces
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 font-mono text-[13px] font-extrabold text-emerald-700">
                      <BarChart3 className="h-3.5 w-3.5" />
                      99.4% Delivered (30d)
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3 text-[13px]">
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                      <div className="text-[11px] text-carbon-500">
                        Recipient Pool Used
                      </div>
                      <div className="mt-1 font-mono text-base font-extrabold text-carbon-1000">
                        4,180 / 50,000
                      </div>
                    </div>
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                      <div className="text-[11px] text-carbon-500">
                        Median Acceptance
                      </div>
                      <div className="mt-1 font-mono text-base font-extrabold text-emerald-700">
                        3.2 sec
                      </div>
                    </div>
                    <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                      <div className="text-[11px] text-carbon-500">
                        Inbox Content Opened
                      </div>
                      <div className="mt-1 font-mono text-base font-extrabold text-primary-1000">
                        0 messages
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/45 p-3.5 text-[13px]">
                    <div className="flex items-center justify-between font-mono">
                      <span className="font-bold text-carbon-1000">
                        riley.chen@meridianretail.co.uk
                      </span>
                      <span className="font-extrabold text-emerald-700">
                        SMTP 250 · Accepted in 3.4s
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-carbon-600">
                      Created → Queued → Processing TLS 1.3 → Delivered to
                      mx1.meridianretail.co.uk
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "billing" && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-4">
                    <div>
                      <div className="text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                        Operations · Billing, Plan &amp; Invoices
                      </div>
                      <h2 className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                        Mixed-Seat Subscription &amp; Downloadable Invoices
                      </h2>
                    </div>
                    <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[13px] font-extrabold text-primary-1000">
                      $48 / month · Direct Billing
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-[13px]">
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                        <div className="font-bold text-carbon-700">
                          Starter Seats
                        </div>
                        <div className="mt-1 font-mono text-sm font-extrabold text-carbon-1000">
                          4 × $2 = $8
                        </div>
                      </div>
                      <div className="rounded-2xl border border-primary-200 bg-primary-50/45 p-3.5">
                        <div className="font-bold text-primary-1000">
                          Growth Seats
                        </div>
                        <div className="mt-1 font-mono text-sm font-extrabold text-primary-1000">
                          5 × $5 = $25
                        </div>
                      </div>
                      <div className="rounded-2xl border border-carbon-100 bg-carbon-50/40 p-3.5">
                        <div className="font-bold text-carbon-700">
                          Business Seats
                        </div>
                        <div className="mt-1 font-mono text-sm font-extrabold text-carbon-1000">
                          1 × $15 = $15
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-carbon-100 bg-white p-3.5">
                      <div className="flex items-center gap-2">
                        <Receipt className="h-4 w-4 text-primary-1000" />
                        <span className="font-bold text-carbon-900">
                          Invoice #INV-2026-1201 · Coverage Dec 1 – Dec 31
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-extrabold text-emerald-700">
                        Paid · PDF Ready
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom Console Governance Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary-100 bg-primary-50/55 px-4 py-2.5 text-[11px] font-semibold text-primary-1000">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Zero Silent Inbox Browsing: Admin roles govern domains, seats,
                  and delivery—not private mail content.
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-carbon-600">
                  <MailFillIcon className="h-3 w-3 text-primary-1000" />
                  PostgreSQL RLS Isolated
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
