---
title: Publish your agent
---

The **Publish** page is the outward-facing half of an agent. You reach it from the agent's left navigation, directly under **Configure** (`/work/agents/{id}/publish?tab=...`). [Configure](/work/workflow/configure-agent/) sets what the agent *is*; Publish covers its public face, the channels people can reach it on, and its audience.

| Tab | What you set here |
|---|---|
| **Landing page** | A public marketing page for the agent, composed from blocks |
| **Channels** | Web, WhatsApp, Slack, Telegram, Discord, Microsoft Teams, website-widget and voice connections |
| **Users** | End-users who can chat with this agent, and self-registration |
| **Insights** | How those end-users are using it |
| **Monetize** | Charge for access via Stripe Connect (Pro plan) |

The current tab is kept in the URL (`?tab=...`), so a refresh or a shared link lands on the same tab. System agents (like the platform copilot) have no Publish page.

![The Publish tab bar](../../../../assets/screenshots/work-publish-tabs.png)

On a phone the page works as a drill-down: an index lists the tabs, and tapping one opens it with a way back.

## Landing page

![The landing-page link, its publish switch and the look picker](../../../../assets/screenshots/work-landing-link.png)

A public page at `/landing/<agent-slug>`, built from an ordered list of blocks. It's the page you send people to, and its buttons lead to your pricing page or straight into a chat. See [Landing page](/work/workflow/landing-page/) for the full builder.

## Channels

![The Channels tab: the Live list with each connection and its activity, and Add a channel](../../../../assets/screenshots/work-publish-channels.png)

Put the agent where your people already work. The tab opens with a one-line summary (how many channels the agent answers on, and its conversations in the last 7 days) and two lists:

- **Live**: each connected channel with what it is connected to (the number, the Slack workspace, the bot, the site) and its activity, such as *12 chats · 6m ago*. Click a row to manage it.
- **Add a channel**: everything not connected yet, each with a **Connect** button.

Every manage screen except Voice has **Try it**, a link that opens a real chat with the agent on that channel. For WhatsApp and Telegram you also get a QR code to open the chat on your phone.

- **Web**: the always-on hosted chat page. Copy its endpoint URL once the agent is deployed. See [Web](/work/channels/web/).
- **Slack**: a guided **Connect Slack** wizard (bot scopes, event subscriptions, signing secret, bot token). The **Manage** view saves these options automatically: **Require @mention**, **Mode** (Team member / Personal assistant), **Allow Bots** (None / Mentions only / All), **Reply in thread**, **Reply broadcast**, **Free-response channels**, plus **Surogate Mate** follow-the-channel and ambient-mode toggles. See [Slack](/work/channels/slack/).
- **Telegram**: a **Connect Telegram** wizard (BotFather token). **Manage** options: **Require @mention**, **Mode**, **Reply Threading** (First chunk only / All chunks / Off), **Message Reactions**, and **Per-User Group Chats**. See [Telegram](/work/channels/telegram/).
- **WhatsApp**: a **Connect WhatsApp** wizard. Set the Meta app's webhook using the callback URL and verify token the wizard shows, then paste the Meta Cloud API credentials (Access Token, App Secret, WABA ID). **Manage**: a webhook check and the **Mode** option. See [WhatsApp](/work/channels/whatsapp/).
- **Discord**: a **Connect Discord** walkthrough (one bot token), then an **Add to a server** install link. **Manage**: **Require @mention**, **Free-response channels**, **Read every message**. See [Discord](/work/channels/discord/).
- **Microsoft Teams**: a **Connect Microsoft Teams** walkthrough (Azure Bot App ID, tenant ID, client secret, and the messaging endpoint to paste), then **Download app package** to get the package you upload in Teams. See [Microsoft Teams](/work/channels/teams/).
- **Voice**: a **Phone number** from the numbers Surogate provides, then **Save and connect**. **Manage**: language and voice, the greeting and fixed lines, background sound, call limits, pronunciations, **Remember callers**, and **Recent calls**. It has no **Try it** link; to test it, call the number. See [Voice](/work/channels/voice/).
- **Website**: an embeddable chat bubble. Set **Allowed origins**, copy the **Embed code**, cap **Messages per chat**, and reveal the **Publishable key** under Advanced. See [Website widget](/work/channels/website-widget/).

## Users

![The Users tab: the self-registration switch and the agent's end-user list](../../../../assets/screenshots/work-publish-users.png)

Manage the people who can chat with this agent. They're separate from your Surogate team. A **Let anyone sign up** toggle controls self-registration (available only when the project has Firebase auth configured and is on a paid plan).

A searchable list shows each person by name, or by phone or email when there is no name. Search matches name or phone, and channel pills filter the list by where people have talked to the agent.

Each row's menu has **Open person**, **Their conversations**, **Edit**, **Link Slack member** (when Slack is connected), **Link Telegram** (when a Telegram bot is connected), **Disable** / **Enable** and **Delete**. **Add user** opens a form with **Email**, **Phone** (their WhatsApp number), an optional **Slack member**, **Display name** and an optional **Password**. Give an email, a phone number, or both (a phone-only user needs a **Display name**).

Viewers can browse the list and still use **Open person** and **Their conversations**, but **Add user**, the sign-up switch, **Edit**, the link actions, **Disable** / **Enable** and **Delete** are off for them. For every field, the filters, and the permission to message first, see [Per-agent users](/work/channels/users/) and [Self-registration](/work/channels/self-registration/).

## Insights

![The Insights tab: user, message and token totals, and the overview report](../../../../assets/screenshots/work-publish-insights.png)

See how end-users use the agent: one row per provisioned end-user, with totals for users, messages and tokens across the top. Rows with conversations expand into **Stats** (an activity chart, message and token cards) and **Report** (an LLM-written activity report) panels.

An **Overview** card holds the two report prompts, one for the overview across users and one for per-user reports, and you tune each separately. It generates an overview across the users you select, and each user row can carry its own guidance override. You generate a report by hand once, and after that it stays up to date automatically as users keep talking.

This tab is where the old per-agent **Users** page lived (`/work/agents/{id}/users`); that URL now redirects here, `?userId=` deep links included.

## Monetize

Charge people for access to this agent. This needs the **Pro** plan (lower tiers see an **Upgrade to Pro** gate).

Connect billing through **Stripe Connect** (status pill: Not connected / Onboarding / Active / Restricted / Disconnected), then pick a **Pricing model**: **Free**, **Subscription**, **One-time packs**, or **Both**. Offers carry a **Name**, **Price** and **Currency** (defaults to EUR), **Usage included** (authored in messages), an **Interval** for plans, optional **Browsing time** and **Media credits**, an AI-draftable **Description**, and a **What's included** package (capabilities, channels, KBs, tools, skills, model tier). Most fields edit in place, but changing the price, currency or interval replaces the offer with a new Stripe Price. **Free trial** and **Per-user usage limit** cards control what non-payers get. See the [Monetize](/work/monetize/) guide.

Monetize is hidden entirely on an enterprise deployment, because an enterprise deployment sells nothing.
