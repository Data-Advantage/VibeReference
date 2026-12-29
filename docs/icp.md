# Ideal customer profiles: VibeReference

Date: 2026-12-13, updated 2026-12-29. Owner: Data Advantage. Read this and [`brandscript.md`](./brandscript.md) before writing any copy for the site (playbook SEO-13).

Sources: [`PRODUCT.md`](../PRODUCT.md) (target user, positioning), [`seo-plan.md`](../seo-plan.md) section 2 (the three target readers and the searches they run), and the article inventory under `content/`. The "their words" lines come from the search intents the content targets, not from measured queries.

Updated 2026-12-29 with Search Console data (`seo-plan.md` section 10, 2026-03-05 to 2026-12-23): 51% of Google clicks go to "should you commit X" and config-file guides. Those visitors are builders in the middle of a project with one narrow question. They are closest to ICP 3, so answer the question first, then point them to the stack and workflow pages.

VibeReference is step one of the Data Advantage builder path:

1. **VibeReference** (vibereference.com): choose the workflow and tools.
2. **VibeWeek** (vibeweek.ai): build your product in 5 days.
3. **LaunchWeek** (launchweek.ai): launch it and keep it running.

## ICP 1: The workflow chooser (primary)

- **Who:** A solo founder or indie hacker who builds with AI. Often technical enough to run a terminal, sometimes a designer or PM who has started shipping code with an agent.
- **Job to be done:** Pick how they will build before they pick a vendor. CLI agent, IDE agent, cloud agent, self-hosted agent or app builder.
- **Trigger:** They are about to start a new product, or their current tool stalled on a real codebase and they are wondering if a different kind of tool would do better.
- **What they've tried:** One app builder or one IDE assistant. Vendor landing pages. "Best AI coding tool" listicles that rank tools without saying who each one is for.
- **What holds them back:** Every vendor claims to do everything. New tools ship weekly. They are afraid of picking a lane, building for a month, then having to switch.
- **Where they look:** Google, ChatGPT/Claude/Perplexity answers, X, Hacker News, Reddit (r/ClaudeAI, r/cursor, r/SaaS), YouTube walkthroughs.
- **Their words:** "best AI coding agent for solo founders", "CLI vs IDE vs cloud agent", "self-hosted vs managed coding agent", "local vs cloud AI coding agents".

## ICP 2: The vendor evaluator

- **Who:** The same builder one step later. They know their lane and now need to pick the tool inside it.
- **Job to be done:** Compare two or three named tools on the trade-offs that matter for a one-person team: cost, control, how well it works on a real repo, lock-in.
- **Trigger:** A trial is ending, a price changed, or a friend recommended a competitor.
- **What they've tried:** Vendor comparison pages (biased), old blog posts that name retired models, benchmark charts that don't match their work.
- **What holds them back:** They can't tell which claims are marketing. They don't want to read five vendor docs to find the catch.
- **Where they look:** Search for "X vs Y", answer engines, comparison threads on X and Reddit.
- **Their words:** "Claude Code vs Cursor", "Codex CLI vs Claude Code", "Replit Agent vs Bolt vs Lovable", "Supabase vs Convex".

## ICP 3: The stack completer

- **Who:** A builder whose core build path is set and who now needs the supporting pieces: hosting, data, sign-in, billing, email, analytics.
- **Job to be done:** Pick each supporting service once, with a sane default, and move on to the product.
- **Trigger:** The prototype works and now needs real users, real data and a way to get paid.
- **What they've tried:** Whatever the starter template shipped with. Free tiers that got expensive. Tutorials that assume a stack they don't use.
- **What holds them back:** Too many equal-looking options and no one saying "start here".
- **Where they look:** Search, framework docs, answer engines, starter templates on GitHub.
- **Their words:** "auth for AI apps", "best database for an AI SaaS", "where to host a Next.js app", "Stripe vs Lemon Squeezy", "rate limiting Next.js".

## Who we don't write for

Enterprise architects, ML researchers, no-code dabblers who will not ship, and agencies shopping for vendors on a client's behalf (from `seo-plan.md` section 2).
