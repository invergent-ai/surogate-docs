---
title: Discord channel
sidebar:
  label: Discord
---

Put your agent in your Discord server and in people's direct messages. It runs as a bot you create yourself, so it shows up with your agent's name and picture.

## What you need

1. Open the [Discord Developer Portal](https://discord.com/developers/applications) → **New Application**, and give it your agent's name.
2. Open **Bot** → **Reset Token**, and copy the token.
3. Optional: under **Bot**, switch on **Message Content Intent** if the agent should read every message in some channels (see [Free-response channels](#options-the-discord-manage-screen)). Without it the bot still reads direct messages and every message that mentions it.

## Configuration in Surogate

Open the agent → **Publish** → the **Channels** tab → **Discord** under **Add a channel**. A short walkthrough ends in a single **Bot Token** field. Paste the token and click **Connect Discord**. Surogate checks the token with Discord and shows the bot's name. If Discord refuses the token, you see why.

![The Connect Discord screen: the three steps, the Bot Token field, and the Connect Discord and Cancel buttons.](../../../../assets/screenshots/work-channel-discord-connect.png)

Next, add the bot to your server. The Discord screen shows an **Install link** and an **Add to a server** button. Open either one, pick a server you manage and authorize the bot. It asks only for the permissions it uses: view channels, send messages and messages in threads, read message history, attach files, embed links and add reactions.

That's all you paste. There is no webhook URL to set up, because Surogate keeps a live connection open to Discord for your bot.

## Options (the Discord "Manage" screen)

Options save as soon as you change them.

| Option | What it does |
|---|---|
| **Require @mention** (default ON) | In servers, the agent answers only when it is @mentioned or someone replies to it. Direct messages always get an answer. |
| **Free-response channels** | Channel IDs (right-click a channel → **Copy Channel ID**, with Developer Mode on) where it answers every message without a mention. |
| **Read every message** | Asks Discord for the Message Content intent. Needed only for free-response channels. Switch the intent on in the Developer Portal first, or Discord refuses the connection. |

On Discord, everyone talks to the agent as a shared team member. Each person still gets their own conversation and appears under **Users**.

Images and files people send reach the agent as attachments. Long answers are split at Discord's 2,000-character limit. In servers, the agent replies directly to the message that asked.

## Try it

Click **Try it** on the Discord screen to open your bot's profile and message it directly. In a server, mention it: `@YourBot what's on today?`

## Reaching people first

For [Programs](/work/tools/programs/) steps and team alerts, the agent can message first, in a direct message, anyone who has already talked to the bot. A **Slack, Teams or Discord channel** can also serve as a team's shared place for alerts.

## Reconnecting and disconnecting

- **Reconnect** reopens the walkthrough so you can paste a new token (after **Reset Token** in the portal, the old one stops working).
- **Disconnect** takes the bot offline. The token stays saved, so you can reconnect anytime.

## When the bot stays offline

- **The token was reset** in the Developer Portal. Paste the new one with **Reconnect**.
- **Read every message is on, but the intent is off** in the portal. Change one of the two so they match.
- The bot is in **100 or more servers**. Discord has to verify your app before it grants the Message Content intent to a bot that size. That review happens on Discord's side, and no Surogate setting changes it.
