/*
 * Site-wide facts used by the home page, footer, structured data and legal pages.
 * Keep copy here plain and sourced. See docs/brandscript.md.
 */

export const SITE_URL = "https://www.vibereference.com";
export const SITE_NAME = "VibeReference";
export const SITE_TITLE = "VibeReference: choose your AI coding workflow and tools";
export const SITE_TAGLINE = "Choose the right way to build with AI, then the right tools.";
export const SITE_DESCRIPTION =
  "A free reference for solo founders who build with AI. Compare AI coding workflows and tools by the trade-offs that matter, then pick your stack.";

export const OPERATOR = {
  name: "Data Advantage LLC",
  shortName: "Data Advantage",
  url: "https://www.buildadataadvantage.com",
};

/** The Data Advantage builder path. Same framing on all three sites. */
export const CLUSTER = [
  {
    name: "VibeReference",
    url: "https://www.vibereference.com",
    job: "Choose the workflow and tools.",
    current: true,
  },
  {
    name: "VibeWeek",
    url: "https://www.vibeweek.ai",
    job: "Build your product in 5 days.",
    current: false,
  },
  {
    name: "LaunchWeek",
    url: "https://www.launchweek.ai",
    job: "Launch it and keep it running.",
    current: false,
  },
];

/**
 * The stack Data Advantage builds on today (Data Advantage playbook ENG-01, ENG-04, ENG-11).
 * Present it as "the stack Data Advantage uses", never as "the best" or "the fastest".
 * Every href must be an existing article route.
 */
export const DATA_ADVANTAGE_STACK = [
  {
    layer: "Hosting",
    choice: "Cloudflare",
    detail: "Workers with static assets, DNS, R2 storage and Email Sending.",
    href: "/cloud-and-hosting/cloudflare",
  },
  {
    layer: "Data and server functions",
    choice: "Convex",
    detail: "Database, server functions, file storage and real-time sync.",
    href: "/backend-and-data/convex",
  },
  {
    layer: "Sign-in",
    choice: "Clerk",
    detail: "Hosted sign-up, sign-in and user management.",
    href: "/auth-and-payments/auth-providers",
  },
  {
    layer: "Billing",
    choice: "Stripe",
    detail: "Subscriptions, one-time payments and the customer portal.",
    href: "/auth-and-payments/stripe",
  },
  {
    layer: "Content and marketing sites",
    choice: "Astro",
    detail: "Static pages with interactive islands only where needed.",
    href: "/frontend/web-frameworks",
  },
  {
    layer: "AI coding agent",
    choice: "Claude Code",
    detail: "Anthropic's coding agent for the terminal and IDE.",
    href: "/ai-development/claude-code",
  },
];
