---
title: Develop mode
slug: develop
sidebar:
  label: Welcome
---

Develop mode is where you design agents, write skills, train experts, run evaluations, call agents through the API and deploy on your own cluster. If you only need to chat with deployed agents and watch their sessions, switch to **Work mode** in the navbar.

## How the platform is built

![The Develop-mode navigation: library, training and compute](../../../assets/screenshots/dev-nav.png)

Surogate is built on open-source components, so you can run and inspect each one yourself:

| Repo | Role | License |
|---|---|---|
| [`invergent-ai/surogates`](https://github.com/invergent-ai/surogates) | Agent runtime: harness loop, sessions, sandbox, MCP, governance, channels, memory, tools | AGPL-3.0 |
| [`invergent-ai/surogate`](https://github.com/invergent-ai/surogate) | Training framework: the SFT/RL engine behind the expert models you own | Apache-2.0 |
| [`invergent-ai/surogate-hub`](https://github.com/invergent-ai/surogate-hub) | Artifact versioning store, "Git for data" for skills, datasets, and models | Apache-2.0 |

When you deploy an agent at `<slug>.cloud.surogate.ai`, the platform takes the runtime image and binds your config to it. The runtime is the code that runs inside the container.

These docs cover the platform: what you can do through `ops.surogate.ai`. For runtime internals, see the [runtime architecture reference](/develop/reference/runtime-architecture/).

## The builder loop

![The Develop dashboard: agent, token and success-rate counters, deployed agents, and quick actions](../../../assets/screenshots/dev-dashboard.png)

```
       ┌─────────────────────────────────────┐
       │                                     │
       ▼                                     │
┌──────────┐    ┌──────────┐    ┌──────────┐ │   ┌──────────┐
│  BUILD   │ →  │ OBSERVE  │ →  │  TRAIN   │ → │  REDEPLOY  │
│ (config) │    │(sessions)│    │ (dataset │ │   │ (new agent│
│          │    │ & evals) │    │ + train) │ │   │  version) │
└──────────┘    └──────────┘    └──────────┘ │   └─────┬────┘
                                              │         │
                                              └─────────┘
```

You'll spend most of your time going round **build → observe**. Training experts and redeploying are weekly or monthly jobs.

Start with [the builder loop overview](/develop/loop/overview/) to see the full cycle, or jump to [Use cases](/develop/use-cases/) for end-to-end recipes.
