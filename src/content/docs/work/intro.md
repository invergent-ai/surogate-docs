---
title: Work mode
slug: work
sidebar:
  label: Welcome
---

Work mode is where you run your agents day to day. You create an agent, give it a persona, skills and documents, publish it where people already talk, and read what it did. No code. When you want to write skills in code, train experts or run evaluations, switch to **Develop** at the top of the sidebar.

<!-- facts -->
- **~30 s** from **Create agent** to a running agent
- **8** channels, from web chat to a phone number
- **20,000** characters for the persona in SOUL.md
- **1** loop to make it better: run, review, mark, improve

## What an agent is

![An agent takes a SOUL.md, skills, knowledge bases and tools, runs under governance, and answers on web chat, the website widget, Slack, Teams, Discord, WhatsApp, Telegram and voice](../../../assets/diagrams/agent-anatomy.svg)

Each agent runs at its own address, `<slug>.cloud.surogate.ai`, and is made of:

- a **model**, which does the thinking
- a **persona**: the short description and the full SOUL.md, on the **Identity** tab of **Configure**
- **skills**: Markdown files that tell it how to handle one kind of request
- **knowledge bases**: documents it can search while it works
- **tools and MCP servers**: connections to outside systems, such as Slack, GitHub or your own APIs
- **channels**: web chat (always on), the website widget, Slack, Telegram, WhatsApp, Discord, Microsoft Teams and voice

![The Agents page in Work mode, with one card per agent showing status, chat count, attached skills and channels](../../../assets/screenshots/work-agents-grid.png)

## How an agent gets better

You improve an agent by going round one loop. Each turn uses real conversations, so the fixes target what people ask.

<!-- steps -->

### Run it

Chat with the agent yourself, or let people reach it on a channel. See [Run an agent](/work/workflow/run-agent/).

### Review the sessions

Open a session to read the thread, the tools it called and the skills it used. See [Sessions](/work/workflow/review-sessions/).

### Mark good and bad answers

Give a thumbs-up or thumbs-down to answers as you read. The marks show which failures repeat.

### Improve it

Fix the cause: a skill, a knowledge base, the persona or a tool. Then run new chats. See [Improve your agent](/work/workflow/improve-agent/).

<!-- /steps -->

## Where to start

<!-- cards -->
- [Quickstart](/work/quickstart/): create an agent and talk to it.
- [Use cases](/work/use-cases/): build the Northwind Bikes support agent, step by step, with real screenshots.
- [Configure an agent](/work/workflow/configure-agent/): every tab, from Identity to Governance.
- [Channels](/work/channels/web/): put the agent on your website, Slack, Teams, Discord, WhatsApp, Telegram or a phone number.

## The rest of Work mode

<!-- cards -->
- **Library**: skills, knowledge bases, MCP servers and [sub-agents](/work/tools/sub-agents/), shared across your project.
- **Conversation tools**: `/goal`, missions, scheduled work, the whiteboard, the Copilot and the inbox.
- **[Surogate Desktop](/work/desktop/overview/)**: lets the agent work on folders on your computer.
- **[Monetize](/work/monetize/)**: charge the people who use your agent, through Stripe Connect (Pro and up).
- **Settings**: members, billing, the Vault, and [self-registration](/work/channels/self-registration/) through your own Firebase.

## When to switch to Develop mode

Switch to **Develop** when you need to:

- write skills in code instead of attaching existing ones
- train an expert model on your agent's sessions
- run benchmark evaluations or build your own benchmark
- connect a cloud GPU provider
- call the agent from your own code through the API
- host the platform on your own cluster

Everything else happens in Work mode, and many agents run for months without leaving it.
