# Vercel

Vercel hosts frontend frameworks and static sites, and it makes Next.js. It is the main alternative to [Cloudflare](./cloudflare), which is the default host in VibeReference guides.

## Key Concepts

- Preview deployments
- Production deployments
- Domains and DNS management
- Serverless functions
- Edge network delivery

## When to Pick Vercel

| Pick Vercel when | Pick Cloudflare when |
|------------------|----------------------|
| Your Next.js app needs a feature the Cloudflare adapters don't support | Your site is static, or `npx vinext check` comes back clean |
| You don't want to set up an adapter | You want domain, files, email and hosting in one account |
| Your app already runs well there | You are starting fresh |

The steps for both hosts are in [Deploying to Production](/guides/deploying-to-production).

## Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Dashboard](https://vercel.com/dashboard)

## How It's Used in VibeReference

Guides teach Cloudflare first and include Vercel as the alternative. For a deeper comparison, see [Cloudflare Workers vs Vercel Edge Functions](./cloudflare-workers-vs-vercel-edge) and the [AI app hosting decision framework](./ai-app-hosting-decision-framework).
