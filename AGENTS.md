# AGENTS.md: VibeReference

Read this before you change anything in this repo. `CLAUDE.md` points here.

## What this is

VibeReference (https://www.vibereference.com) is a free reference site that helps solo founders who build with AI choose their workflow and tools. It is step one of the Data Advantage builder path: VibeReference (choose the workflow and tools), VibeWeek (build your product in 5 days), LaunchWeek (launch it and keep it running).

- **Project type** (Data Advantage Standard of Excellence): `site`
- **Operator:** Data Advantage LLC
- **Standard:** https://github.com/Data-Advantage/playbook (plugin `da-excellence`). The latest audit is in `excellence/` (`status.json`, `audit-*.md`, `tasks.md`).

## Stack and versions (do not downgrade)

From `package.json` on 2026-12-13:

| Package | Version |
|---|---|
| next | 16.2.6 (App Router, `output: "export"` static site) |
| react / react-dom | 19.2.6 |
| tailwindcss / @tailwindcss/postcss | ^4.2.4 |
| @tailwindcss/typography | ^0.5.19 |
| typescript | 5.9.3 |
| eslint / eslint-config-next | 9.39.1 / 16.2.6 |
| gray-matter, remark, remark-gfm, remark-html | ^4.0.3, ^15.0.1, ^4.0.0, ^16.0.1 |
| wrangler | ^4.173.1 |
| Node | 24 (`.node-version`, and CI in `.github/workflows/content-validation.yml`) |

Hosting: moving from Vercel to Cloudflare. Since PR #9 (2026-12-13), `wrangler.jsonc` and `worker/index.js` serve the static export in `out/` from a Cloudflare Worker with static assets, built and deployed by Cloudflare Workers Builds on every push to `main`. Path redirects live in `public/_redirects`; the Worker sends the apex to www. Until DNS for `www.vibereference.com` points at the Worker, the live site is still served by Vercel (team dataadvantage), which also builds every push. The hosting move owns `package.json`, lockfiles, `next.config.*`, wrangler config, `worker/`, workflows and analytics wiring. Don't change those in content PRs.

## Commands

| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server | `npm run dev` |
| Validate content | `npm run validate:content` (fails only on new issues; baseline in `scripts/content-validation-baseline.json`) |
| Refresh the validation baseline | `npm run validate:content:update` (only on purpose) |
| Lint | `npm run lint` |
| Build | `npm run build` (runs validate:content, then `next build` to `out/`) |
| Preview on Workers locally | `npm run preview` (build, then `wrangler dev`) |
| Deploy | Automatic: merge to `main` (Cloudflare Workers Builds). Manual fallback: `npm run deploy` |

CI (`Content validation` workflow) runs validate, lint and build on every PR and on `main`. Cloudflare Workers Builds and Vercel both build every PR and push.

## Where things live

- `content/<category>/<slug>.md`: the articles. Categories are registered in `lib/directory.ts`.
- `app/`: pages (home, category, topic, `/policy`, `/terms`, `/llms.txt`, sitemap, robots).
- `lib/directory.ts`: reads `content/`. `lib/site.ts`: site facts, the builder path and the Data Advantage stack.
- `docs/icp.md`, `docs/brandscript.md`, `docs/brand.md`: who the site is for, the story, the look.
- `ARTICLE-AUTHORING.md` and `skills/vibereference-article/`: how to write an article.
- `seo-plan.md`, `PRODUCT.md`: content strategy and product strategy.

## Hard rules

1. **Agents deploy and merge.** Merge to `main` deploys production. When a PR is done and its checks (Content validation, Workers Builds, Vercel) are green, merge it. Don't hand deploy or merge steps to Michael.
2. **Copy starts from the ICPs and brandscript.** Read `docs/icp.md` and `docs/brandscript.md` before writing site copy. If who the site is for changes, update those files first.
3. **No unsourced claims.** No statistics, rankings, customer claims or superlatives without a source the page links to. Counts on pages are computed from `content/` at build time, never typed in.
4. **The stack we recommend is "the stack Data Advantage uses"**, never "the best" or "the fastest". It lives in `lib/site.ts` (`DATA_ADVANTAGE_STACK`) and `content/guides/choosing-your-tech-stack.md`. Keep them in sync.
5. **Articles follow `ARTICLE-AUTHORING.md`.** `npm run validate:content` must report no new issues. Internal links have no `.md` extension and must point at existing articles.
6. **Brand:** follow `docs/brand.md`. Layout or homepage changes also trigger the editorial gate in `.interface-design/editorial-gate.md`.
7. **Legal pages** are `/policy` and `/terms`, plain words, operator Data Advantage LLC. If the site starts collecting something new (forms, email, a new analytics tool), update `/policy` in the same PR.
8. **No secrets in the repo.** Plain, warm, direct copy with no em dashes in new copy.
