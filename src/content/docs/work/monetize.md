---
title: Monetize your agents
---

You can charge end users for access to any of your public agents. You set the price and decide what each purchase includes: usage, channels, capabilities, knowledge bases, tools, skills, even the model tier.

<!-- summary -->
- **Selling needs the Pro plan or higher.** A Free plan for your buyers needs neither Pro nor Stripe.
- **Payments go through Stripe Connect** straight into your own Stripe account. Surogate keeps a 5% platform fee per sale.
- Pick a pricing model (Free, Subscription, One-time packs or Both), then create offers with a price, usage and a package.
- Buyers sign in, pay and manage their plan on a hosted buy page that Surogate provides.
- You handle refunds and buyer support yourself. Payouts and earnings show in your Stripe dashboard.

<!-- facts -->
- **5%** Surogate platform fee per sale
- **5** live offers of each kind
- **7** currencies, EUR by default
- **90** days, the longest free trial on a paid plan

## What it is

Three parties are involved:

<!-- cards -->
- **You (the builder).** You built an agent and want to charge for it.
- **Your buyer.** Pays you to use the agent. Doesn't need a Surogate account.
- **Surogate.** Hosts the agent, handles the payment through Stripe, and enforces the buyer's usage and package on every message.

And six terms you'll see throughout:

| Term | Meaning |
|---|---|
| **Pricing model** | How your agent charges: Free, Subscription, One-time packs, or Both. |
| **Offer** | A specific plan or pack you sell: a price, plus what it includes (usage, browsing time, media credits and a package). |
| **Package** | What a purchase gives beyond usage: capabilities, channels, knowledge bases, connected tools, skills and the model tier. |
| **Entitlement** | What a specific buyer holds: subscription status, balances and their effective package. |
| **Message** | The usage unit you see everywhere: 1 message ≈ 1,000 tokens (a question plus the agent's answer). Amounts are stored in tokens, but you enter and read them as messages. |
| **Per-user allowance** | The usage budget each end user draws from. It's funded by their purchases, your free-trial grant, or your per-user limit on a free agent. |

## Who can use it

**Selling requires the Pro plan or higher.** *Spending* is never blocked: buyers keep using the balances they've already paid for, whatever plan you're on.

| Plan | Agent commerce |
|---|---|
| Free | No |
| Standard | No |
| Pro | Yes |
| Max | Yes |
| Enterprise | Yes |

If you drop below Pro, your agent's paid offers come off sale.

- **With a [Free plan](#the-free-plan)**, the agent keeps offering that plan, on the buy page and in the app.
- **Without a Free plan**, the storefront falls back to **free mode**. The buy page shows no offers ("This agent is not currently accepting purchases."), the Monetize panel shrinks to an **Upgrade to Pro** prompt, and the agent behaves as a free agent.
- **You can still take things down** below Pro. Setting the mode to Free, deactivating or deleting offers and disconnecting Stripe all keep working.
- **Stripe goes on charging existing subscriptions** and granting what they paid for. When you upgrade again your catalog comes back exactly as it was.

Upgrade under [Settings → Billing](/work/settings/billing/).

## Set up your agent

You'll need a project on the **Pro plan or higher** with **BYO Firebase Auth** set up (see [Self-registration](/work/channels/self-registration/)). The platform operator must also have finished the platform-side Stripe Connect setup. If Stripe Connect isn't enabled for the platform, the Monetize tab tells you it isn't available on this deployment.

<!-- steps -->

### Connect your Stripe account

![The Monetize tab: the five selling steps and the Stripe Connect status](../../../assets/screenshots/work-monetize-stripe.png)

Open the agent's **Publish** page and click the **$ Monetize** tab. A **How selling works** guide takes you through five steps (Connect Stripe → Finish onboarding → Enable buyer sign-in → Pick pricing and add offers → Share with buyers) and disappears once you're selling.

Click **Connect Stripe** and follow Stripe's Express onboarding:

- Verify your identity (passport or driving licence, depending on your country).
- Link a bank account (Stripe uses Plaid-style instant verification where it can).
- Answer a short questionnaire about your business.

When you're done, Stripe sends you back to Surogate. Once Stripe has cleared you to take payments, the status pill changes to **Active** and the **Open dashboard** button starts working. If anything is still pending, you'll see exactly which step to finish.

- **One Stripe account per project**, not per agent. If you monetize several agents in the same project, they all share one Stripe account and one payout schedule.
- **Your buyers' payments land in your Stripe balance.** Stripe pays you out on your normal schedule (daily by default).
- **The buyer's card statement shows your business name**, because you're the merchant of record on each charge.

### Set up buyer sign-in

Buyers have to sign in before they can pay. Surogate uses **Firebase Authentication** for this, the same setup that lets end users [self-register](/work/channels/self-registration/).

Under **Settings → Authentication tab → BYO Firebase auth**, set up your project's Firebase account and choose which sign-in providers to offer (email/password, Google, GitHub). One Firebase project can serve both self-registration and commerce.

If you skip this step, the buyer paywall shows *"buyer authentication is not configured."*

### Pick a pricing model

![The four pricing models: free, subscription, one-time packs, or both](../../../assets/screenshots/work-monetize-pricing.png)

Back on the Monetize tab, the **Pricing model** cards offer four choices:

| Mode | When to use it |
|---|---|
| **Free** | No charge. The default. |
| **Subscription** | Buyers need an active subscription. Best for *all you can eat* pricing. |
| **One-time packs** | Usage or feature packs, bought once. They never expire. Best for occasional users and add-ons. |
| **Both** | Buyers subscribe, and packs top up their plan. A buyer needs a plan first (the Free plan counts), and until they have one the buy page locks the packs (*Packs top up a plan. Pick a plan above first — the Free plan counts.*). Subscription usage is spent first, and pack usage takes over when it runs out. |

You can change the mode at any time. Offers that the current mode doesn't sell are folded away in the list behind a note: *"N live plans hidden — not sold under this pricing model, but still active for existing buyers"*.

You can show them again (dimmed), so **Edit / Deactivate stay reachable** without switching the mode back, which would put them on sale again. Existing buyers keep being billed either way.

### Create offers

Once you've picked a paid mode, the offer forms appear. They stay disabled until Stripe is connected. You can keep up to **5 live offers of each kind**, and exact duplicates (same price, usage, interval *and* package) are refused.

Plans and packs have the same fields:

| Field | What you set |
|---|---|
| **Name** | Defaults to `Monthly access` or `Top-up pack`. It shows on the buy page and on the buyer's statement. |
| **Price** and **Currency** | Seven currencies (USD, EUR, GBP, RON, CHF, CAD, AUD). **New offers default to EUR.** |
| **Usage included** | Set in **messages**, from presets (~100 up to ~10,000 messages) or **Custom**. Packs can also choose **No extra usage (feature only)**. A pack that sells only features is fine, and so is a plan with no usage (`Access included`). |
| **Interval** | Monthly or Yearly (plans only, since packs are one-time). |
| **Browsing time included** | Its own **Browser use** block, shown only when the agent's Browser use capability is on. Choose none, 30 min / 1 h / 2 h / 5 h, or a custom number of minutes. Browsing is metered in real time while the buyer's browser is open. See [How browsing time works](#browsing-time-and-media-credits). |
| **Media credits included** | A **Media generation** block, shown only when the agent has an image or video model set up. Choose none, $1 / $3 / $10 / $25 of generation, or a custom amount in cents. See [Media credits](#browsing-time-and-media-credits). |
| **Description (shown on your buy page)** | Up to 2,000 characters, kept in Surogate only (never copied to Stripe). **Generate description** drafts it with AI from what the offer contains, and the **Instructions** field steers the draft (for example *"friendly tone, write it in Romanian"*). |
| **What's included** | The package. See the next section. |

**Editing offers.** You can change the name, usage, minutes, media, package and description **in place**. Changing the price, currency or interval **replaces** the offer in one step: Surogate creates a new Stripe Price, retires the old offer, and confirms with *"Offer updated — new buyers see the new terms."* Current subscribers keep their price until they cancel.

Two checks may stop you when you save:

- *"this offer sells browsing time but its package excludes Browser use — include it or remove the minutes"* (same rule for media credits vs. Image/Video generation).
- *"this agent's browser capability is off — enable it before selling browsing time"* (and *"this agent has no image or video model configured — wire one before selling media credits"*).

<!-- /steps -->

## What's included: packages

Every offer carries a package: what the purchase gives beyond usage. A switch lets you choose between **Everything the agent offers** (plans) or **Extra usage only** (packs), and **Custom package**. A custom package picks from:

| Group | Sellable items |
|---|---|
| **Capabilities** | Browser use, Coding agents, Deep research, Loops and scheduling, Missions, Goals, Brainstorming, Image generation, Video generation |
| **Channels** | Slack, Telegram, Website widget, WhatsApp. The agent's own **web app is always included** and can't be left out |
| **Knowledge bases** | The agent's attached KBs, by name |
| **Connected tools** | The agent's enabled MCP servers and Composio toolkits |
| **Skills** | The agent's attached skills (built-in platform skills are always available and not sellable) |
| **Model** | Plans: a **Basic** / **Pro** choice, starting from the agent's own tier. Packs: an optional **Include the Pro model** checkbox. Left unchecked, the pack doesn't affect the model |

- **Compress and multi-session always come with every purchase.** They're deliberately not for sale.
- **You can only sell what the agent has switched on.** Items turned off for the agent disappear from the form, unless an offer already includes them, in which case they stay visible so you can remove them.
- **An amber warning** appears when a custom package leaves out a capability that the offer's minutes or media credits depend on.

### How packages combine

- **No custom package.** A subscription includes everything the agent offers. A pack is pure extra usage: it never widens a restricted plane.
- **Inside a custom package**, any group you don't restrict stays open, and a group with nothing ticked grants nothing.
- **Each buyer holds two planes.** The **subscription plane** resets to the offer's package on every renewal and counts only while the subscription is active. The **pack plane** is everything from every pack they've ever bought, and it keeps growing and never expires.
- **The buyer gets everything in either plane**, and the **strongest model tier wins**, so a Pro pack survives a basic plan's resets.
- **Packages are fixed at purchase.** Editing an offer only changes future purchases and renewals: *what a buyer already holds stays as bought.* Buyers who subscribed before packages existed count as unrestricted.

### What the package does at runtime

Surogate enforces the package on every turn, based on what the payment receipt says:

| Excluded | What happens |
|---|---|
| **A channel** | A message on it is refused *before any usage is spent*, with *"Your current plan doesn't include this channel."* and the buyer's buy link. |
| **KBs** | Invisible to the agent (with no KBs in the package, the KB tools disappear completely), and every KB call checks again. |
| **Capabilities** | They lose their tools (the browser tools, the coding agent, image and video generation). Excluded MCP servers and Composio toolkits disappear too. If Surogate can't tell whether a tool is allowed, it blocks it. |
| **Skills** | Behave exactly as if they didn't exist. A slash command for an excluded capability answers *"/x is disabled for this agent."* (the same wording as when you disable it for the whole agent). |

A pinned **model tier** moves the buyer's session onto the matching platform model.

## The Free plan and trials without a card

### The Free plan

In Subscription and Both modes, **Add a Free plan** (*People sign up with no card and get a monthly allowance; they can upgrade anytime.*) creates a plan with no price. It has the same fields and **What's included** package as a paid plan.

- **It needs neither a connected Stripe account nor the Pro plan**, because there's no Stripe product behind it. You can pick a pricing model and offer a Free plan before you connect Stripe. Paid plans and packs still need both.
- **One per agent at most.** It's listed first, with a **Free** badge and the price *Free · renews monthly*.
- **On the buy page** it comes first, marked *No card needed · upgrade anytime*. **Start free** puts the signed-in buyer on it straight away, with no checkout. Inside the agent's web app, **Settings → Plan & Usage** also lists it first, with the same **Start free**.
- **The allowance renews monthly**, counted from the day the person started, the first time they use the agent after the month is up. When a month's allowance is used up, the chat says *You have used this month's free allowance. Upgrade to keep chatting.* along with the buy link.

Buying a paid plan replaces the Free plan. When a paid plan ends (it was cancelled, or a trial ran out without a card), the buyer drops back to the Free plan if the agent still has one.

A Free plan also takes the place of the one-time **Free trial** allowance described below. While a Free plan is live, everyone signs up for it instead, and the Free trial card is hidden.

### People you bring in never need a plan

Some people skip plans entirely: your own team on [Programs](/work/tools/programs/), anyone who has ever been enrolled in a journey on the agent, and their confirmed contacts. They pass every plan and package check on every channel, and their usage isn't metered against a plan. That holds even after a journey has ended, so someone whose follow-up is over can still write in an emergency.

Plans are for strangers who find the agent on their own:

- **With a Free plan**, a stranger with no plan who writes first on WhatsApp, Telegram, Slack, Teams or a [phone call](/work/channels/voice/) is put on the Free plan by that first message, and the conversation carries on.
- **In the agent's web app** they're offered the plan instead: *Choose a plan to keep chatting with this assistant; there is a free one.* with a **Start free** link.
- **Without a Free plan**, a stranger is told they need a subscription.

You can add an emergency line to every refusal (empty by default), for example telling someone who writes about an emergency to call the emergency number. Set it as **Emergency line**, alongside the other plan wording, under Programs → Settings → Messages.

A refused message isn't lost. Once the person has a plan, their next message brings it along and the agent answers both. The AI disclosure appears with that first answered turn, not with the refusal. *Your current plan doesn't include this channel* is reserved for someone whose plan leaves the channel out.

### Trials on paid plans

A paid plan can offer a **Free trial (days)** of up to 90 days. On the buy page the plan reads *N days free, no card needed*, and its button says **Start N days free**. Checkout starts the trial without asking for a card:

- **While it runs**, the buy page shows *Free trial · N days left* and *Add a card under Manage subscription to keep your plan when the trial ends.*
- **A few days before the end**, the buyer gets one reminder, on a channel where they agreed to be contacted: *Your free trial of {plan} ends on {date}. To keep it, add a card here: {link}* If Programs is on, you can change the wording under Programs → Settings → Messages.
- **If they add a card**, the plan carries on and is charged from then on.
- **If they don't**, the trial is cancelled when it ends and they move to your Free plan, or lose access if you don't have one. The buy page then says *Your free trial has ended. Pick a plan below to keep chatting.*

Each person gets one trial per plan. A buyer who has already had a plan's trial sees a plain **Subscribe** button for it.

### Subscribers

The **Subscribers** card lists *everyone on a plan, on a trial, or holding extra usage*, each with their plan (or *Extra usage only*) and status: **Free**, **Trialing** with the days left, **Active**, **Past due**, **Unpaid**, **Canceled**, **Incomplete** or **Expired**.

## Free trial and per-user limits

![The per-user usage cap and the What’s included package selector](../../../assets/screenshots/work-monetize-limits.png)

Depending on your pricing model, the Monetize tab shows one of two cards. Each has its own **What's included** selector, which sets the **default package** for users with no active purchase. Both cards save the moment you change them. One-time-packs-only mode shows neither card.

| Card | Shown in | What it does |
|---|---|---|
| **Free trial** | Subscription and Both modes, when there's no Free plan | A switch and a size picker (default **50,000 tokens ≈ 50 messages**). The trial is *one-time*: when a user's trial usage runs out, they're asked to subscribe (or buy usage) to keep going. It never refills, and a **lapsed subscriber gets no second trial**. The buy page advertises it: *"Try it free first: every new user gets ~N messages of one-time trial usage."* |
| **Per-user usage limit** | Free mode | Caps how much each user can chat per month, paid from your own subscription. **Unlimited** (the default) means no per-user cap. |

:::caution
On a **monetized** agent, leaving the trial off means **zero free usage**. Buyers have to purchase before their first message. Only free-mode agents are uncapped by default.
:::

## Your buy page

Every monetized agent gets a hosted storefront at **`https://<host>/buy/<agent-slug>`**. The **Your buy link** card has **Copy link** and **Preview**, plus a **Storefront look** picker with six themes: Light, Dark, **Midnight** (the default), Ultraviolet, Midas and Surogate.

Here's what buyers go through:

1. **The storefront.** Your agent's description, the trial note if you turned the trial on, and your offers as cards. Each card shows the price, a usage line (`~N messages every period`, `… of extra usage · one-time`, `Access included` or `Feature add-on · one-time`), your description, and an `Includes: A · B · C` line for custom packages.
2. **Sign in.** Buyers sign in with their Firebase account, using whichever providers you enabled. New buyers register through the same flow.
3. **Checkout.** **Subscribe** / **Buy** takes them to Stripe Checkout, which accepts card, Apple Pay, Google Pay or whatever else you've enabled, converted automatically to their local currency. A buyer with an active subscription who clicks Subscribe again is refused: *"You already have an active subscription. Use Manage subscription to change plans."*
4. **Use the agent.** Right after purchase, a hint points them to the messaging channels their package includes: *"Chat on Slack and Telegram: open the agent app and link your account under Settings, Connected Channels."*
5. **Manage subscription.** Takes them to Stripe's hosted Customer Portal, where they can cancel, change plan, update their card and download invoices.

Inside the agent's web app, buyers get a **Settings → Plan & Usage** tab. It shows:

- their plan and renewal date;
- **Included usage left this period** and **Extra usage** (top-ups, which never expire);
- **Browsing time left** and **Media generation left**, where those are metered;
- **"Your plan includes …"**, and your offers under **Plans** / **One-time packs**.

In the chat, a balance chip shows what's left (for example `~120 messages · 45 min browsing · $2.40 media left`). Surogate provides all of these screens, so you don't build any of them.

## How usage is spent

Every buyer message passes three checks before it touches your bill:

1. **Your project wallet is the hard ceiling.** In the end, every end-user turn draws on your own subscription's token wallet. When it's empty, end users see *"This assistant is temporarily unavailable. Its owner has run out of credit."* There's no buy link, because buying wouldn't help them. Top up under [Settings → Billing](/work/settings/billing/).
2. **The per-user allowance.** Each user's budget has two parts. The period grant comes from their subscription tier, your trial or your free-mode cap, and resets every 30 days (or on the buyer's own billing cycle while a subscription is active). The top-up bucket holds token packs, rolls over and never expires. **The period grant is spent first, then top-ups.**
3. **The package check.** Channel, tools, KBs, skills and model tier are all checked before any tokens are held.

The buyer's card is charged only at Checkout, never per message.

### Browsing time and media credits

As soon as *any* active offer sells **browsing time** or **media credits**, that resource becomes **metered for every buyer of the agent**, including buyers on offers that don't sell it. Leave those fields at zero on every offer and the resource stays unmetered.

**Browsing time** is real time.

- Minutes add up while the agent has a browser open for that buyer, rounded up to the minute, with a 1-minute minimum per browser.
- An idle open browser still costs, so closing it with `browser_close` is a good habit.
- A block of minutes is held before a browser opens and extended while it runs. When the balance can't cover the next block, the browser closes within about half a minute and only the time used is billed.
- Period minutes reset at each renewal and don't roll over. Pack minutes never expire.
- A buyer's browsing also draws on your own project's web-browsing wallet, so price above your own cost.

**Media credits** are dollars of provider spend: an image costs a few cents, a short video around fifty.

- Credits are held before generating and settled at the real price, so a failed generation costs nothing.
- Buyers without credits are asked to top up before the next generation.
- You can include or exclude images and videos per package (the Image / Video generation capabilities).

Your own sessions (Studio chat, API calls, scheduled runs) are **exempt** from buyer metering. Testing your agent never uses up a buyer's balance or shows you a paywall.

### What buyers see when they hit a limit

| Reason | Buyer-facing message |
|---|---|
| Allowance exhausted | *"You've reached your usage limit for this assistant."* + buy link |
| Subscription required | *"A subscription is required to keep chatting with this assistant."* + buy link |
| Channel not in package | *"Your current plan doesn't include this channel."* + buy link |
| Sign-in required | *"Please sign in to keep chatting with this assistant."* |
| Browsing time spent | The agent explains browsing is used up, links the buy page, and continues on non-browser tools |
| Media credits spent | The agent asks the user to top up or upgrade, with the buy link; nothing was generated or charged |
| **Your** wallet empty | *"This assistant is temporarily unavailable. Its owner has run out of credit."* (no buy link) |

On the web these appear in the message box. On Slack, Telegram and WhatsApp they appear as a notice in the conversation.

## Let buyers embed your agent on their own site

Buyers with a **funded purchase** (an active subscription or a positive pack balance) can create their own website-widget key from the buy page ("Embed on your website") and put the agent on their own site. Their visitors' chats draw on the **buyer's** purchased usage.

Two conditions apply:

- You must have the Website channel enabled.
- Your project must still be on Pro+ when a buyer creates their first key (refreshing an existing key keeps working).

Details are in [Website widget](/work/channels/website-widget/#buyer-minted-embed-keys).

## Subscription lifecycle

| Event | What happens |
|---|---|
| **Renewal succeeds** | The buyer's period balances (usage, browsing minutes, media credits) reset to the offer's amounts, and the subscription plane's package updates to the offer's current package. Top-up balances aren't touched. |
| **Renewal fails** | Stripe marks the subscription `past_due` and retries on a schedule (typically for up to 3 weeks). The buyer's package stops counting immediately, and the paywall tells them to update their card in the Customer Portal. Service resumes by itself once Stripe's charge goes through. |
| **Buyer cancels** | The subscription stays active until the end of the period. Then the period balances (usage, minutes, media) drop to zero and the subscription plane stops counting. Top-up balances and pack-plane features are kept. |
| **Buyer disputes a charge** | Stripe Smart Disputes automatically responds using the payment metadata. You can submit your own evidence instead before the deadline. |

## Fees

| Charge | Who pays |
|---|---|
| Surogate platform fee | You: **5% of each sale** (subscription renewals and pack purchases), taken automatically. A platform admin can set a different rate for a particular seller. |
| Stripe processing fees | You, at standard Stripe rates: typically 2.9% + $0.30 in the US, with discounts for SEPA and EU recurring payments. |
| Tax (VAT / GST / sales tax) | Buyers, where applicable. Stripe Tax (free, built in) tells you when you cross a registration threshold. You register and remit; Stripe gives you the data. |
| Currency conversion | The buyer pays ~1% when Stripe converts to their local currency at checkout. |
| Chargeback fees | You (~$15 per chargeback). Smart Disputes helps you lose fewer of them. |
| Buyer support | You. Buyers pay you, so their support questions come to you rather than to Surogate. |

## FAQ

<!-- faq -->

**How fast do I get paid?**
Stripe's default is daily payouts with a 2-day rolling reserve in most countries. You can change the schedule in your Stripe dashboard.

**What if my buyer asks for a refund?**
You handle refunds yourself in your Stripe dashboard. Stripe refunds the buyer, but Surogate doesn't take back what they bought automatically, so it's up to you whether to turn off that buyer's access.

**Where do I see how much I've earned?**
In your Stripe dashboard (Express). It shows every charge, payout, dispute and refund. Surogate doesn't add these up for you; your Stripe account is the record to trust.

**What if I downgrade off Pro after creating offers?**
Your storefront falls back to free mode: no offers are shown and the agent behaves as a free agent. Stripe keeps charging existing subscribers and they keep their access. You can still take offers down, and upgrading again brings your catalog back exactly as it was.

**Can I use a single Stripe account across multiple Surogate projects?**
No. Each project connects its own Stripe account. If you want payouts from several projects in one place, arrange it on the Stripe side (for example, by paying them all into one business bank account).

**Can I sell in currencies other than EUR?**
Yes. Each offer can use USD, EUR, GBP, RON, CHF, CAD or AUD. Either way, Stripe converts to the buyer's local currency at checkout, so the buyer pays in their currency and you're paid in yours.

**Can a buyer try the agent before paying?**
Yes. Turn on the **Free trial** card (Subscription and Both modes). Every new user gets a one-time trial of the size you pick, advertised on the buy page, and is asked to buy when it runs out. If you want something that stays free for good, a separate free demo agent is still an option.

**Can I let some buyers use the agent for free?**
There's no per-buyer override. What non-payers get is set by the **default package** and the trial or per-user limit. On a free-mode agent you can leave the limit at Unlimited.

**A buyer says a command or feature is "disabled for this agent."**
Check their package first. An excluded capability answers with the same wording as one disabled for the whole agent.

**A buyer paid but has no access.**
It's almost always the Connect webhook. If no Stripe webhook endpoint points at `/api/commerce/stripe/connect/webhook`, checkouts succeed but access is never granted. The server warns about this loudly at startup.

**I sold the Pro model but the buyer's answers didn't change.**
Older agents need one server restart after the platform upgrade (a one-off backfill sets up their tier model slots). Agents on a BYO model don't support tier swaps.

<!-- /faq -->

## Platform setup (one-time, by the Surogate operator)

This section is for the operator who runs the Surogate platform. It explains how to turn agent commerce on for the whole platform so individual builders can use it. **Skip it if you're a builder configuring your own agent:** your platform operator has already done this.

You'll work in two places: the Stripe Dashboard (a one-time Stripe Connect setup) and the Surogate server config. Allow about 20 minutes from start to finish.

<!-- steps -->

### A. Enable Stripe Connect

1. **Stripe Dashboard → Connect → Get started.**
2. **Business model:** pick **Platform** (the left option, *Merchants will collect payments directly*). The Marketplace option does **not** match how Surogate is built and will not work.
3. **Account type:** pick **Express**. Builders get a slim, Stripe-hosted dashboard that covers only their own funds, and you keep platform-level Dashboard access.
4. **Platform public details:** fill in your platform's name, logo and support URL. Builders see these during Express onboarding and in the emails Stripe sends about their payouts.

### B. Configure onboarding options

**Settings → Connect → Onboarding options:**

| Tab | Setting | Value |
|---|---|---|
| **Countries** | Tick every country you want to onboard builders in. | Be generous: adding countries later forces existing builders to verify again. |
| **Capabilities** | Payments + Transfers | **Both required.** Direct charges fail without either. |
| **OAuth** | OAuth toggle, redirect URIs | **Skip both.** OAuth is the old *connect existing Stripe account* flow, and Surogate uses Account Links instead. The *you must define a redirect URI* warning is misleading and safe to ignore. |
| **Tax** | Show tax during signup | **ON** (default). Free Stripe Tax for Connect, which tracks each builder's tax registration thresholds. Stripe's data shows no effect on sign-up rates. |
| **Regional → Singapore** | Connected-account declaration | *"None of my platform's connected accounts are used to facilitate financial services, rewards-based crowdfunding or receive donations."* |
| **Regional → Japan** | Installment Sales Act question | **No** unless Surogate has lost a Japanese consumer-protection lawsuit. |
| **Climate programs** | Optional Stripe Climate contribution | Off by default. Turn it on later if you like. |
| **Public details** | Collect public details | **ON** with all four fields (statement descriptor, support email, support phone, support address). Buyer receipts and invoices then show the builder's contact details instead of Surogate's. |

### C. Configure Connect-wide settings

**Settings → Connect:**

| Section | Setting | Value |
|---|---|---|
| **Connect → Settings → Branding** | Logo + brand colour | Shown on every Express onboarding screen and Customer Portal. |
| **Connect → Settings → Branding → Statement descriptor** | Platform-side descriptor | `SUROGATE` (≤22 chars). Appears on the platform half of split charges. |
| **Connect → Payment methods** | Allow connected accounts to customize their own | **ON**. Set the defaults to Card + Apple/Google Pay + SEPA + iDEAL + Bancontact. Builders can change them for their own account. |
| **Connect → Adaptive Pricing** | Enable for connected accounts | **ON**. Converts prices to the buyer's local currency at checkout, for a ~30% conversion lift on buyers from other countries. Let builders turn it on and off. |
| **Connect → Disputes** | Smart Disputes auto-respond | **ON**. A free safety net: Stripe responds automatically at the deadline, which wins ~25% more disputes than not responding. Let builders turn it on and off. |
| **Connect → Payouts → External accounts** | Require at least one bank account | **Yes**. Builders must give a payout destination during onboarding. |
| **Connect → Payouts → External accounts** | How to collect bank details | **Financial Connections + Allow saved bank accounts**. Instant Plaid-style verification, which cuts payout failures ~15×. |
| **Connect → Payouts → External accounts** | Allow debit cards | **No**. Bank accounts only is the usual choice for legitimate merchants. |
| **Connect → Payouts → Statement descriptor** | What builders see on their bank statement | `SUROGATE PAYOUT` or similar. |

### D. Configure the Customer Portal defaults

**Connect → Settings → Customer portal defaults.** Every new Express account starts with this Portal config. When buyers click *Manage subscription*, they land in this Portal, limited to the builder's connected account.

| Feature | Enable? |
|---|---|
| Update payment methods | Yes |
| Update billing address | Yes |
| View invoices | Yes |
| Cancel subscriptions | Yes |
| Switch plans | Optional |
| Pause subscriptions | No |

Builders can change these for their own account from their Express dashboard.

### E. Add the connected-account webhook endpoint

**Stripe Dashboard → Developers → Webhooks → + Add endpoint.**

- **Endpoint URL:** `https://<your-host>/api/commerce/stripe/connect/webhook`
- **Listen to:** **Connected accounts** (this is what separates this endpoint from the platform-billing one)
- **Events to subscribe to:**
  - `account.updated`
  - `checkout.session.completed`
  - `customer.subscription.created`
  - `customer.subscription.updated`
  - `customer.subscription.deleted`
  - `invoice.paid`
  - `invoice.payment_failed`

After you create the endpoint, Stripe shows its signing secret (`whsec_…`). You'll need it in the next step.

:::caution
Don't skip this endpoint: **without it, checkouts succeed but buyers never get what they paid for.** At startup, the server checks that the platform account has an enabled webhook endpoint for the Connect path and warns loudly if it doesn't. The server can't see a running `stripe listen` session, so expect the warning during local development.
:::

### F. Add the secrets and flags to your Surogate config

Add these to `~/.surogate/config.yaml` (or wherever your `ServerConfig` lives):

```yaml
# The same Stripe secret key the platform billing already uses.
stripe_secret_key: sk_live_xxx

# The signing secret from the webhook you just created in step E.
stripe_connect_webhook_secret: whsec_xxx

# Optional — platform fee percentages, defaults are 5.0 each.
# Per-seller overrides live on users.commerce_fee_percent.
stripe_connect_subscription_fee_percent: 5.0
stripe_connect_token_pack_fee_percent: 5.0

# Enforcement and metering switches (all default false — flip deliberately):
end_user_allowances_enabled: true      # per-user allowances, trials, per-user limits
website_commerce_enforcement: true     # the website widget gates and meters buyers
browser_minutes_commerce_enabled: true # per-buyer browsing-time metering
media_allowance_enabled: true          # owner-plane media wallet billing
media_credits_commerce_enabled: true   # per-buyer media metering; flip only after media_allowance_enabled

# Optional tuning
browser_minutes_reserve_chunk: 10      # minutes held per browser authorize/extension
media_credits_reserve_chunk: 100       # media cents held per video authorize

# If the platform's base LLM is a reasoning model, disable thinking for
# server-side completions (AI offer blurbs time out otherwise):
base_llm_extra_body:
  enable_thinking: false               # DashScope shape; vLLM wants chat_template_kwargs
```

Restart the server. The boot log line `Stripe Connect agent commerce enabled` confirms everything is connected. Look out for two more messages at startup:

- the Connect **webhook delivery warning** (step E);
- a one-off **LLM tier-slot backfill** that updates older agents so Pro-model packages you sell take effect (agents on BYO models are skipped).

<!-- /steps -->

### Smoke test

Once it's on, here's the quickest way to test the whole flow:

1. As an admin, move a test project to the **Pro** plan with `/api/billing/projects/{id}/plan`.
2. Open the project's agent → **Monetize** tab → click **Connect Stripe** and complete Express onboarding with Stripe's test-mode dummy data (SSN `000-00-0000`, routing `110000000`, account `000123456789`).
3. Set the pricing model to **Both** and create one subscription offer with a **custom package** (exclude one channel and one KB) and one pack.
4. Turn on the **Free trial**. As a signed-out visitor, check that the buy page shows the trial note and the `Includes:` line.
5. As a buyer, sign in through Firebase and complete a subscription checkout with the test card `4242 4242 4242 4242`.
6. Check that the buyer can chat, that the balance chip counts down, and that a message on the excluded channel is refused with the channel message.
7. Use up or shrink the trial for a second user and check that the buy prompt appears in the message box.
8. Click **Manage subscription** → land in the connected account's Customer Portal → cancel → confirm the subscription goes to `canceled` and top-up balances are preserved.

If all eight steps work, the platform is set up correctly.
