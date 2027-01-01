---
title: "Cloudflare AI Gateway: Setup, Billing and Spending Limits"
description: "Cloudflare AI Gateway logs, caches and caps calls to AI models. Choose between prepaid credits and your own provider keys, then set a spending limit first."
lastReviewed: "2027-01-01"
---

# Cloudflare AI Gateway: Setup, Billing and Spending Limits

Cloudflare AI Gateway sits between your app and the AI companies it calls, such as OpenAI, Anthropic and Google. It works like a front desk: every request passes through one place, where it can be counted, limited, cached and logged. Two choices matter most before you launch: who bills you for the AI usage, and what stops a runaway bill.

## What It Does

The core features (analytics, caching and rate limiting) are [free on every Cloudflare plan](https://developers.cloudflare.com/ai-gateway/reference/pricing/). You still pay for the AI usage itself.

| Feature | What it gives you | On by default? |
|---------|-------------------|----------------|
| Analytics and logs | Requests, tokens, errors and estimated cost | Yes |
| [Caching](https://developers.cloudflare.com/ai-gateway/features/caching/) | Repeat answers for identical requests without paying again | No |
| [Rate limiting](https://developers.cloudflare.com/ai-gateway/features/rate-limiting/) | A cap on the number of requests in a time window | No |
| [Policies](https://developers.cloudflare.com/ai-gateway/features/policies/) | A cap on dollars, and rules on who can use which model | No |
| [Retries](https://developers.cloudflare.com/ai-gateway/configuration/manage-gateway/) | Up to 5 automatic retries when a provider fails | No |
| [Dynamic routing](https://developers.cloudflare.com/ai-gateway/features/routing/dynamic-routing/) | Backup models, traffic splits and budget rules | No |
| [Guardrails](https://developers.cloudflare.com/ai-gateway/features/guardrails/) | Flags or blocks unsafe prompts and answers | No |

Caching only helps when requests match exactly. It suits a fixed set of questions, and does little for open-ended chat. Guardrails run on a Cloudflare-hosted model, so they add a small usage charge.

## Who Pays the AI Provider?

You have two ways to pay, and the choice affects your setup on day one.

| | Prepaid credits (Unified Billing) | Your own provider keys (BYOK) |
|---|---|---|
| Who bills you | Cloudflare, from a balance you top up | Each AI company separately |
| Extra cost | [5% when you buy credits](https://developers.cloudflare.com/ai-gateway/features/unified-billing/), so $100 of credit costs $105 | No credit fee |
| Price per token | Same as going direct | Whatever your provider account charges |
| Keys to store and rotate | None | One per provider, stored in Cloudflare |
| What stops your app | The balance reaches zero | A provider's own limit or billing problem |
| Request limit | [200 per minute across your account](https://developers.cloudflare.com/ai-gateway/reference/limits/) | The provider's limits |
| Providers | Models in Cloudflare's [catalog](https://developers.cloudflare.com/ai/models/), including OpenAI, Anthropic and Google | [Everything the gateway supports](https://developers.cloudflare.com/ai-gateway/usage/providers/) |
| Best for | A new app, or small and uneven usage | Existing provider credits, discounts or higher volume |

Fees and limits are as of January 2027.

**Starting from scratch?** Prepaid credits are simpler: one balance, no keys to leak. Switch to your own keys when the 5% costs more than managing them, or when you outgrow the request limit.

Three details catch people out:

- **An empty balance looks like a broken feature.** With no credits, requests fail with [error 402](https://developers.cloudflare.com/ai-gateway/reference/troubleshooting/). Load credits before you test, and turn on auto top-up if an outage would hurt more than an extra charge.
- **Credits need a card.** PayPal, Apple Pay and Google Pay don't work for this purchase, even if they pay for the rest of your Cloudflare account.
- **Your own keys can fall back to credits.** If a stored key is missing, a request can be charged to your Cloudflare balance instead. Turn on **Require provider credentials** to stop that.

## Set a Spending Limit Before Launch

A public AI feature is an open tab at a bar. One script, or one enthusiastic user, can run it up overnight. Set these in order:

1. **A dollar cap.** Add a [policy](https://developers.cloudflare.com/ai-gateway/features/policies/) for **Everyone** on **All models and providers**, with the action **Allow until capped** and a daily or monthly amount. Requests over the cap are refused with a `429` error.
2. **A cap per user.** Send a user ID with each request as metadata, then give each ID its own budget. Otherwise one person can use up everyone's allowance.
3. **A request limit.** Rate limiting stops a burst sooner than a dollar cap does.
4. **An alert.** Policies can email you as spending approaches the cap.

Know these limits of the limits:

- **The first policy blocks everything it doesn't cover.** Once a gateway has one policy, any request that matches no policy is refused. Create the **Everyone** policy first.
- **Don't rely on one cap alone.** Keep a limit on the provider side too if you use your own keys.
- **Older guides mention "spend limits".** Cloudflare has [deprecated that setting](https://developers.cloudflare.com/ai-gateway/features/spend-limits/) in favor of policies. Existing rules keep working until you move them.

Show a friendly message when a request is refused. "The assistant is resting, try again tomorrow" beats a spinner that never ends.

## Connect Your App

### From a Cloudflare Worker

Add the AI binding to `wrangler.jsonc`. No key is needed, because Cloudflare already knows the Worker is yours.

```jsonc
{
  "ai": { "binding": "AI" }
}
```

Then name the gateway in the third argument:

```ts
const answer = await env.AI.run(
  "provider/model-name", // pick one from the model catalog
  { messages: [{ role: "user", content: "What is an AI gateway?" }] },
  { gateway: { id: "my-gateway", metadata: { user_id: userId } } }
);
```

Include the `gateway` option on every call. It is what sends the request through your gateway, with its limits and logs. Model names are in Cloudflare's [model catalog](https://developers.cloudflare.com/ai/models/).

### From anywhere else

Use the [REST API](https://developers.cloudflare.com/ai-gateway/usage/rest-api/), which accepts the OpenAI and Anthropic request formats. With the OpenAI library, you change the address and the key:

```ts
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.CLOUDFLARE_API_TOKEN,
  baseURL: `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`,
  defaultHeaders: { "cf-aig-gateway-id": "my-gateway" },
});
```

Keep the token on your server, never in browser code. [New gateways always require a token](https://developers.cloudflare.com/ai-gateway/configuration/authentication/), so examples that send only a provider key will fail. The older Universal Endpoint is [deprecated](https://developers.cloudflare.com/ai-gateway/usage/universal/), so don't start a new project on it.

## When to Pick Something Else

| Your situation | Better fit |
|----------------|------------|
| Your app runs on Cloudflare Workers | Cloudflare AI Gateway |
| You want spending caps without building them | Cloudflare AI Gateway or [Vercel AI Gateway](./vercel-ai-gateway) |
| Your app runs on Vercel and uses the AI SDK | [Vercel AI Gateway](./vercel-ai-gateway) |
| You want to try many models from one account | [OpenRouter](./openrouter) |
| Similar but not identical questions should share a cached answer | [Portkey](./portkey-ai-gateway), which matches by meaning |
| You must run the gateway on your own servers | LiteLLM or self-hosted Portkey |
| One model, one provider, a private tool | No gateway. Set a limit in the provider's own dashboard |

## See Also

- [Comparing AI Gateways](./comparing-ai-gateways): the main options side by side
- [AI Gateways](./ai-gateways): what a gateway is and when you need one
- [Cloudflare for Solo Founders](./cloudflare): hosting, domains and storage in the same account
- [Vercel AI Gateway](./vercel-ai-gateway): the closest alternative if you host on Vercel
