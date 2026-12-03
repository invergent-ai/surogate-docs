---
title: The builder loop
sidebar:
  label: Overview
---

Improving an agent is a loop with four phases:

```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│   1. BUILD      Design the agent: persona (SOUL.md),     │
│                 attached skills/KBs/MCPs, tool envelope, │
│                 governance, channels.                    │
│                                                          │
│   2. OBSERVE    Run traffic. Watch sessions, mark good/  │
│                 bad turns, find failure modes in EVENTS. │
│                 Build evaluation sets from bad sessions. │
│                                                          │
│   3. TRAIN      For task-specialised improvements:       │
│                 collect → build dataset → train expert   │
│                 → activate → measure with evals.         │
│                                                          │
│   4. REDEPLOY   Apply the changes: update agent config,  │
│                 swap in new expert endpoints, roll out   │
│                 to channels.                             │
│                                                          │
│   (loop)        Back to step 2 with the new version.     │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

## What each phase is about

### BUILD

Here you decide what the agent **is**: its identity, its tools, its data sources and its limits. Most of this happens on the agent's **Configure** page (Identity / Skills / Knowledge Bases / MCP Servers sections) and its **Publish** page (Channels, Users). The finer settings are on Develop mode's CONFIG and KNOWLEDGE & TOOLS tabs. See [Build phase](/develop/loop/build/).

### OBSERVE

Here you learn what the agent **does**. Sessions record every conversation, tool call and governance decision, so they're where you go for the facts. The good and bad sessions you mark here drive everything that follows. See [Observe phase](/develop/loop/observe/).

### TRAIN

Here you make the agent better at specific tasks. There are two ways to do it:

- **Skill / prompt iteration** (the cheap, fast path): edit SKILL.md content, update SOUL.md, change tool allowlists. This handles most improvements.
- **Expert fine-tuning** (the expensive, slow path): collect successful trajectories, train a model on them, activate the expert. Reach for this when the base LLM keeps failing at one kind of task.

See [Train phase](/develop/loop/train/).

### REDEPLOY

Here you roll out your changes, and it's cheap to do. Config changes apply to new sessions immediately, and you can swap expert endpoints with a single API call. See [Redeploy phase](/develop/loop/redeploy/).

## How long the loop takes

| Change type | End-to-end time |
|---|---|
| SOUL.md edit | 30 seconds |
| Attach a new skill | 1 minute |
| Compile a new KB and attach | 5-30 minutes |
| Add an MCP server | 5-15 minutes |
| Fine-tune an expert from your traffic | 1-7 days (training is external) |
| Run a comparative evaluation | 30 minutes to several hours |
| Roll out a new agent version | Seconds (config-only) to minutes (Helm rollout for serving changes) |

You'll make the cheap changes most often. The expensive ones pay for themselves over time on tasks the agent does again and again.

## Where in the UI

![The Develop-mode navigation, where each phase of the loop lives](../../../../assets/screenshots/dev-nav.png)

Each phase uses different parts of `ops.surogate.ai`:

| Phase | UI surfaces |
|---|---|
| BUILD | Develop dashboard → Quick Actions; Agents page → Configure (Work mode) or CONFIG / KNOWLEDGE & TOOLS tabs (Develop mode); Library (Skills, KBs, MCP & Vault, Models, Hub) |
| OBSERVE | Sessions list + detail (all 6 tabs); Agent OVERVIEW; Develop dashboard's Recent Conversations feed |
| TRAIN | Datasets; Training Runs; Evaluations; Hub for artifact versioning |
| REDEPLOY | Agent → SAVE (config); STOP/START; the Hub rolls forward; Models for swapping expert endpoints |

## Next

Start with the [Build phase](/develop/loop/build/): what you configure when you create or update an agent.
