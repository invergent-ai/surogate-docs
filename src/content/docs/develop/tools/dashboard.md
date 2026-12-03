---
title: Dashboard
sidebar:
  label: Dashboard
---

The **Dashboard** at `/studio` is your home in Develop mode. One dense page shows your agents, models, training runs and recent activity.

## Top widgets

![The Develop dashboard](../../../../assets/screenshots/dev-dashboard.png)

- **Active agents**: how many of the project's agents are running (system agents left out). Its "deploying" count stays at 0, because starting an agent switches it on at once with no deploy phase.
- **Tokens today**: total LLM tokens used in the last 24h.
- **Success Rate**: the % of sessions that completed without crashing or being denied.
- **Deployed agents**: every agent in the project except system agents, with its model and status and a count of the running ones; click an agent to open it. The replica count usually reads 0 because nothing updates it: agents run on the shared runtime and have no replicas.

## Lower sections

- **Serving Models**: fine-tuned models being served right now
- **Training Jobs**: active SFT / GRPO runs
- **Eval Runs**: active evaluation runs
- **Recent Conversations**: a feed of recent sessions across all your agents
  - Filter chips: **All / Flagged**

## Quick Actions

Five shortcut buttons:

| Button | What it opens |
|---|---|
| **New Dataset** | NEW DATASET picker |
| **Start Training** | The NEW RUN form on the Training page (SFT or GRPO) |
| **New Eval** | NEW EVALUATION wizard |
| **Serve Model** | **+ Deploy model** flow (Local Hub / HF / OpenRouter / URL) |
| **New Expert** | Create an expert (a skill backed by a fine-tuned model) |

Each one opens the same dialog or wizard you'd reach from its own page, so use whichever is closer.

## Daily ops habit

Here's a routine that works well for many builders:

1. Morning: open the dashboard.
2. Glance at the success rate and error count, and drill into any errors.
3. Check Recent Conversations → Flagged and triage the worst sessions first.
4. Use Quick Actions when something needs urgent attention, such as deploying a hot-fix agent or starting a small fine-tune.

## What's next

See [Copilot](/develop/tools/copilot/) for the agent that drives the platform for you, and [Templates](/develop/tools/templates/) for the deploy flow.
