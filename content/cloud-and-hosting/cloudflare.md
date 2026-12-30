---
title: "Cloudflare for Solo Founders: Hosting, DNS, Storage and Security"
description: "What Cloudflare does for a small SaaS: host the app on Workers, manage the domain, store files in R2 and block bots, plus when Vercel fits better."
lastReviewed: "2026-12-29"
---

# Cloudflare for Solo Founders: Hosting, DNS, Storage and Security

Cloudflare started as a service that sits in front of your website to make it faster and safer. Today it can also run the whole app: code, files, database, background jobs, domain and email in one account. It is the hosting Data Advantage uses, and the default in VibeReference guides. [Vercel](./vercel) is the main alternative, and the section near the end says when to pick it.

## What You Can Use It For

| Job | Cloudflare product | Common alternative |
|-----|--------------------|--------------------|
| Run the website or app | [Workers](https://developers.cloudflare.com/workers/) with static assets | [Vercel](./vercel), Netlify |
| Build and deploy on every push | [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) | Vercel builds, [GitHub Actions](/devops-and-tools/cicd-providers) |
| Buy and manage the domain | Registrar and DNS | [Vercel Domains](./vercel-domains), Namecheap |
| Store files | [R2](https://developers.cloudflare.com/r2/) | [Vercel Blob](./vercel-blob), S3 |
| Store data | D1 (SQL), KV (key-value) | [Convex](/backend-and-data/convex), Supabase, Neon |
| Scheduled and background work | Cron Triggers, Queues, Workflows | [Vercel Queues](./vercel-queues), Inngest |
| Live updates | Durable Objects | [Realtime platforms](/backend-and-data/realtime-websocket-platforms) |
| Block bots on forms | Turnstile | hCaptcha, Vercel BotID |
| Count visits | Web Analytics | [Vercel Analytics](./vercel-analytics), Plausible |
| Route AI calls | [AI Gateway](./cloudflare-ai-gateway) | [Vercel AI Gateway](./vercel-ai-gateway) |

## Hosting an App on Workers

A Worker is your code running on Cloudflare's network, with no server for you to look after. Static files such as HTML, CSS and images are served next to it.

If you have read about Cloudflare Pages: it still works, but Cloudflare now tells people to [start new sites and apps on Workers](https://developers.cloudflare.com/pages/).

### A static site

Point a `wrangler.jsonc` file at your build folder:

```jsonc
{
  "name": "my-site",
  "compatibility_date": "2026-12-17",
  "assets": { "directory": "./dist" }
}
```

Then run your build and deploy:

```bash
npm run build
npx wrangler deploy
```

### A Next.js app

Cloudflare recommends [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) for Next.js. It is in beta, so run the check first and read what it reports:

```bash
npx vinext check
npx vinext init
```

If a feature you need isn't supported yet, use the [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) or host the app on Vercel.

### Deploy on every push

Connect your GitHub repository under **Workers & Pages > Create application**. After that, every push to your main branch builds and deploys. The full walkthrough, with domains, secrets and rollback, is in [Deploying to Production](/guides/deploying-to-production).

## Domains and DNS

DNS is the internet's address book: it tells browsers where your site lives. When your domain uses Cloudflare's nameservers:

- A Worker can take over the domain directly. Add it under the Worker's **Settings > Domains & Routes**, and Cloudflare creates the DNS record and the HTTPS certificate.
- **Proxied** records (orange cloud) send traffic through Cloudflare, which turns on caching and protection. **DNS only** records (gray cloud) just point somewhere else. Use DNS only for email and most third-party services.
- [Certificates are issued and renewed for you](https://developers.cloudflare.com/ssl/edge-certificates/universal-ssl/) on every plan.

If your app lives on another host and Cloudflare sits in front of it, set the SSL/TLS mode to **Full (strict)** so both halves of the trip are encrypted and checked. See [SSL](./ssl) and [DNS](./dns) for the basics.

## Files on R2

R2 stores uploads, images and downloads. It speaks the same API as Amazon S3, so most S3 libraries work. Its main draw is that Cloudflare doesn't charge for data leaving R2, which is often the surprise on other storage bills. The [file storage comparison](./file-storage-providers) covers when another provider fits better.

## Protection

- **DDoS protection** is always on for proxied traffic.
- **WAF rules** block requests that match patterns you choose, such as probes for `/wp-login.php`.
- **Turnstile** checks that a form visitor is human, usually without a puzzle.

Turnstile only works if your server checks the result. The widget alone stops nothing:

```ts
export async function verifyTurnstile(token: string, secret: string) {
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
    }
  );
  const result = (await res.json()) as { success: boolean };
  return result.success;
}
```

## Caching

Cloudflare caches static files such as images and scripts by default. It does not cache HTML or JSON unless you add a [Cache Rule](https://developers.cloudflare.com/cache/how-to/cache-rules/). Tell it how long to keep things with a `Cache-Control` header:

| Content | Header |
|---------|--------|
| Files with a hash in the name | `public, max-age=31536000, immutable` |
| Public data that can be a minute old | `public, s-maxage=60, stale-while-revalidate=600` |
| Anything specific to one user | `private, no-store` |

## What It Costs

Checked against Cloudflare's [Workers](https://developers.cloudflare.com/workers/platform/pricing/) and [R2](https://developers.cloudflare.com/r2/pricing/) pricing pages in December 2026.

| What you get | Free | Workers Paid |
|---|------|--------------|
| Monthly minimum | $0 | $5 per account |
| Requests that run code | 100,000 per day | 10 million per month, then $0.30 per million |
| Processing time per request | 10 ms | 30 seconds by default, up to 5 minutes |
| Requests for static files | Free and unlimited | Free and unlimited |
| R2 storage | 10 GB per month free, no charge for data out | Same free amount, then per GB |

A static site usually fits on the free plan. An app that builds pages on the server often goes past 10 ms, so plan on Workers Paid.

## When to Pick Vercel Instead

| Your situation | Better fit |
|----------------|------------|
| Static or content site | Cloudflare |
| You want domain, files, email and hosting in one account | Cloudflare |
| A new Next.js app, and `npx vinext check` comes back clean | Cloudflare |
| Your Next.js app needs a feature the Cloudflare adapters don't support | Vercel |
| You depend on native Node.js modules such as `sharp` | Vercel or a [container host](./container-paas-platforms) |
| Your app already runs well on Vercel | Stay on Vercel |

Moving later is possible in both directions. Cloudflare publishes a [Vercel to Workers guide](https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/).

## See Also

- [Deploying to Production](/guides/deploying-to-production)
- [Cloudflare Workers vs Vercel Edge Functions](./cloudflare-workers-vs-vercel-edge)
- [AI App Hosting Decision Framework](./ai-app-hosting-decision-framework)
- [Choosing Your Tech Stack](/guides/choosing-your-tech-stack)
- [Cloudflare developer documentation](https://developers.cloudflare.com/)
