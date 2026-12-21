"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  CalendarClock,
  Check,
  ChevronDown,
  FileText,
  KeyRound,
  Laptop,
  Search,
  Send,
  Sparkles,
  Tag,
  Webhook,
} from "lucide-react";
import {
  ActivityFillIcon,
  CheckCircleFillIcon,
  ClockFillIcon,
  DashboardFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  LockFillIcon,
  ShieldCheckFillIcon,
  SparklesFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type ExplorerCategoryId =
  | "email"
  | "team"
  | "productivity"
  | "workspace"
  | "security"
  | "delivery";

interface ExplorerFeatureItem {
  id: string;
  title: string;
  benefit: string;
  availability: string;
  bullets: [string, string, string];
  learnHref?: string;
  learnLabel?: string;
}

interface ExplorerCategory {
  id: ExplorerCategoryId;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  surfaceBadge: "Webmail" | "Workspace" | "Platform";
  features: [ExplorerFeatureItem, ExplorerFeatureItem, ExplorerFeatureItem];
}

const EXPLORER_CATEGORIES: ExplorerCategory[] = [
  {
    id: "email",
    label: "Email Management",
    icon: InboxFillIcon,
    surfaceBadge: "Webmail",
    features: [
      {
        id: "threaded-inbox",
        title: "Threaded Inbox & Bulk Actions",
        benefit: "Read full customer conversations with verified attachment previews and fast triage.",
        availability: "All Plans",
        bullets: [
          "Clean threaded reading with external sender badges",
          "One-click star, archive, mute, and bulk selection",
          "Inline PDF & image attachment previews after scan verdict",
        ],
      },
      {
        id: "search-filters",
        title: "Advanced Search, Labels & Filters",
        benefit: "Pinpoint any order, buyer, or file instantly and automate incoming sorting rules.",
        availability: "All Plans",
        bullets: [
          "Filter by sender, recipient, label, date, or attachment",
          "Save recurring search queries to your sidebar",
          "Auto-label incoming mail and block unwanted senders",
        ],
      },
      {
        id: "signatures-snippets",
        title: "Signatures, Snippets & Forwarding",
        benefit: "Insert approved team responses in one click and forward safely to verified addresses.",
        availability: "All Plans",
        bullets: [
          "Rich HTML role signatures per personal or group identity",
          "Reusable reply snippets for quotes and order updates",
          "Rule-based forwarding restricted to verified destinations",
        ],
      },
    ],
  },
  {
    id: "team",
    label: "Team Communication",
    icon: UsersFillIcon,
    surfaceBadge: "Webmail",
    features: [
      {
        id: "group-mail-explorer",
        title: "Group Mail Shared Addresses",
        benefit: "Receive and answer enquiries from sales@ or orders@ using personal logins and MFA.",
        availability: "Growth · Business · Enterprise",
        bullets: [
          "Zero shared passwords — every colleague signs in personally",
          "Separate controls for who receives copies vs. who replies",
          "Clear delivery banner showing which group routed the thread",
        ],
        learnHref: "#group-mail",
        learnLabel: "See Group Mail Workflow",
      },
      {
        id: "contact-manager",
        title: "Contact Manager & Buyer Notes",
        benefit: "Keep company roles, private account notes, tags, and thread history side by side.",
        availability: "All Plans",
        bullets: [
          "Store company, title, alternate emails, tags, and team notes",
          "Personal contact groups for fast To, Cc, and Bcc addressing",
          "Duplicate merge plus 1-click CSV and vCard (.vcf) import/export",
        ],
      },
      {
        id: "away-cover",
        title: "Away Replies & Leave Handover",
        benefit: "Set scheduled out-of-office notices while teammates seamlessly cover shared threads.",
        availability: "All Plans",
        bullets: [
          "Timed automatic away responses for internal or external senders",
          "Authorised Group Mail teammates already hold the full thread",
          "Admins can update group cover without resetting passwords",
        ],
      },
    ],
  },
  {
    id: "productivity",
    label: "Productivity",
    icon: ClockFillIcon,
    surfaceBadge: "Webmail",
    features: [
      {
        id: "outbox-scheduler",
        title: "Email Scheduler & Outbox Editing",
        benefit: "Queue messages for the recipient's morning and revise or cancel before delivery starts.",
        availability: "All Plans",
        bullets: [
          "Pick exact local send date and time from the composer",
          "Queued messages wait in Outbox where text & files stay editable",
          "Cancel or trigger Send Immediately at any moment pre-dispatch",
        ],
      },
      {
        id: "followup-reminders",
        title: "Linked Follow-Up Reminders",
        benefit: "Attach a timed nudge to important quotes so unanswered threads never slip past.",
        availability: "All Plans",
        bullets: [
          "Set a reminder independent of scheduled send time",
          "Notification links straight back to the exact conversation",
          "Ideal for wholesale quotes, renewals, and supplier approvals",
        ],
      },
      {
        id: "ai-assistant",
        title: "Opt-In AI Writing Assistant",
        benefit: "Summarise long threads, draft replies, and polish tone with mandatory human review.",
        availability: "Eligible Plans & AI Provider",
        bullets: [
          "Runs strictly on demand — zero background inbox scanning",
          "Plan-tiered request allowances (5, 20, or 60 req/min)",
          "Drafts always open in composer for employee editing before send",
        ],
      },
    ],
  },
  {
    id: "workspace",
    label: "Workspace Administration",
    icon: DashboardFillIcon,
    surfaceBadge: "Workspace",
    features: [
      {
        id: "packages-employee",
        title: "Packages by Employee",
        benefit: "Mix $2, $5, and $15 mailbox plans inside one workspace on a single billing interval.",
        availability: "All Workspaces",
        bullets: [
          "Give 50 GB Business seats only to heavy-file senders",
          "Keep everyday staff on $2 Starter (5 GB) or $5 Growth (15 GB)",
          "Unassign departed staff to preserve history at $0 archive fee",
        ],
        learnHref: "/pricing",
        learnLabel: "Compare Seat Plans",
      },
      {
        id: "domains-branding",
        title: "Domains, DNS & Branded Sign-In",
        benefit: "Connect multiple domains with guided SPF/DKIM/DMARC and custom webmail.yourdomain.com.",
        availability: "Custom URL on Growth+",
        bullets: [
          "Step-by-step SPF, 2048-bit DKIM, DMARC, and MX verification",
          "Connect primary and secondary domains with cross-domain aliases",
          "Branded HTTPS Webmail hostname with your company logo",
        ],
      },
      {
        id: "team-roles",
        title: "Role-Scoped Team & Billing",
        benefit: "Delegate support, daily admin, or finance permissions without buying extra mailboxes.",
        availability: "All Workspaces",
        bullets: [
          "Console dynamically shows only modules permitted by user role",
          "$0 non-mailbox roles for accountants or Support Engineers",
          "Buy, then assign seats with prorated mid-cycle additions",
        ],
        learnHref: "/workspace",
        learnLabel: "Tour Workspace Console",
      },
    ],
  },
  {
    id: "security",
    label: "Security & Privacy",
    icon: ShieldCheckFillIcon,
    surfaceBadge: "Platform",
    features: [
      {
        id: "mfa-sessions",
        title: "Authenticator MFA & App Passwords",
        benefit: "Enforce TOTP verification and revoke lost phones or IMAP clients individually.",
        availability: "All Plans",
        bullets: [
          "Workspace-wide Authenticator MFA requirement",
          "Live device & browser session list with instant sign-out",
          "Per-device IMAP/SMTP app passwords protect primary login",
        ],
      },
      {
        id: "attachment-isolation",
        title: "Attachment Scanning & HTML Isolation",
        benefit: "Hold inbound files for a scan verdict, encrypt before storage, and block spy pixels.",
        availability: "All Plans",
        bullets: [
          "Incoming attachments scanned in pipeline prior to download",
          "Application-managed attachments encrypted before object storage",
          "Sanitised HTML rendered in an isolated frame with tracker block",
        ],
      },
      {
        id: "audited-grants",
        title: "4-Hour Audited Mailbox Access",
        benefit: "Prevent silent admin peeking with time-bounded, hash-logged read-only approvals.",
        availability: "All Workspaces",
        bullets: [
          "Admin roles never grant automatic employee inbox reading",
          "Dual-gate approval required for AirSend staff or partners",
          "Read-only, ≤ 4 hours, 1 mailbox scope, linked-hash audit log",
        ],
        learnHref: "/security",
        learnLabel: "Inspect Security Architecture",
      },
    ],
  },
  {
    id: "delivery",
    label: "Delivery & Integrations",
    icon: ActivityFillIcon,
    surfaceBadge: "Platform",
    features: [
      {
        id: "smtp-tracing",
        title: "Delivery Analytics & SMTP Event Trace",
        benefit: "Inspect Created → Queued → Processing → Delivered timelines without opening user mail.",
        availability: "All Workspaces",
        bullets: [
          "Workspace-wide delivery and bounce trend analytics",
          "Second-by-second recipient trace with raw SMTP 250 / 550 codes",
          "Support Engineers diagnose bounces from metadata alone",
        ],
      },
      {
        id: "api-webhooks",
        title: "API Keys, Webhooks & Templates",
        benefit: "Send versioned transactional emails and stream live delivery events to your systems.",
        availability: "API & Webhooks on Business+",
        bullets: [
          "Scoped sending API keys with granular rotation controls",
          "Signed webhook subscriptions for delivered and bounced events",
          "Versioned email templates & Dedicated Sending IP on Business+",
        ],
      },
      {
        id: "imap-offline",
        title: "IMAP/SMTP & Offline AirSend Desktop",
        benefit: "Connect Outlook, Apple Mail, or Thunderbird—or work offline on AirSend Desktop.",
        availability: "All Plans",
        bullets: [
          "Standard TLS IMAP (993) and SMTP (465/587) compatibility",
          "Encrypted local database on supported Desktop installations",
          "Offline search, drafts & queued replies + enrolled Remote Wipe",
        ],
        learnHref: "/apps",
        learnLabel: "Explore Apps & Desktop",
      },
    ],
  },
];

export function FeaturesHeroAndExplorer() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<ExplorerCategoryId>("email");
  const [activeFeatureIdx, setActiveFeatureIdx] = useState<number>(0);
  const [detailsExpanded, setDetailsExpanded] = useState<boolean>(true);

  // Sync deep-link hashes (#domains, #ai, #delivery, etc.) smoothly into Explorer state too
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "domains") {
        setActiveCategoryId("workspace");
        setActiveFeatureIdx(1);
      } else if (hash === "ai") {
        setActiveCategoryId("productivity");
        setActiveFeatureIdx(2);
      } else if (hash === "delivery") {
        setActiveCategoryId("delivery");
        setActiveFeatureIdx(0);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const currentCategory =
    EXPLORER_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    EXPLORER_CATEGORIES[0];
  const currentFeature =
    currentCategory.features[activeFeatureIdx] ?? currentCategory.features[0];

  const handleCategorySelect = (catId: ExplorerCategoryId) => {
    setActiveCategoryId(catId);
    setActiveFeatureIdx(0);
  };

  return (
    <>
      {/* =====================================================================
          SECTION 01 — FEATURE HERO: Webmail + Workspace Dual Composition
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-primary-100/80 bg-[radial-gradient(62%_58%_at_50%_18%,rgba(0,97,255,0.10)_0%,rgba(129,140,248,0.08)_44%,rgba(255,255,255,0)_100%),linear-gradient(180deg,#F5F9FF_0%,#FFFFFF_100%)] pt-9 pb-16 lg:pt-13 lg:pb-22">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Concise Centered Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span
              data-reveal="up"
              data-delay="0"
              className="inline-flex items-center gap-2 rounded-full border border-primary-200/90 bg-white px-3.5 py-1 text-[13px] font-extrabold tracking-wider text-primary-1000 uppercase shadow-2xs"
            >
              <LayersFillIcon className="h-3.5 w-3.5" />
              Explore AirSend
            </span>

            <h1
              data-reveal="up"
              data-delay="80"
              className="mt-1.5 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[52px]"
            >
              Twelve everyday tools.{" "}
              <span className="text-primary-1000">One calm team inbox.</span>
            </h1>

            <p
              data-reveal="up"
              data-delay="140"
              className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-carbon-700"
            >
              Everything your team needs to manage business email, customer
              communication, and mailbox operations.
            </p>

            <div
              data-reveal="up"
              data-delay="200"
              className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href="#feature-explorer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary-1000 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-8px_rgba(0,97,255,0.5)] transition-all hover:-translate-y-0.5 hover:bg-primary-900"
              >
                Explore Features
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-3.5 text-sm font-bold text-carbon-900 shadow-2xs transition-all hover:border-primary-300 hover:text-primary-1000"
              >
                View Pricing
              </Link>
            </div>
          </div>

          {/* Dual Product Stage: Employee Webmail + Admin Workspace Together */}
          <div
            data-reveal="showcase"
            data-delay="220"
            className="relative mx-auto mt-11 max-w-6xl pt-7 pb-5"
          >
            {/* Floating Chip 1 (Top-Left Center of Webmail Header): Group Mail */}
            <div className="airsend-soft-shadow airsend-float-card absolute -top-2 left-[22%] z-20 hidden items-center gap-2.5 rounded-2xl border border-indigo-100 bg-white/95 px-3.5 py-2 backdrop-blur-xs lg:inline-flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <UsersFillIcon className="h-3.5 w-3.5" />
              </span>
              <div className="text-left">
                <div className="font-mono text-[11px] font-extrabold text-carbon-1000">
                  sales@ · orders@
                </div>
                <div className="text-[10px] font-semibold text-indigo-600">
                  Group Mail · Personal MFA
                </div>
              </div>
            </div>

            {/* Floating Chip 2 (Top Center of Dark Workspace Header): Workspace Admin */}
            <div className="airsend-soft-shadow airsend-float-card-delayed absolute -top-2 right-[12%] z-20 hidden items-center gap-2.5 rounded-2xl border border-primary-100 bg-white/95 px-3.5 py-2 backdrop-blur-xs lg:inline-flex">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary-50 text-primary-1000">
                <GlobeFillIcon className="h-3.5 w-3.5" />
              </span>
              <div className="text-left">
                <div className="text-[11px] font-extrabold text-carbon-1000">
                  SPF · DKIM · DMARC
                </div>
                <div className="text-[10px] font-semibold text-emerald-700">
                  3 Domains Verified
                </div>
              </div>
            </div>

            {/* Interlocked 2-Surface Product Window Grid */}
            <div className="grid items-stretch gap-5 lg:grid-cols-12">
              {/* LEFT 7 COLS: Employee Webmail Surface */}
              <div className="airsend-window-shadow flex flex-col overflow-hidden rounded-[26px] border border-primary-100 bg-white lg:col-span-7">
                <div className="flex items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <img
                      src="/brand/Logo_Dark.svg"
                      alt="AirSend Webmail"
                      className="ml-2 h-3.5 w-auto"
                    />
                  </div>
                  <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                    Webmail · For Employees
                  </span>
                </div>

                <div className="grid flex-1 grid-cols-12">
                  {/* Left Sidebar */}
                  <div className="col-span-3 border-r border-carbon-100 bg-[#FAFBFD] p-3 text-[11px] font-bold">
                    <div className="rounded-xl bg-primary-1000 py-1.5 text-center text-white">
                      + Compose
                    </div>
                    <div className="mt-2.5 space-y-1 text-carbon-600">
                      <div className="flex items-center justify-between rounded-lg bg-primary-50 px-2 py-1 text-primary-1000">
                        <span>Inbox</span>
                        <span className="font-mono text-[10px]">12</span>
                      </div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span>Group Mail</span>
                        <span className="font-mono text-[10px] text-indigo-600">
                          3
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span>Outbox</span>
                        <span className="font-mono text-[10px] text-primary-1000">
                          2
                        </span>
                      </div>
                      <div className="px-2 py-1">Contacts</div>
                    </div>
                  </div>

                  {/* Thread + Composer Preview */}
                  <div className="col-span-9 flex flex-col justify-between p-4 pb-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-indigo-700">
                          ORDERS · Delivered via orders@kestrelsupply.com
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-amber-700">
                          <BellRing className="h-3 w-3" />
                          Remind Thu 2 PM
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-extrabold text-carbon-1000">
                        Wholesale PO #1842 — Updated Delivery Schedule
                      </div>
                      <p className="mt-1 text-[13px] leading-relaxed text-carbon-600">
                        Clara Vance (Meridian Retail) requested Monday morning
                        dispatch confirmation and updated PDF packing slips.
                      </p>
                    </div>

                    <div className="mt-3 rounded-xl border border-primary-100 bg-[#F8FAFF] p-3">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-carbon-500">
                          Replying From:{" "}
                          <strong className="font-mono text-primary-1000">
                            Orders &lt;orders@...&gt;
                          </strong>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                          <Sparkles className="h-2.5 w-2.5" />
                          AI Draft Reviewed
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-carbon-600">
                          <CalendarClock className="h-3.5 w-3.5 text-primary-1000" />
                          Queued Outbox · Mon 08:30 AM
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg bg-primary-1000 px-2.5 py-1 text-[10px] font-extrabold text-white">
                          <Send className="h-2.5 w-2.5" />
                          Schedule
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT 5 COLS: Workspace Admin Surface (Dark Carbon Frame) */}
              <div className="flex flex-col justify-between overflow-hidden rounded-[26px] border border-carbon-900 bg-[#10131C] text-white shadow-[0_24px_60px_-14px_rgba(16,16,16,0.42)] lg:col-span-5">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-white">
                    <DashboardFillIcon className="h-3.5 w-3.5 text-primary-700" />
                    workspace.airsend.org
                  </span>
                  <span className="rounded-full bg-primary-1000/25 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-300">
                    For Admins
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 pb-7">
                  {/* Mini Seat Allocation Strip */}
                  <div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-carbon-300">
                        Employee Plan Allocation
                      </span>
                      <span className="font-mono text-[10px] font-bold text-emerald-400">
                        1 Unified Bill
                      </span>
                    </div>
                    <div className="mt-2 space-y-1.5 text-[11px]">
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5">
                        <span className="font-semibold text-white">
                          Elena · Design Lead
                        </span>
                        <span className="rounded bg-primary-1000 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                          50 GB · $15
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5">
                        <span className="font-semibold text-white">
                          Maya · Sales &amp; Orders
                        </span>
                        <span className="rounded bg-indigo-500/30 px-2 py-0.5 font-mono text-[10px] font-extrabold text-indigo-200">
                          15 GB · $5
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5">
                        <span className="font-semibold text-white">
                          Theo · Office Staff
                        </span>
                        <span className="rounded bg-emerald-500/25 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-200">
                          5 GB · $2
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mini Delivery & Governance Footer */}
                  <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                      <div className="text-[10px] text-carbon-400">
                        Delivery Trace
                      </div>
                      <div className="mt-0.5 font-mono font-extrabold text-emerald-400">
                        SMTP 250 · 11.4s
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
                      <div className="text-[10px] text-carbon-400">
                        Mailbox Access
                      </div>
                      <div className="mt-0.5 font-mono font-extrabold text-primary-300">
                        ≤ 4h Audited
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Chip 3 (Bottom-Left): Flexible Plans */}
            <div className="airsend-soft-shadow airsend-float-card-delayed absolute -bottom-2 left-8 z-20 hidden items-center gap-2 rounded-2xl border border-primary-100 bg-white px-3.5 py-2 text-[11px] font-extrabold text-carbon-1000 md:inline-flex">
              <LayersFillIcon className="h-3.5 w-3.5 text-primary-1000" />
              <span>Mix $2, $5 &amp; $15 plans in one workspace</span>
            </div>

            {/* Floating Chip 4 (Bottom-Right): Email Delivery */}
            <div className="airsend-soft-shadow airsend-float-card absolute right-8 -bottom-2 z-20 hidden items-center gap-2 rounded-2xl border border-emerald-200 bg-white px-3.5 py-2 text-[11px] font-extrabold text-carbon-1000 md:inline-flex">
              <ActivityFillIcon className="h-3.5 w-3.5 text-emerald-600" />
              <span>Zero-peek delivery &amp; bounce logs</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 — INTERACTIVE FEATURE EXPLORER (6 Categories × 3 Features)
         ===================================================================== */}
      <section
        id="feature-explorer"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 sm:px-6 lg:py-24"
      >
        <div className="mx-auto max-w-3xl text-center">
          <span
            data-reveal="up"
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50/70 px-3.5 py-1 text-[13px] font-extrabold text-primary-1000 uppercase"
          >
            Interactive Feature Explorer
          </span>
          <h2
            data-reveal="up"
            data-delay="80"
            className="mt-1.5 text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-carbon-1000 sm:text-[40px]"
          >
            Explore every capability,{" "}
            <span className="text-primary-1000">
              organized around your workflow.
            </span>
          </h2>
          <p
            data-reveal="up"
            data-delay="140"
            className="mt-3 text-base leading-relaxed text-carbon-700"
          >
            Choose a category and select any tool to inspect its live product
            interface and plan availability.
          </p>
        </div>

        {/* 6-Category Segmented Navigation Bar */}
        <div
          data-reveal="up"
          data-delay="180"
          className="mt-8 flex justify-center"
        >
          <div
            role="tablist"
            aria-label="AirSend feature categories"
            className="no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#E7E7E7] bg-[#F8FAFF] p-1.5"
          >
            {EXPLORER_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const active = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-extrabold transition-all ${
                    active
                      ? "bg-primary-1000 text-white shadow-xs"
                      : "text-carbon-700 hover:bg-white hover:text-primary-1000"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      active ? "text-white" : "text-primary-1000"
                    }`}
                  />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Explorer Stage: Left Feature Selector + Right Dynamic Product Mockup */}
        <div
          key={activeCategoryId}
          className="airsend-panel-enter mt-9 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10"
        >
          {/* LEFT 5 COLUMNS: 3 Clickable Feature Cards for Selected Category */}
          <div className="flex flex-col justify-between space-y-3.5 lg:col-span-5">
            {currentCategory.features.map((feat, idx) => {
              const active = idx === activeFeatureIdx;
              return (
                <div
                  key={feat.id}
                  className={`rounded-2xl border p-4 transition-all duration-200 sm:p-5 ${
                    active
                      ? "border-primary-1000 bg-white ring-2 ring-primary-1000/15 shadow-[0_14px_32px_-10px_rgba(0,97,255,0.2)]"
                      : "border-[#E7E7E7] bg-white shadow-2xs hover:border-primary-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFeatureIdx(idx)}
                    className="w-full text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          active
                            ? "bg-primary-1000 text-white"
                            : "bg-primary-50 text-primary-1000"
                        }`}
                      >
                        {currentCategory.surfaceBadge}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-carbon-500">
                        {feat.availability}
                      </span>
                    </div>

                    <h3
                      className={`mt-2.5 text-base font-extrabold ${
                        active ? "text-primary-1000" : "text-carbon-1000"
                      }`}
                    >
                      {feat.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-carbon-600">
                      {feat.benefit}
                    </p>
                  </button>

                  {active && (
                    <div className="mt-3.5 border-t border-carbon-100 pt-3">
                      <button
                        type="button"
                        onClick={() => setDetailsExpanded((v) => !v)}
                        className="inline-flex items-center gap-1 text-[13px] font-extrabold text-carbon-800 hover:text-primary-1000"
                      >
                        <span>
                          {detailsExpanded ? "Hide specifications" : "Learn more"}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            detailsExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {detailsExpanded && (
                        <ul className="airsend-panel-enter mt-2.5 space-y-1.5 text-[13px] text-carbon-700">
                          {feat.bullets.map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <CheckCircleFillIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-1000" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {feat.learnHref && feat.learnLabel && (
                        <div className="mt-3">
                          <Link
                            href={feat.learnHref}
                            className="inline-flex items-center gap-1 text-[13px] font-extrabold text-primary-1000 hover:underline"
                          >
                            {feat.learnLabel}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* RIGHT 7 COLUMNS: Live Dynamic Product UI Preview Matched to Selected Feature */}
          <div className="flex flex-col lg:col-span-7">
            <div className="airsend-window-shadow flex h-full min-h-[430px] flex-col overflow-hidden rounded-[28px] border border-primary-100 bg-white">
              {/* Mockup Window Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-carbon-100 bg-[#F8FAFF] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[11px] font-bold text-carbon-700">
                    {currentCategory.surfaceBadge !== "Webmail"
                      ? "workspace.airsend.org"
                      : "webmail.kestrelsupply.com"}{" "}
                    · {currentFeature.title}
                  </span>
                </div>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                  {currentFeature.availability}
                </span>
              </div>

              {/* Dynamic Feature Screen */}
              <div
                key={currentFeature.id}
                className="airsend-panel-enter flex flex-1 flex-col justify-start bg-[linear-gradient(180deg,#FAFBFD_0%,#FFFFFF_100%)] p-5 sm:p-6"
              >
                <ExplorerFeatureMockup featureId={currentFeature.id} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ExplorerFeatureMockup({ featureId }: { featureId: string }) {
  switch (featureId) {
    case "threaded-inbox":
      return (
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-2.5 text-[13px]">
            <div className="flex items-center gap-2 font-bold text-carbon-900">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-primary-1000 text-white">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>3 conversations selected</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold">
              <span className="rounded-lg bg-primary-50 px-2.5 py-1 text-primary-1000">
                Apply Label
              </span>
              <span className="rounded-lg bg-carbon-100 px-2.5 py-1 text-carbon-800">
                Mark Read
              </span>
              <span className="rounded-lg bg-carbon-100 px-2.5 py-1 text-carbon-800">
                Archive
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              {
                sender: "Meridian Retail",
                tag: "External",
                subj: "Confirmed Q1 Packaging Order #1842 (4 messages)",
                file: "PO-1842-Signed.pdf · 1.8 MB · Scan Clean",
              },
              {
                sender: "Northstar Logistics",
                tag: "Supplier",
                subj: "Freight manifest & customs clearance update",
                file: "Manifest-Dec.pdf · 940 KB · Scan Clean",
              },
              {
                sender: "Studio Print Co.",
                tag: "VIP Buyer",
                subj: "Approved carton die-line & Pantone spec sheet",
                file: "Carton-Spec-v3.pdf · 4.2 MB · Scan Clean",
              },
            ].map((row) => (
              <div
                key={row.subj}
                className="rounded-2xl border border-primary-200 bg-white p-3.5 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-carbon-1000">
                      {row.sender}
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-extrabold text-indigo-700">
                      {row.tag}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-700">
                    TLS Verified
                  </span>
                </div>
                <div className="mt-1 text-sm font-semibold text-carbon-800">
                  {row.subj}
                </div>
                <div className="mt-2 inline-flex items-center gap-2 rounded-xl border border-primary-100 bg-primary-50/50 px-3 py-1 font-mono text-[11px] font-bold text-primary-1000">
                  <FileText className="h-3.5 w-3.5" />
                  {row.file}
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "search-filters":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-200 bg-white p-3.5 shadow-2xs">
            <div className="flex items-center gap-2.5">
              <Search className="h-4 w-4 text-primary-1000" />
              <span className="font-mono text-[13px] font-bold text-carbon-1000">
                from:meridianretail.co has:attachment label:orders
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-extrabold">
              <span className="rounded-lg bg-primary-1000 px-2.5 py-1 text-white">
                Has Attachment
              </span>
              <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-indigo-700">
                Label: Orders
              </span>
              <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-800">
                Save Search to Sidebar
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
              Active Incoming Filter Rule
            </div>
            <div className="mt-2 text-sm font-extrabold text-carbon-1000">
              When subject contains &ldquo;PO #&rdquo; or &ldquo;Invoice&rdquo;
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl bg-primary-50/70 p-3 text-[13px] font-bold text-primary-1000">
                <Tag className="mr-1.5 inline h-3.5 w-3.5" />
                Apply label: Priority Orders
              </div>
              <div className="rounded-xl bg-emerald-50/70 p-3 text-[13px] font-bold text-emerald-800">
                <Check className="mr-1.5 inline h-3.5 w-3.5" />
                Never send to Spam
              </div>
            </div>
          </div>
        </div>
      );

    case "signatures-snippets":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-100 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold tracking-wider text-primary-1000 uppercase">
                1-Click Reply Snippet Inserted
              </span>
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                /dispatch-confirm
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-carbon-700">
              Thank you for confirming your artwork. Your order has been queued
              for Monday dispatch and tracking details will follow automatically.
            </p>
            <div className="mt-3 border-t border-carbon-100 pt-3 text-[13px]">
              <div className="font-extrabold text-carbon-1000">
                Maya Lin · Customer Operations
              </div>
              <div className="font-mono text-[11px] text-primary-1000">
                Kestrel Supply Ltd · orders@kestrelsupply.com
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]">
            <span className="font-bold text-carbon-900">
              Rule Forwarding Destination
            </span>
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-mono text-[11px] font-extrabold text-emerald-700">
              accounting@kestrelsupply.com · Verified
            </span>
          </div>
        </div>
      );

    case "group-mail-explorer":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl bg-primary-1000 p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-extrabold">
                sales@kestrelsupply.com
              </span>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-extrabold">
                Zero Shared Passwords
              </span>
            </div>
            <p className="mt-1 text-[13px] text-primary-100">
              3 colleagues receive incoming threads · 2 authorised to reply as
              Sales
            </p>
          </div>

          <div className="space-y-2">
            {[
              {
                name: "Maya Lin (Growth)",
                perm: "Receives + Replies as sales@",
                active: true,
              },
              {
                name: "Elena Rostova (Business)",
                perm: "Receives + Replies as sales@",
                active: true,
              },
              {
                name: "Hannah Brooks (Starter)",
                perm: "Receives Copy Only",
                active: false,
              },
            ].map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between rounded-xl border border-[#E7E7E7] bg-white px-4 py-2.5 text-[13px]"
              >
                <span className="font-extrabold text-carbon-1000">{m.name}</span>
                <span
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
                    m.active
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-carbon-100 text-carbon-600"
                  }`}
                >
                  {m.perm}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case "contact-manager":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-1000 text-sm font-extrabold text-white">
                  CV
                </span>
                <div>
                  <div className="text-sm font-extrabold text-carbon-1000">
                    Clara Vance
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Purchasing Lead · Meridian Retail
                  </div>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10px] font-extrabold text-primary-1000">
                  VIP Wholesale
                </span>
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-extrabold text-indigo-700">
                  Net-30 Terms
                </span>
              </div>
              <p className="mt-3 rounded-xl bg-[#F8FAFF] p-3 text-[13px] text-carbon-700">
                <strong className="text-carbon-1000">Note:</strong> Always copy
                warehouse@ on pallet deliveries over 50 units.
              </p>
            </div>
            <div className="font-mono text-[11px] font-bold text-primary-1000">
              CSV &amp; vCard (.vcf) Portable
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div>
              <div className="text-[11px] font-extrabold tracking-wider text-carbon-500 uppercase">
                Personal Contact Groups
              </div>
              <div className="mt-2.5 space-y-2 text-[13px]">
                <div className="rounded-xl bg-primary-50/60 p-2.5 font-bold text-carbon-900">
                  Regional Distributors (14 contacts)
                </div>
                <div className="rounded-xl bg-carbon-50 p-2.5 font-bold text-carbon-900">
                  Print Suppliers (6 contacts)
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-extrabold text-emerald-800">
              2 duplicate records merged cleanly
            </div>
          </div>
        </div>
      );

    case "away-cover":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-carbon-1000">
                Scheduled Away Reply · Active
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-emerald-700">
                Dec 22 – Dec 27
              </span>
            </div>
            <p className="mt-2 rounded-xl bg-[#F8FAFF] p-3 text-[13px] text-carbon-700">
              &ldquo;I&apos;m away on annual leave through Friday. Urgent order
              enquiries sent to orders@kestrelsupply.com are being answered live
              by Theo Patel.&rdquo;
            </p>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4 text-[13px]">
            <div>
              <div className="font-extrabold text-carbon-1000">
                Seamless Group Thread Continuity
              </div>
              <div className="text-carbon-600">
                Colleagues in orders@ already have full prior conversation context
              </div>
            </div>
            <span className="rounded-xl bg-primary-1000 px-3 py-1.5 text-[11px] font-extrabold text-white">
              Covered
            </span>
          </div>
        </div>
      );

    case "outbox-scheduler":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-200 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-primary-1000">
                <CalendarClock className="h-4 w-4" />
                Outbox Queue · Editable Before Dispatch
              </span>
              <span className="rounded-full bg-primary-50 px-3 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                Sends Mon 08:30 AM Local
              </span>
            </div>
            <div className="mt-3 text-base font-extrabold text-carbon-1000">
              Q1 Wholesale Price Schedule — Meridian Retail
            </div>
            <p className="mt-1 text-[13px] text-carbon-600">
              Attachments &amp; pricing remain editable in Outbox until delivery
              begins.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-xl bg-primary-1000 px-3.5 py-2 text-[13px] font-extrabold text-white">
                Edit Queued Draft
              </span>
              <span className="rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2 text-[13px] font-bold text-carbon-900">
                Send Immediately
              </span>
              <span className="rounded-xl border border-[#E7E7E7] bg-white px-3.5 py-2 text-[13px] font-bold text-carbon-600">
                Cancel Schedule
              </span>
            </div>
          </div>
        </div>
      );

    case "followup-reminders":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/65 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                <BellRing className="h-4 w-4 text-amber-600" />
                Follow-Up Reminder Linked to Thread
              </span>
              <span className="rounded-full bg-white px-3 py-0.5 font-mono text-[11px] font-extrabold text-amber-700 ring-1 ring-amber-200">
                Thu · 2:00 PM
              </span>
            </div>
            <p className="mt-2 text-sm text-carbon-700">
              Nudge Maya Lin if <strong>clara@meridianretail.co</strong> has not
              replied to <strong>Quote #1842</strong> within 48 hours.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 text-[13px] text-carbon-700">
            Clicking the reminder notification opens the exact thread ready to
            send a polite check-in.
          </div>
        </div>
      );

    case "ai-assistant":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-indigo-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-indigo-700">
                <SparklesFillIcon className="h-4 w-4" />
                Opt-In AI Draft · Human Review Required
              </span>
              <span className="font-mono text-[11px] font-bold text-carbon-500">
                20 req/min (Growth)
              </span>
            </div>
            <div className="mt-3 rounded-xl bg-indigo-50/55 p-3.5 text-sm leading-relaxed text-carbon-800">
              &ldquo;Hi Clara — here is a concise summary of the 3 artwork
              changes confirmed across this thread, along with Monday&apos;s
              dispatch window.&rdquo;
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2 text-[11px] font-extrabold">
                <span className="rounded-lg bg-primary-1000 px-3 py-1.5 text-white">
                  Insert into Composer
                </span>
                <span className="rounded-lg border border-[#E7E7E7] px-3 py-1.5 text-carbon-700">
                  Make Shorter
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700">
                Never auto-sends
              </span>
            </div>
          </div>
        </div>
      );

    case "packages-employee":
      return (
        <div className="space-y-3">
          {[
            {
              person: "Elena Rostova · Design Lead",
              plan: "Business · $15/mo",
              quota: "50 GB + Large Files",
              tone: "bg-primary-1000 text-white",
            },
            {
              person: "Maya Lin · Sales & Orders",
              plan: "Growth · $5/mo",
              quota: "15 GB + Group Mail",
              tone: "bg-indigo-100 text-indigo-700",
            },
            {
              person: "Theo Patel · Office Admin",
              plan: "Starter · $2/mo",
              quota: "5 GB Mailbox",
              tone: "bg-emerald-100 text-emerald-800",
            },
            {
              person: "Samira Khan · Former Staff",
              plan: "Unassigned · $0/mo",
              quota: "History Preserved",
              tone: "bg-carbon-100 text-carbon-700",
            },
          ].map((r) => (
            <div
              key={r.person}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]"
            >
              <div>
                <div className="font-extrabold text-carbon-1000">{r.person}</div>
                <div className="text-[11px] text-carbon-500">{r.quota}</div>
              </div>
              <span
                className={`rounded-xl px-3 py-1 font-mono text-[11px] font-extrabold ${r.tone}`}
              >
                {r.plan}
              </span>
            </div>
          ))}
        </div>
      );

    case "domains-branding":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-extrabold text-carbon-1000">
                kestrelsupply.com
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                All DNS Records Aligned
              </span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[11px] font-extrabold">
              <div className="rounded-xl bg-emerald-50/80 p-2.5 text-emerald-800">
                ✓ SPF Verified
              </div>
              <div className="rounded-xl bg-emerald-50/80 p-2.5 text-emerald-800">
                ✓ 2048-bit DKIM
              </div>
              <div className="rounded-xl bg-emerald-50/80 p-2.5 text-emerald-800">
                ✓ DMARC Policy
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-4">
            <div className="text-[11px] font-extrabold text-primary-1000 uppercase">
              Branded Webmail Sign-In Hostname
            </div>
            <div className="mt-1 font-mono text-sm font-extrabold text-carbon-1000">
              https://webmail.kestrelsupply.com
            </div>
            <div className="mt-1 text-[13px] text-carbon-600">
              Displays your company logo with automated HTTPS certificate
            </div>
          </div>
        </div>
      );

    case "team-roles":
      return (
        <div className="space-y-3">
          {[
            {
              role: "Workspace Owner",
              scope: "Full domains, seats, billing & Mailbox Access approvals",
              cost: "Owner Control",
            },
            {
              role: "Support Engineer",
              scope: "SMTP delivery timelines & bounce logs (no inbox reading)",
              cost: "$0 Non-Mailbox Role",
            },
            {
              role: "Finance & Billing",
              scope: "Seat quantities, proration quotes & PDF invoices only",
              cost: "$0 Non-Mailbox Role",
            },
          ].map((item) => (
            <div
              key={item.role}
              className="rounded-2xl border border-[#E7E7E7] bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold text-carbon-1000">
                  {item.role}
                </span>
                <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-primary-1000">
                  {item.cost}
                </span>
              </div>
              <p className="mt-1 text-[13px] text-carbon-600">{item.scope}</p>
            </div>
          ))}
        </div>
      );

    case "mfa-sessions":
      return (
        <div className="space-y-3.5">
          <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-[13px]">
            <span className="font-extrabold text-carbon-1000">
              Authenticator TOTP MFA Policy
            </span>
            <span className="rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-extrabold text-white">
              Required for All Staff
            </span>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]">
              <div className="flex items-center gap-2.5">
                <Laptop className="h-4 w-4 text-primary-1000" />
                <div>
                  <div className="font-extrabold text-carbon-1000">
                    MacBook Pro · AirSend Webmail
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Active session · London, UK
                  </div>
                </div>
              </div>
              <span className="font-mono text-[11px] font-bold text-emerald-700">
                Current
              </span>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3 text-[13px]">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-4 w-4 text-indigo-600" />
                <div>
                  <div className="font-extrabold text-carbon-1000">
                    Apple Mail iPhone · App Password
                  </div>
                  <div className="text-[11px] text-carbon-500">
                    Scoped IMAP/SMTP token
                  </div>
                </div>
              </div>
              <span className="rounded-lg bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold text-rose-600">
                Revoke Token
              </span>
            </div>
          </div>
        </div>
      );

    case "attachment-isolation":
      return (
        <div className="space-y-3">
          {[
            {
              step: "01 · Pipeline Attachment Scan",
              desc: "Inbound files wait for an automated clean verdict before user download.",
              badge: "Pre-Delivery Gate",
            },
            {
              step: "02 · Pre-Storage Encryption",
              desc: "Application-managed attachments are encrypted prior to object storage.",
              badge: "Encrypted At Rest",
            },
            {
              step: "03 · Isolated Frame & Tracker Block",
              desc: "Message HTML is sanitised in an isolated frame with remote spy images blocked.",
              badge: "Webmail Shield",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white p-4"
            >
              <div>
                <div className="text-sm font-extrabold text-carbon-1000">
                  {s.step}
                </div>
                <div className="mt-0.5 text-[13px] text-carbon-600">
                  {s.desc}
                </div>
              </div>
              <span className="shrink-0 rounded-xl bg-primary-50 px-2.5 py-1 font-mono text-[11px] font-extrabold text-primary-1000">
                {s.badge}
              </span>
            </div>
          ))}
        </div>
      );

    case "audited-grants":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-200 bg-white p-4 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-carbon-1000">
                <LockFillIcon className="h-4 w-4 text-primary-1000" />
                Mailbox Access Grant #MA-204
              </span>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-amber-700">
                Expires in 03h 42m
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2.5 text-[13px]">
              <div className="rounded-xl bg-[#F8FAFF] p-2.5">
                <div className="text-[11px] text-carbon-500">Scope</div>
                <div className="font-bold text-carbon-1000">
                  Read-Only · 1 Mailbox
                </div>
              </div>
              <div className="rounded-xl bg-[#F8FAFF] p-2.5">
                <div className="text-[11px] text-carbon-500">Approval</div>
                <div className="font-bold text-emerald-700">
                  Owner + Dual-Gate Logged
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#10131C] px-4 py-3 font-mono text-[11px] text-white">
            <span>Audit Hash: 9f4c...e821 (Tamper-evident chain)</span>
            <span className="rounded-lg bg-rose-500/25 px-2.5 py-1 font-extrabold text-rose-200">
              Revoke Early
            </span>
          </div>
        </div>
      );

    case "smtp-tracing":
      return <SmtpTimelineExplorerMockup />;

    case "api-webhooks":
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-extrabold text-carbon-1000">
                <KeyRound className="h-4 w-4 text-primary-1000" />
                Scoped Sending API Key
              </span>
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                Business &amp; Enterprise
              </span>
            </div>
            <div className="mt-2 rounded-xl bg-[#10131C] px-3.5 py-2 font-mono text-[11px] text-primary-200">
              as_live_orders_94k2•••••••••••••••• (Send-Only Scope)
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4 text-[13px]">
            <div className="flex items-center gap-2.5">
              <Webhook className="h-4 w-4 text-indigo-600" />
              <div>
                <div className="font-extrabold text-carbon-1000">
                  Webhook: https://api.kestrelsupply.com/mail-events
                </div>
                <div className="text-[11px] text-carbon-500">
                  Subscribed: message.delivered, message.bounced + Templates v4
                </div>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700">
              200 OK
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="space-y-3.5">
          <div className="rounded-2xl border border-primary-200 bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-carbon-1000">
                AirSend Desktop · Encrypted Offline Database
              </span>
              <span className="rounded-full bg-primary-50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-primary-1000">
                macOS · Windows · Linux
              </span>
            </div>
            <p className="mt-1.5 text-[13px] text-carbon-600">
              Search synced correspondence, edit drafts, and queue replies
              offline; enrolled laptops execute Remote Wipe on next connection.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-3.5">
              <div className="font-extrabold text-primary-1000">IMAP Server</div>
              <div className="mt-1 text-carbon-700">Port 993 · SSL/TLS</div>
            </div>
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-3.5">
              <div className="font-extrabold text-primary-1000">SMTP Server</div>
              <div className="mt-1 text-carbon-700">Port 465 / 587 · TLS</div>
            </div>
          </div>
        </div>
      );
  }
}

const SMTP_TRACE_SCENARIOS = {
  delivered: {
    recipient: "clara@meridianretail.co",
    subject: "Quote #1842 via orders@kestrelsupply.com",
    elapsed: "11.4s",
    isBounce: false,
    stages: [
      {
        label: "Created",
        time: "10:24:02 AM",
        delta: "+0.0s",
        tag: "Authenticated",
        serverLog:
          "Submission accepted from orders@kestrelsupply.com (authenticated session, Message-ID assigned).",
      },
      {
        label: "Queued",
        time: "10:24:03 AM",
        delta: "+0.8s",
        tag: "DKIM 2048-bit",
        serverLog:
          "Cryptographically signed with 2048-bit DKIM selector s1._domainkey.kestrelsupply.com; SPF aligned.",
      },
      {
        label: "Processing",
        time: "10:24:08 AM",
        delta: "+5.4s",
        tag: "TLS 1.3 MX",
        serverLog:
          "Connected to mx1.meridianretail.co:25 — negotiated Opportunistic TLS 1.3 encrypted transport.",
      },
      {
        label: "Delivered",
        time: "10:24:14 AM",
        delta: "+11.4s",
        tag: "SMTP 250 OK",
        serverLog:
          "250 2.0.0 OK — Remote MX mx1.meridianretail.co accepted message (queue id 9F4C8A12).",
      },
    ],
  },
  bounced: {
    recipient: "typo-buyer@clientco.com",
    subject: "Invoice #1790 via orders@kestrelsupply.com",
    elapsed: "3.1s",
    isBounce: true,
    stages: [
      {
        label: "Created",
        time: "10:28:10 AM",
        delta: "+0.0s",
        tag: "Authenticated",
        serverLog:
          "Submission accepted from orders@kestrelsupply.com (authenticated session, Message-ID assigned).",
      },
      {
        label: "Queued",
        time: "10:28:11 AM",
        delta: "+0.6s",
        tag: "DKIM 2048-bit",
        serverLog:
          "Signed with 2048-bit DKIM & queued for immediate outbound MX lookup on clientco.com.",
      },
      {
        label: "Processing",
        time: "10:28:12 AM",
        delta: "+1.9s",
        tag: "TLS 1.3 MX",
        serverLog:
          "Connected to mx.clientco.com:25 over TLS 1.3; verifying RCPT TO:<typo-buyer@clientco.com>.",
      },
      {
        label: "Bounced",
        time: "10:28:13 AM",
        delta: "+3.1s",
        tag: "SMTP 550",
        serverLog:
          "550 5.1.1 User Unknown — Remote server rejected recipient address; sender notified automatically.",
      },
    ],
  },
} as const;

const MINI_TREND_BARS = [
  { day: "Mon", pct: 64, val: "174" },
  { day: "Tue", pct: 78, val: "212" },
  { day: "Wed", pct: 72, val: "189" },
  { day: "Thu", pct: 95, val: "248" },
  { day: "Fri", pct: 86, val: "231" },
  { day: "Sat", pct: 52, val: "110" },
  { day: "Sun", pct: 44, val: "84" },
];

function SmtpTimelineExplorerMockup() {
  const [scenarioKey, setScenarioKey] = useState<"delivered" | "bounced">(
    "delivered"
  );
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(3);

  const trace = SMTP_TRACE_SCENARIOS[scenarioKey];
  const activeStage = trace.stages[selectedStageIdx] ?? trace.stages[3];

  return (
    <div className="space-y-3.5">
      {/* Top Interactive Recipient Trace Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E7E7E7] bg-white px-3.5 py-2.5">
        <div className="min-w-0">
          <div className="text-[10px] font-extrabold tracking-wider text-carbon-400 uppercase">
            Inspect Recipient Trace
          </div>
          <div className="truncate font-mono text-[13px] font-extrabold text-carbon-1000">
            {trace.recipient}
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-[#E7E7E7] bg-[#F8FAFF] p-1 text-[11px] font-extrabold">
          <button
            type="button"
            onClick={() => {
              setScenarioKey("delivered");
              setSelectedStageIdx(3);
            }}
            className={`rounded-lg px-2.5 py-1 transition-all ${
              scenarioKey === "delivered"
                ? "bg-primary-1000 text-white shadow-2xs"
                : "text-carbon-600 hover:text-primary-1000"
            }`}
          >
            ✓ Delivered (250)
          </button>
          <button
            type="button"
            onClick={() => {
              setScenarioKey("bounced");
              setSelectedStageIdx(3);
            }}
            className={`rounded-lg px-2.5 py-1 transition-all ${
              scenarioKey === "bounced"
                ? "bg-rose-600 text-white shadow-2xs"
                : "text-carbon-600 hover:text-rose-600"
            }`}
          >
            ✕ Bounce (550)
          </button>
        </div>
      </div>

      {/* Redesigned Signature AirSend Blue Recipient SMTP Timeline Card */}
      <div className="airsend-blue-card rounded-[24px] p-4 text-white shadow-[0_18px_42px_-12px_rgba(0,97,255,0.45)] sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
              Recipient SMTP Timeline
            </div>
            <div className="mt-0.5 text-[11px] text-white/85">
              {trace.subject}
            </div>
          </div>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-white ring-1 ring-white/25">
            Elapsed: {trace.elapsed}
          </span>
        </div>

        {/* Connected 4-Stage Interactive Stepper */}
        <div className="relative mt-4">
          <div
            aria-hidden="true"
            className="absolute top-4 right-9 left-9 h-0.5 bg-white/30"
          />
          <div className="relative grid grid-cols-4 gap-2 text-center">
            {trace.stages.map((st, idx) => {
              const isBounceNode = trace.isBounce && idx === 3;
              const isFocused = selectedStageIdx === idx;
              return (
                <button
                  key={st.label}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className="group flex flex-col items-center focus:outline-none"
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-transform group-hover:scale-105 ${
                      isBounceNode
                        ? "bg-rose-500 text-white ring-4 ring-white/25"
                        : "bg-white text-emerald-600 ring-4 ring-white/20"
                    } ${isFocused ? "scale-105 ring-white/55" : ""}`}
                  >
                    {isBounceNode ? (
                      <AlertCircle className="h-4 w-4" />
                    ) : (
                      <Check className="h-4 w-4 stroke-[2.75]" />
                    )}
                  </span>
                  <div className="mt-1.5 text-[13px] font-extrabold text-white">
                    {st.label}
                  </div>
                  <div className="font-mono text-[10px] text-primary-100">
                    {st.time}
                  </div>
                  <span
                    className={`mt-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-extrabold ring-1 ${
                      isFocused
                        ? "bg-white text-primary-1000 ring-white"
                        : "bg-white/15 text-white ring-white/20"
                    }`}
                  >
                    {st.tag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nested White Remote MX Protocol Handshake Panel */}
        <div className="mt-4 rounded-2xl bg-white p-3.5 text-carbon-1000 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`font-mono text-[11px] font-extrabold ${
                trace.isBounce && selectedStageIdx === 3
                  ? "text-rose-600"
                  : "text-primary-1000"
              }`}
            >
              Stage 0{selectedStageIdx + 1} · {activeStage.label} (
              {activeStage.delta})
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-700 ring-1 ring-emerald-200/80">
              Inbox Unopened · Metadata Only
            </span>
          </div>
          <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-carbon-700">
            {activeStage.serverLog}
          </p>
        </div>
      </div>

      {/* Bottom 7-Day Workspace Delivery Analytics Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E7E7E7] bg-white px-4 py-3">
        <div>
          <div className="text-[11px] font-extrabold text-carbon-1000">
            7-Day Workspace Delivery Trend
          </div>
          <div className="mt-0.5 flex items-center gap-3 font-mono text-[11px] font-bold">
            <span className="text-emerald-700">● 1,248 Delivered (98.9%)</span>
            <span className="text-rose-600">● 12 Bounced</span>
          </div>
        </div>

        <div className="flex h-9 items-end gap-1.5">
          {MINI_TREND_BARS.map((b) => (
            <div
              key={b.day}
              title={`${b.day}: ${b.val} delivered`}
              className="flex h-full w-4 flex-col items-center justify-end"
            >
              <div
                style={{ height: `${b.pct}%` }}
                className="w-full rounded-t bg-primary-1000/85"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
