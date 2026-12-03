---
title: Work mode
slug: work
sidebar:
  label: Welcome
---

Work mode is where you run your agents day to day: you chat with them, watch their sessions, attach skills and KBs, and publish them to channels. If you write skills in code, train experts or run evaluations, switch to **Develop mode** in the navbar.

## Mental model

A Surogate **agent** is a service running at `<slug>.cloud.surogate.ai`. It brings together:

- A **model**, which does the thinking
- **Skills**: markdown files that tell it how to handle particular kinds of request
- **Knowledge bases**: documents it can search while it works
- **MCP servers**: connections to outside systems (Slack, GitHub, your own APIs)
- A **Persona**: the agent's identity, tone and boundaries. You edit it on the Identity tab of Configure, in either mode: the short DESCRIPTION field and the full SOUL.md text area (up to 20,000 characters).
- **Channels**: Web (always on), WhatsApp, Slack, Telegram, Discord, Microsoft Teams, Voice and the Website widget

You make an agent better by going round this loop:

```
Run a chat  →  Review the session  →  Mark good/bad  →  Improve the agent  →  Run more chats
```

Each step has its own chapter.

![The Agents page in Work mode, with one card per agent showing status, chat count, attached skills and channels](../../../assets/screenshots/work-agents-grid.png)

| Chapter | Answers |
|---|---|
| [Run an agent](/work/workflow/run-agent/) | Open a session, chat, watch the workspace |
| [Review what your agent did](/work/workflow/review-sessions/) | Session detail, quality flags, replay |
| [Improve your agent](/work/workflow/improve-agent/) | Mark sessions, attach skills/KBs, edit persona |

The shorter chapters cover the rest:

- **Library**: skills, KBs and MCP servers
- **Channels**: Web, WhatsApp, Slack, Telegram, Discord, Teams, Voice and Website, plus end-user accounts, including [self-registration](/work/channels/self-registration/) through your own Firebase
- **Conversation tools**: `/goal`, the Copilot and the inbox
- [**Surogate Desktop**](/work/desktop/overview/): an app that lets the agent work on folders on your computer
- **Settings**
- [**Monetize**](/work/monetize/): charge end users through Stripe Connect (Pro+)
- **Use cases** and **Reference**

## When to flip to Develop mode

Switch to Develop mode when you need to:

- Write skills in code instead of just attaching existing ones
- Train fine-tuned experts on your traffic
- Run benchmark evaluations or build a custom benchmark
- Connect a cloud GPU provider
- Integrate via the REST API
- Self-host on your own cluster

For everything else, Work mode is enough. Plenty of agents run well for months without anyone leaving it.
