"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  KeyRound,
  RotateCcw,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  ActivityFillIcon,
  BriefcaseFillIcon,
  CheckCircleFillIcon,
  ClockFillIcon,
  FileCheckFillIcon,
  GlobeFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type ApplicationStep = "profile" | "otp" | "submitted";

const PARTNER_FAQS = [
  {
    q: "Does a partner-provisioned client still own their Workspace and domain?",
    a: "Yes. When an approved partner provisions a client through Partner Console, the client organization receives its own isolated Workspace and invited Workspace Owner role—retaining legal ownership, governance authority, and full IMAP, CSV, and vCard portability.",
  },
  {
    q: "How do technicians troubleshoot email delivery without reading client mail?",
    a: "Through Workspace Delivery timelines. Technicians inspect Created → Queued → Processing TLS → SMTP 250 or 550 events from delivery metadata alone, resolving delivery questions without opening private employee correspondence.",
  },
  {
    q: "What if a client explicitly asks an MSP to inspect one employee mailbox?",
    a: "AirSend enforces Dual-Gate Approval for partner and support personnel: an authorised AirSend reviewer screens the scoped request first, and the client's own Workspace Owner makes the final approval decision. Approved grants are read-only, limited to 1 mailbox for up to 4 hours, audit-logged, and revocable early.",
  },
  {
    q: "Can we run consolidated partner billing and referral commissions across clients?",
    a: "Yes. Inside partner.airsend.org you can manage clients on consolidated partner seat billing alongside direct-billed agency referrals, while tracking active client seats and applicable commission or payout statements in one console.",
  },
];

export function PartnersAdvantagesAndApply() {
  const [appStep, setAppStep] = useState<ApplicationStep>("profile");
  const [companyName, setCompanyName] = useState<string>("");
  const [websiteUrl, setWebsiteUrl] = useState<string>("");
  const [partnerType, setPartnerType] = useState<string>(
    "Managed Service Provider (MSP)"
  );
  const [billingPref, setBillingPref] = useState<string>("Partner Billing");
  const [seatHorizon, setSeatHorizon] = useState<string>(
    "50 – 250 client seats"
  );
  const [contactName, setContactName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [otpCode, setOtpCode] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !companyName.trim() ||
      !contactName.trim() ||
      !workEmail.includes("@")
    ) {
      setFormError(
        "Please enter your partner company name, primary contact name, and valid business email."
      );
      return;
    }
    setFormError("");
    setAppStep("otp");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = otpCode.replace(/\D/g, "");
    if (cleaned.length < 6) {
      setFormError(
        "Please enter the 6-digit verification code (or click Use Demo Code)."
      );
      return;
    }
    setFormError("");
    setAppStep("submitted");
  };

  const mailtoHref = `mailto:${BRAND.emails.sales}?subject=${encodeURIComponent(
    `Partner Programme Application — ${companyName || "New Partner"}`
  )}&body=${encodeURIComponent(
    `Company: ${companyName}\nWebsite: ${websiteUrl}\nPartner Type: ${partnerType}\nPreferred Model: ${billingPref}\n12-Month Seat Estimate: ${seatHorizon}\nContact: ${contactName} (${workEmail})`
  )}`;

  const progressPct =
    appStep === "profile" ? 34 : appStep === "otp" ? 68 : 100;

  return (
    <>
      {/* =====================================================================
          SECTION 03 — PARTNER BENEFITS & GOVERNANCE (Dark Section + Blue Panel)
         ===================================================================== */}
      <section className="border-y border-white/10 bg-[radial-gradient(56%_85%_at_50%_18%,rgba(0,97,255,0.22)_0%,rgba(0,97,255,0)_72%),linear-gradient(180deg,#121622_0%,#0E1015_100%)] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-700/45 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-300 uppercase"
            >
              <BriefcaseFillIcon className="h-3.5 w-3.5 shrink-0" />
              Partner Advantages &amp; Client Protection
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]"
            >
              Grow your client portfolio.{" "}
              <span className="text-primary-500">
                Keep operations under control.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-300"
            >
              Build stronger client relationships with professional
              provisioning, transparent operations, and clearly governed access.
            </p>
          </div>

          {/* PART A — Compact 4-Benefit Composition (Dark Glass Surface) */}
          <div
            data-stagger="70"
            className="mx-auto mt-9 grid max-w-6xl gap-4 sm:grid-cols-2"
          >
            {[
              {
                num: "01",
                icon: LayersFillIcon,
                title: "Win More Workspaces & Clients",
                oneLine:
                  "Grow your portfolio with flexible $2, $5, and $15 per-employee mailbox plans.",
              },
              {
                num: "02",
                icon: ActivityFillIcon,
                title: "Zero-Peek Support",
                oneLine:
                  "Diagnose delivery via SMTP 250 timelines without unrestricted access to client mail.",
              },
              {
                num: "03",
                icon: GlobeFillIcon,
                title: "White-Glove Client Portal",
                oneLine:
                  "Deliver branded webmail.clientdomain.com access with guided SPF, DKIM, and DMARC.",
              },
              {
                num: "04",
                icon: FileCheckFillIcon,
                title: "Clear Commission Statements",
                oneLine:
                  "Review understandable partner billing and applicable commission statements in one console.",
              },
            ].map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.num}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/14 bg-white/[0.06] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-700/60 hover:bg-white/[0.1] sm:p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-1000/25 text-primary-400 ring-1 ring-primary-500/35">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-extrabold text-primary-400">
                        {adv.num}
                      </span>
                      <h3 className="text-base font-extrabold text-white">
                        {adv.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[13px] leading-relaxed text-carbon-300">
                      {adv.oneLine}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* PART B — Signature AirSend Blue Enterprise Governance Interface */}
          <div
            data-reveal="showcase"
            data-delay="140"
            className="airsend-blue-card mx-auto mt-8 max-w-6xl overflow-hidden rounded-[30px] border border-white/20 p-6 text-white shadow-[0_28px_72px_-16px_rgba(0,97,255,0.52)] sm:p-9"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left 5 Columns: Headline + 3-Party Relationship Diagram */}
              <div className="min-w-0 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                  <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Partner Access Governance
                </span>

                <h3 className="mt-2.5 text-2xl leading-[1.18] font-extrabold text-white sm:text-[32px]">
                  Protect your agency with{" "}
                  <span className="text-primary-100">
                    clearly governed client access.
                  </span>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-primary-100 sm:text-base">
                  Keep client ownership, support permissions, and administrative
                  responsibilities clearly separated.
                </p>

                {/* Visual Relationship Diagram: Partner → AirSend → Client Owner */}
                <div className="mt-5 rounded-2xl border border-white/22 bg-[#0044B8]/50 p-4">
                  <div className="text-[10px] font-extrabold tracking-wider text-primary-100 uppercase">
                    Separated Authority Chain
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-extrabold sm:flex-nowrap">
                    <span className="whitespace-nowrap rounded-xl border border-white/25 bg-white/15 px-2.5 py-1.5 text-white">
                      Approved Partner
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/85" />
                    <span className="whitespace-nowrap rounded-xl bg-white px-2.5 py-1.5 text-primary-1000 shadow-xs">
                      AirSend Review
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/85" />
                    <span className="whitespace-nowrap rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-emerald-800 shadow-xs">
                      Client Owner
                    </span>
                  </div>
                  <p className="mt-2.5 text-[11px] text-primary-100">
                    Partner provisioning never automatically grants unrestricted
                    access to client employee mailboxes.
                  </p>
                </div>
              </div>

              {/* Right 7 Columns: Connected 3-Stage Governance Workflow */}
              <div className="min-w-0 space-y-3 lg:col-span-7">
                {[
                  {
                    num: "01",
                    title: "AirSend Review & Approval",
                    badge: "Authorisation Gate 1",
                    desc: "Partner diagnostic requests follow documented authorization requirements and are screened by an authorised AirSend reviewer first.",
                  },
                  {
                    num: "02",
                    title: "Client Owner Decisions",
                    badge: "Authorisation Gate 2",
                    desc: "Client organizations retain final authority over their Workspace—the client's Workspace Owner explicitly approves or declines access.",
                  },
                  {
                    num: "03",
                    title: "Temporary Access & Audit",
                    badge: "Read-Only · ≤ 4 Hours",
                    desc: "Approved access is read-only, scoped to a single mailbox with automatic ≤ 4-hour expiry and tamper-evident activity records.",
                  },
                ].map((principle) => (
                  <div
                    key={principle.num}
                    className="rounded-2xl border border-white/22 bg-white/[0.12] p-4 transition-colors hover:bg-white/[0.17]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white font-mono text-[11px] font-extrabold text-primary-1000 shadow-2xs">
                          {principle.num}
                        </span>
                        <h4 className="text-sm font-extrabold text-white sm:text-[15px]">
                          {principle.title}
                        </h4>
                      </div>
                      <span className="rounded-full border border-white/20 bg-[#003DA8]/65 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-200">
                        {principle.badge}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-9 text-[13px] leading-relaxed text-primary-50/95">
                      {principle.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 (#apply) — BECOME AN APPROVED PARTNER + INTEGRATED FAQ
         ===================================================================== */}
      <section
        id="apply"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
            Partner Programme Onboarding
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Become an approved{" "}
            <span className="text-primary-1000">AirSend Partner.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Three straightforward steps to verify your business and start
            provisioning client Workspaces.
          </p>
        </div>

        {/* Split Onboarding Timeline + Multi-Step Application Form */}
        <div className="mx-auto mt-10 grid max-w-6xl items-stretch gap-8 lg:grid-cols-12">
          {/* PART A (Left 5 Cols): Compact Vertical 3-Step Onboarding Timeline */}
          <div
            data-reveal="left"
            className="flex min-w-0 flex-col justify-between lg:col-span-5"
          >
            <div className="rounded-[28px] border border-[#E7E7E7] bg-[#FAFBFD] p-5 sm:p-6">
              <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                Partner Onboarding Journey
              </div>

              <div className="mt-4 flex flex-col">
                {[
                  {
                    num: "01",
                    icon: MailFillIcon,
                    title: "Submit Partner Profile & OTP Verify",
                    oneLine:
                      "Share your organization details and complete business email verification.",
                    done: appStep === "submitted",
                    active: appStep === "profile" || appStep === "otp",
                  },
                  {
                    num: "02",
                    icon: ShieldCheckFillIcon,
                    title: "Partner Review & Console Activation",
                    oneLine:
                      "AirSend reviews your application and activates Partner Console access when approved.",
                    done: false,
                    active: appStep === "submitted",
                  },
                  {
                    num: "03",
                    icon: BriefcaseFillIcon,
                    title: "Provision Client & Track Statements",
                    oneLine:
                      "Start provisioning client-owned Workspaces and access applicable partner statements.",
                    done: false,
                    active: false,
                  },
                ].map((step, idx, arr) => {
                  const StepIcon = step.icon;
                  return (
                    <React.Fragment key={step.num}>
                      <div
                        className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${
                          step.active
                            ? "border-primary-300 bg-white shadow-xs"
                            : "border-[#E7E7E7] bg-white"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                            step.done
                              ? "bg-emerald-600 text-white"
                              : step.active
                                ? "bg-primary-1000 text-white"
                                : "bg-primary-50 text-primary-1000"
                          }`}
                        >
                          {step.done ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <StepIcon className="h-4 w-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-extrabold text-primary-1000 uppercase">
                              Step {step.num}
                            </span>
                            {step.done && (
                              <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
                                Verified
                              </span>
                            )}
                            {step.active && !step.done && (
                              <span className="rounded-full bg-primary-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                                Current
                              </span>
                            )}
                          </div>
                          <h3 className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-[13px] leading-snug text-carbon-600">
                            {step.oneLine}
                          </p>
                        </div>
                      </div>

                      {idx < arr.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="my-1 flex h-4 items-center"
                        >
                          <div
                            style={{
                              marginLeft: 33,
                              width: 2,
                              height: "100%",
                              backgroundImage:
                                "repeating-linear-gradient(to bottom, #80B0FF 0px, #80B0FF 4px, transparent 4px, transparent 8px)",
                            }}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Existing Partner Sign-In Card */}
            <div className="mt-4 rounded-2xl border border-primary-100 bg-[#F5F9FF] p-4 text-[13px]">
              <div className="font-extrabold text-carbon-1000">
                Already an Approved AirSend Partner?
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-carbon-700">
                <span>
                  Partner desk:{" "}
                  <a
                    href={`mailto:${BRAND.emails.sales}`}
                    className="font-bold text-primary-1000 hover:underline"
                  >
                    {BRAND.emails.sales}
                  </a>
                </span>
                <a
                  href={BRAND.portals.partnerLogin}
                  className="inline-flex items-center gap-1 font-extrabold text-primary-1000 hover:underline"
                >
                  Partner Console
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* PART B (Right 7 Cols): Polished Multi-Step Partner Application Form */}
          <div
            data-reveal="showcase"
            data-delay="90"
            className="flex min-w-0 flex-col lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between overflow-hidden rounded-[28px] border border-primary-200 bg-white">
              {/* Multi-Step Progress Header */}
              <div className="border-b border-carbon-100 bg-[#F8FAFF] px-6 py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Partner Application
                    </div>
                    <h3 className="text-base font-extrabold text-carbon-1000 sm:text-lg">
                      {appStep === "profile" &&
                        "Step 1 of 2 · Organization & Operating Model"}
                      {appStep === "otp" &&
                        "Step 2 of 2 · Business Email OTP Verification"}
                      {appStep === "submitted" &&
                        "Verified · Application Summary Ready"}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    {[
                      { label: "1. Profile", stepIdx: 0 },
                      { label: "2. OTP Verify", stepIdx: 1 },
                      { label: "3. Complete", stepIdx: 2 },
                    ].map((s) => {
                      const currIdx =
                        appStep === "profile" ? 0 : appStep === "otp" ? 1 : 2;
                      const active = s.stepIdx <= currIdx;
                      return (
                        <span
                          key={s.label}
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-extrabold ${
                            active
                              ? "bg-primary-1000 text-white"
                              : "bg-white text-carbon-500 ring-1 ring-carbon-200"
                          }`}
                        >
                          {s.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Progress Meter */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-primary-100">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full rounded-full bg-primary-1000 transition-all duration-300"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                {/* STEP 1: BUSINESS PROFILE, OPERATING MODEL & CONTACT */}
                {appStep === "profile" && (
                  <form
                    onSubmit={handleRequestOtp}
                    className="airsend-panel-enter space-y-5"
                  >
                    {/* Group 1: Business Information */}
                    <div>
                      <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                        1 · Business Information
                      </div>
                      <div className="mt-2.5 grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="partner-company"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Partner Company Name *
                          </label>
                          <input
                            id="partner-company"
                            type="text"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            placeholder="Northstar Managed IT Ltd"
                            className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="partner-website"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Company Website or Domain
                          </label>
                          <input
                            id="partner-website"
                            type="text"
                            value={websiteUrl}
                            onChange={(e) => setWebsiteUrl(e.target.value)}
                            placeholder="northstar-it.co.uk"
                            className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="partner-type"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Primary Business Focus
                          </label>
                          <CustomSelect
                            id="partner-type"
                            value={partnerType}
                            onChange={setPartnerType}
                            options={[
                              "Managed Service Provider (MSP)",
                              "Web & Digital Agency",
                              "IT Consultant / System Integrator",
                              "Domain & Cloud Hosting Reseller",
                            ]}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="partner-seats"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Estimated Client Seats (12 Mos)
                          </label>
                          <CustomSelect
                            id="partner-seats"
                            value={seatHorizon}
                            onChange={setSeatHorizon}
                            options={[
                              "5 – 10 client seats",
                              "10 – 50 client seats",
                              "50 – 250 client seats",
                              "250 – 1,000 client seats",
                              "1,000+ client seats",
                            ]}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Group 2: Partner Operating Model */}
                    <div>
                      <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                        2 · Partner Operating Model
                      </div>
                      <div className="mt-2 grid gap-2 sm:grid-cols-3">
                        {[
                          "Partner Billing",
                          "Client Direct Referral",
                          "Both Operating Models",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBillingPref(opt)}
                            className={`rounded-xl border px-2.5 py-2.5 text-center text-[13px] font-extrabold whitespace-nowrap transition-all ${
                              billingPref === opt
                                ? "border-primary-1000 bg-primary-50 text-primary-1000 ring-1 ring-primary-200"
                                : "border-[#E7E7E7] bg-white text-carbon-700 hover:border-primary-200"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Group 3: Contact Information */}
                    <div>
                      <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                        3 · Primary Contact &amp; Verification
                      </div>
                      <div className="mt-2.5 grid gap-3.5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="partner-contact"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Primary Contact Name *
                          </label>
                          <input
                            id="partner-contact"
                            type="text"
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="Jordan Ellis"
                            className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="partner-email"
                            className="block text-[13px] font-bold text-carbon-900"
                          >
                            Business Email *
                          </label>
                          <input
                            id="partner-email"
                            type="email"
                            value={workEmail}
                            onChange={(e) => setWorkEmail(e.target.value)}
                            placeholder="jordan@northstar-it.co.uk"
                            className="mt-1 w-full rounded-xl border border-[#E7E7E7] bg-[#FAFBFD] px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <p className="mt-1.5 text-[11px] text-carbon-500">
                        We verify your business email with a 6-digit code in the
                        next step before submitting your partner profile.
                      </p>
                    </div>

                    {formError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-semibold text-rose-800">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-8px_rgba(0,97,255,0.48)] transition-all hover:bg-primary-900"
                    >
                      Continue to Email OTP Verification
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}

                {/* STEP 2: 6-DIGIT OTP VERIFICATION */}
                {appStep === "otp" && (
                  <form
                    onSubmit={handleVerifyOtp}
                    className="airsend-panel-enter space-y-4"
                  >
                    <div className="rounded-2xl border border-primary-100 bg-[#F5F9FF] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-primary-1000">
                          <KeyRound className="h-4 w-4" />
                          6-Digit Business Email Verification
                        </span>
                        <button
                          type="button"
                          onClick={() => setOtpCode("482910")}
                          className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000 ring-1 ring-primary-200 hover:bg-primary-50"
                        >
                          Use Demo Code (482910)
                        </button>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-700">
                        Enter the 6-digit verification code for{" "}
                        <strong className="font-mono text-carbon-1000">
                          {workEmail}
                        </strong>{" "}
                        ({companyName}) to confirm business email ownership.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="partner-otp"
                        className="block text-[13px] font-bold text-carbon-900"
                      >
                        6-Digit Verification Code *
                      </label>
                      <input
                        id="partner-otp"
                        type="text"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="482910"
                        className="mt-1.5 w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-center font-mono text-xl font-extrabold tracking-[0.35em] text-primary-1000 focus:border-primary-1000 focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-semibold text-rose-800">
                        {formError}
                      </div>
                    )}

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          setFormError("");
                          setAppStep("profile");
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#E7E7E7] bg-white px-5 py-3.5 text-sm font-bold text-carbon-800 hover:border-primary-300"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-8px_rgba(0,97,255,0.48)] transition-all hover:bg-primary-900"
                      >
                        Verify &amp; Complete Application
                        <Check className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: APPLICATION VERIFIED & DISPATCH */}
                {appStep === "submitted" && (
                  <div className="airsend-panel-enter space-y-4">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                      <div className="flex items-center gap-2.5">
                        <CheckCircleFillIcon className="h-5 w-5 shrink-0 text-emerald-600" />
                        <div className="text-base font-extrabold text-carbon-1000">
                          Partner Profile Verified for {companyName}
                        </div>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-700">
                        Business email{" "}
                        <strong className="font-mono text-carbon-1000">
                          {workEmail}
                        </strong>{" "}
                        confirmed. Send your verified application summary to our
                        Partner Desk below to complete onboarding review.
                      </p>
                    </div>

                    <div className="grid gap-2.5 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4 text-[13px] sm:grid-cols-2">
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Focus:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {partnerType}
                        </strong>
                      </div>
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Model:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {billingPref}
                        </strong>
                      </div>
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Seat Estimate:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {seatHorizon}
                        </strong>
                      </div>
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Contact:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {contactName}
                        </strong>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-xs transition-all hover:bg-primary-900"
                      >
                        Submit Application to {BRAND.emails.sales}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpCode("");
                          setAppStep("profile");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3.5 text-[13px] font-bold text-carbon-700 hover:border-primary-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-3.5 text-[13px] text-carbon-600">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <ClockFillIcon className="h-4 w-4 text-primary-1000" />
                    Partner team responds within 1 business day
                  </span>
                  <span className="font-mono text-[11px] font-extrabold text-emerald-700">
                    No Upfront Application Fee
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART C — Integrated Compact 4-Question Partner FAQ Accordion */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 pb-3">
            <h3 className="text-lg font-extrabold text-carbon-1000">
              Partner &amp; Reseller Questions
            </h3>
            <Link
              href="/faq"
              className="text-[13px] font-extrabold text-primary-1000 hover:underline"
            >
              Full FAQ →
            </Link>
          </div>

          <div className="mt-4 space-y-2.5">
            {PARTNER_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-primary-300 bg-primary-50/35"
                      : "border-[#E7E7E7] bg-white hover:border-primary-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-extrabold text-carbon-1000"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-primary-1000 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="airsend-panel-enter px-5 pb-4 text-sm leading-relaxed text-carbon-700">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — Wide Blue-to-Purple Gradient Panel + Client Portfolio Card
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0052DF_0%,#0061FF_52%,#5B3DF5_100%)] px-6 py-11 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.48)] sm:px-10 lg:px-14 lg:py-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            {/* Left 8 Columns: Headline, Copy & 3 Single-Row CTAs */}
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                <BriefcaseFillIcon className="h-3.5 w-3.5" />
                Partner Console · Client-Owned Workspaces
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Deliver modern business email to every client—without suite
                markups or shared-inbox risk.
              </h2>

              <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-100">
                Provision independent client Workspaces, manage your partner
                operations, and grow your business through one centralized
                Partner Console.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#apply"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  Apply as Approved Partner
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={BRAND.portals.partnerLogin}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/35 bg-white/15 px-5 py-3.5 text-sm font-bold text-white transition-all hover:bg-white/25"
                >
                  Sign in to Partner Console
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 px-5 py-3.5 text-sm font-bold text-primary-50 transition-all hover:border-white hover:bg-white/10 hover:text-white"
                >
                  Contact Client Desk
                </Link>
              </div>
            </div>

            {/* Right 4 Columns: Compact Multi-Client Partner Console Visual */}
            <div className="hidden lg:col-span-4 lg:block">
              <div className="rounded-3xl border border-white/25 bg-white/12 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between font-mono text-[10px] font-extrabold text-primary-100">
                  <span>partner.airsend.org</span>
                  <span className="rounded-full bg-emerald-400/25 px-2 py-0.5 text-emerald-100">
                    3 Clients
                  </span>
                </div>

                <div className="mt-3 space-y-2 text-[11px]">
                  {[
                    { name: "Kestrel Supply Ltd", seats: "14 seats · Isolated" },
                    {
                      name: "Northgate Freight Co",
                      seats: "26 seats · Isolated",
                    },
                    { name: "Harbour Legal LLP", seats: "9 seats · Referral" },
                  ].map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-carbon-1000 shadow-2xs"
                    >
                      <span className="inline-flex items-center gap-1.5 font-extrabold">
                        <Building2 className="h-3.5 w-3.5 text-primary-1000" />
                        {c.name}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-emerald-700">
                        {c.seats}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
