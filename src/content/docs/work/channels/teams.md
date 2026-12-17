---
title: Microsoft Teams channel
sidebar:
  label: Microsoft Teams
---

Bring your agent into your organisation's Teams, for one-to-one chats, group chats and channels. It runs as an Azure Bot in your own Microsoft tenant, so your Teams admins decide who can use it.

## What you need

- An Azure subscription where you can create an **Azure Bot**.
- Permission to upload a custom app to Teams, or a Teams admin who can publish it for you.

## Configuration in Surogate

Open the agent → **Publish** → the **Channels** tab → **Microsoft Teams** under **Add a channel**, and follow the four steps.

![The Connect Microsoft Teams screen: the four steps, the Microsoft App ID, App Tenant ID and Client secret fields, and the Connect Microsoft Teams and Cancel buttons.](../../../../assets/screenshots/work-channel-teams-connect.png)

<!-- steps -->

### Create an Azure Bot

In the Azure portal, create the bot with **Type of App: Single Tenant** and **Create new Microsoft App ID**.

### Copy the IDs

From the bot's **Configuration** page, copy the **Microsoft App ID** and the **App Tenant ID** into Surogate.

### Create a client secret

Under **Manage Password**, create a **New client secret** and paste its **Value** (not the Secret ID).

### Set the messaging endpoint

Surogate shows a **Messaging endpoint** once the App ID is complete. Copy it into the same Configuration page in Azure and save. Then open the bot's **Channels** and add **Microsoft Teams**.

### Connect

Click **Connect Microsoft Teams**. Surogate uses these credentials to ask Microsoft for a token, the same check it makes before every reply.

<!-- /steps -->

## Add it to Teams

People reach the bot through a Teams app.

1. On the Teams screen, click **Download app package**. You get a ready-made zip with the bot, your agent's name and the Surogate icons.
2. In Teams, open **Apps → Manage your apps → Upload an app**.

If your organisation has custom uploads turned off, a Teams admin can publish the package to everyone from the **Teams admin center**.

## Try it

Once the app is installed for you, **Try it** opens a chat with the bot. In a channel or group chat, @mention it.

## How it answers

Colleagues talk to the agent as a shared team member. Each person still gets their own conversation and appears under **Users**.

| Where | What reaches the bot |
|---|---|
| One-to-one chat | Every message |
| Channel or group chat | Only messages that @mention it |

| Content | On Teams |
|---|---|
| Markdown (lists, tables, code) | Yes |
| Images the agent produces | Shown inline, up to 1 MB each. A larger image isn't sent |
| Other files the agent produces | Not yet |
| Files people attach in Teams | Not expected to reach the agent: the app package Surogate builds doesn't turn on file uploads for the bot |
| Long answers | Split into several messages |

## Reaching people first

For [Programs](/work/tools/programs/) steps and team alerts, the agent can message first anyone who has installed the app or written to the bot. Teams gives a bot no way to find a person on its own, so Surogate remembers where each conversation lives for 90 days after the last time anyone there wrote to or installed the bot. After that, the person has to write to the bot once more before it can reach them first. A Teams channel can also serve as a team's shared place for alerts.

## Reconnecting and disconnecting

- **Reconnect** reopens the walkthrough, for example when the client secret expires (Azure secrets expire after the period you chose).
- **Disconnect** stops the agent from replying in Teams. The credentials stay saved, so you can reconnect anytime.

## When Teams isn't working

<!-- faq -->

### Connecting fails

A wrong ID or an expired secret fails right away, and you see Microsoft's reason. Check that you pasted the secret's **Value**, not the Secret ID.

### The bot stopped replying after a while

Surogate asks Microsoft for a token with these credentials before every reply, so an expired client secret stops every reply. Create a new secret in Azure and **Reconnect**.

### The bot ignores messages in a channel

Teams passes channel and group messages to a bot only when it is mentioned. @mention it.

### You can't upload the app

Your organisation has custom uploads turned off. Ask a Teams admin to publish the package from the **Teams admin center**.

<!-- /faq -->
