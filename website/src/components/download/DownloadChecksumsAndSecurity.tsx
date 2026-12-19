"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { DOWNLOAD_ARTIFACTS, RELEASE_METADATA } from "@/lib/downloads";
import {
  CheckCircleFillIcon,
  InboxFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
} from "@/components/icons/FillIcons";

const DESKTOP_SECURITY_PILLARS = [
  {
    title: "Encrypted Native Offline Database",
    body: "Supported AirSend Desktop installations store previously synced threads, buyer contact notes, and rich drafts inside an encrypted local database—so travelling staff search and queue replies without Wi-Fi.",
    icon: LockFillIcon,
    badge: "macOS · Windows · Linux",
  },
  {
    title: "Enrolled Laptop Remote Wipe",
    body: "If a laptop is lost, triggering Remote Wipe clears the local encrypted AirSend Desktop database upon next connection (any files previously exported separately onto local disk remain governed by OS disk encryption).",
    icon: ShieldCheckFillIcon,
    badge: "Lost-Device Control",
  },
  {
    title: "Per-Device Sessions & App Passwords",
    body: "Disconnect a single retired phone or IMAP mail client in seconds from Webmail or Workspace without exposing your primary password or resetting Authenticator MFA across other devices.",
    icon: InboxFillIcon,
    badge: "Zero Shared Credentials",
  },
];

export function DownloadChecksumsAndSecurity() {
  const [copiedRow, setCopiedRow] = useState<string | null>(null);
  const [verifyShell, setVerifyShell] = useState<"unix" | "powershell">("unix");

  const binaryArtifacts = DOWNLOAD_ARTIFACTS.filter((a) => !a.isStoreLink);

  const handleCopy = (id: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedRow(id);
    setTimeout(() => {
      setCopiedRow((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  return (
    <>
      {/* SECTION 3: SHA-256 Checksum & Signature Verification Table */}
      <section
        id="checksums"
        className="border-y border-primary-100 bg-[linear-gradient(180deg,#F6FAFF_0%,#FFFFFF_100%)] py-16 lg:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span
                data-reveal="up"
                className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
              >
                Installer Integrity · v{RELEASE_METADATA.version}
              </span>
              <h2
                data-reveal="up"
                data-delay="80"
                className="mt-3.5 text-3xl leading-tight font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-4xl"
              >
                Verify code signatures &amp;{" "}
                <span className="text-primary-1000">SHA-256 checksums.</span>
              </h2>
              <p
                data-reveal="up"
                data-delay="140"
                className="mt-2.5 text-base leading-relaxed text-carbon-700"
              >
                Every downloadable AirSend binary is cryptographically signed
                for its target operating system. IT teams can match any package
                against its SHA-256 digest before rolling out to staff.
              </p>
            </div>

            {/* Quick CLI Command Helper Switcher */}
            <div
              data-reveal="right"
              data-delay="160"
              className="rounded-2xl border border-primary-100 bg-white p-3.5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-carbon-800">
                  <Terminal className="h-4 w-4 text-primary-1000" />
                  Verify in Terminal:
                </span>
                <div className="inline-flex rounded-xl bg-primary-50 p-1 text-[11px] font-extrabold">
                  <button
                    type="button"
                    onClick={() => setVerifyShell("unix")}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      verifyShell === "unix"
                        ? "bg-primary-1000 text-white"
                        : "text-carbon-700 hover:text-primary-1000"
                    }`}
                  >
                    macOS / Linux
                  </button>
                  <button
                    type="button"
                    onClick={() => setVerifyShell("powershell")}
                    className={`rounded-lg px-2.5 py-1 transition-colors ${
                      verifyShell === "powershell"
                        ? "bg-primary-1000 text-white"
                        : "text-carbon-700 hover:text-primary-1000"
                    }`}
                  >
                    PowerShell
                  </button>
                </div>
              </div>
              <div className="mt-2 rounded-xl bg-carbon-1000 px-3.5 py-2 font-mono text-[13px] text-primary-100">
                {verifyShell === "unix"
                  ? "shasum -a 256 AirSend-2.4.0-arm64.dmg"
                  : "Get-FileHash .\\AirSend-Setup-2.4.0-x64.exe -Algorithm SHA256"}
              </div>
            </div>
          </div>

          {/* Checksum Table Card */}
          <div
            data-reveal="showcase"
            data-delay="180"
            className="airsend-soft-shadow mt-9 overflow-hidden rounded-3xl border border-primary-100 bg-white"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-primary-100 bg-primary-50/55 text-[13px] font-extrabold text-carbon-700 uppercase">
                    <th className="px-5 py-3.5">Platform &amp; Build</th>
                    <th className="px-5 py-3.5">Installer Filename</th>
                    <th className="px-5 py-3.5">Size</th>
                    <th className="px-5 py-3.5">SHA-256 Digest</th>
                    <th className="px-5 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-carbon-100 text-sm">
                  {binaryArtifacts.map((pkg) => (
                    <tr
                      key={pkg.id}
                      className="transition-colors hover:bg-primary-50/35"
                    >
                      <td className="px-5 py-3.5">
                        <div className="font-extrabold text-carbon-1000">
                          {pkg.label}
                        </div>
                        <div className="text-[13px] text-carbon-500">
                          {pkg.signingNote}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[13px] font-semibold text-carbon-900">
                        {pkg.fileName}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[13px] text-carbon-600">
                        {pkg.size}
                      </td>
                      <td className="max-w-[280px] px-5 py-3.5">
                        <div className="truncate font-mono text-[13px] text-carbon-600">
                          {pkg.sha256}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleCopy(pkg.id, pkg.sha256)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-primary-200 bg-primary-50/60 px-3 py-1.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-1000 hover:text-white"
                        >
                          {copiedRow === pkg.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy SHA-256
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Offline Database Architecture & Lost-Device Remote Wipe Assurance */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-22">
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
          >
            Built for Travelling Teams &amp; IT Governance
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-3.5 text-3xl leading-tight font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-4xl"
          >
            Offline speed on the road.{" "}
            <span className="text-primary-1000">
              Clean revocation if a device is lost.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="140"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            AirSend Desktop pairs native local responsiveness with strict
            workspace device governance—so field engineers and executives work
            uninterrupted without putting company mail at risk.
          </p>
        </div>

        <div
          data-stagger="80"
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {DESKTOP_SECURITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-reveal="card"
                className="airsend-soft-shadow flex flex-col justify-between rounded-3xl border border-primary-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-1000">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-extrabold text-primary-1000">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-carbon-1000">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-carbon-700">
                    {pillar.body}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-carbon-100 pt-3.5 text-[13px] font-bold text-primary-1000">
                  <CheckCircleFillIcon className="h-4 w-4 shrink-0" />
                  <span>Included on Starter, Growth, Business &amp; Enterprise</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Separated Vibrant #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Ready on Webmail, Desktop &amp; Mobile
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Need a workspace before signing into the AirSend App?
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Connect your company domain, mix $2, $5, and $15 employee seats on
            one invoice, and sign in across Webmail, AirSend Desktop, iOS, and
            Android in minutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href={BRAND.portals.workspaceRegister}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-extrabold text-primary-1000 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-primary-50 sm:w-auto"
            >
              Create Your Workspace
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BRAND.portals.webmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Launch AirSend Webmail
            </a>
            <Link
              href="/pricing"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Compare Seat Plans
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
