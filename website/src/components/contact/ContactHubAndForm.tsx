"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  CheckCircleFillIcon,
  ClockFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";
import { ContactQuickHelpAndCta } from "./ContactQuickHelpAndCta";

export type EnquiryTopicId = "sales" | "migration" | "support" | "privacy";

interface DepartmentCardSpec {
  id: EnquiryTopicId;
  num: string;
  badge: string;
  title: string;
  email: string;
  description: string;
  sla: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  formTabLabel: string;
}

const DEPARTMENTS: DepartmentCardSpec[] = [
  {
    id: "sales",
    num: "01",
    badge: "Commercial & Plans",
    title: "Sales & Mixed-Seat Quotes",
    email: BRAND.emails.sales,
    description:
      "Custom mixed $2 / $5 / $15 mailbox quotes, multi-domain sizing, and Enterprise agreements.",
    sla: "1 business day reply",
    icon: LayersFillIcon,
    formTabLabel: "Mixed-Seat Quote",
  },
  {
    id: "migration",
    num: "02",
    badge: "General & Onboarding",
    title: "General & Guided Migration",
    email: BRAND.emails.info,
    description:
      "Zero-downtime cutover planning from Google Workspace, Microsoft 365, cPanel, or IMAP hosts.",
    sla: "Cutover & pilot guidance",
    icon: GlobeFillIcon,
    formTabLabel: "Guided Migration",
  },
  {
    id: "support",
    num: "03",
    badge: "Customer Care",
    title: "Technical & Console Support",
    email: BRAND.emails.support,
    description:
      "Help with SPF/DKIM/DMARC records, Group Mail rosters, Desktop sync, or delivery traces.",
    sla: "Faster via in-app ticket",
    icon: MailFillIcon,
    formTabLabel: "Technical Support",
  },
  {
    id: "privacy",
    num: "04",
    badge: "Trust & Compliance",
    title: "Privacy & Data Governance",
    email: BRAND.emails.privacy,
    description:
      "Questions on 4-hour audited mailbox grants, data handling, retention, and exit portability.",
    sla: "Direct governance desk",
    icon: ShieldCheckFillIcon,
    formTabLabel: "Privacy & Security",
  },
];

const SCOPING_STEPS = [
  {
    num: "01",
    icon: UsersFillIcon,
    title: "Active Employee Headcount",
    sub: "How many colleagues need personal domain mailboxes today.",
  },
  {
    num: "02",
    icon: LayersFillIcon,
    title: "Large-File & Heavy Senders",
    sub: "Roles needing 50 GB Business storage or higher sending allowances.",
  },
  {
    num: "03",
    icon: MailFillIcon,
    title: "Customer-Facing Group Mail",
    sub: "Shared addresses such as sales@, orders@, or support@.",
  },
  {
    num: "04",
    icon: ClockFillIcon,
    title: "Current Host & Target Cutover",
    sub: "Your existing email provider and preferred pilot timeline.",
  },
];

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 transition-colors focus:border-primary-1000 focus:bg-white focus:ring-2 focus:ring-primary-100 focus:outline-none";

export function ContactHubAndForm() {
  const [topic, setTopic] = useState<EnquiryTopicId>("sales");
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  // Shared core identity fields
  const [fullName, setFullName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [companyDomain, setCompanyDomain] = useState<string>("");

  // Category 01 — Mixed-Seat Quote fields
  const [seatRange, setSeatRange] = useState<string>("6 – 15 active mailboxes");
  const [currentHost, setCurrentHost] = useState<string>("Google Workspace");
  const [largeFileStaff, setLargeFileStaff] = useState<string>(
    "1 – 3 power users (50 GB Business)"
  );
  const [groupAddresses, setGroupAddresses] = useState<string>("");
  const [salesNotes, setSalesNotes] = useState<string>("");

  // Category 02 — Guided Migration fields
  const [migrationMailboxes, setMigrationMailboxes] = useState<string>(
    "6 – 15 mailboxes"
  );
  const [migrationTimeline, setMigrationTimeline] = useState<string>(
    "Start 5-Check Pilot this week"
  );
  const [migrationChallenge, setMigrationChallenge] = useState<string>(
    "Zero-downtime MX cutover & DNS setup"
  );
  const [migrationNotes, setMigrationNotes] = useState<string>("");

  // Category 03 — Technical Support fields
  const [customerStatus, setCustomerStatus] = useState<string>(
    "Active Workspace Administrator"
  );
  const [supportProduct, setSupportProduct] = useState<string>(
    "AirSend Workspace Admin & DNS"
  );
  const [issueCategory, setIssueCategory] = useState<string>(
    "SPF, DKIM & DMARC Verification"
  );
  const [ticketReference, setTicketReference] = useState<string>("");
  const [supportDescription, setSupportDescription] = useState<string>("");

  // Category 04 — Privacy & Security fields
  const [organizationName, setOrganizationName] = useState<string>("");
  const [privacyEnquiryType, setPrivacyEnquiryType] = useState<string>(
    "4-Hour Audited Mailbox Access Governance"
  );
  const [privacyServiceScope, setPrivacyServiceScope] = useState<string>(
    "Organization-Wide (Webmail & Workspace)"
  );
  const [privacyDescription, setPrivacyDescription] = useState<string>("");

  // Validation & Submission state
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [enquiryRef, setEnquiryRef] = useState<string>("AS-ENQ-4820");
  const [copiedBrief, setCopiedBrief] = useState<boolean>(false);

  const activeDept =
    DEPARTMENTS.find((d) => d.id === topic) ?? DEPARTMENTS[0];

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => setCopiedEmail(null), 2000);
    } catch {
      setCopiedEmail(email);
    }
  };

  const handleSelectTopic = (nextTopic: EnquiryTopicId) => {
    setTopic(nextTopic);
    setErrorMsg("");
    setSubmitted(false);
  };

  const selectTopicAndScroll = (nextTopic: EnquiryTopicId) => {
    handleSelectTopic(nextTopic);
    const formEl = document.getElementById("enquiry-workbench");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const buildStructuredBrief = (): string => {
    const header = [
      `Reference ID: #${enquiryRef}`,
      `Enquiry Category: ${activeDept.formTabLabel} (${activeDept.title})`,
      `Routed Desk: ${activeDept.email}`,
      `Contact: ${fullName} <${workEmail}>`,
    ];

    if (topic === "sales") {
      return [
        ...header,
        `Company Domain: ${companyDomain || "Not specified"}`,
        `Active Employee Mailboxes: ${seatRange}`,
        `Current Email Provider: ${currentHost}`,
        `Large-File / 50 GB Roles: ${largeFileStaff}`,
        `Shared Group Mail Addresses: ${groupAddresses || "sales@, orders@, support@"}`,
        salesNotes ? `Target Switch Date / Questions: ${salesNotes}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    }

    if (topic === "migration") {
      return [
        ...header,
        `Company Domain: ${companyDomain || "Not specified"}`,
        `Current Email Provider: ${currentHost}`,
        `Number of Mailboxes: ${migrationMailboxes}`,
        `Preferred Migration Timeline: ${migrationTimeline}`,
        `Primary Migration Focus: ${migrationChallenge}`,
        migrationNotes
          ? `Additional Migration Questions: ${migrationNotes}`
          : null,
      ]
        .filter(Boolean)
        .join("\n");
    }

    if (topic === "support") {
      return [
        ...header,
        `Company Domain: ${companyDomain || "Not specified"}`,
        `Customer Status: ${customerStatus}`,
        `Relevant Product / Service: ${supportProduct}`,
        `Issue Category: ${issueCategory}`,
        ticketReference ? `Existing Ticket / Ref ID: ${ticketReference}` : null,
        `Issue Description: ${supportDescription}`,
      ]
        .filter(Boolean)
        .join("\n");
    }

    return [
      ...header,
      `Organization: ${organizationName}`,
      `Enquiry Type: ${privacyEnquiryType}`,
      `Relevant Product or Service: ${privacyServiceScope}`,
      `Privacy / Security Question: ${privacyDescription}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const structuredBrief = buildStructuredBrief();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.trim().includes("@")) {
      setErrorMsg("Please enter your name and a valid work email address.");
      return;
    }

    if ((topic === "sales" || topic === "migration") && !companyDomain.trim()) {
      setErrorMsg(
        "Please enter your company domain so our team can scope your setup accurately."
      );
      return;
    }

    if (topic === "support" && !supportDescription.trim()) {
      setErrorMsg(
        "Please include a brief description of the technical issue (without passwords or codes)."
      );
      return;
    }

    if (
      topic === "privacy" &&
      (!organizationName.trim() || !privacyDescription.trim())
    ) {
      setErrorMsg(
        "Please enter your organization name and describe your privacy or security question."
      );
      return;
    }

    const code = Math.floor(1000 + ((fullName.trim().length * 379 + workEmail.trim().length * 193) % 9000));
    const prefix =
      topic === "sales"
        ? "QT"
        : topic === "migration"
          ? "MG"
          : topic === "support"
            ? "SP"
            : "GV";
    setEnquiryRef(`AS-${prefix}-${code}`);
    setErrorMsg("");
    setSubmitted(true);
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(structuredBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(true);
    }
  };

  const subjectTarget =
    topic === "privacy"
      ? organizationName || fullName
      : companyDomain || fullName;

  const mailtoUrl = `mailto:${activeDept.email}?subject=${encodeURIComponent(
    `[${enquiryRef}] AirSend ${activeDept.formTabLabel} — ${subjectTarget}`
  )}&body=${encodeURIComponent(structuredBrief)}`;

  return (
    <>
      {/* =====================================================================
          SECTION 01 — CONTACT HERO & DEPARTMENT CHANNELS (Approved Composition)
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-b from-primary-50/70 via-white to-white pt-8 pb-14 lg:pt-11 lg:pb-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              data-reveal="up"
              data-delay="0"
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-primary-200/90 bg-white px-3.5 py-1 text-[13px] font-semibold text-carbon-600 shadow-2xs"
            >
              <Link
                href="/"
                className="transition-colors hover:text-primary-1000"
              >
                AirSend Platform
              </Link>
              <span className="text-carbon-300">/</span>
              <span className="font-bold text-carbon-900">
                Contact Sales, Migration &amp; Support
              </span>
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                Direct Human Team
              </span>
            </div>

            <h1
              data-reveal="up"
              data-delay="85"
              className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
            >
              Talk directly with the team{" "}
              <span className="text-primary-1000">behind AirSend.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="150"
              className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Choose a department below for a tailored{" "}
              <strong className="font-semibold text-carbon-1000">
                $2 / $5 / $15 mixed-seat quote
              </strong>
              , guided email migration plan, technical assistance, or privacy
              governance answers.
            </p>
          </div>

          {/* 4-Card Horizontal Direct Department Routing Bar (Compact & Synchronized) */}
          <div
            data-stagger="75"
            className="mt-8 grid items-stretch gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              const isActive = topic === dept.id;
              const isCopied = copiedEmail === dept.email;
              return (
                <div
                  key={dept.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  onClick={() => handleSelectTopic(dept.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectTopic(dept.id);
                    }
                  }}
                  className={`flex min-w-0 cursor-pointer flex-col justify-between rounded-[24px] border p-4 text-left transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "border-primary-1000 bg-[linear-gradient(180deg,#F1F6FF_0%,#FFFFFF_100%)] ring-3 ring-primary-100 shadow-[0_18px_38px_-14px_rgba(0,97,255,0.26)]"
                      : "border-[#E7E7E7] bg-white shadow-2xs hover:-translate-y-0.5 hover:border-primary-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? "bg-primary-1000 text-white shadow-xs"
                              : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="font-mono text-[11px] font-extrabold text-primary-1000">
                          {dept.num}
                        </span>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                          isActive
                            ? "bg-primary-1000 text-white"
                            : "bg-primary-50/80 text-primary-1000 ring-1 ring-primary-100"
                        }`}
                      >
                        {isActive ? "Selected" : dept.badge}
                      </span>
                    </div>

                    <h2 className="mt-3 text-[15px] leading-snug font-extrabold text-carbon-1000">
                      {dept.title}
                    </h2>
                    <p className="mt-1 text-[13px] leading-snug text-carbon-600">
                      {dept.description}
                    </p>

                    {/* Direct Email + High-Visibility Copy Button */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      onKeyDown={(e) => e.stopPropagation()}
                      className={`mt-3 flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-1.5 ${
                        isActive
                          ? "border-primary-200 bg-white"
                          : "border-[#E7E7E7] bg-[#FAFBFD]"
                      }`}
                    >
                      <a
                        href={`mailto:${dept.email}`}
                        className="min-w-0 truncate font-mono text-[13px] font-bold text-primary-1000 hover:underline"
                      >
                        {dept.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(dept.email)}
                        aria-label={`Copy ${dept.email}`}
                        className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold transition-colors ${
                          isCopied
                            ? "bg-emerald-600 text-white"
                            : "border border-[#E7E7E7] bg-white text-carbon-800 hover:border-primary-1000 hover:bg-primary-1000 hover:text-white"
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 stroke-[2.75]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-carbon-100 pt-2.5">
                    <span className="inline-flex min-w-0 items-center gap-1 truncate text-[11px] font-semibold text-carbon-600">
                      <ClockFillIcon className="h-3 w-3 shrink-0 text-primary-1000" />
                      <span className="truncate">{dept.sla}</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectTopicAndScroll(dept.id);
                      }}
                      className="shrink-0 whitespace-nowrap text-[13px] font-extrabold text-primary-1000 hover:underline"
                    >
                      {isActive ? "Active ↓" : "Enquire →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 (#enquiry-workbench) — DIRECT ENQUIRY WORKBENCH
         ===================================================================== */}
      <section
        id="enquiry-workbench"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-22"
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* PART A — LEFT 5 COLUMNS: Blue Tailored Team Scoping Panel */}
          <div
            data-reveal="left"
            className="airsend-blue-card flex min-w-0 flex-col justify-between rounded-[32px] p-6 text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.42)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/16 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                Tailored Team Scoping
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Start with the way your team actually works.
              </h2>

              <p className="mt-3 text-base leading-relaxed text-primary-100">
                You don&apos;t need a complex IT specification to get started.
                Tell us your practical details and we&apos;ll map the clearest
                next step.
              </p>

              <div className="mt-6 space-y-2.5">
                {SCOPING_STEPS.map((item) => {
                  const StepIcon = item.icon;
                  return (
                    <div
                      key={item.num}
                      className="flex items-start gap-3 rounded-2xl border border-white/18 bg-white/10 p-3.5 backdrop-blur-xs"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary-1000 shadow-2xs">
                        <StepIcon className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-white/18 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                            {item.num}
                          </span>
                          <h3 className="text-sm font-extrabold text-white">
                            {item.title}
                          </h3>
                        </div>
                        <p className="mt-0.5 text-[13px] leading-snug text-primary-100">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Official Domain & Social Channels Strip */}
            <div className="mt-6 rounded-2xl border border-white/20 bg-[#0044B8]/45 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="font-bold text-white">
                  Official Channels · {BRAND.domain}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={BRAND.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-primary-1000"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={BRAND.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[13px] font-bold text-white transition-colors hover:bg-white hover:text-primary-1000"
                  >
                    Facebook
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* PART B — RIGHT 7 COLUMNS: Adaptive Direct Enquiry Workbench */}
          <div
            data-reveal="showcase"
            data-delay="100"
            className="flex min-w-0 flex-col lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-[32px] border border-[#E7E7E7] bg-white p-6 sm:p-8">
              <div>
                {/* Workbench Header + Active Department Destination */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Direct Enquiry Workbench · Dept {activeDept.num}
                    </div>
                    <div className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      {activeDept.title}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-primary-50/75 px-3 py-1">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="font-mono text-[13px] font-bold text-primary-1000">
                      {activeDept.email}
                    </span>
                  </div>
                </div>

                {/* 4-Category Segmented Tab Control */}
                <div
                  role="tablist"
                  aria-label="Enquiry Category"
                  className="mt-4 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E7E7E7] bg-[#F7FAFF] p-1.5 sm:grid-cols-4"
                >
                  {DEPARTMENTS.map((d) => {
                    const selected = topic === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => handleSelectTopic(d.id)}
                        className={`rounded-xl px-2.5 py-2 text-center text-[13px] font-extrabold transition-all ${
                          selected
                            ? "bg-primary-1000 text-white shadow-xs"
                            : "text-carbon-700 hover:bg-white hover:text-primary-1000"
                        }`}
                      >
                        {d.formTabLabel}
                      </button>
                    );
                  })}
                </div>

                {!submitted ? (
                  <form
                    key={topic}
                    onSubmit={handleSubmit}
                    className="airsend-panel-enter mt-5 space-y-4"
                  >
                    {/* Contextual Guidance Banners for Support & Privacy Categories */}
                    {topic === "support" && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary-200 bg-primary-50/65 px-4 py-3 text-[13px] text-carbon-800">
                        <div>
                          <strong className="font-extrabold text-carbon-1000">
                            Existing customer?
                          </strong>{" "}
                          Open an authenticated ticket in{" "}
                          <a
                            href={BRAND.portals.workspaceLogin}
                            className="font-extrabold text-primary-1000 underline"
                          >
                            Workspace
                          </a>{" "}
                          or{" "}
                          <a
                            href={BRAND.portals.webmail}
                            className="font-extrabold text-primary-1000 underline"
                          >
                            Webmail
                          </a>{" "}
                          for domain-verified help. Do not send passwords here.
                        </div>
                      </div>
                    )}

                    {topic === "privacy" && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-[13px] text-carbon-800">
                        <div>
                          <strong className="font-extrabold text-carbon-1000">
                            Direct Governance Desk ({BRAND.emails.privacy}):
                          </strong>{" "}
                          Never include passwords, MFA codes, or private mailbox
                          contents in this form.
                        </div>
                      </div>
                    )}

                    {/* GROUP 1: Shared Identity Row (Your Name + Work Email) */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Your Name{" "}
                          <span className="text-primary-1000">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Maya Lin"
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Work Email{" "}
                          <span className="text-primary-1000">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="maya@yourdomain.com"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    {/* CATEGORY 01 — MIXED-SEAT QUOTE CONDITIONAL FIELDS */}
                    {topic === "sales" && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="sales-domain"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Company Domain{" "}
                              <span className="text-primary-1000">*</span>
                            </label>
                            <input
                              id="sales-domain"
                              type="text"
                              required
                              value={companyDomain}
                              onChange={(e) => setCompanyDomain(e.target.value)}
                              placeholder="yourdomain.com"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="sales-seats"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Active Employee Mailboxes
                            </label>
                            <CustomSelect
                              id="sales-seats"
                              value={seatRange}
                              onChange={setSeatRange}
                              options={[
                                "1 – 5 active mailboxes",
                                "6 – 15 active mailboxes",
                                "16 – 50 active mailboxes",
                                "51 – 200 active mailboxes",
                                "200+ Enterprise seats",
                              ]}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="sales-provider"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Current Email Provider
                            </label>
                            <CustomSelect
                              id="sales-provider"
                              value={currentHost}
                              onChange={setCurrentHost}
                              options={[
                                "Google Workspace",
                                "Microsoft 365 / Exchange",
                                "cPanel / Shared Webhost Mail",
                                "Zoho / Other IMAP Host",
                                "Brand-New Domain Setup",
                              ]}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="sales-heavy"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Large-File / 50 GB Roles
                            </label>
                            <CustomSelect
                              id="sales-heavy"
                              value={largeFileStaff}
                              onChange={setLargeFileStaff}
                              options={[
                                "None (Starter $2 & Growth $5 only)",
                                "1 – 3 power users (50 GB Business)",
                                "4 – 10 power users (50 GB Business)",
                                "10+ heavy senders / API / Dedicated IP",
                              ]}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="sales-groups"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Shared Group Mail Addresses Needed
                          </label>
                          <input
                            id="sales-groups"
                            type="text"
                            value={groupAddresses}
                            onChange={(e) => setGroupAddresses(e.target.value)}
                            placeholder="e.g. sales@, orders@, support@, accounts@"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="sales-notes"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Target Switch Date or Specific Questions
                          </label>
                          <textarea
                            id="sales-notes"
                            rows={3}
                            value={salesNotes}
                            onChange={(e) => setSalesNotes(e.target.value)}
                            placeholder="Share your target pilot week, plan mix questions, or multi-domain requirements..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      </>
                    )}

                    {/* CATEGORY 02 — GUIDED MIGRATION CONDITIONAL FIELDS */}
                    {topic === "migration" && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="migration-domain"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Company Domain{" "}
                              <span className="text-primary-1000">*</span>
                            </label>
                            <input
                              id="migration-domain"
                              type="text"
                              required
                              value={companyDomain}
                              onChange={(e) => setCompanyDomain(e.target.value)}
                              placeholder="yourdomain.com"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="migration-provider"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Current Email Provider
                            </label>
                            <CustomSelect
                              id="migration-provider"
                              value={currentHost}
                              onChange={setCurrentHost}
                              options={[
                                "Google Workspace",
                                "Microsoft 365 / Exchange",
                                "cPanel / Shared Webhost Mail",
                                "Zoho / Other IMAP Host",
                                "Multiple Legacy Hosts",
                              ]}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="migration-count"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Number of Mailboxes
                            </label>
                            <CustomSelect
                              id="migration-count"
                              value={migrationMailboxes}
                              onChange={setMigrationMailboxes}
                              options={[
                                "1 – 5 mailboxes (Pilot / Small Team)",
                                "6 – 15 mailboxes",
                                "16 – 50 mailboxes",
                                "51 – 200 mailboxes",
                                "200+ mailboxes (Phased Cutover)",
                              ]}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="migration-timeline"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Preferred Migration Timeline
                            </label>
                            <CustomSelect
                              id="migration-timeline"
                              value={migrationTimeline}
                              onChange={setMigrationTimeline}
                              options={[
                                "Start 5-Check Pilot this week",
                                "Within 2 – 4 weeks",
                                "Next month / End of billing cycle",
                                "Evaluating timeline & DNS readiness",
                              ]}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="migration-challenge"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Current Migration Challenges
                          </label>
                          <CustomSelect
                            id="migration-challenge"
                            value={migrationChallenge}
                            onChange={setMigrationChallenge}
                            options={[
                              "Zero-downtime MX cutover & DNS setup",
                              "Preserving historical folders & contacts",
                              "Replacing shared password inboxes with Group Mail",
                              "Consolidating multiple domains into one Workspace",
                              "Departed staff mailbox archives",
                            ]}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="migration-notes"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Additional Migration Questions
                          </label>
                          <textarea
                            id="migration-notes"
                            rows={3}
                            value={migrationNotes}
                            onChange={(e) => setMigrationNotes(e.target.value)}
                            placeholder="Tell us about shared addresses, aliases, or preferred cutover windows..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      </>
                    )}

                    {/* CATEGORY 03 — TECHNICAL SUPPORT CONDITIONAL FIELDS */}
                    {topic === "support" && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="support-domain"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Company Domain
                            </label>
                            <input
                              id="support-domain"
                              type="text"
                              value={companyDomain}
                              onChange={(e) => setCompanyDomain(e.target.value)}
                              placeholder="yourdomain.com"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="support-status"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Existing AirSend Customer Status
                            </label>
                            <CustomSelect
                              id="support-status"
                              value={customerStatus}
                              onChange={setCustomerStatus}
                              options={[
                                "Active Workspace Administrator",
                                "Active Webmail / Desktop User",
                                "Running 5-Check Team Pilot",
                                "Approved Partner / MSP",
                                "Pre-Signup Technical Evaluator",
                              ]}
                            />
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="support-product"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Relevant Product / Service
                            </label>
                            <CustomSelect
                              id="support-product"
                              value={supportProduct}
                              onChange={setSupportProduct}
                              options={[
                                "AirSend Workspace Admin & DNS",
                                "AirSend Webmail",
                                "AirSend Desktop (Offline Sync)",
                                "IMAP / SMTP & App Passwords",
                                "Email Delivery & Bounce Trace",
                                "Partner Console",
                              ]}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="support-category"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Issue Category
                            </label>
                            <CustomSelect
                              id="support-category"
                              value={issueCategory}
                              onChange={setIssueCategory}
                              options={[
                                "SPF, DKIM & DMARC Verification",
                                "Group Mail Permissions & Routing",
                                "Mailbox Plans, Seats & Billing",
                                "Outbound Delivery / SMTP Bounce",
                                "Desktop Sync or App Password",
                                "Authenticator / Session Access",
                              ]}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="support-ticket-ref"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Optional Reference or Ticket ID
                          </label>
                          <input
                            id="support-ticket-ref"
                            type="text"
                            value={ticketReference}
                            onChange={(e) => setTicketReference(e.target.value)}
                            placeholder="e.g. #TK-1084 (optional)"
                            className={INPUT_CLASS}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="support-desc"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Issue Description{" "}
                            <span className="text-primary-1000">*</span>
                          </label>
                          <textarea
                            id="support-desc"
                            rows={3}
                            required
                            value={supportDescription}
                            onChange={(e) =>
                              setSupportDescription(e.target.value)
                            }
                            placeholder="Describe what you're seeing and any non-sensitive error or SMTP status code..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      </>
                    )}

                    {/* CATEGORY 04 — PRIVACY & SECURITY CONDITIONAL FIELDS */}
                    {topic === "privacy" && (
                      <>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="privacy-org"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Organization{" "}
                              <span className="text-primary-1000">*</span>
                            </label>
                            <input
                              id="privacy-org"
                              type="text"
                              required
                              value={organizationName}
                              onChange={(e) =>
                                setOrganizationName(e.target.value)
                              }
                              placeholder="Kestrel Supply Ltd"
                              className={INPUT_CLASS}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="privacy-type"
                              className="block text-[13px] font-bold text-carbon-900"
                            >
                              Enquiry Type
                            </label>
                            <CustomSelect
                              id="privacy-type"
                              value={privacyEnquiryType}
                              onChange={setPrivacyEnquiryType}
                              options={[
                                "4-Hour Audited Mailbox Access Governance",
                                "Data Privacy, Retention & Export Portability",
                                "Human-Reviewed Opt-In AI Controls",
                                "Security Architecture & Authentication",
                                "Responsible Vulnerability Disclosure",
                              ]}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="privacy-service"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Relevant Product or Service
                          </label>
                          <CustomSelect
                            id="privacy-service"
                            value={privacyServiceScope}
                            onChange={setPrivacyServiceScope}
                            options={[
                              "Organization-Wide (Webmail & Workspace)",
                              "AirSend Workspace Admin & Audit Logs",
                              "AirSend Webmail & Encrypted Storage",
                              "AirSend Desktop & Device Sessions",
                              "Partner Console Client Boundaries",
                            ]}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="privacy-desc"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Description of the Privacy or Security Question{" "}
                            <span className="text-primary-1000">*</span>
                          </label>
                          <textarea
                            id="privacy-desc"
                            rows={4}
                            required
                            value={privacyDescription}
                            onChange={(e) =>
                              setPrivacyDescription(e.target.value)
                            }
                            placeholder="Share your governance, data protection, or security architecture question..."
                            className={INPUT_CLASS}
                          />
                        </div>
                      </>
                    )}

                    {errorMsg && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-semibold text-rose-800">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:bg-primary-900"
                    >
                      <SendFillIcon className="h-4 w-4" />
                      Submit {activeDept.formTabLabel} Enquiry
                    </button>
                  </form>
                ) : (
                  /* SUBMISSION CONFIRMATION EXPERIENCE */
                  <div className="airsend-panel-enter mt-5 space-y-4">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/65 p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <CheckCircleFillIcon className="h-5 w-5 shrink-0 text-emerald-600" />
                          <div className="text-base font-extrabold text-carbon-1000">
                            Enquiry Prepared for {activeDept.title}
                          </div>
                        </div>
                        <span className="rounded-full border border-emerald-300 bg-white px-3 py-0.5 font-mono text-[11px] font-extrabold text-emerald-800">
                          Ref #{enquiryRef}
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] leading-relaxed text-carbon-700">
                        Your{" "}
                        <strong className="font-bold text-carbon-1000">
                          {activeDept.formTabLabel}
                        </strong>{" "}
                        brief is ready for{" "}
                        <strong className="font-mono font-bold text-primary-1000">
                          {activeDept.email}
                        </strong>
                        . Dispatch it in one click via your mail client or copy
                        the formatted brief below.
                      </p>

                      <div className="mt-3 grid gap-2 rounded-xl border border-emerald-200/80 bg-white/90 p-3 text-[13px] sm:grid-cols-3">
                        <div>
                          <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                            Reference ID
                          </div>
                          <div className="font-mono font-extrabold text-carbon-1000">
                            #{enquiryRef}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                            Category
                          </div>
                          <div className="font-extrabold text-carbon-1000">
                            {activeDept.formTabLabel}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                            Expected Response
                          </div>
                          <div className="font-extrabold text-primary-1000">
                            {activeDept.sla}
                          </div>
                        </div>
                      </div>
                    </div>

                    <pre className="overflow-x-auto rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-carbon-900">
                      {structuredBrief}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoUrl}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-primary-900"
                      >
                        Send Email to {activeDept.email}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-primary-200 bg-primary-50 px-4 py-3.5 text-[13px] font-extrabold text-primary-1000 hover:bg-primary-100"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-600" />
                            Copied Brief
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copy Brief
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3.5 text-[13px] font-bold text-carbon-700 hover:border-primary-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Edit
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy & Response-Time Footer Note */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-4 text-[13px] text-carbon-600">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <LockFillIcon className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  Zero marketing list resale · Used solely to answer your enquiry
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-primary-1000">
                  <ClockFillIcon className="h-3.5 w-3.5 shrink-0" />
                  {activeDept.sla}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS 03 & 04: Quick Help Destinations + Contact Conversion CTA */}
      <ContactQuickHelpAndCta
        activeTopic={topic}
        onSelectTopic={selectTopicAndScroll}
      />
    </>
  );
}
