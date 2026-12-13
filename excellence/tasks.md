# VibeReference: tasks to meet the standard

From `excellence/audit-2026-12-13.md` (round 1). This lists what is still open **after** the content PR `content/playbook-2026-12-13` lands. That PR closes LEG-01, SEO-13, SEO-05, DOC-01, DOC-02, CLD-08 and AIX-02, and the stale-claims part of SEO-10 and the llms.txt part of SEO-08 (see the PR description). Re-audit after it deploys to confirm them live.

Owner is `agent` unless a step is reserved for Michael. Effort: S under an hour, M under a day, L more.

## P0

- [ ] **P0 · SEC-04 · Check MFA on the GitHub org, Cloudflare and Vercel accounts**
  - Do: read the GitHub org security page and the Cloudflare and Vercel account security pages in the agent's browser or Michael's Edge (Data Advantage profile).
  - Done when: each admin account shows MFA on and the org requires two-factor. (SEC-04 Check)
  - Owner: agent to check; Michael (turning MFA on is account security)
  - Effort: S

## P1

- [ ] **P1 · ENG-01 / ENG-02 · Finish the move to Cloudflare and point the domain at the Worker**
  - Do: attach `www.vibereference.com` and `vibereference.com` as custom domains of the `vibereference` Worker (replacing the unproxied CNAME to vercel-dns-016.com and the A record 216.150.1.1), confirm the apex 308s to www and `/ai-models/chatgpt` redirects, then remove the domain from the Vercel project. Write `docs/decisions/2026-12-hosting.md` with the date, what moved and what is left. Owned by the hosting-migration task.
  - Done when: DNS for both hosts points to Cloudflare, no live Vercel project serves the domain, and the decision record exists. (ENG-01, ENG-02 Checks)
  - Owner: agent
  - Effort: M

- [ ] **P1 · SEO-11 · Restore analytics on the live site and list conversions**
  - Do: after DNS cutover, confirm Cloudflare Web Analytics (auto-install is on for the zone) injects its beacon on proxied pages, or add the beacon snippet. Until cutover the Vercel production build has no analytics, so do the cutover soon or note the gap. Write the conversions (clicks to VibeWeek and LaunchWeek, search use, taxonomy page visits) in `docs/operations.md`.
  - Done when: the live HTML carries the beacon and conversions are documented. (SEO-11 Check)
  - Owner: agent
  - Effort: S
  - Depends on: ENG-01 / ENG-02

- [ ] **P1 · SEO-03 · Fix the 129 broken internal links in articles**
  - Do: work through the `internalLink.missingTarget` entries in `scripts/content-validation-baseline.json`; point each at an existing article or remove it; refresh the baseline. Then fetch every sitemap URL.
  - Done when: the validator baseline has no `internalLink.missingTarget` entries and every sitemap URL returns 200. (SEO-03 Check)
  - Owner: agent
  - Effort: M

- [ ] **P1 · SEO-10 · Remove remaining unsourced claims in category intros and articles**
  - Do: review `lib/directory.ts` category intros (for example "battle-tested pattern") and high-traffic articles for unsourced numbers and superlatives; source or cut them.
  - Done when: marketing surfaces carry no unsourced statistic, ranking or superlative. (SEO-10 Check)
  - Owner: agent
  - Effort: M

- [ ] **P1 · PRD-01 · Confirm the brand and resolve the indigo vs blue conflict**
  - Do: show Michael `docs/brand.md` once. Then either update `.interface-design/system.md` to the live blue palette or change the CSS; decide whether to apply Geist (`--font-sans: var(--font-geist-sans)` in `@theme`) or drop the unused font loads.
  - Done when: `docs/brand.md` is marked confirmed and the CSS and design doc agree. (PRD-01 Check)
  - Owner: agent; Michael confirms the brand once (direction decision, WRK-04)
  - Effort: S

- [ ] **P1 · PRD-09 · Create the Claude design system for VibeReference**
  - Do: create a Design System artifact from the claude.ai Design System type, named VibeReference. Fill it from `docs/brand.md`, `app/globals.css`, the fonts actually applied and the live components. Link it from AGENTS.md and `docs/brand.md`.
  - Done when: the artifact exists, its tokens match the live CSS and brand guide, and AGENTS.md links it. (PRD-09 Check)
  - Owner: agent
  - Effort: M
  - Depends on: PRD-01

- [ ] **P1 · PRD-05 / PRD-06 / PRD-07 · Run Lighthouse, axe and a 375 px check**
  - Do: PageSpeed API was over quota on 2026-12-13. Run Lighthouse mobile and axe from a browser on the home page, `/ai-development/ai-coding-agent-taxonomy`, `/guides/choosing-your-tech-stack` and one long article; check 375 px for horizontal scroll and tap targets.
  - Done when: LCP under 2.5 s, INP under 200 ms, CLS under 0.1, accessibility 95 or more with no critical axe issues, no horizontal scroll at 375 px. (PRD-05, PRD-06, PRD-07 Checks)
  - Owner: agent
  - Effort: S

- [ ] **P1 · ENG-03 · Pin Node in engines and decide on pnpm**
  - Do: add `"engines": { "node": ">=24" }`, and switch to pnpm with a committed lockfile (playbook default) in a separate PR owned by the hosting task, since it touches package.json and the lockfile.
  - Done when: `.node-version` and `engines` agree, pnpm lockfile committed, no core package a major behind. (ENG-03 Check)
  - Owner: agent
  - Effort: S

- [ ] **P1 · ENG-06 / DEP-05 · Add a test step and require checks on main**
  - Do: add a small test (for example: every `DATA_ADVANTAGE_STACK` and home-page link resolves to an article; sitemap includes /policy and /terms) to CI; add a ruleset on `main` requiring Content validation and Workers Builds.
  - Done when: CI runs typecheck, lint and tests; the ruleset lists the required checks; latest main is green. (ENG-06, DEP-05 Checks)
  - Owner: agent
  - Effort: M

- [ ] **P1 · SEC-05 · Add dependency updates and an audit step**
  - Do: add `.github/dependabot.yml` (npm, weekly) and `npm audit --audit-level=high` in CI.
  - Done when: both exist and CI is green. (SEC-05 Check)
  - Owner: agent
  - Effort: S

- [ ] **P1 · DOC-04 / OBS-02 / OBS-03 / SEC-03 · Write docs/operations.md**
  - Do: list domains, hosting (Worker `vibereference`, Vercel until cutover), environments, tokens by name and scope, deploy and rollback steps, the uptime monitor and a cost register (Cloudflare, Vercel, domain renewal). Add an uptime monitor for www.vibereference.com.
  - Done when: the file matches DNS and dashboards and names a live monitor. (DOC-04, OBS-02, OBS-03, SEC-03 Checks)
  - Owner: agent
  - Effort: M

- [ ] **P1 · DEP-03 · Document one-step rollback**
  - Do: add `npx wrangler rollback` (and how to pick a version) to `docs/operations.md` and AGENTS.md.
  - Done when: the command is documented and tested once. (DEP-03 Check)
  - Owner: agent
  - Effort: S

- [ ] **P1 · OBS-01 · Add an error alert or digest for the Worker**
  - Do: Worker observability is on; add a Cloudflare notification or weekly digest for Worker errors.
  - Done when: an alert or digest exists and names this Worker. (OBS-01 Check)
  - Owner: agent
  - Effort: S

- [ ] **P1 · SEO-01 · Confirm Search Console and Ahrefs**
  - Do: the apex has a google-site-verification record; confirm the property in Search Console and add the site to Ahrefs and the weekly SEO digest. Then replace the "their words" lines in `docs/icp.md` with real queries.
  - Done when: domain shows in GSC and Ahrefs and the digest covers it. (SEO-01 Check)
  - Owner: agent
  - Effort: S

- [ ] **P1 · Unknowns: WRK-03, WRK-04, WRK-05, WRK-07, WRK-09, CLD-03, CLD-06, CLD-09, CLD-10, TLK-01, TLK-03, AIX-04 · Check against the Tasks page and recent reports**
  - Do: read the project's Tasks page, recent agent reports and Claude Code settings; score each.
  - Done when: each has a pass or fail with evidence in `excellence/status.json`.
  - Owner: agent
  - Effort: M

## P2

- [ ] **P2 · Content · Update guides that still teach the old Vercel-first default stack**
  - 30 articles match deploy-to-Vercel phrasing (5 ai-development, 10 cloud-and-hosting, 9 devops-and-tools, 5 guides, 1 marketing-and-seo) and 122 mention Vercel at all. Vercel product pages (`vercel-*.md`) are about Vercel and can stay. Start with `content/guides/deploying-to-production.md`, `content/guides/shipping-a-nextjs-site-in-a-weekend.md`, `content/guides/getting-started-with-vibe-coding.md`, `content/guides/vercel-domain-setup-guide.md` and `content/cloud-and-hosting/cloudflare.md` (thin, still describes Cloudflare as CDN only). Present Cloudflare/Convex/Clerk/Stripe/Astro as "the stack Data Advantage uses".
  - Done when: these guides show the Data Advantage stack as the default path with alternatives compared.
  - Owner: agent · Effort: L (split per guide)
- [ ] **P2 · SEO-05 follow-up · Add lastReviewed dates to articles** so the Article markup can carry `dateModified` (only one article has it). Owner: agent · Effort: M
- [ ] **P2 · SEO-08 · Add Ask AI links (ChatGPT, Claude, Perplexity; no Mistral)** to the article template. Done when the component renders on every article. Owner: agent · Effort: S
- [ ] **P2 · SEO-07 · Check the Ahrefs orphan page report** and link any orphans from a hub. Owner: agent · Effort: S
- [ ] **P2 · SEO-12 · Write docs/launch.md** with ranked channels for VibeReference and the builder path. Owner: agent · Effort: M
- [ ] **P2 · ENG-04 / DOC-03 · Decide Astro vs keeping Next.js and record it** in `docs/decisions/`. Owner: agent (Michael only if it changes direction) · Effort: S
- [ ] **P2 · ENG-10 · Delete merged branches** feat/git-articles-DAT-1192, feat/npm-vs-pnpm-article, feat/vibe-coding-articles. Owner: agent · Effort: S
- [ ] **P2 · DEP-06 / DEP-07 · Make CI cheaper and add a smoke step**: concurrency with cancel-in-progress, path filters, and a post-deploy curl of `/`, `/policy`, `/llms.txt`. Owner: agent · Effort: S
- [ ] **P2 · PRD-03 · Link design directions** for the next page or redesign PR (the home rewrite in this round followed `docs/brandscript.md`; layout unchanged). Owner: agent · Effort: S
- [ ] **P2 · WRK-07 · Decide on PR #8** (external contributor, failing checks since 2026-10-28): fix and merge or close with a note. Owner: agent · Effort: S
- [ ] **P2 · OBS-04 · Remove the idle Vercel project** after cutover, with a dependency list and rollback (SEC-07). Owner: agent · Effort: S
- [ ] **P2 · Hygiene · Add `.env` to .gitignore** (only `.env*.local` is ignored today). Owner: agent · Effort: S
- [ ] **P2 · Unknowns: WRK-06, WRK-08, ENG-08, DOC-06, CLD-01, CLD-02, CLD-04, CLD-05, CLD-07, TLK-02, TLK-04, TLK-05** · score from the Tasks page and recent reports. Owner: agent · Effort: S
