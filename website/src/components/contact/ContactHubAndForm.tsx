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
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  ClockFillIcon,
  DashboardFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  SendFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type EnquiryTopicId = "sales" | "migration" | "support" | "privacy";

interface DepartmentCardSpec {
  id: EnquiryTopicId;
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
    badge: "Commercial & Plans",
    title: "Sales & Mixed-Seat Quotes",
    email: BRAND.emails.sales,
    description:
      "Custom mixed Starter/Growth/Business quotes, multi-domain sizing, and Enterprise agreements.",
    sla: "Replies within 1 business day",
    icon: LayersFillIcon,
    formTabLabel: "Mixed-Seat Quote",
  },
  {
    id: "migration",
    badge: "General & Onboarding",
    title: "General & Guided Migration",
    email: BRAND.emails.info,
    description:
      "Zero-downtime cutover planning from Google Workspace, Microsoft 365, cPanel, or IMAP hosts.",
    sla: "Cutover & Partner enquiries",
    icon: GlobeFillIcon,
    formTabLabel: "Guided Migration",
  },
  {
    id: "support",
    badge: "Customer Care",
    title: "Technical & Console Support",
    email: BRAND.emails.support,
    description:
      "Help with SPF/DKIM/DMARC records, Group Mail rosters, Desktop sync, or SMTP delivery traces.",
    sla: "Faster via in-app ticket",
    icon: MailFillIcon,
    formTabLabel: "Technical Support",
  },
  {
    id: "privacy",
    badge: "Trust & Compliance",
    title: "Privacy & Data Governance",
    email: BRAND.emails.privacy,
    description:
      "Questions on 4-hour audited mailbox grants, data handling, retention, and privacy commitments.",
    sla: "Direct governance desk",
    icon: ShieldCheckFillIcon,
    formTabLabel: "Privacy & Security",
  },
];

export function ContactHubAndForm() {
  const [topic, setTopic] = useState<EnquiryTopicId>("sales");
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const [fullName, setFullName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [companyDomain, setCompanyDomain] = useState<string>("");
  const [seatRange, setSeatRange] = useState<string>("6 – 15 active mailboxes");
  const [currentHost, setCurrentHost] = useState<string>("Google Workspace");
  const [largeFileStaff, setLargeFileStaff] = useState<string>(
    "1 – 3 power users (50 GB Business)"
  );
  const [groupAddresses, setGroupAddresses] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);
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

  const selectTopicAndScroll = (nextTopic: EnquiryTopicId) => {
    setTopic(nextTopic);
    setSubmitted(false);
    const formEl = document.getElementById("enquiry-workbench");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const structuredBrief = [
    `Topic: ${activeDept.title}`,
    `Contact: ${fullName} <${workEmail}>`,
    `Company Domain: ${companyDomain || "Not specified"}`,
    `Active Mailboxes: ${seatRange}`,
    `Large-File / Heavy Roles: ${largeFileStaff}`,
    `Current Email Provider: ${currentHost}`,
    `Shared Team Addresses: ${groupAddresses || "orders@, sales@, support@"}`,
    notes ? `Notes & Target Switch Date: ${notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.includes("@")) {
      setErrorMsg("Please provide your full name and a valid work email address.");
      return;
    }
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

  const mailtoUrl = `mailto:${activeDept.email}?subject=${encodeURIComponent(
    `AirSend ${activeDept.formTabLabel} — ${companyDomain || fullName}`
  )}&body=${encodeURIComponent(structuredBrief)}`;

  return (
    <>
      {/* SECTION 1: Distinct Centered Concierge Header + 4-Department Direct Routing Bar */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-gradient-to-b from-primary-50/70 via-white to-white pt-8 pb-14 lg:pt-11 lg:pb-18">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              data-reveal="up"
              data-delay="0"
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-primary-200/90 bg-white px-3.5 py-1 text-[13px] font-semibold text-carbon-600 shadow-2xs"
            >
              <Link href="/" className="transition-colors hover:text-primary-1000">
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
              className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
            >
              Talk directly with the team{" "}
              <span className="text-primary-1000">behind AirSend.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="165"
              className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Share how your organisation handles customer email today for a
              tailored{" "}
              <strong className="font-semibold text-carbon-1000">
                $2 / $5 / $15 mixed-seat quote
              </strong>{" "}
              and zero-downtime migration plan—or reach our support engineers
              directly.
            </p>
          </div>

          {/* 4-Card Horizontal Direct Department Routing Bar */}
          <div
            data-stagger="80"
            className="mt-9 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {DEPARTMENTS.map((dept) => {
              const Icon = dept.icon;
              const isActive = topic === dept.id;
              const isCopied = copiedEmail === dept.email;
              return (
                <div
                  key={dept.id}
                  className={`flex flex-col justify-between rounded-3xl border p-5 transition-all duration-200 ${
                    isActive
                      ? "border-primary-1000 bg-primary-50/55 shadow-[0_18px_42px_-14px_rgba(0,97,255,0.22)]"
                      : "airsend-soft-shadow border-carbon-100 bg-white hover:-translate-y-1 hover:border-primary-200"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isActive
                            ? "bg-primary-1000 text-white"
                            : "bg-primary-50 text-primary-1000"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-100">
                        {dept.badge}
                      </span>
                    </div>

                    <h2 className="mt-4 text-base font-extrabold text-carbon-1000">
                      {dept.title}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                      {dept.description}
                    </p>

                    {/* Direct Email + 1-Click Copy */}
                    <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-carbon-200/80 bg-white px-3 py-2">
                      <a
                        href={`mailto:${dept.email}`}
                        className="truncate font-mono text-[13px] font-bold text-primary-1000 hover:underline"
                      >
                        {dept.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(dept.email)}
                        aria-label={`Copy ${dept.email}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-carbon-50 px-2 py-1 text-[11px] font-bold text-carbon-700 transition-colors hover:bg-primary-50 hover:text-primary-1000"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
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

                  <div className="mt-4 flex items-center justify-between border-t border-carbon-100 pt-3 text-[13px]">
                    <span className="text-[11px] font-semibold text-carbon-500">
                      {dept.sla}
                    </span>
                    <button
                      type="button"
                      onClick={() => selectTopicAndScroll(dept.id)}
                      className="font-extrabold text-primary-1000 hover:underline"
                    >
                      {isActive ? "Selected ↓" : "Message →"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2 (#enquiry-workbench): "Start With the Way Your Team Works" + Interactive Enquiry Form */}
      <section
        id="enquiry-workbench"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-22"
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 5 Columns: Royal Blue "Start With the Way Your Team Works" Scoping Checklist */}
          <div
            data-reveal="left"
            className="airsend-blue-card flex flex-col justify-between rounded-[32px] p-6 text-white shadow-[0_24px_60px_-16px_rgba(0,97,255,0.42)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/16 px-3.5 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
                <FileCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
                Tailored Team Scoping
              </span>
              <h2 className="mt-4 text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                Start with the way your team actually works.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-primary-100">
                You do not need a complex IT specification to get started. Tell
                us four practical details and we will map the cleanest seat mix
                and transition schedule:
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    num: "01",
                    title: "Active employee headcount",
                    sub: "How many people need personal company mailboxes today?",
                  },
                  {
                    num: "02",
                    title: "Large-file & heavy senders",
                    sub: "Which designers, leads, or ops staff need 50 GB Business seats?",
                  },
                  {
                    num: "03",
                    title: "Customer-facing Group Mail",
                    sub: "Which shared addresses (orders@, sales@, support@) do buyers email?",
                  },
                  {
                    num: "04",
                    title: "Current host & target cutover",
                    sub: "Which email host are you moving from, and when would you like to run your 30-minute pilot?",
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white font-mono text-[11px] font-extrabold text-primary-1000">
                      {item.num}
                    </span>
                    <div>
                      <div className="text-[13px] font-extrabold text-white">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[13px] leading-snug text-primary-100">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Official Domain & Social Community Footer */}
            <div className="mt-6 rounded-2xl border border-white/18 bg-white/10 p-4">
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

          {/* Right 7 Columns: Interactive Sales, Migration & Support Enquiry Workbench */}
          <div
            data-reveal="showcase"
            data-delay="100"
            className="flex flex-col lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-[32px] border border-primary-100 bg-white p-6 sm:p-8">
              <div>
                {/* Topic Switcher Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                  <div>
                    <div className="text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Direct Enquiry Workbench
                    </div>
                    <div className="mt-0.5 text-lg font-extrabold text-carbon-1000">
                      Routing to:{" "}
                      <span className="font-mono text-primary-1000">
                        {activeDept.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {DEPARTMENTS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setTopic(d.id);
                          setSubmitted(false);
                        }}
                        className={`rounded-xl px-3 py-1.5 text-[13px] font-bold transition-all ${
                          topic === d.id
                            ? "bg-primary-1000 text-white shadow-2xs"
                            : "border border-carbon-200 bg-carbon-50/70 text-carbon-700 hover:border-primary-200 hover:text-primary-1000"
                        }`}
                      >
                        {d.formTabLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {!submitted ? (
                  <form
                    onSubmit={handleSubmit}
                    className="airsend-panel-enter mt-5 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Maya Lin"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="maya@yourdomain.com"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-domain"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Company Domain
                        </label>
                        <input
                          id="contact-domain"
                          type="text"
                          value={companyDomain}
                          onChange={(e) => setCompanyDomain(e.target.value)}
                          placeholder="yourdomain.com"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-seats"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Active Employee Mailboxes
                        </label>
                        <CustomSelect
                          id="contact-seats"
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
                          htmlFor="contact-provider"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Current Email Provider
                        </label>
                        <CustomSelect
                          id="contact-provider"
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
                          htmlFor="contact-heavy"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Large-File / 50 GB Roles
                        </label>
                        <CustomSelect
                          id="contact-heavy"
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
                        htmlFor="contact-groups"
                        className="block text-[13px] font-bold text-carbon-900"
                      >
                        Shared Group Mail Addresses Needed
                      </label>
                      <input
                        id="contact-groups"
                        type="text"
                        value={groupAddresses}
                        onChange={(e) => setGroupAddresses(e.target.value)}
                        placeholder="e.g. orders@, sales@, support@, accounts@"
                        className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-notes"
                        className="block text-[13px] font-bold text-carbon-900"
                      >
                        Target Switch Date or Specific Questions
                      </label>
                      <textarea
                        id="contact-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share your target pilot week, custom domain questions, or anything our team should prepare..."
                        className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm leading-relaxed text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                      />
                    </div>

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
                      Prepare {activeDept.formTabLabel} Enquiry
                    </button>
                  </form>
                ) : (
                  <div className="airsend-panel-enter mt-5 space-y-4">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
                      <div className="flex items-center gap-2.5">
                        <CheckCircleFillIcon className="h-5 w-5 shrink-0 text-emerald-600" />
                        <div className="text-base font-extrabold text-carbon-1000">
                          Enquiry Brief Ready for {activeDept.email}
                        </div>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-700">
                        Your team configuration brief is formatted below. Send
                        it directly in your default mail client or copy the
                        brief in one click.
                      </p>
                    </div>

                    <pre className="overflow-x-auto rounded-2xl border border-carbon-200 bg-carbon-50/70 p-4 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-carbon-900">
                      {structuredBrief}
                    </pre>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoUrl}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-primary-900"
                      >
                        Open Email to {activeDept.email}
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
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-carbon-200 bg-white px-4 py-3.5 text-[13px] font-bold text-carbon-700 hover:border-primary-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Edit
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy & No-Ad-Profiling Footer Note */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-4 text-[13px] text-carbon-600">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <LockFillIcon className="h-3.5 w-3.5 text-emerald-600" />
                  Zero marketing list resale · Used solely to answer your enquiry
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-primary-1000">
                  <ClockFillIcon className="h-3.5 w-3.5" />
                  Human reply · 1 business day
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Built-In Console Support Tickets, Pilot & Partner Fast-Paths */}
      <section className="border-t border-primary-100 bg-primary-50/45 py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
            >
              <DashboardFillIcon className="h-3.5 w-3.5 shrink-0" />
              Faster Paths for Existing Teams &amp; Evaluators
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              Built-in ticketing inside the product—{" "}
              <span className="text-primary-1000">
                plus self-serve pilot tools.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Already running an AirSend workspace or evaluating for a client?
              Jump straight to the fastest operating surface below.
            </p>
          </div>

          <div
            data-stagger="90"
            className="mt-10 grid items-stretch gap-6 lg:grid-cols-3"
          >
            {/* Card 1: In-Product Support Tickets */}
            <div className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                    <MailFillIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                    Fastest for Users
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                  Open Tickets in Webmail or Workspace
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                  Signed-in employees and administrators can open and track
                  support tickets directly inside AirSend Webmail or Workspace
                  with verified domain context pre-attached.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-carbon-100 pt-4 text-[13px] font-extrabold text-primary-1000">
                <a
                  href={BRAND.portals.workspaceLogin}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Workspace Sign In
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <span className="text-carbon-300">·</span>
                <a
                  href={BRAND.portals.webmail}
                  className="inline-flex items-center gap-1 hover:underline"
                >
                  Webmail Sign In
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Card 2: 30-Minute 5-Check Team Pilot */}
            <div className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                    <UsersFillIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                    30-Min Self-Test
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                  Run the 5-Check Team Pilot Today
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                  Prefer testing hands-on before booking a call? Verify Group
                  Mail replies, Outbox edits, mixed-seat quotes, SMTP 250
                  traces, and 4-hour grants with 1 pilot seat.
                </p>
              </div>

              <div className="mt-5 border-t border-carbon-100 pt-4">
                <Link
                  href="/migration#pilot"
                  className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary-1000 hover:underline"
                >
                  Open 5-Check Pilot Playbook
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Card 3: #101010 Carbon Partner & Community Desk */}
            <div className="airsend-carbon-card flex flex-col justify-between rounded-3xl p-6 text-white sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-1000/25 text-primary-400">
                    <BriefcaseFillIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-300">
                    MSPs &amp; Agencies
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-white">
                  Partner Desk &amp; Buyer FAQ
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-carbon-300">
                  Explore consolidated client billing and referral commissions
                  on our Partners page, or browse instant technical answers on
                  aliases, offline travel, and exit portability.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/12 pt-4 text-[13px] font-extrabold text-primary-400">
                <Link
                  href="/partners"
                  className="inline-flex items-center gap-1 hover:text-primary-300 hover:underline"
                >
                  Partner Programme
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <span className="text-carbon-600">·</span>
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1 hover:text-primary-300 hover:underline"
                >
                  Buyer FAQ
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Separated Vibrant #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-22">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Self-Serve Ready · Plans From $2 / Seat / Month
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Ready to test AirSend on your domain right now?
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Create your workspace in minutes, verify SPF, DKIM, and DMARC with
            guided checks, and mix seat plans employee by employee.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Your Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing#calculator"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Estimate Mixed-Seat Bill
            </Link>
            <Link
              href="/migration"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              4-Step Migration Guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
