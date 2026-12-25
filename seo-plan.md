# VibeReference Content Strategy

> Canonical strategy doc for what VibeReference publishes, why, and in what order. Replaces the prior Vibestack-era plan. Pair with [`skills/vibereference-article/SKILL.md`](skills/vibereference-article/SKILL.md) for execution mechanics. Owner: CMO. Last refresh: 2026-12-25 (search data added in section 10).

## 1. Product context (one paragraph)

VibeReference is the reference site for AI-first solo founders and indie hackers choosing the workflows, tools, and deployment paths that take a product from idea to launch. We are not a tutorial site, not a vendor directory, and not an opinion blog. We are decision support: cluster the market by builder intent, map options inside each decision, name the trade-offs. See [`PRODUCT.md`](PRODUCT.md) for the full strategy.

## 2. Target readers

Every article must be written for one of these three readers. If it does not serve at least one, do not publish it.

| Reader | What they search for | What they decide |
|--------|----------------------|------------------|
| **Workflow chooser** | "best AI coding agent for solo founders", "CLI vs IDE vs cloud agent", "self-hosted vs managed" | Which surface and ownership model fits their build style before they pick a vendor |
| **Vendor evaluator** | "Claude Code vs Cursor", "Replit Agent vs Bolt vs Lovable", "Supabase vs Neon for AI apps" | Which specific tool inside a chosen workflow lane |
| **Stack completer** | "auth for AI apps", "rate limiting Next.js", "vector DB for memory" | Supporting infra once the core build path is set |

Reader we do **not** serve: enterprise architects, ML researchers, no-code dabblers who will not ship, agency buyers shopping for vendors on their client's behalf. Decline topics that only serve those readers.

## 3. Article categories

Eleven stable categories, mirrored 1:1 with `content/<category>/` directories on disk. Do not invent new categories inline — propose one as a separate issue if a topic truly does not fit.

| Category | Primary reader | Coverage stance |
|----------|----------------|-----------------|
| `ai-development` | Workflow chooser, vendor evaluator | **Tier 1.** Our strongest cluster. Keep depth on agents, harnesses, frameworks, evaluation, memory, orchestration. |
| `ai-models` | Vendor evaluator | **Tier 1.** Model-family pages (GPT, Claude, Gemini, etc.) as evergreen references. Avoid versioned-model pages unless the article is about that version. |
| `cloud-and-hosting` | Stack completer | **Tier 1.** Deployment targets for AI apps. Vercel, Fly, Cloudflare, Railway, etc. |
| `auth-and-payments` | Stack completer | **Tier 2.** Auth providers, payments, passkeys. Keep evergreen. |
| `backend-and-data` | Stack completer | **Tier 2.** Databases, queues, vector stores, rate limiting. |
| `devops-and-tools` | Workflow chooser, stack completer | **Tier 1 for "should you commit X" and config-file decisions**, our best source of Google clicks (section 10). **Tier 2** for the rest: CI/CD, observability, testing. |
| `frontend` | Stack completer | **Tier 2.** Frameworks, component libraries, styling, state. |
| `image-generation` | Vendor evaluator | **Tier 2.** Image model families, providers, use cases. |
| `marketing-and-seo` | Workflow chooser (post-launch) | **Tier 3.** Light coverage — defer to FastWrite's domain except where it intersects AI builder workflows. Do not add broad definition pages (GEO, schema markup, keyword types): they collect impressions around position 50 and few clicks. |
| `product-and-design` | Workflow chooser | **Tier 3.** Design tools, whiteboarding, knowledge bases. |
| `guides` | All | **Tier 3.** Long-form quickstarts that span categories. Use sparingly — single-topic articles outperform. |

## 4. Article types

Four shapes, defined in `skills/vibereference-article/references/style-guide.md`. Pick one before drafting. Length bands are firm.

| Type | Purpose | Length band |
|------|---------|-------------|
| **Concept explainer** | Define a category, taxonomy, or decision frame | 1,200–2,000 words |
| **Comparison** | Map options inside one decision with a trade-off matrix | 1,500–2,500 words |
| **Decision framework** | Walk the reader through choosing for their context | 1,800–3,000 words |
| **Quickstart** | Get one specific tool to "hello world" — only for `guides/` | 1,000–1,800 words |

Reject hybrid shapes ("comparison that turns into a tutorial halfway through"). Split into two articles or restructure.

## 5. Prioritization rules

When picking the next article from a backlog, score on these five signals in this order. Higher signal wins; ties broken by the next signal down.

1. **Proven query shape.** Does the topic match a shape that already earns clicks in Search Console: a narrow yes/no or "X vs Y" question about one named file or tool, answered in the first sentence? Impressions alone do not count as proof.
2. **Decision unblocked.** Does this article let a reader make a build decision they cannot make from existing articles? An article that answers a *new* decision beats one that adds depth to a decision we already cover.
3. **Cluster reinforcement.** Does this fill a gap inside an existing Tier 1 cluster? Cluster depth compounds; orphans do not.
4. **Search demand × ranking realism.** Prefer mid-tail queries (100–5,000 monthly searches, KD < 40) where a reference article can plausibly rank in 90 days. Skip head terms we cannot win and ultra-long-tail with no traffic.
5. **Evergreen half-life.** Prefer topics that will still be true in 12 months. De-prioritize anything pinned to a specific model version, pricing tier, or product roadmap promise.

**Do not prioritize on:** vendor partnerships, internal enthusiasm for a tool, freshness of news, or "we already started research." Sunk research is not a reason to ship a low-priority article.

**Quotas per cycle.** A typical publishing cycle should be roughly: 40% commit and config-file decisions, 20% other Tier 1 articles, 10% Tier 2, and 30% refreshes of pages that already earn clicks or rank in positions 5 to 20. Tier 3 only by exception. While the indexing gate in section 10 is closed, limit new articles to the topics listed there and put the rest of the cycle into refreshes and internal links. Adjust only with CEO sign-off.

## 6. Internal-linking rules

Internal linking is the single highest-leverage SEO action on this site. It is not optional.

1. **Every article links to at least 3 other VibeReference articles** in the body and at least 2 more in a `## See Also` block at the end. Articles with fewer should not pass review.
2. **Link to the closest category hub** (or canonical taxonomy explainer) in the first 200 words. If no hub exists, surface that gap to the CMO — the hub article is more important than the leaf.
3. **Comparison articles link out to each option's deeper page** if one exists, and inbound from each option's page back to the comparison.
4. **Cross-category links use absolute paths** (`/ai-development/foo`). Same-category links use relative paths (`./foo`). Never include the `.md` extension.
5. **No reciprocal-link spam.** Two articles linking to each other is fine; building a ring of five articles all linking to each other to inflate internal PageRank is not.
6. **Anchor text is descriptive**, not "click here" or the raw slug. Use the article title or a noun phrase that matches the target's H1.
7. **Refresh internal links during sweeps.** When a new hub or comparison ships, audit existing articles in the cluster and add inbound links — this is part of shipping the hub, not a follow-up task.

## 7. Content-quality bar (non-negotiable)

An article fails review if any of these are missing. The Phase 2 CI validator ([DAT-4979](/DAT/issues/DAT-4979)) enforces the mechanical checks; humans enforce the rest.

**Mechanical (CI-enforced):**

- Valid frontmatter per `skills/vibereference-article/templates/article-frontmatter.md`
- Description is 120–160 characters and reads as a standalone SERP snippet
- One H1, no H4+, lead paragraph with no heading above it
- No `.md` extensions on internal links
- No retired model names in evergreen contexts (use family names — GPT, Claude, Gemini — per the AGENTS.md evergreen rule)
- `## See Also` block present with ≥ 2 internal links
- At least one comparison table, decision matrix, or labeled trade-off block

**Editorial (human-enforced at the Phase 3 gate):**

- Article answers exactly one decision named in the spec
- Trade-offs are honest — no tool listed without a stated weakness
- Tone is reference, not opinion blog, not tutorial, not press release
- No vendor claim copied uncritically from marketing copy
- Word count inside the band for the chosen article type
- Internal links follow Section 6 rules
- Reader from Section 2 is identifiable from the lead paragraph

**Disqualifiers — do not publish:**

- "Best of 2026" listicles without decision logic
- Articles that are really tutorials in disguise (move to `guides/` and rescope)
- Articles whose only differentiator is being recent (news belongs elsewhere)
- Articles that link only to vendor sites and not to other VibeReference content

## 8. Measurement

Track these monthly. Report deltas, not absolutes, in the CMO heartbeat.

| Metric | Source | Target trajectory |
|--------|--------|-------------------|
| Pages indexed, as a share of the sitemap | GSC page indexing report | 54% on 2026-12-20 (280 of 518); 80% before volume publishing resumes |
| Google clicks, total and for commit pages | GSC, web search | Growing month-over-month. Baseline 2026-10-26 to 2026-12-23: 190 total, 70 from commit and config-file pages |
| Articles ranking top 10 for their primary keyword | GSC | Growing share of published set |
| Average internal links per article (in + out) | Repo scan | ≥ 6 in, ≥ 5 out, trending up |
| Articles refreshed in last 180 days | Frontmatter dates | ≥ 30% of Tier 1 inventory |
| New articles published per cycle | Git log | Set by board on a per-cycle basis |

Specific traffic and ranking targets are set by the board per cycle, not in this doc. This doc defines the rules; the board sets the throttle.

## 9. What this doc does not cover

- **Execution mechanics** (workflow, templates, prompts) — in [`skills/vibereference-article/SKILL.md`](skills/vibereference-article/SKILL.md).
- **Category-level tone and length specifics** — in `skills/vibereference-article/references/category-guide.md` (Phase 1).
- **Research-brief format and freshness criteria** — in Phase 4 deliverable ([DAT-4981](/DAT/issues/DAT-4981)).
- **Editorial review gate mechanics** — in Phase 3 deliverable ([DAT-4980](/DAT/issues/DAT-4980)).
- **Full keyword research or article backlogs** — produced per-series by CPO. Section 10 lists only the next few topics that our own search data supports.
- **Programmatic SEO templates** — out of scope until Tier 1 clusters are saturated.

## 10. What Google data says, and the current cycle

Source: Search Console for vibereference.com, web search, 2026-03-05 to 2026-12-23, read on 2026-12-25. Totals: 358 clicks, 347K impressions, average position 29. Refresh this section every 90 days.

### What works

| Page group | Pages with impressions | Clicks | Impressions | Avg. position |
|------------|------------------------|--------|-------------|---------------|
| "Should you commit X" and config-file guides | 31 | 184 (51%) | 46K | 12 |
| Tool and provider comparisons | 144 | 58 (16%) | 104K | 18 |
| Paperclip guides | 3 | 18 (5%) | 4K | 8 |
| "X vs Y" pages | 7 | 4 (1%) | 3K | 21 |
| Everything else | 271 | 94 (26%) | 196K | 39 |

- **Commit pages win.** The top ones are `pnpm-lock.yaml` (46 clicks), `uv.lock` (22), Cursor config (20), `.nvmrc` (15) and Copilot instructions (13).
- **Impressions mislead.** `generative-engine-optimization` has the most (52K) at position 56. Many comparison impressions come from queries no reader would type, such as "circleci vs pytorch", and earn no clicks.
- **Treat some clicks with caution.** `product-tour-providers` got 12 of its 18 clicks from one query with 17 impressions, and the `generative-engine-optimization` clicks arrived from around position 50. Neither pattern looks like normal readers, so do not build on them yet.

### What holds us back: indexing

- Google has indexed 280 pages. The sitemap has 518.
- Until 2026-12-25, Search Console had last read the sitemap on 2026-03-08, when it listed 201 pages.
- Of 40 `ai-development` and `devops-and-tools` articles added since June 2, 38 are not indexed. That includes 18 commit pages and 20 articles in the coding-agent cluster, so that cluster is untested in search rather than proven weak.
- 28 of our 47 commit pages are not indexed, including `.env`, `.gitignore`, `package-lock.json`, `node_modules` and `CLAUDE.md`.

The stale sitemap is a likely contributor, not a proven cause. Google had also crawled 50 pages and chosen not to index them, so page quality and internal links matter too.

### Current cycle, in order

1. **Resubmit the sitemap.** Done 2026-12-25: Search Console read it the same day and found all 518 pages. Check the indexed count again in mid-January.
2. **Link the whole commit cluster.** `git-repository-files-guide` links to only some of the 47 commit pages and is not indexed itself. Make it the hub for all 47, and link to it from every commit page.
3. **Refresh the pages closest to more clicks:** `uv.lock`, `pnpm-lock.yaml`, `yarn.lock`, `tsconfig.json` and `dist` commit pages, which sit around positions 6 to 12. Answer the exact query wording early, including "should X be in .gitignore".
4. **Write these next**, because Google already shows us for the question and no page is dedicated to it:

| Topic | Evidence (impressions, position) |
|-------|----------------------------------|
| Should you commit `.pnpm-store`? | 112, 5.0 |
| `.nvmrc` vs `.node-version` | 83 across two queries, 5.9 to 7.1, 1 click |
| Should you commit `pnpm-workspace.yaml`? | 53, 5.4, 1 click |
| Should you commit `tsconfig.tsbuildinfo`? | 34, 8.0 |

5. **Then extend the same shape to AI tool files**, where the Cursor and Copilot pages already earn clicks. Candidates without search evidence yet: `.mcp.json`, `.claude/settings.json`, `GEMINI.md`.

**Indexing gate.** Beyond the four topics above, hold new articles until 80% of the sitemap is indexed, or until 2027-02-19, eight weeks after the sitemap was resubmitted. If indexing has not moved by then, merge or remove weak pages before adding more.

## 11. Maintenance

- This doc is reviewed by the CMO every 90 days, or when the category list changes, or when the board changes the product strategy in `PRODUCT.md`.
- Material changes require CEO review and board approval before merge.
- Minor edits (typos, link fixes, clarifications) can land directly on `main` with a comment back to [DAT-4982](/DAT/issues/DAT-4982).

---

Related: parent process upgrade [DAT-2362](/DAT/issues/DAT-2362) · sibling phases [DAT-4978](/DAT/issues/DAT-4978) [DAT-4979](/DAT/issues/DAT-4979) [DAT-4980](/DAT/issues/DAT-4980) [DAT-4981](/DAT/issues/DAT-4981).
