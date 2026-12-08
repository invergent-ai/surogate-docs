---
title: Develop mode
slug: develop
sidebar:
  label: Welcome
---

Develop mode is where you go past configuration. You turn your agent's sessions into datasets, train an expert model on them, score it on benchmarks, serve models, and call agents from your own code. If you only need to run agents and read their sessions, switch to **Work** at the top of the sidebar.

<!-- facts -->
- **4** training methods: SFT, DPO, GRPO and distillation
- **4** model sources: your Hub, Hugging Face, OpenRouter or any OpenAI-compatible URL
- **3** open-source repositories you can run and read yourself
- **1** shared runtime that runs every agent from its own config

## The builder loop

You spend most of your time going round build and observe. Training an expert and redeploying are weekly or monthly jobs.

<!-- steps -->

### Build

Configure the agent: persona, skills, knowledge bases, tools and model. See [Build](/develop/loop/build/).

### Observe

Read sessions and run evaluations to find where it fails. See [Observe](/develop/loop/observe/).

### Train

Turn good and bad sessions into a dataset, and train an expert on it. See [Train](/develop/loop/train/).

### Redeploy

Point the agent at the new model or skill version, and compare it with the old one. See [Redeploy](/develop/loop/redeploy/).

<!-- /steps -->

![The Develop dashboard: agent, token and success-rate counters, deployed agents, What needs you, and quick actions](../../../assets/screenshots/dev-dashboard.png)

## Where things are

<!-- columns -->
<!-- column -->

![The Develop sidebar: Dashboard and Sessions; Models, Playground and Data Hub; Datasets, Training and Evaluations; Compute](../../../assets/screenshots/dev-nav.png)

<!-- column -->

**Overview.** The dashboard and every session across your agents.

**Library.** Models you serve, a playground to try them, and the Data Hub that versions datasets, skills and knowledge bases.

**Train.** Datasets, training runs and evaluations.

**Compute.** The GPU providers and the queue your training and serving jobs run on.

<!-- /columns -->

## How the platform is built

Surogate is built on open-source components, so you can run and inspect each one yourself.

| Repository | Role | License |
|---|---|---|
| [`invergent-ai/surogates`](https://github.com/invergent-ai/surogates) | Agent runtime: the harness loop, sessions, sandboxes, MCP, governance, channels, memory and tools | AGPL-3.0 |
| [`invergent-ai/surogate`](https://github.com/invergent-ai/surogate) | Training and serving engine: the SFT and RL engine behind the experts you own | Apache-2.0 |
| [`invergent-ai/surogate-hub`](https://github.com/invergent-ai/surogate-hub) | Versioned storage, "Git for data", for skills, datasets and models | Apache-2.0 |

Every agent runs on one shared runtime. The runtime loads each agent's configuration (persona, skills, knowledge bases, tools and model) from the platform when a session starts, and the agent answers at `<slug>.cloud.surogate.ai`. These docs cover what you can do through `ops.surogate.ai`. For the runtime's internals, see the [runtime architecture reference](/develop/reference/runtime-architecture/).

## Where to start

<!-- cards -->
- [Quickstart](/develop/quickstart/): build an agent with a skill, a knowledge base and a tight tool list, then call it from Python.
- [Use cases](/develop/use-cases/): seven recipes, from training an expert to driving the agent from code.
- [Training](/develop/features/training/): the four methods and what each needs.
- [Engine docs](/engine/): the trainer and server underneath, from zero.
