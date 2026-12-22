"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, Download, Lock } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { RELEASE_METADATA } from "@/lib/downloads";
import {
  CheckCircleFillIcon,
  SendFillIcon,
} from "@/components/icons/FillIcons";

export function DownloadStepsAndCta() {
  return (
    <>
      {/* =====================================================================
          SECTION 03 — INSTALLATION & GETTING STARTED (3 Horizontal Steps)
         ===================================================================== */}
      <section className="border-y border-primary-100 bg-[linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <CheckCircleFillIcon className="h-3.5 w-3.5 shrink-0" />
              Get Started With AirSend
            </span>
            <h2
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
            >
              Up and running in{" "}
              <span className="text-primary-1000">three simple steps.</span>
            </h2>
            <p
              data-reveal="up"
              data-delay="130"
              className="mt-3 text-base leading-relaxed text-carbon-700"
            >
              Getting started with AirSend is easy. Download the application,
              complete the installation, and sign in to your business Workspace.
            </p>
          </div>

          {/* Horizontal 3-Step Installation Journey */}
          <div
            data-stagger="80"
            className="mx-auto mt-10 grid max-w-6xl items-stretch gap-5 lg:grid-cols-3"
          >
            {/* STEP 01 — DOWNLOAD AIRSEND */}
            <div className="flex min-w-0 flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-5 shadow-2xs sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-1000 px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                    STEP 01
                  </span>
                  <span className="text-[11px] font-bold text-carbon-500">
                    Mac · Windows · Mobile
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
                  Download AirSend
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                  Choose your device and download the appropriate AirSend
                  application.
                </p>
              </div>

              {/* Lightweight Download Illustration Preview */}
              <div className="mt-5 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend"
                      className="h-8 w-8 rounded-xl shadow-2xs"
                    />
                    <div>
                      <div className="text-[13px] font-extrabold text-carbon-1000">
                        AirSend v{RELEASE_METADATA.version}
                      </div>
                      <div className="text-[11px] text-carbon-500">
                        Official Release Package
                      </div>
                    </div>
                  </div>
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-50 text-primary-1000">
                    <Download className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-primary-100">
                  <div className="h-full w-full rounded-full bg-primary-1000" />
                </div>
              </div>
            </div>

            {/* STEP 02 — INSTALL THE APPLICATION */}
            <div className="flex min-w-0 flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-5 shadow-2xs sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-1000 px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                    STEP 02
                  </span>
                  <span className="text-[11px] font-bold text-carbon-500">
                    Guided Setup
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
                  Install the Application
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                  Follow the installation instructions for your operating system
                  and complete the setup.
                </p>
              </div>

              {/* Lightweight Installation Visual */}
              <div className="mt-5 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 rounded-xl border border-[#E7E7E7] bg-white px-2.5 py-1.5">
                    <img
                      src="/brand/app-icon-blue.png"
                      alt="AirSend App"
                      className="h-5 w-5 rounded-md"
                    />
                    <span className="text-[11px] font-extrabold text-carbon-900">
                      AirSend
                    </span>
                  </div>

                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary-1000" />

                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-extrabold text-emerald-800">
                    <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    Installed
                  </div>
                </div>
                <div className="mt-2 text-[11px] font-semibold text-carbon-500">
                  Ready on your desktop or mobile home screen
                </div>
              </div>
            </div>

            {/* STEP 03 — SIGN IN TO YOUR WORKSPACE */}
            <div className="flex min-w-0 flex-col justify-between rounded-[26px] border border-[#E7E7E7] bg-white p-5 shadow-2xs sm:p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-1000 px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                    STEP 03
                  </span>
                  <span className="text-[11px] font-bold text-carbon-500">
                    Instant Sync
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold text-carbon-1000">
                  Sign In to Your Workspace
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-carbon-600">
                  Use your business email credentials to access your AirSend
                  inbox and start working.
                </p>
              </div>

              {/* Lightweight Sign-In Screen Preview */}
              <div className="mt-5 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3.5">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E7E7] bg-white px-3 py-1.5 text-[11px]">
                  <span className="truncate font-mono font-bold text-carbon-900">
                    maya@yourdomain.com
                  </span>
                  <Lock className="h-3 w-3 shrink-0 text-emerald-600" />
                </div>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-primary-1000 px-3 py-1.5 text-[11px] font-extrabold text-white">
                  <span>Sign In to Workspace</span>
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Small Installation Help Link */}
          <p className="mt-7 text-center text-sm text-carbon-600">
            Need installation assistance?{" "}
            <Link
              href="/faq"
              className="font-extrabold text-primary-1000 hover:underline"
            >
              Visit our Help Center
            </Link>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-extrabold text-primary-1000 hover:underline"
            >
              contact our support team
            </Link>
            .
          </p>
        </div>
      </section>

      {/* =====================================================================
          FINAL CTA — START USING AIRSEND (Wide Blue-to-Purple Gradient Panel)
         ===================================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div
          data-reveal="showcase"
          className="relative overflow-hidden rounded-[32px] bg-[radial-gradient(52%_90%_at_92%_18%,rgba(168,85,247,0.38)_0%,rgba(168,85,247,0)_68%),linear-gradient(135deg,#0061FF_0%,#1D58F2_52%,#4F46E5_100%)] p-6 text-white shadow-[0_26px_68px_-16px_rgba(0,97,255,0.46)] sm:p-10 lg:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 7 Columns: Headline & Direct Download / Webmail CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-white uppercase ring-1 ring-white/25">
                <SendFillIcon className="h-3.5 w-3.5 shrink-0" />
                Ready to Get Started?
              </span>

              <h2 className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-white sm:text-[40px]">
                Your business email is just a download away.
              </h2>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-primary-100">
                Choose your preferred device, install AirSend, and stay
                connected to your team wherever you work.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#choose-device"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  Choose Your Device
                </a>
                <a
                  href={BRAND.portals.webmail}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-xs transition-all hover:bg-white/22"
                >
                  Open AirSend Webmail
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Right 5 Columns: Crisp Vector Laptop & Smartphone Illustration Mockup */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative rounded-[26px] border border-white/22 bg-white/[0.10] p-4 backdrop-blur-md sm:p-5">
                <svg
                  viewBox="0 0 460 285"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Illustrated AirSend Desktop laptop and AirSend Mobile smartphone"
                  className="mx-auto h-auto w-full max-w-[440px] select-none drop-shadow-[0_20px_38px_rgba(9,16,42,0.34)]"
                >
                  <defs>
                    <linearGradient
                      id="dlLaptopLid"
                      x1="40"
                      y1="16"
                      x2="380"
                      y2="232"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#1E2942" />
                      <stop offset="100%" stopColor="#101728" />
                    </linearGradient>
                    <linearGradient
                      id="dlLaptopBase"
                      x1="14"
                      y1="226"
                      x2="404"
                      y2="240"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#E6EEFC" />
                      <stop offset="50%" stopColor="#F8FAFF" />
                      <stop offset="100%" stopColor="#C5D4EE" />
                    </linearGradient>
                    <linearGradient
                      id="dlPhoneBody"
                      x1="316"
                      y1="76"
                      x2="438"
                      y2="266"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#1D2740" />
                      <stop offset="100%" stopColor="#0E1424" />
                    </linearGradient>
                  </defs>

                  {/* Soft Floor Shadow Under Laptop */}
                  <ellipse
                    cx="208"
                    cy="244"
                    rx="188"
                    ry="9"
                    fill="#09122C"
                    fillOpacity="0.34"
                  />

                  {/* ===== ILLUSTRATED LAPTOP ===== */}
                  {/* Laptop Lid Outer Bezel */}
                  <rect
                    x="36"
                    y="18"
                    width="344"
                    height="210"
                    rx="16"
                    fill="url(#dlLaptopLid)"
                    stroke="#4C618E"
                    strokeWidth="1.5"
                  />
                  {/* Camera Notch */}
                  <path
                    d="M190 18H226V23C226 25.2 224.2 27 222 27H194C191.8 27 190 25.2 190 23V18Z"
                    fill="#0E1424"
                  />
                  <circle cx="208" cy="22.5" r="1.6" fill="#3B82F6" />

                  {/* Laptop Inner Screen */}
                  <rect
                    x="46"
                    y="28"
                    width="324"
                    height="188"
                    rx="9"
                    fill="#FFFFFF"
                  />

                  {/* Laptop App Top Titlebar */}
                  <path
                    d="M46 37C46 32.03 50.03 28 55 28H361C365.97 28 370 32.03 370 37V50H46V37Z"
                    fill="#F4F8FF"
                  />
                  <line
                    x1="46"
                    y1="50"
                    x2="370"
                    y2="50"
                    stroke="#E6ECF8"
                    strokeWidth="1"
                  />
                  <circle cx="58" cy="39" r="3" fill="#FB7185" />
                  <circle cx="68" cy="39" r="3" fill="#FBBF24" />
                  <circle cx="78" cy="39" r="3" fill="#34D399" />

                  {/* AirSend Brand Mark Pill in Titlebar */}
                  <rect
                    x="90"
                    y="33"
                    width="12"
                    height="12"
                    rx="3.5"
                    fill="#0061FF"
                  />
                  <path
                    d="M93.3 41.3L96 35.6L98.7 41.3L96 39.9L93.3 41.3Z"
                    fill="#FFFFFF"
                  />
                  <rect
                    x="106"
                    y="36"
                    width="38"
                    height="6"
                    rx="3"
                    fill="#1E293B"
                  />

                  {/* Illustrated Search Bar */}
                  <rect
                    x="162"
                    y="33"
                    width="104"
                    height="12"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#DCE6FA"
                  />
                  <circle
                    cx="170"
                    cy="39"
                    r="2.4"
                    stroke="#0061FF"
                    strokeWidth="1.3"
                  />
                  <rect
                    x="176"
                    y="37"
                    width="54"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />

                  {/* Synced Status Pill */}
                  <rect
                    x="324"
                    y="33.5"
                    width="36"
                    height="11"
                    rx="5.5"
                    fill="#DCFCE7"
                  />
                  <circle cx="331" cy="39" r="2.2" fill="#10B981" />
                  <rect
                    x="336"
                    y="37"
                    width="19"
                    height="4"
                    rx="2"
                    fill="#059669"
                  />

                  {/* Left Navigation Rail */}
                  <rect
                    x="46"
                    y="50.5"
                    width="72"
                    height="165.5"
                    fill="#FAFBFD"
                  />
                  <line
                    x1="118"
                    y1="50"
                    x2="118"
                    y2="216"
                    stroke="#EDF2FA"
                    strokeWidth="1"
                  />
                  {/* Compose Button */}
                  <rect
                    x="53"
                    y="58"
                    width="58"
                    height="18"
                    rx="6"
                    fill="#0061FF"
                  />
                  <rect
                    x="65"
                    y="65"
                    width="34"
                    height="4"
                    rx="2"
                    fill="#FFFFFF"
                  />
                  {/* Active Inbox Item */}
                  <rect
                    x="53"
                    y="83"
                    width="58"
                    height="15"
                    rx="5"
                    fill="#EAF2FF"
                  />
                  <circle cx="60" cy="90.5" r="2.5" fill="#0061FF" />
                  <rect
                    x="66"
                    y="88.5"
                    width="28"
                    height="4"
                    rx="2"
                    fill="#0061FF"
                  />
                  <rect
                    x="101"
                    y="88.5"
                    width="6"
                    height="4"
                    rx="2"
                    fill="#0061FF"
                  />
                  {/* Folder Bars */}
                  <rect
                    x="57"
                    y="105"
                    width="38"
                    height="4"
                    rx="2"
                    fill="#94A3B8"
                  />
                  <rect
                    x="57"
                    y="118"
                    width="32"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />
                  <rect
                    x="57"
                    y="131"
                    width="42"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />
                  <rect
                    x="57"
                    y="144"
                    width="35"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />

                  {/* Center Thread Column */}
                  <line
                    x1="216"
                    y1="50"
                    x2="216"
                    y2="216"
                    stroke="#EDF2FA"
                    strokeWidth="1"
                  />
                  {/* Thread Card 1 (Active) */}
                  <rect
                    x="124"
                    y="58"
                    width="86"
                    height="42"
                    rx="8"
                    fill="#EEF5FF"
                    stroke="#BFDBFE"
                  />
                  <circle cx="135" cy="71" r="6" fill="#0061FF" />
                  <rect
                    x="145"
                    y="66"
                    width="46"
                    height="4.5"
                    rx="2.25"
                    fill="#0F172A"
                  />
                  <rect
                    x="145"
                    y="74"
                    width="56"
                    height="3.5"
                    rx="1.75"
                    fill="#475569"
                  />
                  <rect
                    x="131"
                    y="86"
                    width="26"
                    height="7"
                    rx="3.5"
                    fill="#FFFFFF"
                  />
                  <rect
                    x="135"
                    y="88"
                    width="18"
                    height="3"
                    rx="1.5"
                    fill="#0061FF"
                  />

                  {/* Thread Card 2 */}
                  <rect
                    x="124"
                    y="106"
                    width="86"
                    height="38"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#E7ECF5"
                  />
                  <circle cx="135" cy="119" r="6" fill="#6366F1" />
                  <rect
                    x="145"
                    y="114"
                    width="42"
                    height="4.5"
                    rx="2.25"
                    fill="#1E293B"
                  />
                  <rect
                    x="145"
                    y="122"
                    width="52"
                    height="3.5"
                    rx="1.75"
                    fill="#94A3B8"
                  />
                  <rect
                    x="145"
                    y="130"
                    width="36"
                    height="3"
                    rx="1.5"
                    fill="#CBD5E1"
                  />

                  {/* Thread Card 3 */}
                  <rect
                    x="124"
                    y="150"
                    width="86"
                    height="38"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#E7ECF5"
                  />
                  <circle cx="135" cy="163" r="6" fill="#10B981" />
                  <rect
                    x="145"
                    y="158"
                    width="48"
                    height="4.5"
                    rx="2.25"
                    fill="#1E293B"
                  />
                  <rect
                    x="145"
                    y="166"
                    width="44"
                    height="3.5"
                    rx="1.75"
                    fill="#94A3B8"
                  />

                  {/* Right Reading Pane (Stays Cleanly Left of Phone) */}
                  <rect
                    x="226"
                    y="58"
                    width="46"
                    height="11"
                    rx="5.5"
                    fill="#EAF2FF"
                  />
                  <rect
                    x="232"
                    y="61.5"
                    width="34"
                    height="4"
                    rx="2"
                    fill="#0061FF"
                  />
                  <rect
                    x="226"
                    y="76"
                    width="76"
                    height="6"
                    rx="3"
                    fill="#0F172A"
                  />
                  <circle cx="233" cy="96" r="7" fill="#DBEAFE" />
                  <circle cx="233" cy="96" r="3.5" fill="#0061FF" />
                  <rect
                    x="244"
                    y="91"
                    width="54"
                    height="4"
                    rx="2"
                    fill="#334155"
                  />
                  <rect
                    x="244"
                    y="98"
                    width="42"
                    height="3.5"
                    rx="1.75"
                    fill="#94A3B8"
                  />

                  {/* Illustrated Body Lines */}
                  <rect
                    x="226"
                    y="114"
                    width="78"
                    height="3.8"
                    rx="1.9"
                    fill="#64748B"
                  />
                  <rect
                    x="226"
                    y="123"
                    width="72"
                    height="3.8"
                    rx="1.9"
                    fill="#94A3B8"
                  />
                  <rect
                    x="226"
                    y="132"
                    width="64"
                    height="3.8"
                    rx="1.9"
                    fill="#94A3B8"
                  />

                  {/* Illustrated Attachment Chip */}
                  <rect
                    x="226"
                    y="148"
                    width="74"
                    height="24"
                    rx="7"
                    fill="#F4F8FF"
                    stroke="#CFE0FF"
                  />
                  <rect
                    x="233"
                    y="154"
                    width="12"
                    height="12"
                    rx="3"
                    fill="#0061FF"
                  />
                  <rect
                    x="249"
                    y="156"
                    width="42"
                    height="4"
                    rx="2"
                    fill="#1E293B"
                  />
                  <rect
                    x="249"
                    y="163"
                    width="28"
                    height="3"
                    rx="1.5"
                    fill="#64748B"
                  />

                  {/* Laptop Aluminum Base Deck */}
                  <path
                    d="M14 226C14 224.34 15.34 223 17 223H399C400.66 223 402 224.34 402 226V229C402 234.52 397.52 239 392 239H24C18.48 239 14 234.52 14 229V226Z"
                    fill="url(#dlLaptopBase)"
                  />
                  <path
                    d="M180 223H236V226.5C236 228.43 234.43 230 232.5 230H183.5C181.57 230 180 228.43 180 226.5V223Z"
                    fill="#9DB0D1"
                  />

                  {/* ===== OVERLAPPING ILLUSTRATED SMARTPHONE ===== */}
                  <ellipse
                    cx="378"
                    cy="271"
                    rx="58"
                    ry="7"
                    fill="#081028"
                    fillOpacity="0.42"
                  />
                  {/* Smartphone Outer Titanium Frame */}
                  <rect
                    x="316"
                    y="74"
                    width="124"
                    height="194"
                    rx="22"
                    fill="url(#dlPhoneBody)"
                    stroke="#6981B3"
                    strokeWidth="1.6"
                  />
                  {/* Smartphone Screen */}
                  <rect
                    x="323"
                    y="81"
                    width="110"
                    height="180"
                    rx="16"
                    fill="#FFFFFF"
                  />
                  {/* Dynamic Island */}
                  <rect
                    x="362"
                    y="86"
                    width="32"
                    height="7"
                    rx="3.5"
                    fill="#0F172A"
                  />

                  {/* Mobile Header */}
                  <rect
                    x="331"
                    y="100"
                    width="13"
                    height="13"
                    rx="4"
                    fill="#0061FF"
                  />
                  <path
                    d="M334.6 109.2L337.5 103L340.4 109.2L337.5 107.7L334.6 109.2Z"
                    fill="#FFFFFF"
                  />
                  <rect
                    x="348"
                    y="104"
                    width="34"
                    height="5.5"
                    rx="2.75"
                    fill="#0F172A"
                  />
                  <rect
                    x="402"
                    y="102"
                    width="23"
                    height="9"
                    rx="4.5"
                    fill="#EAF2FF"
                  />
                  <circle cx="413.5" cy="106.5" r="2" fill="#0061FF" />

                  {/* Mobile Thread Card 1 */}
                  <rect
                    x="330"
                    y="120"
                    width="96"
                    height="35"
                    rx="8"
                    fill="#EEF5FF"
                    stroke="#BFDBFE"
                  />
                  <circle cx="341" cy="133" r="5.5" fill="#0061FF" />
                  <rect
                    x="350"
                    y="128"
                    width="48"
                    height="4"
                    rx="2"
                    fill="#0F172A"
                  />
                  <rect
                    x="350"
                    y="136"
                    width="62"
                    height="3.5"
                    rx="1.75"
                    fill="#475569"
                  />
                  <circle cx="417" cy="130" r="2.5" fill="#0061FF" />

                  {/* Mobile Thread Card 2 */}
                  <rect
                    x="330"
                    y="160"
                    width="96"
                    height="33"
                    rx="8"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <circle cx="341" cy="173" r="5.5" fill="#6366F1" />
                  <rect
                    x="350"
                    y="168"
                    width="44"
                    height="4"
                    rx="2"
                    fill="#1E293B"
                  />
                  <rect
                    x="350"
                    y="176"
                    width="56"
                    height="3.5"
                    rx="1.75"
                    fill="#94A3B8"
                  />

                  {/* Mobile Thread Card 3 */}
                  <rect
                    x="330"
                    y="198"
                    width="96"
                    height="33"
                    rx="8"
                    fill="#F8FAFC"
                    stroke="#E2E8F0"
                  />
                  <circle cx="341" cy="211" r="5.5" fill="#10B981" />
                  <rect
                    x="350"
                    y="206"
                    width="50"
                    height="4"
                    rx="2"
                    fill="#1E293B"
                  />
                  <rect
                    x="350"
                    y="214"
                    width="48"
                    height="3.5"
                    rx="1.75"
                    fill="#94A3B8"
                  />

                  {/* Floating Mobile Compose Action Circle */}
                  <circle
                    cx="413"
                    cy="226"
                    r="10"
                    fill="#0061FF"
                  />
                  <path
                    d="M413 222V230M409 226H417"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />

                  {/* Mobile Bottom Nav Bar */}
                  <line
                    x1="323"
                    y1="242"
                    x2="433"
                    y2="242"
                    stroke="#EDF2FA"
                    strokeWidth="1"
                  />
                  <rect
                    x="338"
                    y="247"
                    width="16"
                    height="4"
                    rx="2"
                    fill="#0061FF"
                  />
                  <rect
                    x="370"
                    y="247"
                    width="16"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />
                  <rect
                    x="402"
                    y="247"
                    width="16"
                    height="4"
                    rx="2"
                    fill="#CBD5E1"
                  />
                  <rect
                    x="362"
                    y="255"
                    width="32"
                    height="2.5"
                    rx="1.25"
                    fill="#CBD5E1"
                  />
                </svg>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-[11px] font-extrabold text-primary-50">
                  <span>4 Official Apps · v{RELEASE_METADATA.version}</span>
                  <span>macOS · Windows · Android · iOS</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
