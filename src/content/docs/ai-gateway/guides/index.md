---
title: "Guides"
description: "Use-case guides for llm.buzz, each with figures from its public catalog."
sidebar:
  label: "Overview"
---

Each guide takes one job, such as running a coding agent cheaply or keeping requests in the EU, and shows how to do it on llm.buzz, with figures from its public catalog.

| Guide | What it covers |
|---|---|
| [Cheapest models for coding agents](/ai-gateway/guides/cheapest-models-for-coding-agents/) | A coding agent needs a model that calls tools, and it sends a lot of tokens. These are the cheapest models with tool calling on llm.buzz right now, and how to point Claude Code, Codex, Cline, OpenCode and Aider at them. |
| [EU-only inference](/ai-gateway/guides/eu-only-inference/) | Keeping a request on providers in the EU is one field on llm.buzz, and it holds when a provider fails. Here are the EU providers and models live right now, the request to send, and what happens when no EU provider can answer. |
| [Routing and failover for agents](/ai-gateway/guides/routing-and-failover-for-agents/) | An agent that runs for hours meets every kind of provider failure. How llm.buzz orders a model's providers, moves to the next one when a provider fails, and how your agent steers both and retries safely. |
| [Vision and image pipelines](/ai-gateway/guides/vision-and-image-pipelines/) | Some models read images and some make them. Here are the models live on llm.buzz for each, with the request shapes for sending an image in and for getting one back. |
| [Batch jobs](/ai-gateway/guides/batch-jobs/) | llm.buzz does not run batch jobs today, so a large job is many single requests. How to send them so a failure never runs one twice, a busy provider slows you down instead of failing you, and the cheapest provider answers. |
| [Listing your model as a provider](/ai-gateway/guides/listing-your-model-as-a-provider/) | An inference company can sell its endpoint on llm.buzz at its own price. The steps from sign-up to the first paid request: the application, the listing, the automated check and the monthly statement. |
