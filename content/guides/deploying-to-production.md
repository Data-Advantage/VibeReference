---
title: "Deploying to Production"
description: "Put your SaaS live: deploy to Cloudflare Workers from GitHub, set secrets, connect your domain and roll back safely, with the Vercel steps as an alternative."
lastReviewed: "2026-12-29"
---

# Deploying to Production

How to put your SaaS app live: hosting, secrets, a custom domain, HTTPS and a safe way to ship changes. The steps use [Cloudflare](/cloud-and-hosting/cloudflare), which is the hosting Data Advantage uses. Prefer Vercel? Follow the [Vercel alternative](#vercel-alternative) for hosting, then use the same checklist.

## Cloudflare or Vercel?

| Question | Cloudflare Workers | Vercel |
|---|---|---|
| Next.js setup | Needs an adapter (vinext, in beta, or OpenNext) | No adapter needed |
| Static sites | Free, with no request limit | Included in every plan, with usage limits |
| Domain, file storage and email in the same account | Yes | Domains and storage, no email sending |
| Deploy on every push, test link per pull request | Yes | Yes |
| Choose it when | You want one account for everything | You rely on Vercel-only features |

Pick one before launch and stay with it. Running both doubles the settings you have to keep in step.

## Deploying to Cloudflare

### First Deployment

1. **Push your code to GitHub** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create my-app --private --push --source .
   ```

2. **Get the app ready.** For Next.js, Cloudflare recommends [vinext](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/). Check first, then set it up:
   ```bash
   npx vinext check
   npx vinext init
   ```
   If the check reports a feature you need, use the [OpenNext adapter](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/) or Vercel. For other frameworks, follow Cloudflare's [framework guides](https://developers.cloudflare.com/workers/framework-guides/).

3. **Connect GitHub**:
   - Sign in at [dash.cloudflare.com](https://dash.cloudflare.com)
   - Go to **Workers & Pages > Create application** and choose your repository
   - Make sure the Worker name matches the name in your project's config file
   - Check the build and deploy commands, then deploy

Every push to `main` now builds and deploys. This feature is called [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/).

**Which plan?** The free plan allows 10 ms of processing per request. Static sites fit. Apps that build pages on the server usually need [Workers Paid](https://developers.cloudflare.com/workers/platform/pricing/), which starts at $5 a month (December 2026).

### Preview Deployments

Turn on builds for other branches in the Worker's **Settings > Builds**, and each pull request gets its own test link. Two things to know:

- Preview links are public by default. Don't put private data behind them.
- Previews don't copy your production settings. Set their variables separately, and point them at a test database.

## Environment Variables

### Setting Variables in Cloudflare

Cloudflare keeps two separate lists, and mixing them up is a common cause of "it works locally but not live":

| List | Where | Use it for |
|------|-------|-----------|
| Build variables | **Settings > Build** | Values needed while the site is built, including anything starting with `NEXT_PUBLIC_` |
| Runtime variables and secrets | **Settings > Variables and Secrets** | Values the running app reads, such as your Stripe key |

Save keys as **Secret**, not plain text. You can also add one from the terminal:

```bash
npx wrangler secret put STRIPE_SECRET_KEY
```

### Required Variables for a Typical SaaS

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...

# App
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Security Rules
- **`NEXT_PUBLIC_` prefix** = exposed to the browser. Only use for truly public values (Supabase anon key, publishable Stripe key)
- **Without prefix** = server-only. Use for secrets (service role keys, Stripe secret key, webhook secrets)
- **Never commit `.env` files** to git. Add `.env*.local` to `.gitignore`

## Custom Domains

### Adding a Domain in Cloudflare

1. Add your domain to Cloudflare and switch the nameservers at your registrar to the two Cloudflare gives you. Domains bought through Cloudflare skip this step.
2. Open your Worker and go to **Settings > Domains & Routes > Add > Custom Domain**.
3. Enter the exact address, such as `myapp.com`. Add `www.myapp.com` too if you want it to work.

Cloudflare creates the DNS record for you. If an old record for that name exists, such as one pointing to your previous host, the domain [won't attach](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) until you delete it. On a site with visitors, read the next section before you delete anything.

### Moving a Site That Is Already Live

Your DNS record is the signpost visitors follow. Take down the old one before the new one works and people get an error. There are two ways to switch:

| | Custom Domain | [Route](https://developers.cloudflare.com/workers/configuration/routing/routes/) |
|---|---|---|
| What happens to the old DNS record | You delete it, and Cloudflare makes a new one | You keep it, with the proxy (orange cloud) on |
| Gap for visitors | Possible, between the delete and the new record | None expected, if the record is already proxied |
| Going back | Remove the domain and re-create the old record | Delete the route, and traffic goes to the old host again |
| Best for | New sites, and the long-term setup Cloudflare recommends | Switching a live site with a quick way back |

For a live site, a route is the safer first step. Cloudflare suggests Custom Domains when the Worker is the whole site, so you can change over once you trust the new setup.

```jsonc
{
  "routes": [
    { "pattern": "myapp.com/*", "zone_name": "myapp.com" },
    { "pattern": "www.myapp.com/*", "zone_name": "myapp.com" }
  ]
}
```

Work in this order:

1. **Test on the `workers.dev` address first.** Open your main pages, an old link that should redirect, and a form.
2. **Save a copy of every DNS record.** Leave the email and verification records (MX, TXT, DKIM) alone. Deleting those breaks email, not the website, so you may not notice for days.
3. **Set SSL/TLS to Full (strict), then turn on the proxy for the website records.** Check that the old site still loads. A weaker setting can cause endless redirects.
4. **Add the routes and deploy.** Then check both `myapp.com` and `www.myapp.com`.
5. **Keep the old host running for a week or two.** It is your way back.

A route only works while its DNS record exists and is proxied. Don't tidy up that record later because it points to a host you no longer use. Deleting it takes the site down.

### SSL/HTTPS

The HTTPS certificate is created and renewed automatically. A new domain can take a little while to become active.

Also turn on [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) in your domain's **SSL/TLS > Edge Certificates** settings, so old `http://` links go to the secure version.

### Redirect www to apex (or vice versa)

Pick one address as the main one. In your domain's **Rules** section, add a redirect rule that sends the other address to it. The other address needs its own proxied DNS record for the rule to run. Search engines then see one site, not two.

## Production Checklist

Before going live, verify:

### Environment & Config
- [ ] All environment variables are set for Production
- [ ] `NEXT_PUBLIC_APP_URL` points to your production domain
- [ ] Stripe is using **live** keys (not test keys)
- [ ] Supabase project is on a paid plan (if expecting traffic)
- [ ] Database connection pooling is enabled

### Functionality
- [ ] Authentication flow works (signup, login, logout, password reset)
- [ ] Payment flow works with a Stripe test card in test mode, then with one small real payment you refund
- [ ] All pages load without errors (check browser console)
- [ ] Forms submit correctly
- [ ] Emails are delivered (verify SMTP or email service)

### Performance & SEO
- [ ] Images are optimized (use `next/image`)
- [ ] Meta tags are set on all pages
- [ ] `robots.txt` and `sitemap.xml` are configured
- [ ] Open Graph images are set for social sharing
- [ ] Core Web Vitals are acceptable (check with Lighthouse)

### Security
- [ ] No secrets in client-side code
- [ ] RLS enabled on all Supabase tables
- [ ] Rate limiting on API routes
- [ ] CORS configured correctly
- [ ] Error pages don't expose stack traces

## Monitoring After Deployment

- **Logs**: open your Worker and go to **Observability** to see requests, errors and anything your code logs.
- **Visits and page speed**: turn on Cloudflare Web Analytics. It doesn't track actions such as sign-ups, so add a tool like PostHog for those.
- **Alerts**: set up a [Cloudflare notification](https://developers.cloudflare.com/notifications/) and an [uptime check](/devops-and-tools/uptime-synthetic-monitoring-tools) so you hear about problems before customers do.

## Continuous Deployment Workflow

### Recommended Git Workflow

```
main (production) ← PR ← feature-branch (preview)
```

1. Create a feature branch
2. Push changes, and the host builds a preview
3. Test on the preview link
4. Open a pull request and review the code
5. Merge to `main`, and the host deploys to production
6. Open the live site and check the change is there

Don't skip step 6. Merged means the code was accepted, not that visitors can see it. A build can fail, or never start, after the merge. If you deploy with GitHub Actions instead of Workers Builds, check that the [Cloudflare token and account ID](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) are saved as repository secrets, and make the job fail when they are missing. A deploy step that quietly skips itself looks exactly like success.

### Rollbacks

If a bad deployment goes live on Cloudflare:

1. Open your Worker and go to **Deployments**
2. Find the last version that worked
3. Choose **Rollback**, or run `npx wrangler rollback`

A rollback restores your code. It does not undo changes to your database, so plan database changes separately.

## Vercel Alternative

Vercel makes Next.js, so there is no adapter to set up. Use this section in place of the Cloudflare steps above.

### First Deployment on Vercel

1. Push your code to GitHub
2. Go to vercel.com and sign in with GitHub
3. Click **Add New Project** and select your repository
4. Vercel detects the Next.js settings. Click **Deploy**

Every push to `main` deploys, and every pull request gets a preview link.

### Variables on Vercel

Go to **Project Settings > Environment Variables**. Each variable can apply to **Production** (your live site), **Preview** (pull request deployments) or **Development** (used with `vercel dev`).

### Domain on Vercel

1. Go to **Project Settings > Domains** and enter your domain
2. Add the DNS records Vercel shows you at your registrar, or switch to Vercel's nameservers
3. Choose which address redirects to the other

The HTTPS certificate is automatic. The [Vercel domain setup guide](/guides/vercel-domain-setup-guide) covers the common problems.

### Skipping Builds

To skip deployments for changes that only touch docs, add this to `vercel.json`:

```json
{
  "ignoreCommand": "git diff HEAD^ HEAD --quiet -- . ':!docs' ':!*.md'"
}
```

### Monitoring and Rollback on Vercel

- **Visits and page speed**: turn on [Vercel Analytics](/cloud-and-hosting/vercel-analytics) in the project's **Analytics** tab
- **Logs**: open **Project > Logs** for function calls and errors
- **Rollback**: go to **Project > Deployments**, find the last good one, open the three-dot menu and choose **Promote to Production**

## See Also

- [Cloudflare for Solo Founders](/cloud-and-hosting/cloudflare)
- [Cloudflare Workers vs Vercel Edge Functions](/cloud-and-hosting/cloudflare-workers-vs-vercel-edge)
- [AI App Hosting Decision Framework](/cloud-and-hosting/ai-app-hosting-decision-framework)
- [Post-Launch Growth Playbook](/guides/post-launch-growth-playbook)
