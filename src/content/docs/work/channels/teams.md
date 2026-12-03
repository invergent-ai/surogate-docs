---
title: Microsoft Teams channel
sidebar:
  label: Microsoft Teams
---

Bring your agent into your organisation's Teams, where people can talk to it in one-to-one chats, group chats and channels. It runs as an Azure Bot in your own Microsoft tenant, so your Teams admins decide who can use it.

## What you need

- An Azure subscription where you can create an **Azure Bot**.
- Permission to upload a custom app to Teams, or a Teams admin who can publish it for you.

## Configuration in Surogate

Open the agent → **Publish** → the **Channels** tab → **Microsoft Teams** under **Add a channel**, and follow the four steps:

1. **Create an Azure Bot** in the Azure portal, with **Type of App: Single Tenant** and **Create new Microsoft App ID**.
2. From the bot's **Configuration** page, copy the **Microsoft App ID** and the **App Tenant ID** into Surogate.
3. Under **Manage Password**, create a **New client secret** and paste its **Value** (not the Secret ID).
4. Surogate shows a **Messaging endpoint** once the App ID is complete. Copy it into the same Configuration page in Azure, save, then open the bot's **Channels** and add **Microsoft Teams**.

Click **Connect Microsoft Teams**. Surogate uses these credentials to ask Microsoft for a token, the same check it makes before every reply. A wrong ID or an expired secret fails right away, and you see Microsoft's reason.

## Add it to Teams

People reach the bot through a Teams app. On the Teams screen, click **Download app package** to get a ready-made zip with the bot, your agent's name and the Surogate icons. Then, in Teams, open **Apps → Manage your apps → Upload an app**. If your organisation has custom uploads turned off, a Teams admin can publish the package to everyone from the **Teams admin center**.

## Try it

Once the app is installed for you, **Try it** opens a chat with the bot. In a channel or group chat, @mention it. Teams passes channel and group messages to a bot only when it is mentioned, while one-to-one chats always reach it.

## How it answers

Colleagues talk to the agent as a shared team member. Each person still gets their own conversation and appears under **Users**. Answers can use Markdown (lists, tables, code). Images the agent produces appear inline, but it can't send other files on Teams yet.

## Reaching people first

For [Programs](/work/tools/programs/) steps and team alerts, the agent can message first anyone who has installed the app or written to the bot. A Teams channel can also serve as a team's shared place for alerts.

## Reconnecting and disconnecting

- **Reconnect** reopens the walkthrough, for example when the client secret expires (Azure secrets expire after the period you chose).
- **Disconnect** stops the agent from replying in Teams. The credentials stay saved, so you can reconnect anytime.
