---
title: Slack channel
sidebar:
  label: Slack
---

Put your agent in Slack as a bot that people DM or @mention in a channel. A linked person's Slack and Web conversations are the same sessions.

<!-- summary -->
- Surogate connects to Slack over **webhooks** (Event Subscriptions). It doesn't use Socket Mode.
- You create a Slack app, paste three Request URLs into it, and give Surogate the app's Signing Secret and Bot Token.
- The bot replies to DMs and @mentions, reads attached files, and can post into channels on its own.
- **Personal assistant** mode links each Slack user to their own Surogate account. **Team member** mode shares one identity.

## What you need

- A Slack workspace where you can create and install an app.
- An agent in Surogate, with **Publish** → **Channels** open.
- Each Slack workspace needs its own Slack app (see [Multi-workspace](#multi-workspace)).

## Configuration in Surogate

Open the agent → **Publish** in the left nav → the **Channels** tab → find **Slack** under **Add a channel** → **Connect**. A step-by-step walkthrough opens.

<!-- steps -->

### Create a Slack app

Go to [api.slack.com/apps](https://api.slack.com/apps) → *Create New App* → *From scratch*.

### Add bot token scopes

In OAuth & Permissions → Bot Token Scopes, add `chat:write`, `app_mentions:read`, `im:read`, `im:write`, `channels:history`, `groups:history`, `files:read`, `users:read`. The wizard has a **Copy** button for the full list.

### Enable event subscriptions and paste your Request URLs

Enter your **App ID** in the wizard. It shows the exact URLs to paste back into Slack:

| Slack field | URL |
|---|---|
| Event Subscriptions Request URL | `https://channels.surogate.ai/slack/<APP_ID>` |
| Interactivity Request URL | `https://channels.surogate.ai/slack/<APP_ID>/interact` |
| Slash Command Request URL | `https://channels.surogate.ai/slack/<APP_ID>/commands` |

Also subscribe to these bot events: `message.im`, `app_mention`, `message.channels`.

Slack may fail to verify the Request URL at this point, because Surogate rejects requests until the Signing Secret is saved. If that happens, finish **Connect Slack** below, then click **Retry** in Slack.

### Install to your workspace

In OAuth & Permissions → *Install to Workspace*, install the app. Copy the **Bot User OAuth Token** (starts with `xoxb-`).

### Paste your credentials

Paste the **Signing Secret** (from Basic Information) and the **Bot Token** (`xoxb-…`). Click **Connect Slack**.

<!-- /steps -->

There is no save button. Connecting saves, and so does every option you change later.

## Options (the Slack "Manage" screen)

![The Slack Manage screen: mention, mode, bot, threading and free-response-channel options](../../../../assets/screenshots/work-channel-slack-options.png)

Once connected, Slack moves to the **Live** list. Click its row to manage it. Options save as soon as you change them.

| Option | What it does |
|---|---|
| **Require @mention** (default ON) | When on, the bot replies only when @mentioned. When off, it replies to every message in any channel it's in. |
| **Mode** | **Team member**: everyone in the channel talks to one shared agent identity. **Personal assistant**: each user links their own Surogate account, and anyone who hasn't linked yet is asked to. |
| **Allow Bots** | Whether other bots can talk to this agent: **None** (default), **Mentions only**, or **All**. |
| **Reply in thread** (default ON) | Keeps replies inside the message thread. |
| **Reply broadcast** (default OFF) | Also posts the threaded reply in the main channel. |
| **Free-response channels** | Comma-separated Slack **channel IDs** (not names, e.g. `C0123ABCD`) where the bot answers without being @mentioned. |

The Slack Manage screen also has a **Surogate Mate** section (Follow / Ambient). See [Proactive engagement](/work/channels/proactive/).

![The Surogate Mate section: follow-the-channel and ambient mode](../../../../assets/screenshots/work-channel-slack-mate.png)

## What users see

If the agent's **AI disclosure** is on (Configure → Governance), the disclosure text is posted as its own message at the start of every new conversation, before any agent output. It doesn't repeat in ongoing conversations, and control commands like `/stop` don't trigger it. See [Governance & AI disclosure](/work/workflow/governance/).

### DMs

The user types a message and the bot replies. Each DM is one Surogate session, and later messages in the same DM continue it.

### Channel @mentions

```
@acme-support what's the refund policy?
```

The bot replies inside the thread (if Reply in thread is on). Later messages in that thread continue the session, so people don't need to @mention it again.

### The slash command

Pasting the Slash Command Request URL doesn't create the command. Add it in the Slack app (Slash Commands → *Create New Command*), point it at that URL, and reinstall if Slack asks.

Any name works, but call it `/surogates`: that's the name the built-in usage hint shows your users when they send the command with nothing after it.

Whatever the user types after the command goes to the agent as a message. It works from any channel, but the message always lands in the sender's **DM session** with the agent, never in the channel's session. It is a quick private question that adds nothing to the channel's shared conversation.

### Channel history on the first message

The first time someone messages the bot in a channel, the session starts with a snapshot of the channel's recent history, so the agent can follow a conversation already underway.

- The snapshot covers at most the last **7 days** and **200 messages**.
- It leaves out joins, leaves, topic changes and other bots' posts.
- DMs never get a snapshot.
- It is taken once per session. The agent doesn't keep reading after that.

To have the agent keep building context from everything posted in the channel, turn on FOLLOW THE CHANNEL. See [Proactive engagement](/work/channels/proactive/).

### File attachments

People can attach files to their messages, and the bot reads them (Markdown, CSV, JSON, images, PDFs) like any other input. If the bot produces files in reply, such as an analysis CSV, it uploads them to Slack.

### Questions and buttons

When the agent asks a question (`ask_user_question`) with up to five short choices, such as a yes/no confirmation, the choices appear as buttons in the message. One tap answers it, and the message changes to show the answer.

Free-text questions, longer or more numerous choices, and several questions at once use the **Answer** button instead, which opens a form. Unlike on Web and Telegram, a typed reply doesn't count as an answer here: the bot points the user to the buttons or the form.

On monetized agents, Slack is a **sellable channel**: a buyer whose package excludes it gets a short notice with their buy link.

## How Slack identities are linked

The first time a Slack user messages the bot:

1. The platform looks up `(platform=slack, platform_user_id=U03ABCDEF)` in the channel-identity table.
2. If it finds one, the message goes to that user's existing Surogate sessions.
3. If not, what happens depends on the channel's **Mode**:
   - In **Team member** mode, an internal user is created automatically.
   - In **Personal assistant** mode, the bot DMs them an 8-character pairing code and a link to the agent app's `/link` page, where they sign in and enter the code. Codes last 10 minutes and work once (see [Users](/work/channels/users/#identity-across-channels)).

Once linked, a person sees the same agent, memory and sessions on Web and Slack. They also share one usage allowance, so switching channels never resets a limit.

## Programs on Slack

[Programs](/work/tools/programs/) can message a workspace member first. When a journey step is due, the agent sends it as a direct message from the app, at any time and with no template, then follows up on the reply. Team members can be alerted on Slack too, and a Slack channel can be the team's [shared alert place](/work/tools/programs-team/#shared-alert-place).

What it needs, beyond a connected channel:

- **Personal assistant mode** on this channel's Manage screen. In Team member mode every sender shares one identity, so there is no way to tell who replied. A step on a channel in that mode is refused at activation.
- **Each person linked to their workspace member**, from the agent's Users tab: **Link Slack member** opens the workspace directory. See [Linking a Slack member](/work/channels/users/#linking-a-slack-member). You can also add a person by their Slack member alone, without an email or phone number.
- **Permission to message them first**, recorded on that binding.

The bot doesn't need to be in any channel: a direct message reaches any member of the workspace the app is installed in. You don't need new scopes either: `chat:write`, `im:write` and `users:read` from the setup above cover posting, opening the direct message and listing members.

- **A member who has left the workspace** is caught at activation.
- **If Slack can't reach someone**, the send shows as *Failed* with Slack's reason, and the step moves to the person's next channel if they have one.
- **Slack sends no delivery receipts**, so any post Slack accepts counts as delivered.

## Posting on its own

The agent can also post into a Slack channel without being spoken to there, for example a scheduled report into `#growth` or an alert. It does this with the `post_to_channel` tool, from any of its sessions, including a [scheduled run](/work/tools/scheduled-work/). Ask for it in plain words, such as "every Monday at 9, post the weekly numbers to #growth".

- The post goes through the agent's connected Slack app. An agent with no Slack connection can't post.
- The bot must be in the channel. If it isn't, the agent is told to invite it with `/invite @<bot>` in that channel.
- The agent can also send one person a private message, by their full name as Slack shows it or their Slack ID.
- Posts can use Slack Block Kit layout and one image, and the tool returns the message's permalink.

## Multi-workspace

Each Slack workspace needs its own Slack app and credentials. To run the same agent in several workspaces, create one agent per workspace in Surogate (each pointing at that workspace's app), or use the API channel to route across workspaces.

## Reconnecting and disconnecting

- **Reconnect** reopens the walkthrough so you can paste a new Bot Token after reinstalling the app (for example, after adding scopes).
- **Disconnect** stops the bot from replying. Your Slack app and credentials stay in place, so you can reconnect anytime.

## When the Slack bot isn't responding

<!-- faq -->

### I added a scope and nothing changed

You added a scope but didn't reinstall the app to the workspace. Reinstall it, then paste the new Bot Token with **Reconnect**.

### Events never reach Surogate

Slack has to accept the Event Subscriptions Request URL (it shows a green "Verified"). Until it does, events never reach Surogate.

### The credentials look right but nothing works

The Signing Secret and Bot Token must come from the same Slack app.

### No Slack sessions appear

Check the agent's **Sessions** view. If you send Slack messages and no Slack-channel sessions appear, messages aren't reaching Surogate. Check the three causes above.

<!-- /faq -->

## What's next

To set up Telegram, see [Telegram channel](/work/channels/telegram/). To put a chat on your own website, see [Website widget](/work/channels/website-widget/). For end-user accounts, see [Users](/work/channels/users/).
