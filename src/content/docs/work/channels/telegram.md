---
title: Telegram channel
sidebar:
  label: Telegram
---

Telegram is the quickest channel to set up: you need one bot token and you're live.

## What you need

1. Open Telegram and start a chat with `@BotFather`.
2. Send `/newbot`, then give the bot a name and a username.
3. BotFather replies with a token like `123456:ABC-DEF...`. Keep it handy.

## Configuration in Surogate

![The Connect Telegram walkthrough: create a bot with BotFather, then paste its token](../../../../assets/screenshots/work-channel-telegram-connect.png)

Open the agent → **Publish** in the left nav → the **Channels** tab → find **Telegram** under **Add a channel** → **Connect**. A short walkthrough (BotFather → `/newbot` → copy token) ends in a single **Bot Token** field. Paste the token and click **Connect Telegram**. Once it connects, you see the bot's `@username`.

There is no save button. Connecting saves, and so does every option you change later.

## Options (the Telegram "Manage" screen)

Once connected, Telegram moves to the **Live** list. Click its row to manage it. Options save as soon as you change them:

| Option | What it does |
|---|---|
| **Require @mention** (default OFF) | When on, the bot replies in groups only when @mentioned. When off, it replies to every message in any group it's in. |
| **Mode** | **Team member**: everyone talks to one shared agent identity. **Personal assistant**: each user links their own Surogate account, and anyone who hasn't linked yet is asked to. |
| **Reply Threading** | **First chunk only**, **All chunks**, or **Off**. Controls whether replies are threaded to the user's message. |
| **Message Reactions** | Shows that the agent is working by reacting to the message with an emoji. |
| **Per-User Group Chats** | Gives each person in a group their own chat with the agent. |

Photos, documents, audio and video reach the agent automatically as attachments (up to 10 files / 20 MB per message), and a caption becomes the message's text. The agent reads documents under 2 MB as text: PDF, Word, Excel, PowerPoint, and text formats like CSV or Markdown. Voice notes arrive as audio files, because this channel has no speech-to-text. Long replies are split at natural break points to fit Telegram's 4,096-character message limit.

## What users see

If the agent's **AI disclosure** is on (Configure → Governance), the disclosure text arrives as the first message of every new conversation. See [Governance & AI disclosure](/work/workflow/governance/).

People find your bot in Telegram by its `@username`, open a direct message and start typing. In a group, the bot replies:

- when @mentioned, if Require @mention is on
- to every message, if you leave Require @mention off

## Identity linking

This works the same way as on Slack: a `(platform=telegram, platform_user_id=12345)` row in the channel-identity table links a Telegram user to a Surogate user. In **Personal assistant** mode, unknown senders get an 8-character pairing code and a link to the agent app's `/link` page (see [Users](/work/channels/users/#identity-across-channels)); once linked, the person's usage allowance is shared across all their channels.

When the agent asks a question (`ask_user_question`), the user can answer with the widget **or just type a reply**. Text that matches a choice label selects that choice, and anything else is recorded as "Other". Questions expire after 30 minutes (see [When nobody answers](/work/tools/inbox/#when-nobody-answers)). On monetized agents, Telegram is a **sellable channel**: a buyer whose package excludes it gets a short notice with their buy link.

## Reaching people first

A Telegram bot can only write to someone who has started it, and it never sees phone numbers. So for [Programs](/work/tools/programs/), the person has to come to the bot first. **Link Telegram** (on the person's panel, on the agent's Users tab, or when adding a team member) creates a single-use start link that works for 48 hours. Whoever opens it and presses **Start** is asked *Are you {name}?* and is linked only if they answer **Yes**. Either way, the person (on their other channel) and the team are told the result. Pressing Start also records their consent to be messaged on Telegram.

From then on, journey steps and team alerts can reach them on Telegram, with no message template needed. A team member added on Telegram shows as *Pending: waiting for them to press Start* until they do.

## When the Telegram bot stops responding

The usual cause is that **another instance is consuming Telegram updates**. Telegram delivers each update only once, so if a dev environment is running with the same bot token, only one of the two gets each message. Stop the other one.

## Reconnecting and disconnecting

- **Reconnect** reopens the walkthrough so you can paste a new bot token.
- **Disconnect** stops the bot from replying on Telegram. Your bot token stays saved, so you can reconnect anytime.

## What's next

To put a chat on your own website, see the [Website widget](/work/channels/website-widget/).
