---
title: Dashboard
sidebar:
  label: Dashboard
---

The **Dashboard** at `/studio` is your home in Develop mode. One dense page shows your agents, models, training runs and recent activity.

## Top widgets

![The Develop dashboard](../../../../assets/screenshots/dev-dashboard.png)

Four tiles run across the top:

- **Active agents**: how many of the project's agents are running (system agents left out). Its "deploying" count stays at 0, because starting an agent switches it on at once with no deploy phase.
- **Tokens today**: total LLM tokens used in the last 24h.
- **Success rate**: the % of chats that completed cleanly in the last 24h.
- **Serving models**: how many models are serving right now.

Below them, the left column holds two cards:

- **Deployed agents**: every agent in the project except system agents, with its model and status and a count of the running ones; click an agent to open it. The replica count usually reads 0 because nothing updates it: agents run on the shared runtime and have no replicas.
- **What needs you**: sessions that need a person, newest first. A red row is a session that crashed. Click **Review →** to open it in Sessions on its **METADATA** tab. An amber row is a session waiting for your input. Click **Respond →** to open the chat and answer. When the list is empty, the card reads *Nothing needs you right now.*

The **Recent chats** feed, with its **All** / **Flagged** chips, is on the Work home page.

## Quick actions

The right column holds four shortcut buttons:

| Button | What it opens |
|---|---|
| **New Dataset** | The new dataset picker ("Turn chats into training data") |
| **Start Training** | The new run form on the Training page (SFT or RL) |
| **New Eval** | The new evaluation wizard |
| **Serve Model** | The deploy-model flow (Local Hub / HF / OpenRouter / URL) |

Each one opens the same page or wizard you'd reach from its own page, so use whichever is closer. Viewers see the buttons disabled, because each one creates something.

## Daily ops habit

Here's a routine that works well for many builders:

1. Morning: open the dashboard.
2. Glance at the success rate.
3. Work through **What needs you**: review crashed sessions and answer the ones waiting on you.
4. Use Quick actions when something needs urgent attention, such as starting a small fine-tune.

## What's next

See [Copilot](/develop/tools/copilot/) for the agent that drives the platform for you, and [Templates](/develop/tools/templates/) for the deploy flow.
