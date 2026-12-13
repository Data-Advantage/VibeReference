# VibeReference

**Choose the right way to build with AI, then the right tools.**

VibeReference (https://www.vibereference.com) is a free reference for solo founders and indie hackers who build with AI. It sorts AI coding workflows (CLI, IDE, cloud, self-hosted, app builder) and the tools inside each one by the trade-offs that matter, then helps you complete your stack: hosting, data, sign-in and billing. Free to read, no sign-up.

Run by [Data Advantage](https://www.buildadataadvantage.com) (Data Advantage LLC).

## The Data Advantage builder path

1. **VibeReference** (this repo, https://www.vibereference.com): choose the workflow and tools.
2. **VibeWeek** (https://www.vibeweek.ai): build your product in 5 days.
3. **LaunchWeek** (https://www.launchweek.ai): launch it and keep it running.

## Who it's for

Solo founders who build with AI and need to decide how to build before they pick a vendor, compare the tools in their lane, or pick supporting services. See [`docs/icp.md`](docs/icp.md).

## The stack Data Advantage uses

One tested starting point, not the only right answer. Each layer is compared with its alternatives in [Choosing Your Tech Stack](https://www.vibereference.com/guides/choosing-your-tech-stack).

| Layer | Choice |
|---|---|
| Hosting | Cloudflare: Workers with static assets, DNS, R2 storage, Email Sending |
| Data and server functions | Convex |
| Sign-in | Clerk |
| Billing | Stripe |
| Content and marketing sites | Astro |
| AI coding agent | Claude Code |

Note: this site itself is a Next.js static export. It now builds on Cloudflare Workers (`wrangler.jsonc`, `worker/`), and the live domain moves over from Vercel when DNS is switched.

## Run it locally

Requires Node 24 (what CI uses).

```bash
npm ci
npm run dev               # http://localhost:3000
npm run validate:content  # article checks (fails only on new issues)
npm run lint
npm run build             # validate + static export to out/
npm run preview           # build, then serve with wrangler dev
```

Deploys are automatic: merging to `main` triggers Cloudflare Workers Builds.

Articles live in `content/<category>/<slug>.md`. To write one, start with [`ARTICLE-AUTHORING.md`](ARTICLE-AUTHORING.md).

## What's in this repo

| Path | What |
|---|---|
| `content/` | The articles, one folder per section |
| `app/`, `components/`, `lib/` | The Next.js site |
| `docs/` | ICPs, brandscript, brand guide, older planning notes |
| `excellence/` | The latest audit against the Data Advantage standard and the task list |
| `skills/`, `.agents/`, `.claude/` | Agent skills for writing articles and front-end work |
| `seo-plan.md`, `PRODUCT.md` | Content and product strategy |
| `archive/`, `example/`, `handoffs/` | Older material kept for reference |

## What lives elsewhere

- **Build and launch guides:** VibeWeek (https://www.vibeweek.ai) and LaunchWeek (https://www.launchweek.ai), in their own repos.
- **Model and provider details:** LLMReference (https://www.llmreference.com).
- **Hosting, DNS and analytics settings:** the Cloudflare dashboard (Worker `vibereference`, zone vibereference.com) and, until cutover, the Vercel project (team dataadvantage). No secrets are kept in this repo.
- **The standard this repo is held to:** https://github.com/Data-Advantage/playbook.
- **Agent instructions:** [`AGENTS.md`](AGENTS.md).

## License

MIT. See [`LICENSE`](LICENSE).
