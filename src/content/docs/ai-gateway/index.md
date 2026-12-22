---
title: AI Gateway
description: "Call any model on llm.buzz, Surogate's AI gateway, with the OpenAI, Anthropic or OpenRouter SDK you already use: guides, the API reference and what's new."
sidebar:
  label: Welcome
---

llm.buzz is Surogate's AI gateway: one key, one bill and one API for every model on its open inference market. Point the OpenAI, Anthropic or OpenRouter SDK you already use at llm.buzz and change nothing else.

## Base URL

```text
https://api.llm.buzz/api/v1
```

The Anthropic SDK takes `https://api.llm.buzz/api` as its base URL and calls `/api/v1/messages`. Create a key in the console under [Keys](https://app.llm.buzz/console/keys).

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

## Guides

Each [guide](/ai-gateway/guides/) takes one job, such as [running a coding agent on the cheapest models](/ai-gateway/guides/cheapest-models-for-coding-agents/) or [keeping every request in the EU](/ai-gateway/guides/eu-only-inference/), and shows how to do it on llm.buzz.

## For agents and tools

- [The OpenAPI document](/ai-gateway/openapi.json) describes every route of the API reference.
- Every page is also plain Markdown at its own address plus `.md`, such as `https://docs.surogate.ai/ai-gateway/quickstart.md`.
- [llms.txt](/llms.txt) lists every page of these docs, and [llms-full.txt](/llms-full.txt) has them all in one file.

## What's new

[What's new](/ai-gateway/whats-new/) lists what changed for callers of the API and people choosing a model, newest first. The [models list](https://llm.buzz/models) on llm.buzz has every model, its providers and their prices as they are now.
