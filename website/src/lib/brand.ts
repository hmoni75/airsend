export const BRAND = {
  name: "AirSend",
  tagline: "Business email for your team",
  domain: "www.airsend.org",
  siteUrl: "https://airsend.org",
  portals: {
    webmail: "https://mail.airsend.org",
    workspaceLogin: "https://workspace.airsend.org/login",
    workspaceRegister: "https://workspace.airsend.org/register",
    partnerLogin: "https://partner.airsend.org/login",
  },
  emails: {
    info: "info@airsend.org",
    support: "support@airsend.org",
    sales: "sales@airsend.org",
    privacy: "privacy@airsend.org",
  },
  socials: {
    facebook: "https://www.facebook.com/airsend.org",
    linkedin: "https://www.linkedin.com/company/airsend-india/",
  },
} as const;

export interface PricingTier {
  id: "starter" | "growth" | "business" | "enterprise";
  name: string;
  badge?: string;
  featured?: boolean;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  yearlyMonthlyEquivalent: string | null;
  summary: string;
  storage: string;
  sendingLimit: string;
  monthlyRecipients: string;
  groupAddresses: string;
  aiAllowance: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    monthlyPrice: 2,
    yearlyPrice: 20,
    yearlyMonthlyEquivalent: "1.67",
    summary: "For everyday office correspondence on your own company domain.",
    storage: "5 GB storage / seat",
    sendingLimit: "30/hr · 300/day messages",
    monthlyRecipients: "3,000 recipients / mo",
    groupAddresses: "Personal aliases included",
    aiAllowance: "AI assistant (5 req/min)",
    highlights: [
      "5 GB encrypted mailbox storage",
      "Custom domain + guided SPF/DKIM/DMARC",
      "Webmail, AirSend Desktop & IMAP/SMTP",
      "Outbox scheduler & follow-up reminders",
      "Contact manager with CSV & vCard",
    ],
    ctaLabel: "Start with Starter",
    ctaHref: "https://workspace.airsend.org/register",
  },
  {
    id: "growth",
    name: "Growth",
    badge: "Most Popular",
    featured: true,
    monthlyPrice: 5,
    yearlyPrice: 50,
    yearlyMonthlyEquivalent: "4.17",
    summary: "For customer-facing teams sharing sales@, orders@, or support@.",
    storage: "15 GB storage / seat",
    sendingLimit: "100/hr · 1,000/day messages",
    monthlyRecipients: "10,000 recipients / mo",
    groupAddresses: "3 Group Mail team addresses",
    aiAllowance: "AI assistant (20 req/min)",
    highlights: [
      "15 GB encrypted mailbox storage",
      "3 shared Group Mail team addresses",
      "Reply as group with personal sign-ins",
      "Branded Webmail (webmail.yourdomain.com)",
      "AI Writing Assistant (20 req/min)",
    ],
    ctaLabel: "Choose Growth Plan",
    ctaHref: "https://workspace.airsend.org/register",
  },
  {
    id: "business",
    name: "Business",
    badge: "Heavy Workloads",
    monthlyPrice: 15,
    yearlyPrice: 150,
    yearlyMonthlyEquivalent: "12.50",
    summary: "For designers, operations leads & high-volume senders with large files.",
    storage: "50 GB storage / seat",
    sendingLimit: "500/hr · 5,000/day messages",
    monthlyRecipients: "50,000 recipients / mo",
    groupAddresses: "10 Group Mail team addresses",
    aiAllowance: "AI assistant (60 req/min)",
    highlights: [
      "50 GB storage & large attachment limits",
      "10 shared Group Mail team addresses",
      "Scoped API keys, webhooks & templates",
      "Dedicated sending IP included",
      "Priority delivery trace & AI (60 req/min)",
    ],
    ctaLabel: "Choose Business Plan",
    ctaHref: "https://workspace.airsend.org/register",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthlyPrice: null,
    yearlyPrice: null,
    yearlyMonthlyEquivalent: null,
    summary: "For larger organisations needing custom seat pools, SLAs & guided cutover.",
    storage: "Custom storage quotas",
    sendingLimit: "Custom sending throughput",
    monthlyRecipients: "Custom recipient pool",
    groupAddresses: "Unlimited Group Mail",
    aiAllowance: "Custom AI governance",
    highlights: [
      "Volume mixed-seat pricing & custom quotas",
      "Dedicated migration & DNS cutover engineer",
      "4-hour dual-gate audited mailbox governance",
      "Custom retention, holds & SLA commitments",
      "Multi-domain & partner billing options",
    ],
    ctaLabel: "Talk to Sales",
    ctaHref: "/contact",
  },
];
