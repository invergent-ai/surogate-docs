---
title: WhatsApp
---

Put your agent on a WhatsApp business number through Meta's official **WhatsApp Business Cloud API**. Conversations are one-to-one, with no groups and no threads.

<!-- summary -->
- For 24 hours after a person's last message, the agent can write to them freely.
- Outside that window, Meta lets a business start a conversation only with a **template** Meta has approved. That's how [Programs](/work/tools/programs/) and team alerts reach people first (see [Templates](#templates-the-opener) below).
- You need a Meta app, a permanent system-user token, the App Secret and the WhatsApp Business Account ID.
- The agent can send native WhatsApp [forms](#forms) and files, but shows no progress updates while it works.

## What you need

A Meta app with a business phone number on it:

1. Create a Meta app with the **"Connect with customers through WhatsApp"** use case. Meta creates a **WhatsApp Business Account** (WABA) along with it.
2. In **Business Settings**, add a **System user** and generate a token with expiration **Never**, scoped to `whatsapp_business_messaging`, `whatsapp_business_management`, and `business_management`.

:::caution
Don't use the token from the API Setup page: it expires after 24 hours, and the channel then stops working without any warning.
:::

You'll also need the app's **App Secret** and the **WhatsApp Business Account ID**. The table in step 4 says where to find each. You never need the phone number's ID, because Surogate reads it from the business account.

## Configuration in Surogate

![The Connect WhatsApp walkthrough: the Meta app steps and the credential fields](../../../../assets/screenshots/work-channel-whatsapp-connect.png)

Open the agent → **Publish** in the left nav → the **Channels** tab → find **WhatsApp** ("Reply to people on WhatsApp") under **Add a channel** → **Connect**. The wizard has five steps.

<!-- steps -->

### Create the Meta app

Create it as described in [What you need](#what-you-need).

### Set the Meta app's webhook

The wizard shows a **Callback URL** and a **Verify token**, each with a **Copy** button. In Meta, open **WhatsApp › Configuration › Edit webhook**, paste both, and click **Verify and save**. Then click **Manage** on the webhook fields and subscribe to **`messages`**.

You do this once per Meta app, and the two values are the same for every agent. Meta refuses to connect a number until the app has this webhook (see [When WhatsApp stops working](#when-whatsapp-stops-working)).

:::note[Self-hosted Surogate]
Meta calls the callback URL from the internet. On a self-hosted deployment, the URL's host needs a public DNS record and must accept HTTPS from outside your network. If **Verify and save** fails, ask your administrator to check this first.
:::

### Generate the system-user token

Generate it as described in [What you need](#what-you-need).

### Paste your credentials

| Field | Where it comes from |
|---|---|
| **Access Token** | The system-user token (`EAA…`) |
| **App Secret** | 32 lowercase hex characters, from **App settings › Basic**. It must belong to the same Meta app as the token |
| **WhatsApp Business Account ID** | Shown on **WhatsApp › API Setup**, and in Business Settings under **Accounts › WhatsApp accounts** |

**Find phone numbers** is optional. It lists the numbers on the business account. If the account has more than one, pick the one the agent should answer on. If it has only one, connecting picks it for you.

### Connect

Connecting subscribes the business account to your Meta app and points it at this agent's own callback, which Meta checks on the spot. If Meta refuses, the channel stays off and the wizard shows Meta's reason.

<!-- /steps -->

While your Meta app is in development mode, Meta delivers messages only from numbers on its recipient list (five at most, under **API Setup › To**). That restriction is Meta's, separate from the agent's own access rules.

## Options (the WhatsApp "Manage" screen)

The **Webhook** card checks with Meta that your app is still subscribed to the business account, and **Re-check** asks again. If it says the app is not subscribed, Meta delivers nothing. Click **Reconnect** to fix it.

There is one option, and it saves as soon as you change it:

| Option | What it does |
|---|---|
| **Mode** | **Team member**: every sender talks to one shared agent identity. **Personal assistant**: each user links their own account, and anyone who hasn't linked yet gets a pairing code (the same [linking flow](/work/channels/users/#identity-across-channels) as Slack and Telegram). |

### Files and message limits

| What | Limit |
|---|---|
| Files from the person (photos, voice notes, documents) | Up to 10 files / 20 MB per message, as attachments |
| Images the agent sends | **5 MB** |
| Video and audio the agent sends | **16 MB** |
| Documents the agent sends | **100 MB** |
| One message | 4,096 characters |

- **Voice notes arrive as audio files**, because this channel has no speech-to-text.
- **Attachments arrive without captions**, so any sentence that goes with a file is sent as its own message right before it.
- **Long replies are split** at natural break points to fit the 4,096-character limit.

## Templates (the opener)

Meta only lets a business send the *first* message of a conversation, or any message outside the 24-hour service window, as a **message template** it has approved. A journey step, a team alert or your own message to someone uses one to reopen a closed conversation, so the **Manage** screen has a **Templates** button.

The list shows every template on the account, including ones created outside Surogate, with **Meta's real status**: `APPROVED`, `PENDING`, `REJECTED`, or whatever else Meta reports, passed through unchanged. A rejected template shows Meta's reason. Only an `APPROVED` template can be sent.

**New template** opens the form:

| Field | Notes |
|---|---|
| **Name** | Lowercase letters, digits and underscores, e.g. `daily_checkin`. Meta rejects anything else. |
| **Language** | A Meta language code, e.g. `en_US` or `ro`. A step names the template *and* the language. |
| **Category** | `UTILITY` for follow-up messages. |
| **Header (optional)** | Up to 60 characters. |
| **Body** | Fixed text, no variables, up to 1,024 characters. Example: *Time for a quick update. Reply to begin.* |
| **Footer (optional)** | Up to 60 characters. |
| **Quick-reply buttons (optional)** | Up to 10 buttons, 25 characters each. |
| **Form button** | Optional: a button that opens one of your published [forms](#forms), with its **Button text** and the screen it **Opens on**. |

**Submit for approval** sends it to Meta. If Meta finds problems, the form lists all of them.

:::tip[Keep the questions out of the template]
Meta reviews template text, so every wording change means another round of approval. Keep the opener short and stable. What the agent asks belongs in the step's [skill](/work/library/skills/), where you can edit it freely. Once the person replies, the agent carries on in its own words inside the 24-hour window that the reply opens.
:::

- **Meta's review** usually takes minutes to hours, sometimes longer. Come back to this screen to see whether it was approved.
- **A journey refuses to go live** while one of its WhatsApp steps has no approved template.
- **Pick which templates open a closed chat** for team alerts, your messages and welcomes under **Programs → Settings → Channels**.

## Forms

The **Forms** button on the **Manage** screen lists the account's native WhatsApp forms (Meta calls them Flows).

**New form** takes a **Name** and the **Flow JSON**. If **Publish if Meta finds no errors** is ticked and Meta finds none, the form is published straight away. Otherwise it is saved as a draft, with any problems Meta found listed. A draft has **Publish**; a published form has **Deprecate**.

On a published form, tick **Agent may send this form** and fill in:

- **When to send it**: the agent reads this to decide when to send the form, e.g. *Send when someone asks to change their appointment.*
- **Button text**: the button the person taps to open the form.

The agent then sends the form in conversation when it fits, and reads the answers when the person submits it. A template can also open a form directly, through its form button, and a journey step can pass values into it (**Data passed to the form**).

While an active Program's template opens a form, you can't deprecate that form or untick **Agent may send this form**. Studio names the Programs involved, so you can pause them or change their template first.

## What users see

If the agent's **AI disclosure** is on (Configure → Governance), the disclosure text arrives as the first message of every new conversation. See [Governance & AI disclosure](/work/workflow/governance/).

People message your business number and type.

- **Questions.** When the agent asks a question (`ask_user_question`), it shows up as plain text with bulleted choices. The user replies by typing, and a reply that matches a choice label (ignoring case) selects it.
- **Stopping.** `/stop` (or `/cancel`) interrupts the agent's current run.
- **No progress updates on this channel.** WhatsApp doesn't let a sent message be edited. On Slack the bot posts a "Thinking…" message and keeps updating it, but here the agent stays quiet while it works. It marks the user's message as read and shows the typing indicator, and that's the only sign of life until the answer arrives.

During a long turn it can look as if nothing is happening. That's expected and doesn't mean anything is broken.

On monetized agents, WhatsApp is a **sellable channel**: a buyer whose package excludes it gets a short notice with their buy link (see [Monetize](/work/monetize/)).

## Reconnecting and disconnecting

- **Reconnect** reopens the wizard so you can paste new credentials.
- **Disconnect** stops the agent from replying on WhatsApp. Your credentials stay in place, so you can reconnect anytime.

## When WhatsApp stops working

<!-- faq -->

### Connecting fails with `(#100) Before override the current callback uri, your app must be subscribed…`

The Meta app has no webhook of its own yet, or it isn't subscribed to `messages`. Do step 2 of the wizard, then connect again.

### Meta can't verify the callback URL

This happens in step 2 or when connecting. Meta either couldn't reach the URL or got a different verify token. Paste the token exactly as the wizard shows it. On a self-hosted deployment, check that the URL is reachable from the internet.

### Connected, but messages never arrive

The App Secret comes from a different Meta app than the access token, so Surogate can't verify Meta's signature and discards every message. **Reconnect** with the token and secret from the same app.

### It worked for a day, then went silent

You pasted the 24-hour token from API Setup instead of a permanent system-user token. Generate the system-user token and **Reconnect**.

### Replies fail after a quiet day

This is Meta's 24-hour customer-service window. A business can message a user only within 24 hours of that user's last message. The conversation resumes when the user writes again.

### A step's sends all show "Failed" with a `132001` or template error

The template named on the step no longer exists on this account, or isn't approved. Check its status under **Templates**, then pause the journey and **Review & activate** it again so the checklist re-checks it.

### The Templates button says WhatsApp is not configured

The connection has no **WhatsApp Business Account ID**. **Reconnect** and fill it in.

<!-- /faq -->

## What's next

To put a chat on your own website, see the [Website widget](/work/channels/website-widget/). To have the agent reach people first, see [Programs](/work/tools/programs/).
