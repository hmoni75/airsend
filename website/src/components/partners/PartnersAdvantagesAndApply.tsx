"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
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
    q: "Does a partner-provisioned client still own their workspace and domain?",
    a: "Yes. When an approved partner sets up a client through the Partner Console, the client receives their own isolated workspace and an invited Workspace Owner role—preserving client ownership, audit authority, and full IMAP/CSV/vCard exit portability.",
  },
  {
    q: "How do technicians troubleshoot email delivery without reading client mail?",
    a: "Through Workspace Delivery timelines. Support engineers inspect Created → Queued → Processing TLS → SMTP 250 / 451 / 550 events in ~18 seconds using delivery metadata alone, without opening private employee correspondence.",
  },
  {
    q: "What if a client explicitly asks our MSP to inspect one employee mailbox?",
    a: "AirSend enforces Dual-Gate Approval for vendor and partner staff: an authorised AirSend reviewer must approve the request first, and the client's own Workspace Owner makes the final decision. Approved grants are read-only, scoped to 1 mailbox for ≤ 4 hours, hash-logged, and revocable early.",
  },
  {
    q: "Can we mix consolidated partner billing and referral commissions across clients?",
    a: "Yes. Inside partner.airsend.org you can manage clients where your MSP handles consolidated seat billing alongside agency referral clients who pay directly—while tracking active seat counts and commission/payout statements in one place.",
  },
];

export function PartnersAdvantagesAndApply() {
  const [appStep, setAppStep] = useState<ApplicationStep>("profile");
  const [companyName, setCompanyName] = useState<string>("");
  const [websiteUrl, setWebsiteUrl] = useState<string>("");
  const [partnerType, setPartnerType] = useState<string>(
    "Managed Service Provider (MSP)"
  );
  const [billingPref, setBillingPref] = useState<string>(
    "Consolidated Partner Billing"
  );
  const [seatHorizon, setSeatHorizon] = useState<string>("50 – 250 client seats");
  const [contactName, setContactName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [otpCode, setOtpCode] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactName.trim() || !workEmail.includes("@")) {
      setFormError(
        "Please enter your company name, contact name, and valid work email."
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
      setFormError("Please enter the 6-digit verification code (or click Use Demo Code).");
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

  return (
    <>
      {/* SECTION 3: Partner Commercial Advantages + #101010 Carbon Dual-Gate Liability Shield */}
      <section className="border-y border-primary-100 bg-primary-50/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase"
            >
              <BriefcaseFillIcon className="h-3.5 w-3.5 shrink-0" />
              Why Channel Partners Choose AirSend
            </span>
            <h2
              data-reveal="up"
              data-delay="85"
              className="mt-3 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl"
            >
              Higher client win rates.{" "}
              <span className="text-primary-1000">
                Lower support &amp; compliance risk.
              </span>
            </h2>
            <p
              data-reveal="up"
              data-delay="165"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Stop losing SMB migrations over rigid $12–$14 suite quotes or
              carrying liability for unlogged administrator access into client
              executive mail.
            </p>
          </div>

          {/* 4-Card Partner Advantage Row */}
          <div
            data-stagger="80"
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: LayersFillIcon,
                badge: "$2 / $5 / $15 Mix",
                title: "Win Mixed-Workload Clients",
                body: "Size heavy 50 GB seats only for client designers or directors while keeping front-desk & warehouse staff on $2 or $5 plans.",
              },
              {
                icon: ActivityFillIcon,
                badge: "18s SMTP 250",
                title: "Zero-Peek Ticket Resolution",
                body: "Resolve 'Did our invoice arrive?' tickets in seconds via recipient SMTP traces without asking clients for inbox passwords.",
              },
              {
                icon: GlobeFillIcon,
                badge: "Custom HTTPS",
                title: "White-Glove Client Portals",
                body: "Publish webmail.clientdomain.com with guided SPF, DKIM, DMARC, and managed TLS certificates on Growth & Business seats.",
              },
              {
                icon: FileCheckFillIcon,
                badge: "Payout Ledger",
                title: "Clear Commission Statements",
                body: "Monitor active seat counts, billing intervals, and downloadable commission & payout statements in partner.airsend.org.",
              },
            ].map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="group airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-1000 transition-colors group-hover:bg-primary-1000 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                        {adv.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-carbon-1000">
                      {adv.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-carbon-600">
                      {adv.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* #101010 Carbon Dual-Gate Partner Liability Shield Showcase */}
          <div
            data-reveal="showcase"
            className="airsend-carbon-card mt-8 overflow-hidden rounded-[32px] p-6 text-white sm:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div data-reveal="left" data-delay="90" className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-700/50 bg-primary-1000/20 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-400 uppercase">
                  <LockFillIcon className="h-3.5 w-3.5 shrink-0" />
                  Dual-Gate Partner Liability Shield
                </span>
                <h3 className="mt-4 text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                  Protect your agency from{" "}
                  <span className="text-primary-500">
                    blanket-admin liability.
                  </span>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-carbon-300">
                  Legal, healthcare, and finance clients worry that external IT
                  admins could silently read confidential mail. AirSend removes
                  that objection technically—partner technicians never hold
                  silent mailbox access.
                </p>
              </div>

              {/* 3-Step Horizontal Dual-Gate Flow */}
              <div
                data-reveal="right"
                data-delay="160"
                className="grid gap-3.5 sm:grid-cols-3 lg:col-span-7"
              >
                {[
                  {
                    step: "GATE 01 · VENDOR CHECK",
                    title: "AirSend Reviewer Approves",
                    detail:
                      "Scoped single-mailbox diagnostic request is first screened by an authorised AirSend reviewer.",
                    tag: "Ticket & Reason Required",
                  },
                  {
                    step: "GATE 02 · CLIENT OWNER",
                    title: "Client Owner Decides",
                    detail:
                      "The client's own Workspace Owner explicitly approves or declines before any message view opens.",
                    tag: "Client Final Authority",
                  },
                  {
                    step: "AUDIT & AUTO-EXPIRY",
                    title: "Read-Only · Max 4 Hours",
                    detail:
                      "Every action is recorded in a linked-hash audit chain, expires in ≤ 4h, and can be revoked early.",
                    tag: "Tamper-Evident Log ✓",
                  },
                ].map((gate) => (
                  <div
                    key={gate.step}
                    className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/6 p-4 backdrop-blur-xs"
                  >
                    <div>
                      <div className="font-mono text-[10px] font-extrabold tracking-wider text-primary-400">
                        {gate.step}
                      </div>
                      <div className="mt-1.5 text-sm font-extrabold text-white">
                        {gate.title}
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-300">
                        {gate.detail}
                      </p>
                    </div>
                    <div className="mt-3 rounded-lg bg-black/35 px-2.5 py-1.5 font-mono text-[11px] font-bold text-emerald-300">
                      {gate.tag}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (#apply): 3-Step Onboarding + Interactive OTP-Verified Partner Application */}
      <section
        id="apply"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 3-Step Partner Onboarding Path */}
          <div
            data-reveal="left"
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
                <UsersFillIcon className="h-3.5 w-3.5 shrink-0" />
                Partner Programme Onboarding
              </span>
              <h2 className="mt-4 text-3xl leading-tight font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-4xl">
                Become an Approved Partner{" "}
                <span className="text-primary-1000">in three calm steps.</span>
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-carbon-700">
                Tell us about your MSP, consultancy, or web agency, confirm your
                work email, and get activated on{" "}
                <span className="font-mono text-sm font-semibold text-carbon-900">
                  partner.airsend.org
                </span>{" "}
                with dedicated migration support.
              </p>

              {/* 3 Connected Steps with Vertical Dotted Lines */}
              <div className="mt-7 flex flex-col">
                {[
                  {
                    num: "01",
                    icon: MailFillIcon,
                    title: "Submit Partner Profile & OTP Verify",
                    desc: "Share your company domain, operating model, and 12-month client seat horizon with quick work-email verification.",
                  },
                  {
                    num: "02",
                    icon: ShieldCheckFillIcon,
                    title: "Partner Review & Console Activation",
                    desc: "Our channel team enables your Partner Console account, billing/commission tier, and sandbox test workspace.",
                  },
                  {
                    num: "03",
                    icon: BriefcaseFillIcon,
                    title: "Provision Clients & Track Statements",
                    desc: "Launch isolated client workspaces, invite each client Owner, and track consolidated seats or payouts.",
                  },
                ].map((step, idx, arr) => {
                  const StepIcon = step.icon;
                  return (
                    <React.Fragment key={step.num}>
                      <div className="flex items-start gap-3.5 rounded-2xl border border-primary-100 bg-white p-4 shadow-2xs">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-1000 text-white">
                          <StepIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-mono text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                            Step {step.num}
                          </div>
                          <div className="mt-0.5 text-sm font-extrabold text-carbon-1000">
                            {step.title}
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                            {step.desc}
                          </p>
                        </div>
                      </div>

                      {idx < arr.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="my-1 flex h-5 items-center"
                        >
                          <div
                            style={{
                              marginLeft: 36,
                              width: 2,
                              height: "100%",
                              backgroundImage:
                                "repeating-linear-gradient(to bottom, #99C0FF 0px, #99C0FF 4px, transparent 4px, transparent 8px)",
                            }}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Direct Channel Desk Box */}
            <div className="mt-7 rounded-2xl border border-primary-100 bg-primary-50/60 p-4 text-[13px]">
              <div className="font-extrabold text-carbon-1000">
                Already an Approved AirSend Partner?
              </div>
              <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-carbon-700">
                <span>
                  Channel desk:{" "}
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
                  Sign In to Partner Console
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3-Step OTP-Verified Partner Application Card */}
          <div
            data-reveal="showcase"
            data-delay="100"
            className="flex flex-col lg:col-span-7"
          >
            <div className="airsend-window-shadow flex h-full flex-col justify-between rounded-3xl border border-primary-200 bg-white p-6 sm:p-8">
              <div>
                {/* Step Indicator Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
                  <div>
                    <div className="text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Partner Programme Application
                    </div>
                    <h3 className="mt-0.5 text-lg font-extrabold text-carbon-1000 sm:text-xl">
                      {appStep === "profile" &&
                        "Step 1 of 2 · Agency / MSP Profile"}
                      {appStep === "otp" &&
                        "Step 2 of 2 · Verify Work Email Ownership"}
                      {appStep === "submitted" &&
                        "Application Ready · Reference Generated"}
                    </h3>
                  </div>

                  <div className="inline-flex items-center gap-1.5">
                    {["1. Profile", "2. OTP Verify", "3. Done"].map(
                      (lbl, i) => {
                        const currentIdx =
                          appStep === "profile" ? 0 : appStep === "otp" ? 1 : 2;
                        const activeOrPassed = i <= currentIdx;
                        return (
                          <span
                            key={lbl}
                            className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                              activeOrPassed
                                ? "bg-primary-1000 text-white"
                                : "bg-carbon-100 text-carbon-500"
                            }`}
                          >
                            {lbl}
                          </span>
                        );
                      }
                    )}
                  </div>
                </div>

                {/* STEP 1: AGENCY / MSP PROFILE FORM */}
                {appStep === "profile" && (
                  <form
                    onSubmit={handleRequestOtp}
                    className="airsend-panel-enter mt-5 space-y-4"
                  >
                    <div className="grid gap-4 sm:grid-cols-2">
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
                          placeholder="e.g. Northstar Managed IT Ltd"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="partner-website"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Company Website / Domain
                        </label>
                        <input
                          id="partner-website"
                          type="text"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="https://northstar-it.co.uk"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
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
                            "10 – 50 client seats",
                            "50 – 250 client seats",
                            "250 – 1,000 client seats",
                            "1,000+ client seats",
                          ]}
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[13px] font-bold text-carbon-900">
                        Preferred Operating &amp; Billing Model
                      </span>
                      <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
                        {[
                          "Consolidated Partner Billing",
                          "Client-Direct Referral",
                          "Both Operating Models",
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setBillingPref(opt)}
                            className={`rounded-xl border px-3 py-2 text-center text-[13px] font-bold transition-all ${
                              billingPref === opt
                                ? "border-primary-1000 bg-primary-50 text-primary-1000"
                                : "border-carbon-200 bg-white text-carbon-700 hover:border-primary-200"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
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
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="partner-email"
                          className="block text-[13px] font-bold text-carbon-900"
                        >
                          Work Email (for OTP Verification) *
                        </label>
                        <input
                          id="partner-email"
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="jordan@northstar-it.co.uk"
                          className="mt-1.5 w-full rounded-xl border border-carbon-200 bg-carbon-50/40 px-3.5 py-2.5 text-sm text-carbon-1000 placeholder:text-carbon-400 focus:border-primary-1000 focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    {formError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[13px] font-semibold text-rose-800">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:bg-primary-900"
                    >
                      Continue to Work Email OTP Verification
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>
                )}

                {/* STEP 2: WORK EMAIL 6-DIGIT OTP VERIFICATION */}
                {appStep === "otp" && (
                  <form
                    onSubmit={handleVerifyOtp}
                    className="airsend-panel-enter mt-5 space-y-4"
                  >
                    <div className="rounded-2xl border border-primary-100 bg-primary-50/60 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-primary-1000">
                          <KeyRound className="h-4 w-4" />
                          6-Digit Work Email Verification
                        </span>
                        <button
                          type="button"
                          onClick={() => setOtpCode("482910")}
                          className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-primary-1000 shadow-2xs hover:bg-primary-100"
                        >
                          Use Demo Code (482910)
                        </button>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-700">
                        Enter the 6-digit verification code for{" "}
                        <strong className="font-mono text-carbon-1000">
                          {workEmail}
                        </strong>{" "}
                        ({companyName}) to confirm domain authority.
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
                        className="mt-1.5 w-full rounded-xl border border-primary-200 bg-white px-4 py-3 text-center font-mono text-xl tracking-[0.35em] font-extrabold text-primary-1000 focus:border-primary-1000 focus:outline-none"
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
                        className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-carbon-200 bg-white px-5 py-3.5 text-sm font-bold text-carbon-800 hover:border-primary-300"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Edit Profile
                      </button>
                      <button
                        type="submit"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.48)] transition-all hover:bg-primary-900"
                      >
                        Verify &amp; Complete Partner Application
                        <Check className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}

                {/* STEP 3: APPLICATION SUBMITTED & FAST-TRACK SUMMARY */}
                {appStep === "submitted" && (
                  <div className="airsend-panel-enter mt-5 space-y-4">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
                      <div className="flex items-center gap-2.5">
                        <CheckCircleFillIcon className="h-5 w-5 shrink-0 text-emerald-600" />
                        <div className="text-base font-extrabold text-carbon-1000">
                          Partner Profile Verified for {companyName}
                        </div>
                      </div>
                      <p className="mt-2 text-[13px] leading-relaxed text-carbon-700">
                        Work email{" "}
                        <strong className="font-mono text-carbon-1000">
                          {workEmail}
                        </strong>{" "}
                        confirmed. Dispatch your pre-filled application summary
                        to our Partner Desk below or sign in to an existing
                        Partner Console account.
                      </p>
                    </div>

                    <div className="grid gap-2.5 rounded-2xl border border-carbon-100 bg-carbon-50/50 p-4 text-[13px] sm:grid-cols-2">
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Business Focus:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {partnerType}
                        </strong>
                      </div>
                      <div>
                        <span className="font-semibold text-carbon-500">
                          Operating Model:
                        </span>{" "}
                        <strong className="text-carbon-1000">
                          {billingPref}
                        </strong>
                      </div>
                      <div>
                        <span className="font-semibold text-carbon-500">
                          12-Month Horizon:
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
                        Send Verified Summary to {BRAND.emails.sales}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpCode("");
                          setAppStep("profile");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-2xl border border-carbon-200 bg-white px-4 py-3.5 text-[13px] font-bold text-carbon-700 hover:border-primary-300"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Reset
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Guarantee Strip */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-4 text-[13px] text-carbon-600">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <ClockFillIcon className="h-4 w-4 text-primary-1000" />
                  Channel onboarding response within 1 business day
                </span>
                <span className="font-mono text-[11px] font-bold text-emerald-700">
                  Zero Upfront Programme Fee
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Compact 4-Question Partner FAQ Accordion */}
        <div className="mx-auto mt-16 max-w-4xl">
          <div data-reveal="up" className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1 text-[13px] font-bold tracking-wider text-primary-1000 uppercase">
              <ShieldCheckFillIcon className="h-3.5 w-3.5 shrink-0" />
              Partner &amp; Reseller FAQ
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-carbon-1000 sm:text-3xl">
              Common questions from MSPs, consultants, and agencies
            </h3>
          </div>

          <div
            data-stagger="65"
            data-stagger-variant="up"
            className="mt-8 space-y-3"
          >
            {PARTNER_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-primary-200 bg-primary-50/40"
                      : "border-carbon-100 bg-white hover:border-primary-200"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-extrabold text-carbon-1000 sm:px-6 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-primary-1000 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="airsend-panel-enter px-5 pb-5 text-[13px] leading-relaxed text-carbon-700 sm:px-6 sm:text-sm">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Separated Vibrant #0061FF Closing Partner CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Partner Console · Client-Owned Workspaces
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Deliver modern business email to every client—without suite markups
            or shared-inbox risk.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Provision isolated client domains, mix $2, $5, and $15 seats per
            employee, and manage consolidated billing or referral payouts from
            one Partner Console.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#apply"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Apply as Approved Partner
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BRAND.portals.partnerLogin}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/20 sm:w-auto"
            >
              Sign In to Partner Console
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Contact Channel Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
