# Brandscript: VibeReference

Date: 2026-12-13. Framework: Donald Miller's StoryBrand SB7. Written for the ICPs in [`icp.md`](./icp.md), mainly ICP 1 (the workflow chooser). The home page (`app/page.tsx`) follows this file's order. Change this file first if who the site is for changes.

## One-line pitch

VibeReference helps solo founders who build with AI choose the right workflow and tools, so they can stop comparing and start building.

## 1. The hero wants

To pick the right way to build their product with AI, and the tools that go with it, without second-guessing it a month later.

## 2. The problem

- **External:** Hundreds of AI coding tools and services, each claiming to do everything. New ones ship every week.
- **Internal:** They feel behind and unsure. Every choice looks like a bet they might lose.
- **Philosophical:** Picking your tools shouldn't take longer than building your first version.

## 3. The guide

- **Empathy:** "Every vendor says it does everything. It's hard to tell which tool fits how you actually work."
- **Authority (only what is true and checkable):**
  - A reference library sorted by builder decisions, not by vendor. The article count on the site is computed from the files in `content/` at build time.
  - Written as a reference: new articles must include a comparison table, decision matrix or trade-off list (rule in [`ARTICLE-AUTHORING.md`](../ARTICLE-AUTHORING.md)). Older articles are being brought up to that rule.
  - Published by Data Advantage, which builds and runs its own products. The stack it uses is named openly on the site (Data Advantage playbook, ENG-01 and ENG-04).
  - Free to read. No sign-up.

## 4. The plan

1. **Choose your workflow:** CLI, IDE, cloud, self-hosted or app builder. Start with the AI coding agent taxonomy.
2. **Compare the tools in your lane:** side-by-side pages with the trade-offs stated.
3. **Complete your stack:** hosting, data, sign-in and billing. See the stack Data Advantage uses as one tested starting point.

## 5. Calls to action

- **Direct:** "Choose your workflow" (links to `/ai-development/ai-coding-agent-taxonomy`).
- **Transitional:** "See the stack we use" (links to `/guides/choosing-your-tech-stack`), and the search box.
- **Next step in the path:** "Build it with VibeWeek" (vibeweek.ai), then "Launch it with LaunchWeek" (launchweek.ai).

## 6. Failure (what's at stake)

They spend weeks comparing tools, pick one because of a launch thread, then rebuild when it doesn't fit. The product ships late or never.

## 7. Success

They know which kind of tool fits how they work, pick a stack once, and spend their time on the product. Then they build it with VibeWeek and launch it with LaunchWeek.

## The stack Data Advantage uses (as of 2026-12-13)

Present this as "the stack Data Advantage uses", never as "the best" or "the fastest".

| Layer | Choice |
|---|---|
| Hosting | Cloudflare: Workers with static assets, DNS, R2 storage, Email Sending |
| Data and server functions | Convex |
| Sign-in | Clerk |
| Billing | Stripe |
| Content and marketing sites | Astro |
| AI coding agent | Claude Code |

Source: Data Advantage playbook, standards ENG-01, ENG-04 and ENG-11 (https://github.com/Data-Advantage/playbook). Note: VibeReference itself is a Next.js static export, mid-move from Vercel to Cloudflare Workers (2026-12-13).

## Copy rules

- Plain, warm and direct. Short sentences. Second person.
- No unsourced numbers, rankings or superlatives (SEO-10). Counts on pages are computed from repo content, never typed in.
- No em dashes in new copy.
