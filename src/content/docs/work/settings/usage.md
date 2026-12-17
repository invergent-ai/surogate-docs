---
title: Usage
---

The **Usage** tab shows what your project has used this billing period, how much is left in each wallet, and which agents and models are doing the spending. It's the live meter behind your plan, so the end of the month holds no surprises. While the tab is open, balances refresh quietly every minute.

## Wallet balances

![The Usage tab: the monthly meter, the browsing, compute and media wallets, and usage per agent](../../../../assets/screenshots/work-settings-usage.png)

Every resource you use up has its own prepaid **wallet**. Your plan fills it each month, top-ups add more, and usage drains it in real time. Each card shows the remaining balance, a progress bar against your plan's grant, and a detail line reading `of <grant> monthly · renews <date>`. If you have top-up balance carried over, the line adds `· N from top-ups`.

| Wallet | What it meters |
|---|---|
| **Tokens** | LLM tokens (prompt + completion), across every agent |
| **Web-browsing minutes** | Agent browser time (shown in hours): real time while a browser is open, added up per session |
| **Compute credits** | GPU time for training runs, adapter merges, dataset generation, and served models. Evaluation runs don't use credits, but an Adapter target's temporary deployment does |
| **Media** | Image and video generation, in dollars of provider spend: a flat few cents per image, and each video at what the provider really charges |

The grants come from the live plan catalog, so the cards always match what's enforced. On an enterprise installation, and for a project on the Staff or Enterprise plan, every allowance is unlimited, so the tab shows no wallet cards and no usage-by-agent section: with no limit, there is nothing to measure. On **BYO LLM**, the tokens card still shows the balance but leaves out the grant and the progress bar. The monthly token grant is zero on purpose, because you pay your own provider.

If you monetize an agent, keep in mind that your buyers' browsing and media usage drains **both** their purchased balances and these project wallets. See [Monetize](/work/monetize/#browsing-time-and-media-credits).

## Usage breakdown

A table breaks usage down for the range you pick: **This month / Last 30 days / Last 7 days / Custom** (with From/To dates). Above it are a strip of totals and a daily token chart. You can group the table by:

- **Agent × Model**: one row per (agent, model) pair
- **Model**: totals per model
- **Agent**: totals per agent

Each row shows the tokens in **Prompt**, **Completion** and **Total**, so you can see exactly which agent and which model is spending your allowance. Turn on **Include non-agent usage** to add platform calls made outside agent sessions. Traffic from agents on a non-Surogate model doesn't appear here.

## Hub storage

![Hub and workspace storage, broken down by what is using it](../../../../assets/screenshots/work-settings-storage.png)

A separate section reports your project's **Hub storage**: how much you've used against your quota, how much is left, when it was last reconciled, a bar showing the share of each type, and a row per repo (models, datasets, skills, knowledge bases and other). An **estimate** badge means the Hub hasn't reconciled the project yet, so the figure is a quick estimate that may trail the exact count. See [Data Hub](/develop/features/hub) for what lives in each repo.

## When you hit a limit

When a wallet reaches zero, new requests that need it are refused with `402 insufficient_credits` until the next cycle. Running agents stay up and only turn away work that needs the empty resource. Each wallet runs out on its own: an empty media wallet doesn't stop chat, and an empty browsing wallet only means no new browser opens.

What people see:

- **You / your team**: the agent names the resource that ran out and tells you what to do (for example `media_budget_exhausted`: top up or wait for the monthly reset).
- **Your end users**, when the **token** wallet is empty: *"This assistant is temporarily unavailable. Its owner has run out of credit."* Your wallet is the hard ceiling on every end-user turn, and it's checked before their own per-user allowance.

To keep going, upgrade the plan, add a recurring add-on or buy a wallet **top-up**. You can do all three from [Billing](/work/settings/billing/).
