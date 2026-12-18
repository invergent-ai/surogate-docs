---
title: Web channel
sidebar:
  label: Web
---

The Web channel is **always on** for every deployed agent. Once the agent is `running`, anyone with the URL `https://<slug>.cloud.surogate.ai` can sign in and chat.

<!-- summary -->
- Visitors chat anonymously by default, or you allow only the users you authorise.
- Signed-in users get their own **Settings** page, with password controls that depend on how they sign in.
- You can let people sign in with your organisation's directory account, for the groups you choose.
- The same endpoint speaks the OpenAI chat API, with per-agent keys.
- On monetized agents, the web app is the one channel a buyer's package can never exclude: every purchase includes it.

## What you need

- A deployed agent in the `running` state. There is nothing to connect.
- To limit who can chat: the users you authorise on the **Users** tab, or [self-registration](/work/channels/self-registration/).

## What users see

People get a clean, branded chat with:

- The agent's name and avatar
- A composer at the bottom
- A session history sidebar (their own sessions only), where they can [save conversations](#saved-conversations)
- File upload and download
- A live browser pane (when the agent's **Live browser support** capability is on)
- An inbox icon for items needing the user's attention

This customer-facing Web UI is a separate React app from `ops.surogate.ai`. Each user sees only what they're allowed to see: their own sessions and files.

![The Web channel is always live and carries the hosted chat URL](../../../../assets/screenshots/work-publish-channels.png)

If the agent's **AI disclosure** is on (Configure → Governance), a disclosure banner appears before the user can chat. **Accept** records a `disclosure.confirmed` event, and **Decline** blocks the chat. See [Governance & AI disclosure](/work/workflow/governance/).

### Answering the agent's questions

When the agent asks something with `ask_user_question`, a tabbed question widget appears. Users can also **type their reply in the composer**, and it counts as the answer:

- An exact match on a choice label picks that choice. Anything else is recorded as "Other".
- A message with images or attachments stays an ordinary message.
- The shortcut expires along with the question (30 minutes; see [When nobody answers](/work/tools/inbox/#when-nobody-answers)).

### The inbox spans a user's agents

A user's inbox belongs to **the user**, not to the agent whose app they happen to be in. Someone with accounts on several of your agents sees every agent's items in one list.

An item that belongs to a *different* agent opens that agent's app in a new browser tab, at that session. Items for the current agent open in place.

### Saved conversations

Each conversation in the session history has a bookmark. Click it (**Save conversation**) to keep that conversation, and click the filled bookmark (**Remove from saved**) to let it go. The **Saved** toggle above the list narrows it to the saved conversations; click it again to see them all. When none is saved, the list says **No saved conversations**.

![The session history in the agent's web app: three conversations, the first with a filled bookmark because it is saved, and the Saved toggle above the list.](../../../../assets/screenshots/work-web-saved-conversation.png)

![The same list after the Saved toggle is clicked: only the saved conversation is listed.](../../../../assets/screenshots/work-web-saved-filter.png)

Saving is not activity: the conversation keeps its place in the list. A conversation's sub-agent sessions have no bookmark. If Surogate can't save the change, the sidebar says **Failed to update saved conversation** and the bookmark goes back. A conversation that someone saved is also the one an agent's [data retention](/work/workflow/governance/#data-retention) can keep: with **Keep conversations people saved** on, retention leaves it alone. Agents that allow only one conversation per person have no list, and so no bookmark.

### Single-session agents

When the agent's **Multi session** capability is off, each user gets one conversation and always comes back to it. There is no "New chat" and no session list.

The sidebar has a **Chat** button that reopens their conversation from anywhere in the app. Their other sessions stay hidden until you turn the capability back on.

### Messages from Programs

Web chat can't interrupt anyone. When a [Programs](/work/tools/programs/) journey step is due for a signed-in person you reach only here, it waits in their conversation and shows up as the agent's message on their next visit. A single-session agent opens that conversation, and a multi-session one lists it. Their reply answers the step, as on any other channel.

When the agent's **Browser notifications** switch is on (Programs → Settings → Channels → Web chat), the chat offers to **Notify me** when the agent writes, even with the page closed.

- The offer appears after the person's first message, never on a first visit.
- **Not now** hides it for 30 days.
- People turn notifications on or off for that browser under **Settings → Profile → Notifications**.
- Clicking a notification opens that conversation.
- While the tab is in the background, a new message from the agent makes the tab title flash until they look.

## Who can sign in

<!-- cards -->
- **Anonymous (default).** Visitors use the agent without an account. Each browser session gets a UUID stored locally, and later visits resume the same Surogate session.
- **Authorised users only.** Open the agent → **Publish** in the left nav → the **Users** tab → **Add user** for each authorised email, or turn on [self-registration](/work/channels/self-registration/).

Authorised users sign in with the credentials you set (email and password, Google SSO, or GitHub SSO). Their turns count against the user's [per-user allowance](/work/monetize/#how-usage-is-spent). When they hit a limit, the composer shows a clear message, with a buy link on monetized agents.

### Sign in with the organisation account

If your administrator has connected the agents' web app to your organisation's directory, you can let people sign in to this agent with their organisation account instead of an email and password. Open the agent → **Publish** → **Users**, and find the **Organisation sign-in** card. Editors and above can change it, and viewers can read it.

- **Let people sign in with their organisation account** turns it on for this agent. The agent's login page then shows a **Sign in with ...** button above the email and password form.
- **Allowed groups** limits it to people in those directory groups. Empty means everyone in your organisation's directory. Someone outside the groups is refused with **Your account is not allowed to use this agent. Ask your administrator.**
- **Require two-step verification** asks for a second step, such as an authenticator code, when they sign in.

![The Organisation sign-in card on the Users tab: the switch on, the allowed group staff, the two-step verification switch off, and Save organisation sign-in](../../../../assets/screenshots/work-publish-users-organisation-sign-in.png)

The card only works once your administrator has connected the agents' web app to the directory. Until then the switch changes nothing.

![The agent's web app login: the Sign in with Organisation account button above the email and password form](../../../../assets/screenshots/work-web-app-organisation-sign-in.png)

Each sign-in is for the agent it was made at: someone allowed on one agent can't use the same sign-in on another agent of the project. If the person leaves the group, or your organisation turns their account off, their sign-in ends within about half an hour, when the web app next renews it. They can also sign out, which ends their session at your organisation's sign-in too. When someone signs in to the Desktop app from the web app's sign-in page this way, the Desktop's sign-in is for the same agent and ends with theirs. People who sign in this way have no password in the web app, so their Settings page has no password controls.

## The user's Settings page

Signed-in users get their own **Settings** page with up to five tabs. Three of them appear only when the matching capability is on:

| Tab | Shown when | What's there |
|---|---|---|
| **Profile** | Always | Display name (editable), email (read-only: *"Your sign-in email cannot be changed here."*), member-since, and password controls (below) |
| **Connected Channels** | The agent has at least one active messaging channel (Slack / Telegram / WhatsApp) | Linked channel identities, per-row unlink, **Link a channel** |
| **Plan & Usage** | Always | Their plan (a Free plan, or a running trial with its end date) and renewal date, **Start free** when the agent has a Free plan, usage / browsing / media balances, "Your plan includes …", and your offers. See [Monetize](/work/monetize/#your-buy-page) |
| **Coding Agents** | The `/code` command is enabled | Their coding-agent plans |
| **Browser Profiles** | Live browser support is on | Their saved browser logins |

### Password controls, by account type

The password options a user sees depend on how they sign in. The server records this, so it stays correct even after an SSO session expires.

| Account type | Password controls |
|---|---|
| **Accounts you created on the Users tab** (local accounts) | An in-app change-password form (current, new and confirm, with an 8-character minimum) |
| **Self-registered with email/password** (Firebase) | A **Send reset email** button. The confirmation message is deliberately neutral, so it never reveals whether an address is registered |
| **Signed in with Google or GitHub** | None, because their provider holds the credential. If one of them asks how to change their password, point them to Google or GitHub |
| **Signed in with the organisation account** | None: the directory holds the credential, so they change it there |

### Linking a messaging channel (`/link`)

When a channel runs in **Personal assistant** mode, users pair their Slack, Telegram or WhatsApp identity with their web account.

<!-- steps -->

### Get a code

The user messages the agent on the messaging channel. The bot replies privately with an **8-character code** (like `A3F7-K9M2`) and a link to `<agent-url>/link`.

### Enter the code

On the `/link` page they enter the code (**Verify code** shows which platform it's from), then click **Link account**. A link that includes `?code=` fills in and verifies the code automatically.

### Confirm the link

The identity appears under **Connected Channels**. If they unlink it, they are warned that they'll need a new pairing code to link it again.

<!-- /steps -->

Codes last **10 minutes**, work once, and a user gets at most one new code every 10 minutes. See [Users](/work/channels/users/#identity-across-channels) for the operator-side picture.

## The endpoint

`https://<agent-slug>.cloud.surogate.ai`

You set the slug when you deploy the agent. Your team and customers will see it in the URL, so pick something readable. After deployment, the only way to change the slug is the **Rename** button on the agent's Configure page.

## API access

The same endpoint also speaks the OpenAI chat API, so your own software can call the agent from any OpenAI-compatible client or SDK. Every request runs the whole agent, with its skills, tools and memory. Streaming, reasoning and images work, as well as plain text.

Open the agent → **Publish** → **Channels** → the **Web chat & API** row under **Live**. The page shows **Chat page** (the link to share) and, under it, **API access**.

### Connection

**Connection** shows three values, each with a **Copy** button:

| Value | What it is |
|---|---|
| **Base URL** | `https://<agent-slug>.cloud.surogate.ai/v1/api` |
| **Model** | The agent's name |
| **Python** | A ready snippet that uses the `openai` package with that base URL and model, sends "Hello" and prints the reply. Replace `YOUR_KEY` with a key from below |

Requests get an answer only while the agent is running. A stopped agent refuses them (HTTP 503) until you start it again.

### Keys

Each key belongs to one agent and works only on that agent.

1. Type a name in **Name this key (e.g. production)**. A name is required, up to 128 characters.
2. Click **Create key**.
3. **Copy your key now** shows the key once. Copy it, then click **I've saved it**.

Surogate stores only a hash, so it can't show the key again. If you lose it, revoke the key and make a new one.

Each key in the list shows its name, the start of the key, when it was created and when it was last used (**never** until it is first used). **Revoke** stops a key at once, on every copy of the agent that is serving it. With no keys, the list says "No keys yet. Create one to start calling this agent."

:::caution
A key spends from your own plan, so treat it like staff access. Anyone holding it can spend on your behalf.
:::

Anyone on the project can see the key list. Creating and revoking keys needs the **editor** role or higher ([what each role can do](/work/settings/members/#what-each-role-can-do)).

### Conversations

The agent remembers a conversation across requests. Send the whole message history as usual and it carries on from there. If you edit or regenerate a message, it starts a clean branch.

If one key serves several of your own end users, send a different `user` on each request, or set the `X-Surogate-Conversation` header, so their conversations stay apart.

### Programs API

Below the keys is **Programs API**, where each key gets its scopes for journeys and where the webhook is set. See [Programs API and webhooks](/work/tools/programs-api/).

## Customising the look

For now, you can brand:

| What | Where it shows or comes from |
|---|---|
| The agent's **name** | Shown at the top of the chat |
| The agent's **avatar** | Uploaded in Settings → Profile or via a preset picker |
| The **favicon** | Tied to the agent slug |

Full white-label (custom domain, your logo, your colours) is on the roadmap. If you need it sooner, embed the **Website widget** on your own domain instead. See [Website widget](/work/channels/website-widget/).

## When something doesn't work

<!-- faq -->

### API requests return HTTP 503

The agent is stopped. Requests get an answer only while the agent is running. Start it again.

### You lost an API key

Surogate can't show it again. Revoke the key and make a new one.

### Two of your users share one conversation through the API

Send a different `user` on each request, or set the `X-Surogate-Conversation` header.

### A user can't find a password option

People who sign in with Google or GitHub see no password controls. Point them to Google or GitHub.

<!-- /faq -->

## What's next

To publish to Slack too, see [Slack channel](/work/channels/slack/). For Telegram, see [Telegram channel](/work/channels/telegram/), and for WhatsApp, [WhatsApp channel](/work/channels/whatsapp/). For a customer site, use the [Website widget](/work/channels/website-widget/).
