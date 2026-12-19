"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  HardDrive,
  Laptop,
  Monitor,
  Smartphone,
  Terminal,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  DOWNLOAD_ARTIFACTS,
  DownloadArtifact,
  getArtifactsByPlatform,
  PlatformId,
  RELEASE_METADATA,
} from "@/lib/downloads";
import {
  CheckCircleFillIcon,
  GlobeFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

const PLATFORM_TABS: {
  id: PlatformId;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "macos",
    label: "macOS",
    sublabel: "Apple Silicon & Intel",
    icon: Laptop,
  },
  {
    id: "windows",
    label: "Windows",
    sublabel: "x64, ARM64 & .msi",
    icon: Monitor,
  },
  {
    id: "linux",
    label: "Linux",
    sublabel: ".deb, .rpm & AppImage",
    icon: Terminal,
  },
  {
    id: "android",
    label: "Android",
    sublabel: "Google Play & .apk",
    icon: Smartphone,
  },
  {
    id: "ios",
    label: "iOS & iPadOS",
    sublabel: "iPhone & iPad",
    icon: Smartphone,
  },
];

function detectClientPlatform(): PlatformId {
  if (typeof navigator === "undefined") return "macos";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("iphone") || ua.includes("ipad") || ua.includes("ipod")) {
    return "ios";
  }
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux")) return "linux";
  return "macos";
}

export function DownloadHeroAndPlatforms() {
  const [selectedPlatform, setSelectedPlatform] =
    useState<PlatformId>("macos");
  const [detectedPlatform, setDetectedPlatform] =
    useState<PlatformId | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedArtifactModal, setSelectedArtifactModal] =
    useState<DownloadArtifact | null>(null);
  const [iconTheme, setIconTheme] = useState<"blue" | "light" | "dark">("blue");

  useEffect(() => {
    const detected = detectClientPlatform();
    setDetectedPlatform(detected);
    setSelectedPlatform(detected);
  }, []);

  const activeArtifacts = getArtifactsByPlatform(selectedPlatform);
  const primaryArtifact =
    activeArtifacts.find((a) => a.primary) ?? activeArtifacts[0];
  const secondaryArtifacts = activeArtifacts.filter(
    (a) => a.id !== primaryArtifact.id
  );

  const copyChecksum = (id: string, hash: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hash).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const handleDownloadTrigger = (
    e: React.MouseEvent,
    artifact: DownloadArtifact
  ) => {
    if (artifact.isLiveBinary) {
      return;
    }
    e.preventDefault();
    setSelectedArtifactModal(artifact);
  };

  const iconSrc =
    iconTheme === "blue"
      ? "/brand/app-icon-blue.png"
      : iconTheme === "light"
        ? "/brand/app-icon-light.png"
        : "/brand/app-icon-dark.png";

  return (
    <>
      {/* SECTION 1: Distinct Smart OS-Detecting Release Showcase Hero */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-white pt-7 pb-12 lg:pt-10 lg:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            data-reveal="showcase"
            className="airsend-window-shadow relative overflow-hidden rounded-[32px] border border-primary-100 bg-[linear-gradient(135deg,#F3F8FF_0%,#FFFFFF_52%,#ECF4FF_100%)] p-6 sm:p-9 lg:p-11"
          >
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left 7 Columns: OS Selector + Primary & Architecture Download Actions */}
              <div className="lg:col-span-7">
                <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary-200/90 bg-white px-3.5 py-1 text-[13px] font-semibold text-carbon-600 shadow-2xs">
                  <Link
                    href="/"
                    className="transition-colors hover:text-primary-1000"
                  >
                    AirSend Platform
                  </Link>
                  <span className="text-carbon-300">/</span>
                  <span className="font-bold text-carbon-900">
                    Download AirSend App
                  </span>
                  <span className="rounded-full bg-primary-1000 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white">
                    v{RELEASE_METADATA.version} Stable
                  </span>
                </div>

                <h1 className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[48px]">
                  Download{" "}
                  <span className="text-primary-1000">AirSend App</span> for
                  every device.
                </h1>

                <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700">
                  Install{" "}
                  <strong className="font-semibold text-carbon-1000">
                    AirSend Desktop
                  </strong>{" "}
                  with an encrypted native offline database for macOS (Apple
                  Silicon &amp; Intel), Windows, and Linux—or stay connected on
                  Android and iOS.
                </p>

                {/* 5-OS Interactive Selector Pill Bar */}
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-primary-100 bg-white/95 p-1.5 shadow-2xs">
                    {PLATFORM_TABS.map((tab) => {
                      const Icon = tab.icon;
                      const active = selectedPlatform === tab.id;
                      const isDetected = detectedPlatform === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSelectedPlatform(tab.id)}
                          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-extrabold transition-all ${
                            active
                              ? "bg-primary-1000 text-white shadow-xs"
                              : "text-carbon-700 hover:bg-primary-50 hover:text-primary-1000"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span>{tab.label}</span>
                          {isDetected && (
                            <span
                              className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "bg-primary-50 text-primary-1000"
                              }`}
                            >
                              Detected
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Active Platform Primary & Architecture Download Buttons */}
                <div
                  key={selectedPlatform}
                  className="airsend-panel-enter mt-6 rounded-2xl border border-primary-100 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-[13px] font-extrabold text-primary-1000 uppercase">
                      {primaryArtifact.platformLabel} Official Builds · v
                      {RELEASE_METADATA.version}
                    </div>
                    <span className="font-mono text-[13px] font-semibold text-carbon-500">
                      {primaryArtifact.signingNote}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center gap-3">
                    <a
                      href={primaryArtifact.url}
                      download={
                        primaryArtifact.isLiveBinary &&
                        !primaryArtifact.isStoreLink
                          ? primaryArtifact.fileName
                          : undefined
                      }
                      onClick={(e) => handleDownloadTrigger(e, primaryArtifact)}
                      className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(0,97,255,0.5)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>Download {primaryArtifact.label}</span>
                      <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono text-[11px] font-bold">
                        {primaryArtifact.size}
                      </span>
                    </a>

                    {secondaryArtifacts.map((sec) => (
                      <a
                        key={sec.id}
                        href={sec.url}
                        download={
                          sec.isLiveBinary && !sec.isStoreLink
                            ? sec.fileName
                            : undefined
                        }
                        onClick={(e) => handleDownloadTrigger(e, sec)}
                        className="inline-flex items-center justify-center gap-2 rounded-2xl border border-carbon-200 bg-carbon-50/60 px-4 py-3.5 text-sm font-bold text-carbon-900 transition-all hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                      >
                        <Download className="h-4 w-4 shrink-0 text-primary-1000" />
                        <span>{sec.label}</span>
                      </a>
                    ))}
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-carbon-100 pt-3 text-[13px] text-carbon-600">
                    <span>
                      Requires:{" "}
                      <strong className="font-semibold text-carbon-900">
                        {primaryArtifact.requirements}
                      </strong>
                    </span>
                    <a
                      href="#checksums"
                      className="font-bold text-primary-1000 hover:underline"
                    >
                      Verify SHA-256 Checksums →
                    </a>
                  </div>
                </div>
              </div>

              {/* Right 5 Columns: #101010 Carbon Official Release Dock & App Icon Switcher */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl bg-carbon-1000 p-6 text-white shadow-[0_24px_56px_-16px_rgba(16,16,16,0.45)] sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={iconSrc}
                        alt="AirSend Official App Icon"
                        className="h-14 w-14 rounded-2xl shadow-lg ring-1 ring-white/15 transition-all duration-200"
                      />
                      <div>
                        <div className="text-[11px] font-extrabold tracking-wider text-primary-300 uppercase">
                          Official Client Suite
                        </div>
                        <div className="text-lg font-extrabold text-white">
                          AirSend {primaryArtifact.platformLabel}
                        </div>
                        <div className="font-mono text-[13px] text-carbon-300">
                          {primaryArtifact.fileName}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Dock Icon Variant Preview */}
                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[13px]">
                    <span className="font-semibold text-carbon-300">
                      Dock Icon Style:
                    </span>
                    <div className="inline-flex items-center gap-1.5">
                      {(
                        [
                          { id: "blue", label: "Brand Blue" },
                          { id: "light", label: "Light" },
                          { id: "dark", label: "Carbon" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setIconTheme(opt.id)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                            iconTheme === opt.id
                              ? "bg-primary-1000 text-white"
                              : "text-carbon-300 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Technical Capability Rows */}
                  <div className="mt-4 space-y-2.5 text-[13px]">
                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-2 text-carbon-300">
                        <HardDrive className="h-4 w-4 text-primary-300" />
                        Offline Encrypted DB
                      </span>
                      <span className="font-mono font-bold text-white">
                        {selectedPlatform === "ios" ||
                        selectedPlatform === "android"
                          ? "Local Sync Cache"
                          : "Native SQLCipher Store"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-2 text-carbon-300">
                        <ShieldCheckFillIcon className="h-4 w-4 text-primary-300" />
                        Lost-Device Protection
                      </span>
                      <span className="font-mono font-bold text-emerald-400">
                        Remote Wipe + Session Revoke
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-2 text-carbon-300">
                        <LockFillIcon className="h-4 w-4 text-primary-300" />
                        Group Mail &amp; Scheduler
                      </span>
                      <span className="font-mono font-bold text-white">
                        Full Parity + Outbox Edit
                      </span>
                    </div>
                  </div>

                  {/* 1-Click Primary Checksum Copy */}
                  <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
                        SHA-256 Digest ({primaryArtifact.shortLabel})
                      </div>
                      <div className="truncate font-mono text-[11px] text-carbon-200">
                        {primaryArtifact.sha256}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        copyChecksum(
                          primaryArtifact.id,
                          primaryArtifact.sha256
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-extrabold text-white transition-colors hover:bg-primary-1000"
                    >
                      {copiedId === primaryArtifact.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: All-Platform Download Directory (Mac Silicon, Mac Intel, Windows, Linux, Android, iOS) */}
      <section
        id="all-platforms"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:py-22"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
          >
            All Platforms &amp; Architectures
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-3.5 text-3xl leading-tight font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-4xl"
          >
            Every installer for desktop, mobile, and IT fleets.
          </h2>
          <p
            data-reveal="up"
            data-delay="140"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Direct downloads for Apple Silicon and Intel Macs, Windows
            workstations, Linux distributions, Android devices, and iPhone or
            iPad—included with every AirSend mailbox seat.
          </p>
        </div>

        {/* 6-Card Equal-Grid Platform Directory */}
        <div
          data-stagger="75"
          className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* CARD 1: macOS (Apple Silicon & Intel) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                  <Laptop className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  macOS 12+ · Notarized
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                AirSend for Mac
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Native macOS desktop client with encrypted offline mail search,
                queued travel replies, and enrolled Remote Wipe.
              </p>

              <div className="mt-5 space-y-2.5">
                {getArtifactsByPlatform("macos").map((pkg) => (
                  <a
                    key={pkg.id}
                    href={pkg.url}
                    download={pkg.isLiveBinary ? pkg.fileName : undefined}
                    onClick={(e) => handleDownloadTrigger(e, pkg)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-extrabold transition-all ${
                      pkg.primary
                        ? "border-primary-1000 bg-primary-1000 text-white hover:bg-primary-900"
                        : "border-carbon-200 bg-carbon-50/50 text-carbon-900 hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{pkg.label}</span>
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold ${
                        pkg.primary
                          ? "bg-white/20 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      {pkg.archBadge}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5 font-mono text-[13px] text-carbon-500">
              .dmg installer · Offline Encrypted DB
            </div>
          </div>

          {/* CARD 2: Windows (64-bit, ARM64 & Enterprise MSI) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                  <Monitor className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  Win 10 / 11 · Signed
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                AirSend for Windows
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Fast desktop inbox for Windows PCs and Surface ARM laptops, plus
                silent MSI deployment for corporate IT teams.
              </p>

              <div className="mt-5 space-y-2.5">
                {getArtifactsByPlatform("windows").map((pkg) => (
                  <a
                    key={pkg.id}
                    href={pkg.url}
                    download={pkg.isLiveBinary ? pkg.fileName : undefined}
                    onClick={(e) => handleDownloadTrigger(e, pkg)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-sm font-extrabold transition-all ${
                      pkg.primary
                        ? "border-primary-1000 bg-primary-1000 text-white hover:bg-primary-900"
                        : "border-carbon-200 bg-carbon-50/50 text-carbon-900 hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{pkg.label}</span>
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold ${
                        pkg.primary
                          ? "bg-white/20 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      {pkg.archBadge}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5 font-mono text-[13px] text-carbon-500">
              .exe &amp; .msi · Offline Encrypted DB
            </div>
          </div>

          {/* CARD 3: Linux (.deb, .rpm, .AppImage) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                  <Terminal className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  GPG-Signed · x86_64
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                AirSend for Linux
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                First-class native packages for Ubuntu, Debian, Fedora, RHEL,
                and any modern Linux desktop via portable AppImage.
              </p>

              <div className="mt-5 space-y-2.5">
                {getArtifactsByPlatform("linux").map((pkg) => (
                  <a
                    key={pkg.id}
                    href={pkg.url}
                    download={pkg.isLiveBinary ? pkg.fileName : undefined}
                    onClick={(e) => handleDownloadTrigger(e, pkg)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-sm font-extrabold transition-all ${
                      pkg.primary
                        ? "border-primary-1000 bg-primary-1000 text-white hover:bg-primary-900"
                        : "border-carbon-200 bg-carbon-50/50 text-carbon-900 hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Download className="h-4 w-4 shrink-0" />
                      <span>{pkg.shortLabel}</span>
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold ${
                        pkg.primary
                          ? "bg-white/20 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      {pkg.size}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5 font-mono text-[13px] text-carbon-500">
              .deb · .rpm · .AppImage · Offline DB
            </div>
          </div>

          {/* CARD 4: Android (Google Play & Direct Signed .apk) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                  <Smartphone className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  Android 10+
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                AirSend for Android
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Instant customer thread push notifications, Group Mail{" "}
                <span className="font-mono text-[13px]">From:</span> replies,
                and a direct signed <span className="font-mono text-[13px]">.apk</span>{" "}
                for managed fleets.
              </p>

              <div className="mt-5 space-y-2.5">
                {getArtifactsByPlatform("android").map((pkg) => (
                  <a
                    key={pkg.id}
                    href={pkg.url}
                    download={
                      pkg.isLiveBinary && !pkg.isStoreLink
                        ? pkg.fileName
                        : undefined
                    }
                    onClick={(e) => handleDownloadTrigger(e, pkg)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-extrabold transition-all ${
                      pkg.primary
                        ? "border-primary-1000 bg-primary-1000 text-white hover:bg-primary-900"
                        : "border-carbon-200 bg-carbon-50/50 text-carbon-900 hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {pkg.isStoreLink ? (
                        <ExternalLink className="h-4 w-4 shrink-0" />
                      ) : (
                        <Download className="h-4 w-4 shrink-0" />
                      )}
                      <span>{pkg.label}</span>
                    </span>
                    <span
                      className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold ${
                        pkg.primary
                          ? "bg-white/20 text-white"
                          : "bg-primary-50 text-primary-1000"
                      }`}
                    >
                      {pkg.isStoreLink ? "Store" : ".apk"}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5 font-mono text-[13px] text-carbon-500">
              Google Play &amp; Direct Signed .apk
            </div>
          </div>

          {/* CARD 5: iOS & iPadOS (iPhone & iPad) */}
          <div
            data-reveal="card"
            className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                  <Smartphone className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                  iOS &amp; iPadOS 16+
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-carbon-1000">
                AirSend for iOS &amp; iPadOS
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-carbon-600">
                Designed for iPhone and split-view iPad multitasking with Face
                ID protection, Outbox scheduling, and buyer contact cards.
              </p>

              <div className="mt-5 space-y-2.5">
                {getArtifactsByPlatform("ios").map((pkg) => (
                  <a
                    key={pkg.id}
                    href={pkg.url}
                    onClick={(e) => handleDownloadTrigger(e, pkg)}
                    className="flex items-center justify-between gap-2 rounded-2xl border border-primary-1000 bg-primary-1000 px-4 py-3 text-sm font-extrabold text-white transition-all hover:bg-primary-900"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 shrink-0" />
                      <span>{pkg.label}</span>
                    </span>
                    <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      App Store
                    </span>
                  </a>
                ))}

                <Link
                  href="/apps#imap"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-carbon-200 bg-carbon-50/50 px-4 py-3 text-sm font-extrabold text-carbon-900 transition-all hover:border-primary-300 hover:bg-white hover:text-primary-1000"
                >
                  <span>Or connect Apple Mail via IMAP</span>
                  <ArrowRight className="h-4 w-4 text-primary-1000" />
                </Link>
              </div>
            </div>

            <div className="mt-5 border-t border-carbon-100 pt-3.5 font-mono text-[13px] text-carbon-500">
              App Store + Standard IMAP 993
            </div>
          </div>

          {/* CARD 6: Instant Browser Webmail & Native IMAP Apps */}
          <div
            data-reveal="card"
            className="airsend-blue-card flex flex-col justify-between rounded-3xl p-6 text-white shadow-[0_20px_48px_-14px_rgba(0,97,255,0.42)] transition-all duration-200 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <GlobeFillIcon className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-extrabold text-white">
                  Zero Install Needed
                </span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-white">
                AirSend Webmail &amp; IMAP
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-primary-100">
                Sign in immediately from any browser at{" "}
                <span className="font-mono font-bold text-white">
                  mail.airsend.org
                </span>{" "}
                (or{" "}
                <span className="font-mono font-bold text-white">
                  webmail.yourdomain.com
                </span>
                ), or connect Outlook and Thunderbird.
              </p>

              <div className="mt-5 space-y-2.5">
                <a
                  href={BRAND.portals.webmail}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-primary-1000 shadow-xs transition-all hover:bg-primary-50"
                >
                  <span>Open AirSend Webmail</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <Link
                  href="/apps#imap"
                  className="flex items-center justify-between gap-2 rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-extrabold text-white transition-all hover:bg-white/20"
                >
                  <span>Outlook / Thunderbird IMAP Guide</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-5 border-t border-white/15 pt-3.5 font-mono text-[13px] text-primary-100">
              TLS 1.3 Browser + IMAP 993 / SMTP 465
            </div>
          </div>
        </div>
      </section>

      {/* Clean Package Release Drawer / Modal when binary upload slot is clicked prior to binary upload */}
      {selectedArtifactModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-carbon-1000/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedArtifactModal(null)}
        >
          <div
            className="airsend-popover-enter relative w-full max-w-lg rounded-3xl border border-primary-100 bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/brand/app-icon-blue.png"
                  alt="AirSend App Icon"
                  className="h-12 w-12 rounded-2xl shadow-sm"
                />
                <div>
                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                    v{RELEASE_METADATA.version} ·{" "}
                    {selectedArtifactModal.archBadge}
                  </span>
                  <h3
                    id="download-modal-title"
                    className="mt-1 text-lg font-extrabold text-carbon-1000"
                  >
                    {selectedArtifactModal.label}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArtifactModal(null)}
                aria-label="Close installer details"
                className="rounded-xl bg-carbon-100 p-2 text-carbon-600 hover:bg-carbon-200 hover:text-carbon-1000"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3 rounded-2xl border border-carbon-100 bg-carbon-50/60 p-4 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-carbon-500">
                  Package Target:
                </span>
                <span className="font-mono font-bold text-carbon-1000">
                  {selectedArtifactModal.fileName}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-carbon-500">
                  Installer Size &amp; Signing:
                </span>
                <span className="font-semibold text-carbon-900">
                  {selectedArtifactModal.size} ·{" "}
                  {selectedArtifactModal.signingNote}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-carbon-500">
                  System Requirements:
                </span>
                <span className="text-right font-semibold text-carbon-900">
                  {selectedArtifactModal.requirements}
                </span>
              </div>
              <div className="border-t border-carbon-200/80 pt-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-carbon-500">
                    SHA-256 Checksum:
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      copyChecksum(
                        `modal-${selectedArtifactModal.id}`,
                        selectedArtifactModal.sha256
                      )
                    }
                    className="inline-flex items-center gap-1 font-bold text-primary-1000 hover:underline"
                  >
                    {copiedId === `modal-${selectedArtifactModal.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Hash
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-1 break-all rounded-xl bg-white p-2.5 font-mono text-[11px] text-carbon-700 ring-1 ring-carbon-200/80">
                  {selectedArtifactModal.sha256}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-primary-100 bg-primary-50/60 p-3.5 text-[13px] text-carbon-700">
              <CheckCircleFillIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary-1000" />
              <span>
                Upload{" "}
                <span className="font-mono font-bold text-carbon-1000">
                  {selectedArtifactModal.fileName}
                </span>{" "}
                into{" "}
                <span className="font-mono font-bold text-carbon-1000">
                  public/downloads/
                </span>{" "}
                (or link your store/CDN URL in{" "}
                <span className="font-mono font-bold text-carbon-1000">
                  src/lib/downloads.ts
                </span>
                ) to enable 1-click binary download. Meanwhile, sign into
                AirSend Webmail directly below.
              </span>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={BRAND.portals.webmail}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-primary-900"
              >
                Open AirSend Webmail Now
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedArtifactModal(null)}
                className="inline-flex items-center justify-center rounded-2xl border border-carbon-200 bg-white px-5 py-3 text-sm font-bold text-carbon-800 hover:border-primary-300"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
