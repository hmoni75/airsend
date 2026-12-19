"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  CheckCircleFillIcon,
  GlobeFillIcon,
  InboxFillIcon,
  LayersFillIcon,
  LockFillIcon,
  MailFillIcon,
  ShieldCheckFillIcon,
  UsersFillIcon,
} from "@/components/icons/FillIcons";

type FaqCategoryId =
  | "all"
  | "domains"
  | "billing"
  | "groups"
  | "apps"
  | "security";

interface FaqItem {
  id: string;
  category: Exclude<FaqCategoryId, "all">;
  categoryLabel: string;
  question: string;
  answer: string;
  keywords?: string;
  relatedHref?: string;
  relatedLabel?: string;
}

const FAQ_CATEGORIES: {
  id: FaqCategoryId;
  label: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  { id: "all", label: "All Questions", icon: InboxFillIcon },
  { id: "domains", label: "Domains & Sign-In", icon: GlobeFillIcon },
  { id: "billing", label: "Seats & Billing", icon: LayersFillIcon },
  { id: "groups", label: "Group Mail vs. Aliases", icon: UsersFillIcon },
  { id: "apps", label: "Apps, Offline & Devices", icon: MailFillIcon },
  { id: "security", label: "Security, AI & Portability", icon: ShieldCheckFillIcon },
];

const FAQ_ITEMS: FaqItem[] = [
  // DOMAINS & SIGN-IN
  {
    id: "dom-1",
    category: "domains",
    categoryLabel: "Domains & Sign-In",
    question:
      "Can we connect multiple company domains and brand our Webmail sign-in URL?",
    answer:
      "Yes. You can connect primary and secondary company domains in Workspace → Domains & DNS and route personal aliases across them. Every plan signs in immediately at mail.airsend.org, and Growth, Business, and Enterprise plans also support a custom HTTPS sign-in hostname such as webmail.yourdomain.com displaying your organisation's identity.",
    relatedHref: "/features#domains",
    relatedLabel: "Inspect Branded Webmail Sign-In",
  },
  {
    id: "dom-2",
    category: "domains",
    categoryLabel: "Domains & Sign-In",
    question:
      "How does AirSend handle SPF, DKIM, and DMARC authentication setup?",
    answer:
      "Inside Workspace → Domains & DNS, AirSend provides guided step-by-step records for domain verification, SPF, 2048-bit DKIM cryptographic signing, DMARC alignment, and optional custom Webmail CNAME setup—verifying each record live before you switch MX records.",
    relatedHref: "/migration#blueprint",
    relatedLabel: "See Step 2 DNS Cutover Guide",
  },
  {
    id: "dom-3",
    category: "domains",
    categoryLabel: "Domains & Sign-In",
    question:
      "Can we move business email to AirSend without moving our website hosting?",
    answer:
      "Yes. Moving email only updates mail-related DNS records (SPF, DKIM, DMARC, MX, and an optional webmail CNAME). Your website's root A/AAAA and www records stay pointed at your current web host or CDN with zero website downtime.",
    relatedHref: "/migration",
    relatedLabel: "View Zero-Downtime Migration",
  },
  {
    id: "dom-4",
    category: "domains",
    categoryLabel: "Domains & Sign-In",
    question:
      "Why does rule-based forwarding require a verified destination address?",
    answer:
      "To prevent silent data exfiltration and protect your domain's sending reputation, automated rule-based forwarding in AirSend forwards exclusively to verified destination addresses.",
    relatedHref: "/features#scheduler",
    relatedLabel: "Explore Writing & Cover Controls",
  },

  // SEATS & BILLING
  {
    id: "bil-1",
    category: "billing",
    categoryLabel: "Seats & Billing",
    question:
      "Can we really mix $2 Starter, $5 Growth, and $15 Business seats in one workspace?",
    answer:
      "Yes—Packages by Employee is a core architectural capability of AirSend. You can combine Starter ($2/mo, 5 GB), Growth ($5/mo, 15 GB + Group Mail), and Business ($15/mo, 50 GB + large attachments, API & Dedicated IP) inside one workspace on a single invoice.",
    relatedHref: "/pricing#calculator",
    relatedLabel: "Try the Mixed-Seat Calculator",
  },
  {
    id: "bil-2",
    category: "billing",
    categoryLabel: "Seats & Billing",
    question:
      "How does 'Buy, then assign' work when we hire or resize staff?",
    answer:
      "In a directly billed workspace, the Owner or billing admin chooses seat plan quantities under Billing & Plan. Once payment settles, those prepaid seats unlock immediately and can be assigned to mailboxes under Users & Mailboxes—or held ready as spare seats for upcoming hires.",
    relatedHref: "/pricing",
    relatedLabel: "Review Plans & Purchasing Mechanics",
  },
  {
    id: "bil-3",
    category: "billing",
    categoryLabel: "Seats & Billing",
    question:
      "How do billing intervals, mid-cycle seat additions, and trials work?",
    answer:
      "Each workspace operates on one unified billing interval (monthly or yearly with 16% savings). When you add extra seats mid-cycle, AirSend charges only the prorated remainder of the current billing period. When trials are offered, they cover the first seat for the stated trial window.",
  },
  {
    id: "bil-4",
    category: "billing",
    categoryLabel: "Seats & Billing",
    question:
      "What happens to an employee's emails and paid seat when they leave the company?",
    answer:
      "Because mailbox identity, paid seat, and admin role are three separate decisions, unassigning a departed colleague closes live mail-server access, preserves their mailbox address and stored history intact at $0 archive fee, and frees the paid seat to assign to your next hire (or reduce renewal count before your next invoice).",
    relatedHref: "/workspace",
    relatedLabel: "Test Staffing Lifecycle Scenarios",
  },
  {
    id: "bil-5",
    category: "billing",
    categoryLabel: "Seats & Billing",
    question:
      "Do accountants or Support Engineers need a paid mailbox seat just to view invoices or SMTP logs?",
    answer:
      "No. Administrative roles are decoupled from paid mailboxes. You can assign a Billing role to an external accountant or a Support Engineer role for SMTP 250 delivery diagnostics at $0 without buying an unnecessary mailbox.",
    relatedHref: "/workspace#delivery",
    relatedLabel: "Explore $0 Role-Scoped Console",
  },

  // GROUP MAIL VS ALIASES
  {
    id: "grp-1",
    category: "groups",
    categoryLabel: "Group Mail vs. Aliases",
    question:
      "What is the exact difference between Group Mail, a Personal Alias, and a Contact Group?",
    answer:
      "1) Group Mail (Workspace Group) is a shared company address (such as orders@ or sales@) that delivers to multiple team members and lets authorised staff reply From: Orders <orders@...>. 2) A Personal Alias is an extra address (such as m.lin@) routed privately into one individual's mailbox. 3) A Personal Contact Group is an employee's address-book list used to populate To, Cc, or Bcc quickly.",
    relatedHref: "/features#group-mail",
    relatedLabel: "See Group Mail Roster Demo",
  },
  {
    id: "grp-2",
    category: "groups",
    categoryLabel: "Group Mail vs. Aliases",
    question:
      "Do staff ever share a password to answer orders@, sales@, or support@?",
    answer:
      "Never. Every member signs into their own personal account with Authenticator MFA. Workspace administrators configure separately which members receive incoming group copies and which members are authorised to select the group address in the From dropdown when replying.",
  },
  {
    id: "grp-3",
    category: "groups",
    categoryLabel: "Group Mail vs. Aliases",
    question:
      "How does Group Mail cover customer threads when a colleague takes sick or annual leave?",
    answer:
      "Because authorised colleagues in the group already receive the shared thread in Webmail, anyone with reply permission can continue the conversation seamlessly from the team address. Administrators can also update group rosters or temporarily suspend an absent user's sign-in without releasing their seat.",
  },
  {
    id: "grp-4",
    category: "groups",
    categoryLabel: "Group Mail vs. Aliases",
    question:
      "Can we edit or cancel a scheduled customer reply before it sends?",
    answer:
      "Yes. Scheduled emails sit in Outbox until delivery starts—during that window you can revise text, update pricing or attachments, cancel, or click Send Now, and set an independent follow-up reminder linked back to the thread.",
    relatedHref: "/features#scheduler",
    relatedLabel: "Inspect Outbox Queue Editor",
  },

  // APPS, OFFLINE & LOST DEVICES
  {
    id: "app-1",
    category: "apps",
    categoryLabel: "Apps, Offline & Devices",
    question:
      "Can employees keep using Microsoft Outlook, Apple Mail, Thunderbird, or mobile mail apps?",
    answer:
      "Yes. Every AirSend mailbox plan supports standard encrypted IMAP (Port 993 SSL/TLS) and SMTP (Port 465 SSL/TLS or 587 STARTTLS), working seamlessly with Outlook, Apple Mail, Mozilla Thunderbird, and iOS/Android mail clients alongside Webmail and AirSend Desktop.",
    relatedHref: "/apps#imap",
    relatedLabel: "View IMAP/SMTP Client Guide",
  },
  {
    id: "app-2",
    category: "apps",
    categoryLabel: "Apps, Offline & Devices",
    question:
      "How does offline access work on AirSend Desktop when travelling without Wi-Fi?",
    answer:
      "Supported AirSend Desktop installations maintain an encrypted native local database on your Mac, Windows, or Linux machine—allowing travelling staff to search previously synced threads, save rich drafts, and queue outbound replies offline that transmit automatically once connectivity returns.",
    relatedHref: "/apps#desktop",
    relatedLabel: "Test Offline Travel Simulator",
  },
  {
    id: "app-3",
    category: "apps",
    categoryLabel: "Apps, Offline & Devices",
    question:
      "What happens if an employee loses a phone or laptop—and what does Remote Wipe cover?",
    answer:
      "You can immediately sign out active Webmail browser sessions and revoke that single lost device's IMAP/SMTP App Password without disrupting other devices. For enrolled AirSend Desktop laptops, triggering Remote Wipe clears the local encrypted AirSend Desktop database upon next connection (any files previously exported separately to disk remain governed by your OS disk encryption).",
    keywords: "lost device phone laptop remote wipe stolen revoke",
    relatedHref: "/download",
    relatedLabel: "Visit AirSend Download Hub",
  },
  {
    id: "app-4",
    category: "apps",
    categoryLabel: "Apps, Offline & Devices",
    question:
      "Why use per-device App Passwords instead of our main account password in IMAP apps?",
    answer:
      "Per-device App Passwords keep your primary Webmail password and Authenticator MFA out of third-party mail clients, and let you disconnect one retired phone or workstation cleanly without forcing a company-wide password reset.",
  },

  // SECURITY, AI & PORTABILITY
  {
    id: "sec-1",
    category: "security",
    categoryLabel: "Security, AI & Portability",
    question:
      "Can an IT administrator, MSP partner, or AirSend engineer silently read employee emails?",
    answer:
      "No. Administrative roles manage domains, seats, and delivery diagnostics—they do not grant silent inbox reading. Viewing mailbox content through Workspace requires a dedicated Mailbox Access grant: the Workspace Owner can open a logged grant directly; another admin must be approved by the Owner; and AirSend staff or partners must pass Dual-Gate Approval (authorised AirSend reviewer first, then your Workspace Owner). Every grant is read-only, scoped to 1 requester and 1 mailbox for ≤ 4 hours, recorded in a linked-hash audit trail, and revocable early.",
    keywords: "4-hour 4 hour access grant dual-gate audit privacy owner",
    relatedHref: "/security#access-governance",
    relatedLabel: "Inspect 4-Hour Dual-Gate Swimlane",
  },
  {
    id: "sec-2",
    category: "security",
    categoryLabel: "Security, AI & Portability",
    question:
      "How can support staff prove an invoice email arrived without opening the sender's mailbox?",
    answer:
      "Workspace → Delivery provides a step-by-step recipient SMTP event trace (Created → Queued → Processing TLS → Delivered) showing elapsed seconds and raw remote server acceptance (such as SMTP 250 2.0.0 OK) using delivery metadata alone—keeping private correspondence unopened.",
    relatedHref: "/workspace#delivery",
    relatedLabel: "Try 18-Second SMTP 250 Inspector",
  },
  {
    id: "sec-3",
    category: "security",
    categoryLabel: "Security, AI & Portability",
    question:
      "Does the AI Writing Assistant scan our mailboxes in the background or send replies automatically?",
    answer:
      "Never. The AI Writing Assistant is strictly opt-in: prompts and selected thread context are sent to the configured AI provider only when an employee on an eligible seat explicitly invokes summarise, draft, or rewrite, and a human always reviews and edits the text before clicking Send.",
    relatedHref: "/features#ai",
    relatedLabel: "See Human-in-the-Loop AI Controls",
  },
  {
    id: "sec-4",
    category: "security",
    categoryLabel: "Security, AI & Portability",
    question:
      "Does AirSend ever sell personal data or scan business messages for targeted ads?",
    answer:
      "No. AirSend's privacy policy strictly rules out selling personal data or profiling business correspondence for targeted advertising. Incoming attachments wait for a pipeline scan verdict and are encrypted prior to object storage, and Webmail isolates HTML while blocking remote spy pixels.",
    relatedHref: "/privacy",
    relatedLabel: "Read Privacy Policy Charter",
  },
  {
    id: "sec-5",
    category: "security",
    categoryLabel: "Security, AI & Portability",
    question:
      "If we ever decide to leave AirSend, how portable are our emails and contacts?",
    answer:
      "100% portable via standard internet formats. While mailboxes remain active, you can copy complete folder histories out through any standard IMAP client, export all contacts and notes via CSV or vCard (.vcf), and download billing invoices freely. Deleted messages in Trash also remain restorable within the stated retention window.",
    keywords: "exit portability export leave lock-in imap csv vcard",
    relatedHref: "/migration",
    relatedLabel: "Explore Open Standards Portability",
  },
];

const QUICK_SEARCH_CHIPS = [
  "Group Mail vs alias",
  "4-hour access",
  "Offline Desktop",
  "Mix $2 / $5 / $15",
  "Lost device wipe",
  "Exit portability",
];

function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[.,/—–\-()?:;'"“”]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function FaqSearchHub() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");
  const [query, setQuery] = useState<string>("");
  const [openIds, setOpenIds] = useState<string[]>(["dom-1", "bil-1", "grp-1"]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = normalizeSearchText(query);
    const tokens = normalizedQuery
      ? normalizedQuery.split(" ").filter((tok) => tok.length > 0 && tok !== "vs")
      : [];

    return FAQ_ITEMS.filter((item) => {
      const catMatch =
        activeCategory === "all" || item.category === activeCategory;
      if (!catMatch) return false;
      if (tokens.length === 0) return true;

      const haystack = normalizeSearchText(
        [
          item.question,
          item.answer,
          item.categoryLabel,
          item.relatedLabel ?? "",
          item.keywords ?? "",
        ].join(" ")
      );

      return tokens.every((token) => haystack.includes(token));
    });
  }, [activeCategory, query]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allVisibleExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => openIds.includes(item.id));

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(filteredItems.map((item) => item.id));
    }
  };

  const countForCategory = (catId: FaqCategoryId) =>
    catId === "all"
      ? FAQ_ITEMS.length
      : FAQ_ITEMS.filter((i) => i.category === catId).length;

  return (
    <>
      {/* SECTION 1: Distinct Knowledge-Search Command Hero */}
      <section className="relative overflow-hidden border-b border-primary-100 bg-[radial-gradient(62%_60%_at_50%_0%,rgba(0,97,255,0.09)_0%,rgba(242,247,255,0.6)_55%,rgba(255,255,255,1)_100%)] pt-8 pb-12 lg:pt-11 lg:pb-16">
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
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
              Buyer &amp; Technical FAQ
            </span>
            <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
              22 Direct Answers
            </span>
          </div>

          <h1
            data-reveal="up"
            data-delay="85"
            className="mt-4 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-carbon-1000 sm:text-5xl lg:text-[50px]"
          >
            Straight technical answers{" "}
            <span className="text-primary-1000">before you commit.</span>
          </h1>

          <p
            data-reveal="up"
            data-delay="165"
            className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-carbon-700"
          >
            Clear explanations on custom domains, mixing $2 / $5 / $15 employee
            seats, Group Mail vs. personal aliases, offline desktop storage,
            4-hour audited governance, and full IMAP exit freedom.
          </p>

          {/* Elevated Instant Keyword Search Bar */}
          <div
            data-reveal="showcase"
            data-delay="220"
            className="mx-auto mt-7 max-w-2xl"
          >
            <div className="airsend-window-shadow flex items-center gap-3 rounded-2xl border border-primary-200 bg-white px-4 py-3 focus-within:border-primary-1000 focus-within:ring-2 focus-within:ring-primary-100">
              <Search className="h-5 w-5 shrink-0 text-primary-1000" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search buyer and technical FAQ"
                placeholder='Search e.g. "Group Mail", "offline", "proration", "4-hour", "Outlook"...'
                className="w-full bg-transparent text-sm font-medium text-carbon-1000 placeholder:text-carbon-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="rounded-lg bg-carbon-100 p-1 text-carbon-600 hover:bg-carbon-200 hover:text-carbon-900"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <span className="hidden shrink-0 rounded-xl bg-primary-50 px-3 py-1 font-mono text-[13px] font-extrabold text-primary-1000 sm:inline-block">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "match" : "matches"}
              </span>
            </div>

            {/* 1-Click Quick Topic Chips */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
              <span className="text-[13px] font-semibold text-carbon-500">
                Popular:
              </span>
              {QUICK_SEARCH_CHIPS.map((chip) => {
                const activeChip = query.toLowerCase() === chip.toLowerCase();
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setActiveCategory("all");
                      if (activeChip) {
                        setQuery("");
                        setOpenIds(["dom-1", "bil-1", "grp-1"]);
                      } else {
                        setQuery(chip);
                        const chipTokens = normalizeSearchText(chip)
                          .split(" ")
                          .filter((tok) => tok.length > 0 && tok !== "vs");
                        const matchingIds = FAQ_ITEMS.filter((item) => {
                          const hay = normalizeSearchText(
                            [
                              item.question,
                              item.answer,
                              item.categoryLabel,
                              item.relatedLabel ?? "",
                              item.keywords ?? "",
                            ].join(" ")
                          );
                          return chipTokens.every((t) => hay.includes(t));
                        }).map((item) => item.id);
                        setOpenIds(matchingIds);
                      }
                    }}
                    className={`rounded-full border px-3 py-1 text-[13px] font-semibold transition-all ${
                      activeChip
                        ? "border-primary-1000 bg-primary-1000 text-white"
                        : "border-primary-100 bg-white text-carbon-700 hover:border-primary-300 hover:text-primary-1000"
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Split Sticky Category Directory + Expandable Answer Feed */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 4 Columns: Sticky Category Directory + 3-Way Addressing Cheat-Sheet */}
          <aside className="space-y-5 lg:sticky lg:top-[124px] lg:col-span-4">
            <div
              data-reveal="left"
              className="airsend-soft-shadow rounded-3xl border border-primary-100 bg-white p-4"
            >
              <div className="px-2 pb-2 text-[13px] font-extrabold tracking-wider text-carbon-500 uppercase">
                Browse by Topic
              </div>
              <div className="space-y-1">
                {FAQ_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-left text-sm font-bold transition-all ${
                        active
                          ? "bg-primary-1000 text-white shadow-xs"
                          : "text-carbon-800 hover:bg-primary-50 hover:text-primary-1000"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-white" : "text-primary-1000"
                          }`}
                        />
                        <span>{cat.label}</span>
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                          active
                            ? "bg-white/20 text-white"
                            : "bg-primary-50 text-primary-1000"
                        }`}
                      >
                        {countForCategory(cat.id)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Buyer Clarification Card: Group Mail vs Alias vs Contact Group */}
            <div
              data-reveal="left"
              data-delay="90"
              className="airsend-blue-card rounded-3xl p-5 text-white shadow-[0_18px_44px_-14px_rgba(0,97,255,0.4)]"
            >
              <div className="text-[11px] font-extrabold tracking-wider text-primary-100 uppercase">
                Quick Terminology Guide
              </div>
              <h2 className="mt-1.5 text-base font-extrabold text-white">
                Group Mail vs. Alias vs. Contact Group
              </h2>
              <div className="mt-3.5 space-y-2.5 text-[13px]">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <div className="font-extrabold text-white">Group Mail</div>
                  <div className="mt-0.5 text-primary-100">
                    Shared company address (<span className="font-mono">orders@</span>)
                    delivering to multiple staff with <span className="font-mono">From:</span>{" "}
                    reply permission.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <div className="font-extrabold text-white">Personal Alias</div>
                  <div className="mt-0.5 text-primary-100">
                    Extra address (<span className="font-mono">m.lin@</span>)
                    routed privately to one employee&apos;s mailbox.
                  </div>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <div className="font-extrabold text-white">Contact Group</div>
                  <div className="mt-0.5 text-primary-100">
                    Personal address-book list to populate To, Cc, or Bcc fast.
                  </div>
                </div>
              </div>
            </div>

            {/* Legal & Direct Contact Links */}
            <div
              data-reveal="left"
              data-delay="150"
              className="rounded-3xl border border-carbon-100 bg-carbon-50/55 p-5 text-[13px]"
            >
              <div className="font-extrabold text-carbon-1000">
                Legal &amp; Governance Docs
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <Link
                  href="/privacy"
                  className="rounded-xl border border-carbon-200 bg-white px-3 py-1.5 font-bold text-carbon-800 transition-colors hover:border-primary-300 hover:text-primary-1000"
                >
                  Privacy Policy →
                </Link>
                <Link
                  href="/terms"
                  className="rounded-xl border border-carbon-200 bg-white px-3 py-1.5 font-bold text-carbon-800 transition-colors hover:border-primary-300 hover:text-primary-1000"
                >
                  Terms of Service →
                </Link>
              </div>
              <p className="mt-3 text-carbon-600">
                Need a custom answer? Email{" "}
                <a
                  href={`mailto:${BRAND.emails.info}`}
                  className="font-bold text-primary-1000 hover:underline"
                >
                  {BRAND.emails.info}
                </a>
                .
              </p>
            </div>
          </aside>

          {/* Right 8 Columns: Searchable Expandable Q&A Feed */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-carbon-100 pb-4">
              <div>
                <h2 className="text-lg font-extrabold text-carbon-1000 sm:text-xl">
                  {
                    FAQ_CATEGORIES.find((c) => c.id === activeCategory)?.label
                  }{" "}
                  <span className="font-mono text-sm font-bold text-primary-1000">
                    ({filteredItems.length})
                  </span>
                </h2>
                {query && (
                  <div className="mt-0.5 text-[13px] text-carbon-600">
                    Showing matches for{" "}
                    <strong className="text-carbon-1000">
                      &ldquo;{query}&rdquo;
                    </strong>
                  </div>
                )}
              </div>

              {filteredItems.length > 0 && (
                <button
                  type="button"
                  onClick={toggleExpandAll}
                  className="rounded-xl border border-primary-200 bg-primary-50/70 px-3.5 py-1.5 text-[13px] font-extrabold text-primary-1000 transition-colors hover:bg-primary-100"
                >
                  {allVisibleExpanded ? "Collapse All" : "Expand All"}
                </button>
              )}
            </div>

            {filteredItems.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-carbon-100 bg-carbon-50/50 p-8 text-center">
                <div className="text-base font-extrabold text-carbon-1000">
                  No FAQ entries matched &ldquo;{query}&rdquo;
                </div>
                <p className="mt-1.5 text-[13px] text-carbon-600">
                  Try clearing the search filter or send your question directly
                  to our engineering and onboarding desk.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActiveCategory("all");
                    }}
                    className="rounded-xl bg-primary-1000 px-4 py-2.5 text-[13px] font-extrabold text-white"
                  >
                    Show All 22 Questions
                  </button>
                  <Link
                    href="/contact"
                    className="rounded-xl border border-carbon-200 bg-white px-4 py-2.5 text-[13px] font-bold text-carbon-900 hover:border-primary-300"
                  >
                    Ask Our Team →
                  </Link>
                </div>
              </div>
            ) : (
              <div
                key={`${activeCategory}-${query}`}
                className="airsend-panel-enter mt-5 space-y-3"
              >
                {filteredItems.map((item) => {
                  const isOpen = openIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? "border-primary-200 bg-primary-50/35 shadow-2xs"
                          : "border-carbon-100 bg-white hover:border-primary-200"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left sm:px-6"
                      >
                        <div>
                          <span className="inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-extrabold text-primary-1000">
                            {item.categoryLabel}
                          </span>
                          <div className="mt-1.5 text-sm leading-snug font-extrabold text-carbon-1000 sm:text-base">
                            {item.question}
                          </div>
                        </div>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-primary-1000 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="airsend-panel-enter border-t border-primary-100/70 px-5 pt-3.5 pb-5 sm:px-6">
                          <p className="text-sm leading-relaxed text-carbon-700">
                            {item.answer}
                          </p>
                          {item.relatedHref && item.relatedLabel && (
                            <div className="mt-3.5">
                              <Link
                                href={item.relatedHref}
                                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-[13px] font-extrabold text-primary-1000 ring-1 ring-primary-200/80 transition-colors hover:bg-primary-1000 hover:text-white"
                              >
                                <CheckCircleFillIcon className="h-3.5 w-3.5 shrink-0" />
                                {item.relatedLabel}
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
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3: Separated Vibrant #0061FF Closing CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:pb-24">
        <div
          data-reveal="showcase"
          className="airsend-blue-card relative overflow-hidden rounded-[32px] px-6 py-12 text-center text-white shadow-[0_24px_64px_-16px_rgba(0,97,255,0.45)] sm:px-12 lg:py-16"
        >
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-[13px] font-bold tracking-wider text-white uppercase">
            Test Every Answer Hands-On
          </span>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Verify all 5 pilot checks on your own domain in 30 minutes.
          </h2>
          <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-primary-100">
            Start with one pilot seat and one shared Group Mail address, or talk
            directly with our team about your current setup.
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
              href="/migration#pilot"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/15 px-7 py-4 text-sm font-bold text-white transition-all hover:bg-white/25 sm:w-auto"
            >
              Open 5-Check Pilot Guide
            </Link>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/25 px-6 py-4 text-sm font-bold text-primary-50 transition-all hover:border-white hover:text-white sm:w-auto"
            >
              Ask Sales &amp; Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
