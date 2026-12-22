---
title: AI Gateway
description: "Call any model on llm.buzz, Surogate's AI gateway, with the OpenAI, Anthropic or OpenRouter SDK you already use: guides, the API reference and what's new."
sidebar:
  label: Welcome
---

llm.buzz is Surogate's hosted AI gateway. One key calls many models from many providers, through the OpenAI, Anthropic and OpenRouter APIs your code already speaks. You change the base URL, not your code.

Each model is served by one or more providers. llm.buzz picks the provider for every request by price and speed, moves to the next one when a provider fails before it answers, and bills you only for the provider that answered, from prepaid credit.

![The llm.buzz website: the open market for production inference, with Get an API key and Sell your inference](../../../assets/screenshots/aig-home.jpg)

## Base URL

```text
https://api.llm.buzz/api/v1
```

The Anthropic SDK takes `https://api.llm.buzz/api` as its base URL and calls `/api/v1/messages`. Create a key in the console under [Keys](https://app.llm.buzz/console/keys).

Two more addresses:

| Address | What it is |
|---|---|
| `https://app.llm.buzz` | The console: keys, credit, the Playground, activity and logs, your organization. |
| `https://llm.buzz` | The website: every model with its providers, prices and live speed, rankings and the market board. |

## Start here

| I want to | Go to |
|---|---|
| Make my first call in a few minutes | [Quickstart](/ai-gateway/quickstart/) |
| Run Claude Code, Codex or OpenCode on llm.buzz models | [Coding agents](/ai-gateway/coding-agents/) |
| Know what changes when I move from OpenRouter, and what stays the same | [Coming from OpenRouter](/ai-gateway/from-openrouter/) |
| Pick the API to call for my client and my model | [Choosing an API](/ai-gateway/choosing-an-api/) |
| Create keys, set spending limits and use the account API | [Authentication](/ai-gateway/authentication/) |
| Understand model names, providers and the order they are tried in | [Models and routing](/ai-gateway/models-and-routing/) |
| Know what a request costs, discounts and the market log | [Pricing and discounts](/ai-gateway/pricing/) |
| Look up an error code and what to do about it | [Errors](/ai-gateway/errors/) |
| Call a route directly, with every field and an example | [API reference](/ai-gateway/api/) |

## What llm.buzz does for a request

1. Your key is checked, and the request is checked against your key's limits and your organization's credit.
2. The model's providers are put in order by its routing preset: by default `smart`, price and time to first token together. Your request can narrow or reorder them with the `provider` object.
3. The first provider is called. If it fails before it starts answering, the next one is called, within the same request.
4. The answer streams back in the format you asked for, whatever API the provider speaks.
5. The request is billed at the answering provider's prices, and its record shows on the console's Logs page and in `GET /api/v1/generation`.

[Retries and idempotency](/ai-gateway/retries-and-idempotency/) says where llm.buzz's failover stops and your own retry begins.

## Guides

Each [guide](/ai-gateway/guides/) takes one job, such as [running a coding agent on the cheapest models](/ai-gateway/guides/cheapest-models-for-coding-agents/) or [keeping every request in the EU](/ai-gateway/guides/eu-only-inference/), and shows how to do it on llm.buzz.

## For agents and tools

- [The OpenAPI document](/ai-gateway/openapi.json) describes every route of the API reference.
- Every page is also plain Markdown at its own address plus `.md`, such as `https://docs.surogate.ai/ai-gateway/quickstart.md`.
- [ai-gateway.txt](/_llms-txt/ai-gateway.txt) has every page of this section in one file. [llms.txt](/llms.txt) lists it beside the sets for the whole site, and [llms-full.txt](/llms-full.txt) has every product's pages.

## What's new

[What's new](/ai-gateway/whats-new/) lists what changed for callers of the API and people choosing a model, newest first. The [models list](https://llm.buzz/models) on llm.buzz has every model, its providers and their prices as they are now.
