---
title: Billing
---

The **Billing** tab is hidden for projects on the Staff or Enterprise plan, which carry no subscription, and on enterprise installations (see [In enterprise mode](/work/settings/members/#in-enterprise-mode)). The **Authentication** tab is hidden on enterprise installations too.

## Plans

![The four plans with the current one marked, and the enterprise contact row beneath](../../../../assets/screenshots/work-settings-billing-plans.png)

The plan cards in the app read their limits live from the platform's plan catalog, so what you see there is always what's enforced. Here's an overview:

| Plan | Monthly | Agents | Tokens / mo | Workspace | Hub | Web browsing | Compute | Media | Support |
|---|---|---|---|---|---|---|---|---|---|
| **Free** | $0 | 5 | 1M starter | 1 GB | 1 GB | 30 min | None | $1 | Community |
| **Standard** | $19 | 100 | 15M | 5 GB | 10 GB | 5 h | 3 h | $3 | Email |
| **Pro** ⭐ | $96 | 500 | 120M | 20 GB | 50 GB | 15 h | 15 h | $10 | Priority email |
| **Max** | $190 | 1,000 | 300M | 50 GB | 200 GB | 40 h | 40 h | $25 | Priority |
| **Enterprise** | Custom | Custom | Custom | Custom | Custom | Custom | Custom | Custom | SSO, audit logs, RBAC, SLA |

Annual billing saves a little (Standard $18/mo, Pro $90/mo, Max $180/mo). **Running more agents costs nothing extra.** Every plan includes its full count of concurrent agents, and you pay for what your agents *do* (tokens, compute, browsing, media) rather than how many you create. "Media" is dollars of image and video generation per month (roughly 25 images or 2 short videos per $1).

The **Current plan** card shows your tier, price and renewal date. Billing frequency and payment details are in the Stripe portal.

## Wallets: how consumables work

Each resource you use up (tokens, web browsing, compute credits, media generation) has a **prepaid wallet**. Your plan fills it each month, top-ups add more whenever you like, and usage drains it in real time. **When a wallet hits zero, the operation stops.** You won't get a surprise bill or an automatic upgrade. The part your plan grants resets each billing cycle, so use it or lose it. The top-up part is money you paid in, and it rolls over for as long as your account is active.

Media has its own wallet on purpose. A video generation can never quietly drain your chat tokens, and an empty media wallet never stops your agents from chatting.

## Top-ups (pay-as-you-go)

Top-ups are one-off purchases. They don't expire, and they're used **before** your plan allowance:

| Resource | Rate |
|---|---|
| Tokens | **$2.00 / 1M** |
| Web browsing | **$0.08 / hour** (10-hour minimum) |
| Compute credits | **$2.00 / GPU-hour** (baseline GPU) |
| Media generation | **$2.00 per $1 of image/video generation** (chips: $5 / $20 / $50) |

## Add-ons (recurring)

![The recurring add-ons, each with a stepper and a monthly price](../../../../assets/screenshots/work-settings-billing-addons.png)

Add-ons raise your monthly ceiling and renew until you remove them:

| Resource | Rate |
|---|---|
| Extra workspace storage | **+$0.0605 / GB / month** |
| Extra hub storage | **+$0.0605 / GB / month** |
| Custom domain for agent endpoints | included on paid plans |

## BYO LLM

With **Bring your own LLM** on, agents send their LLM calls through your own provider (OpenAI, Anthropic, OpenRouter, self-hosted vLLM, or anything OpenAI-compatible). You pay the provider for tokens. Browsing and compute meters still apply. The same goes for BYO image and video models: Surogate doesn't meter media generated through your own models.

The switch is on this tab. It shows only when the project has a Stripe subscription, and only the owner can change it. Turning it on sets the included monthly tokens to zero, and the Usage tab then shows **Using your own model, no usage limit from us.** Register your endpoint as a URL model and pick it on each agent's **Model** tab. See [BYO LLM](/develop/features/byo-llm/).

It's off by default. The platform's built-in LLM endpoints are billed through your plan.

## Stripe Customer Portal

**Manage Subscription** opens Stripe, where you handle your card, invoices, plan changes (prorated), pausing and cancelling. Changes reach the platform through a webhook, usually instantly but sometimes after 30-60s.

## Monetize your agents

On Pro and above, you can charge end users for access to your public agents through Stripe Connect (see [Monetize your agents](/work/monetize/)). Offers can bundle usage, browsing time, media credits and feature packages as well as tokens. Earnings land in **your** Stripe account. Surogate collects a **5% platform fee** per sale, plus standard Stripe processing fees.

Keep in mind that the meter runs on both sides. When buyers use a monetized agent, their browsing and media draw on their own purchased balances *and* on your project wallets, so price your offers above your own cost.
