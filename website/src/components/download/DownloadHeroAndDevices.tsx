"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  DownloadArtifact,
  getArtifactsByPlatform,
  RELEASE_METADATA,
} from "@/lib/downloads";
import {
  CheckCircleFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  MailFillIcon,
} from "@/components/icons/FillIcons";

type CustomerPlatformId = "macos" | "windows" | "android" | "ios";

function ApplePlatformIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.67 12.66c.03 2.75 2.41 3.67 2.44 3.68-.02.07-.38 1.31-1.26 2.59-.76 1.11-1.55 2.22-2.79 2.24-1.22.02-1.61-.72-3.01-.72-1.4 0-1.84.7-2.99.74-1.2.05-2.11-1.2-2.88-2.31-1.57-2.27-2.77-6.41-1.16-9.21.8-1.39 2.23-2.27 3.78-2.29 1.18-.02 2.29.8 3.01.8.72 0 2.07-.98 3.49-.84.59.02 2.26.24 3.33 1.8-.09.05-1.99 1.16-1.96 3.52ZM14.41 5.88c.64-.77 1.07-1.85.95-2.92-.92.04-2.04.61-2.7 1.38-.59.68-1.11 1.78-.97 2.83 1.03.08 2.08-.52 2.72-1.29Z" />
    </svg>
  );
}

function WindowsPlatformIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M3 4.25h8.35v8.1H3v-8.1Zm9.65 0H21v8.1h-8.35v-8.1ZM3 13.65h8.35v8.1H3v-8.1Zm9.65 0H21v8.1h-8.35v-8.1Z" />
    </svg>
  );
}

function AndroidPlatformIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.61 7.18 18.2 4.4a.55.55 0 1 0-.95-.55L15.62 6.7a9.42 9.42 0 0 0-7.24 0L6.75 3.85a.55.55 0 1 0-.95.55l1.59 2.78C4.88 8.58 3.2 11.1 3 14h18c-.2-2.9-1.88-5.42-4.39-6.82ZM8.5 11.4a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9Zm7 0a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9ZM4 15.25h16v3.5A2.25 2.25 0 0 1 17.75 21H6.25A2.25 2.25 0 0 1 4 18.75v-3.5Z" />
    </svg>
  );
}

function AppStorePlatformIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="4.5" opacity="0.16" />
      <path d="M12.83 6.2a.95.95 0 0 0-1.66 0L6.42 14.4h2.2l3.38-5.86 3.38 5.86h2.2L12.83 6.2Zm-7.08 9.65a.9.9 0 0 0 0 1.8h12.5a.9.9 0 0 0 0-1.8H5.75Zm2.45 2.75-.75 1.3a.9.9 0 1 0 1.56.9l1.27-2.2H8.2Zm5.52 0 1.27 2.2a.9.9 0 1 0 1.56-.9l-.75-1.3h-2.08Z" />
    </svg>
  );
}

function detectCustomerPlatform(): CustomerPlatformId | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) {
    return "ios";
  }
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  return null;
}

export function DownloadHeroAndDevices() {
  const [detectedOs, setDetectedOs] = useState<CustomerPlatformId | null>(null);
  const [macArch, setMacArch] = useState<"mac-arm64" | "mac-intel">(
    "mac-arm64"
  );
  const [winArch, setWinArch] = useState<"win-x64" | "win-arm64">("win-x64");
  const [activeModalArtifact, setActiveModalArtifact] =
    useState<DownloadArtifact | null>(null);

  useEffect(() => {
    setDetectedOs(detectCustomerPlatform());
  }, []);

  const macArtifacts = getArtifactsByPlatform("macos");
  const selectedMac =
    macArtifacts.find((a) => a.id === macArch) ?? macArtifacts[0];

  const winArtifacts = getArtifactsByPlatform("windows").filter(
    (a) => a.id === "win-x64" || a.id === "win-arm64"
  );
  const selectedWin =
    winArtifacts.find((a) => a.id === winArch) ?? winArtifacts[0];

  const androidArtifacts = getArtifactsByPlatform("android");
  const playStoreArtifact =
    androidArtifacts.find((a) => a.id === "android-play") ??
    androidArtifacts[0];
  const apkArtifact = androidArtifacts.find((a) => a.id === "android-apk");

  const iosArtifacts = getArtifactsByPlatform("ios");
  const appStoreArtifact = iosArtifacts[0];

  const handleDownloadClick = (
    e: React.MouseEvent,
    artifact: DownloadArtifact
  ) => {
    if (artifact.isLiveBinary) {
      return;
    }
    e.preventDefault();
    setActiveModalArtifact(artifact);
  };

  return (
    <>
      {/* =====================================================================
          SECTION 01 — DOWNLOAD HERO: Laptop + Overlapping Smartphone Showcase
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(60%_65%_at_72%_24%,rgba(0,97,255,0.10)_0%,rgba(99,102,241,0.05)_48%,rgba(255,255,255,0)_100%),linear-gradient(180deg,#F6FAFF_0%,#FFFFFF_100%)] pt-10 pb-16 lg:pt-14 lg:pb-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* LEFT 5 COLUMNS: Headline, CTAs & 4-App Platform Strip */}
            <div className="min-w-0 lg:col-span-5">
              <span
                data-reveal="up"
                className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
              >
                <MailFillIcon className="h-3.5 w-3.5 shrink-0" />
                AirSend Applications / Download Center
              </span>

              <h1
                data-reveal="up"
                data-delay="75"
                className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
              >
                Your business inbox.{" "}
                <span className="text-primary-1000">
                  Ready for every device.
                </span>
              </h1>

              <p
                data-reveal="up"
                data-delay="130"
                className="mt-3.5 text-base leading-relaxed text-carbon-700"
              >
                Download AirSend for your desktop or mobile device and stay
                connected to your business email wherever you work.
              </p>

              {/* Primary & Secondary CTAs */}
              <div
                data-reveal="up"
                data-delay="175"
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#choose-device"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(0,97,255,0.48)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  Explore Downloads
                </a>
                <a
                  href={BRAND.portals.webmail}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-5 py-3.5 text-sm font-extrabold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
                >
                  Open AirSend Webmail
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              </div>

              {/* 4 Official Platforms Quick Indicator Strip */}
              <div
                data-reveal="up"
                data-delay="215"
                className="mt-6 flex flex-wrap items-center gap-2 text-[13px] font-bold text-carbon-700"
              >
                {[
                  { label: "macOS", icon: ApplePlatformIcon },
                  { label: "Windows", icon: WindowsPlatformIcon },
                  { label: "Android", icon: AndroidPlatformIcon },
                  { label: "iOS", icon: AppStorePlatformIcon },
                ].map((plat) => {
                  const Icon = plat.icon;
                  return (
                    <a
                      key={plat.label}
                      href="#choose-device"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E7E7] bg-white px-3 py-1 transition-colors hover:border-primary-300 hover:text-primary-1000"
                    >
                      <Icon className="h-3.5 w-3.5 text-primary-1000" />
                      <span>{plat.label}</span>
                    </a>
                  );
                })}
                <span className="rounded-full bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  v{RELEASE_METADATA.version}
                </span>
              </div>
            </div>

            {/* RIGHT 7 COLUMNS: Photorealistic Studio MacBook Pro + iPhone 16 Pro Showcase */}
            <div
              data-reveal="showcase"
              data-delay="120"
              className="relative min-w-0 lg:col-span-7"
            >
              <div className="relative mx-auto max-w-[740px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 top-6 bottom-8 -z-10 rounded-full bg-[radial-gradient(54%_54%_at_52%_48%,rgba(0,97,255,0.14)_0%,rgba(99,102,241,0.06)_48%,rgba(255,255,255,0)_76%)] blur-xl"
                />
                <img
                  src="/images/download-devices-mockup.png"
                  alt="AirSend Desktop on MacBook Pro and AirSend Mobile on iPhone"
                  width={1888}
                  height={1348}
                  className="h-auto w-full select-none drop-shadow-[0_24px_48px_rgba(15,23,42,0.10)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 (#choose-device) — CHOOSE YOUR DEVICE (4 Official Apps)
         ===================================================================== */}
      <section
        id="choose-device"
        className="scroll-mt-28 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/75 px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase"
          >
            <InboxFillIcon className="h-3.5 w-3.5 shrink-0" />
            Official AirSend Downloads
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Choose your device.{" "}
            <span className="text-primary-1000">Get AirSend.</span>
          </h2>
          <p
            data-reveal="up"
            data-delay="130"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Find the right AirSend application for your operating system and
            start managing your business email.
          </p>
        </div>

        {/* Balanced 2x2 Official 4-Application Grid */}
        <div
          data-stagger="80"
          className="mx-auto mt-11 grid max-w-6xl items-stretch gap-6 md:grid-cols-2"
        >
          {/* CARD 01 — AIRSEND FOR MAC */}
          <div
            className={`flex min-w-0 flex-col justify-between rounded-[28px] border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${
              detectedOs === "macos"
                ? "border-primary-1000 ring-3 ring-primary-100/80 shadow-[0_20px_48px_-14px_rgba(0,97,255,0.20)]"
                : "border-[#E7E7E7] shadow-2xs hover:border-primary-300"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                    <ApplePlatformIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Desktop Application · macOS
                    </div>
                    <h3 className="text-xl font-extrabold text-carbon-1000">
                      AirSend for Mac
                    </h3>
                  </div>
                </div>

                {detectedOs === "macos" ? (
                  <span className="rounded-full bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
                    Your Device
                  </span>
                ) : (
                  <span className="rounded-full border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-1 font-mono text-[11px] font-bold text-carbon-700">
                    macOS 12+
                  </span>
                )}
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-carbon-700">
                Experience AirSend Desktop on your Mac with a native desktop
                email experience.
              </p>

              {/* Apple Silicon / Intel Mac Selector */}
              <div className="mt-4">
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] p-1">
                  <button
                    type="button"
                    onClick={() => setMacArch("mac-arm64")}
                    className={`rounded-lg px-3 py-1.5 text-[13px] font-extrabold transition-colors ${
                      macArch === "mac-arm64"
                        ? "bg-white text-primary-1000 shadow-2xs ring-1 ring-primary-200"
                        : "text-carbon-600 hover:text-carbon-1000"
                    }`}
                  >
                    Apple Silicon (M1–M4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMacArch("mac-intel")}
                    className={`rounded-lg px-3 py-1.5 text-[13px] font-extrabold transition-colors ${
                      macArch === "mac-intel"
                        ? "bg-white text-primary-1000 shadow-2xs ring-1 ring-primary-200"
                        : "text-carbon-600 hover:text-carbon-1000"
                    }`}
                  >
                    Intel Mac
                  </button>
                </div>
              </div>

              {/* Verified OS, Version & Size Metadata */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3 text-[13px]">
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Supported OS
                  </div>
                  <div className="mt-0.5 font-bold text-carbon-900">
                    macOS 12+
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Version
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-carbon-900">
                    v{RELEASE_METADATA.version}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Installer
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-primary-1000">
                    {selectedMac.size}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={selectedMac.url}
                download={
                  selectedMac.isLiveBinary ? selectedMac.fileName : undefined
                }
                onClick={(e) => handleDownloadClick(e, selectedMac)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download for Mac</span>
                <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono text-[11px] font-bold">
                  {macArch === "mac-arm64" ? "Apple Silicon" : "Intel"}
                </span>
              </a>
            </div>
          </div>

          {/* CARD 02 — AIRSEND FOR WINDOWS */}
          <div
            className={`flex min-w-0 flex-col justify-between rounded-[28px] border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${
              detectedOs === "windows"
                ? "border-primary-1000 ring-3 ring-primary-100/80 shadow-[0_20px_48px_-14px_rgba(0,97,255,0.20)]"
                : "border-[#E7E7E7] shadow-2xs hover:border-primary-300"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                    <WindowsPlatformIcon className="h-5.5 w-5.5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Desktop Application · Windows
                    </div>
                    <h3 className="text-xl font-extrabold text-carbon-1000">
                      AirSend for Windows
                    </h3>
                  </div>
                </div>

                {detectedOs === "windows" ? (
                  <span className="rounded-full bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
                    Your Device
                  </span>
                ) : (
                  <span className="rounded-full border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-1 font-mono text-[11px] font-bold text-carbon-700">
                    Windows 10 / 11
                  </span>
                )}
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-carbon-700">
                Manage your business inbox with AirSend Desktop on your Windows
                computer.
              </p>

              {/* Windows 64-bit / Windows ARM64 Selector */}
              <div className="mt-4">
                <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] p-1">
                  <button
                    type="button"
                    onClick={() => setWinArch("win-x64")}
                    className={`rounded-lg px-3 py-1.5 text-[13px] font-extrabold transition-colors ${
                      winArch === "win-x64"
                        ? "bg-white text-primary-1000 shadow-2xs ring-1 ring-primary-200"
                        : "text-carbon-600 hover:text-carbon-1000"
                    }`}
                  >
                    Windows 64-bit
                  </button>
                  <button
                    type="button"
                    onClick={() => setWinArch("win-arm64")}
                    className={`rounded-lg px-3 py-1.5 text-[13px] font-extrabold transition-colors ${
                      winArch === "win-arm64"
                        ? "bg-white text-primary-1000 shadow-2xs ring-1 ring-primary-200"
                        : "text-carbon-600 hover:text-carbon-1000"
                    }`}
                  >
                    Windows ARM64
                  </button>
                </div>
              </div>

              {/* Verified OS, Version & Size Metadata */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3 text-[13px]">
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Supported OS
                  </div>
                  <div className="mt-0.5 font-bold text-carbon-900">
                    Win 10 / 11
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Version
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-carbon-900">
                    v{RELEASE_METADATA.version}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Installer
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-primary-1000">
                    {selectedWin.size}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={selectedWin.url}
                download={
                  selectedWin.isLiveBinary ? selectedWin.fileName : undefined
                }
                onClick={(e) => handleDownloadClick(e, selectedWin)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
              >
                <Download className="h-4 w-4 shrink-0" />
                <span>Download for Windows</span>
                <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono text-[11px] font-bold">
                  {winArch === "win-x64" ? "64-bit" : "ARM64"}
                </span>
              </a>
            </div>
          </div>

          {/* CARD 03 — AIRSEND FOR ANDROID */}
          <div
            className={`flex min-w-0 flex-col justify-between rounded-[28px] border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${
              detectedOs === "android"
                ? "border-primary-1000 ring-3 ring-primary-100/80 shadow-[0_20px_48px_-14px_rgba(0,97,255,0.20)]"
                : "border-[#E7E7E7] shadow-2xs hover:border-primary-300"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                    <AndroidPlatformIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Mobile Application · Android
                    </div>
                    <h3 className="text-xl font-extrabold text-carbon-1000">
                      AirSend for Android
                    </h3>
                  </div>
                </div>

                {detectedOs === "android" ? (
                  <span className="rounded-full bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
                    Your Device
                  </span>
                ) : (
                  <span className="rounded-full border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-1 font-mono text-[11px] font-bold text-carbon-700">
                    Android 10+
                  </span>
                )}
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-carbon-700">
                Take your business email anywhere with the AirSend mobile
                application.
              </p>

              {/* Channel Strip + Secondary Direct Signed APK Option */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] px-3.5 py-2 text-[13px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-carbon-800">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Official Google Play Release
                </span>
                {apkArtifact && (
                  <a
                    href={apkArtifact.url}
                    download={
                      apkArtifact.isLiveBinary
                        ? apkArtifact.fileName
                        : undefined
                    }
                    onClick={(e) => handleDownloadClick(e, apkArtifact)}
                    className="whitespace-nowrap font-extrabold text-primary-1000 hover:underline"
                  >
                    Direct APK ({apkArtifact.size})
                  </a>
                )}
              </div>

              {/* Verified OS, Version & Size Metadata */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3 text-[13px]">
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Supported OS
                  </div>
                  <div className="mt-0.5 font-bold text-carbon-900">
                    Android 10+
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Version
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-carbon-900">
                    v{RELEASE_METADATA.version}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    App Size
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-primary-1000">
                    {playStoreArtifact.size}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={playStoreArtifact.url}
                onClick={(e) => handleDownloadClick(e, playStoreArtifact)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
              >
                <span>Get it on Google Play</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* CARD 04 — AIRSEND FOR iOS */}
          <div
            className={`flex min-w-0 flex-col justify-between rounded-[28px] border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${
              detectedOs === "ios"
                ? "border-primary-1000 ring-3 ring-primary-100/80 shadow-[0_20px_48px_-14px_rgba(0,97,255,0.20)]"
                : "border-[#E7E7E7] shadow-2xs hover:border-primary-300"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                    <AppStorePlatformIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                      Mobile Application · iOS / iPadOS
                    </div>
                    <h3 className="text-xl font-extrabold text-carbon-1000">
                      AirSend for iOS
                    </h3>
                  </div>
                </div>

                {detectedOs === "ios" ? (
                  <span className="rounded-full bg-primary-1000 px-3 py-1 text-[11px] font-extrabold text-white">
                    Your Device
                  </span>
                ) : (
                  <span className="rounded-full border border-[#E7E7E7] bg-[#FAFBFD] px-3 py-1 font-mono text-[11px] font-bold text-carbon-700">
                    iOS 16.0+
                  </span>
                )}
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-carbon-700">
                Stay connected to your business inbox with AirSend on your
                iPhone and supported iPad devices.
              </p>

              {/* Supported Devices Bar */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] px-3.5 py-2 text-[13px]">
                <span className="inline-flex items-center gap-1.5 font-bold text-carbon-800">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  iPhone &amp; iPad Universal App
                </span>
                <span className="font-semibold text-carbon-600">
                  Face ID / Touch ID
                </span>
              </div>

              {/* Verified OS, Version & Size Metadata */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-3 text-[13px]">
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Supported OS
                  </div>
                  <div className="mt-0.5 font-bold text-carbon-900">
                    iOS 16.0+
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    Version
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-carbon-900">
                    v{RELEASE_METADATA.version}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-extrabold tracking-wider text-carbon-500 uppercase">
                    App Size
                  </div>
                  <div className="mt-0.5 font-mono font-bold text-primary-1000">
                    {appStoreArtifact.size}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <a
                href={appStoreArtifact.url}
                onClick={(e) => handleDownloadClick(e, appStoreArtifact)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_-6px_rgba(0,97,255,0.45)] transition-all hover:bg-primary-900"
              >
                <span>Download on the App Store</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Clean Browser Webmail Alternative Strip (No App Required) */}
        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-[#F8FAFF] px-5 py-3.5 text-sm">
          <div className="flex items-center gap-2.5 text-carbon-700">
            <GlobeFillIcon className="h-4.5 w-4.5 shrink-0 text-primary-1000" />
            <span>
              Working on a shared computer or prefer zero installation? Access
              your full inbox in any browser.
            </span>
          </div>
          <a
            href={BRAND.portals.webmail}
            className="inline-flex items-center gap-1.5 font-extrabold text-primary-1000 hover:underline"
          >
            Open AirSend Webmail
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Clean Customer-Friendly Download Package Dialog (Active until binary/store URLs are marked live in src/lib/downloads.ts) */}
      {activeModalArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="airsend-download-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-1000/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveModalArtifact(null)}
        >
          <div
            className="airsend-popover-enter relative w-full max-w-md rounded-[28px] border border-[#E7E7E7] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src="/brand/app-icon-blue.png"
                  alt="AirSend"
                  className="h-12 w-12 rounded-2xl shadow-xs"
                />
                <div>
                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                    v{RELEASE_METADATA.version} · {activeModalArtifact.size}
                  </span>
                  <h3
                    id="airsend-download-dialog-title"
                    className="mt-1 text-lg font-extrabold text-carbon-1000"
                  >
                    AirSend {activeModalArtifact.label}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalArtifact(null)}
                aria-label="Close download details"
                className="rounded-xl bg-carbon-100 p-2 text-carbon-600 transition-colors hover:bg-carbon-200 hover:text-carbon-1000"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-[#E7E7E7] bg-[#FAFBFD] p-4 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-carbon-500">Package</span>
                <span className="font-mono font-bold text-carbon-1000">
                  {activeModalArtifact.fileName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-carbon-500">
                  Compatibility
                </span>
                <span className="text-right font-semibold text-carbon-900">
                  {activeModalArtifact.requirements}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-primary-100 bg-primary-50/65 p-3.5 text-[13px] text-carbon-700">
              <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
              <span>
                {activeModalArtifact.isStoreLink
                  ? "Official store listing destination is configured and ready for release publishing. You can also open your inbox right away in AirSend Webmail."
                  : `Installer slot (${activeModalArtifact.fileName}) is ready for release publishing. You can access your full inbox immediately in AirSend Webmail.`}
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              {activeModalArtifact.isStoreLink && (
                <a
                  href={activeModalArtifact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-primary-1000 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-primary-900"
                >
                  Continue to Store
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={BRAND.portals.webmail}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl px-5 py-3 text-sm font-extrabold transition-colors ${
                  activeModalArtifact.isStoreLink
                    ? "border border-[#E7E7E7] bg-white text-carbon-900 hover:border-primary-300 hover:text-primary-1000"
                    : "bg-primary-1000 text-white hover:bg-primary-900"
                }`}
              >
                Open AirSend Webmail
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
