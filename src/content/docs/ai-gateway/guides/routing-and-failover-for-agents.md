---
title: "Routing and failover for agents"
description: "An agent that runs for hours meets every kind of provider failure. How llm.buzz orders a model's providers, moves to the next one when a provider fails, and how your agent steers both and retries safely."
---

Every provider fails sometimes. On llm.buzz a model can be served by more than one provider, so a failure at one of them is a reason to try the next, not a reason to fail your agent's turn. This guide covers the order providers are tried in, what moves a request on, and the fields your agent can use to steer it.

:::note
The figures on this page come from llm.buzz's public catalog, read on 22 December 2026. Models, providers and prices change: [Models](https://llm.buzz/models) lists them as they are now.
:::

## Models with the most providers

Failover needs somewhere to go. Right now 52 models on llm.buzz have more than one live provider.

| Model | Live providers | Providers, in rank order |
|---|---|---|
| [MoonshotAI: Kimi K3](https://llm.buzz/models/moonshotai/kimi-k3) | 6 | llm.buzz, DeepInfra, Novita, Prime Intellect, Moonshot AI and 1 more |
| [Z.ai: GLM 5.3](https://llm.buzz/models/z-ai/glm-5.3) | 5 | llm.buzz, Prime Intellect, Novita, Alibaba, Scaleway |
| [Qwen: Qwen3.6 35B A3B](https://llm.buzz/models/qwen/qwen3.6-35b-a3b) | 4 | llm.buzz, Prime Intellect, DeepInfra, Scaleway |
| [Qwen: Qwen3.8 27B](https://llm.buzz/models/qwen/qwen3.8-27b) | 4 | Prime Intellect, Novita, Scaleway, DeepInfra |
| [DeepSeek: DeepSeek V4 Flash 0731](https://llm.buzz/models/deepseek/deepseek-v4-flash-0731) | 3 | Scaleway, DeepInfra, Prime Intellect |
| [DeepSeek: DeepSeek V4 Pro](https://llm.buzz/models/deepseek/deepseek-v4-pro) | 3 | llm.buzz, DeepInfra, Prime Intellect |
| [Qwen: Qwen3.8 Flash](https://llm.buzz/models/qwen/qwen3.8-flash) | 3 | llm.buzz, Alibaba, Novita, Prime Intellect |
| [Z.ai: GLM 5.2](https://llm.buzz/models/z-ai/glm-5.2) | 3 | llm.buzz, DeepInfra, Prime Intellect |
| [Z.ai: GLM 5.3 Flash](https://llm.buzz/models/z-ai/glm-5.3-flash) | 3 | llm.buzz, Prime Intellect, DeepInfra, Novita |
| [Anthropic: Claude Fable 5](https://llm.buzz/models/anthropic/claude-fable-5) | 2 | llm.buzz, Anthropic |

*From the public models list, read 22 December 2026, 10:08 UTC.*

A provider named llm.buzz is llm.buzz's own route to a model, priced at the lowest of the model's direct providers' prices, price by price, and it takes part in failover like any provider. [The llm.buzz provider](/ai-gateway/models-and-routing/#the-llmbuzz-provider) explains it.

## The order is set once

Each model has a routing preset that orders its providers:

| Preset | Order |
|---|---|
| `smart` | By price and time to first token together. On a model with the llm.buzz provider, llm.buzz goes first and the other providers are the failover. The default. |
| `cheapest` | By the estimated cost of the request at each provider's price. |
| `fastest` | By recent time to first token. |
| `order` | In the order llm.buzz set. |

A suffix on the model's name changes the preset for one request: `:floor` puts the cheapest provider first and `:nitro` the fastest. `provider.sort` does the same in the body: `"price"` works as `:floor`, `"latency"` and `"throughput"` as `:nitro`, and `"smart"` ranks by price and speed.

```python
extra_body={"provider": {"sort": "price"}}
```

The order is fixed when the request is admitted. Failover then walks it from the top.

## What moves a request to the next provider

The request goes to the first provider in the order. If it errors or times out, the next provider for the same model answers. Your agent sees one request and one answer, and pays only the provider that answered.

A provider that keeps failing is skipped for a short while, so requests in that window go straight to the next provider instead of waiting for a timeout first.

A refusal is not a failure. It comes back from the provider that refused, with `gateway_code: refusal`, and is not tried elsewhere.

## Steer the providers

The `provider` object narrows or reorders the providers of one request, as on OpenRouter. It works on Chat Completions, Responses, Messages, Embeddings and the image routes; the audio routes read only its `zdr` and `data_collection`.

| Field | Effect |
|---|---|
| `order` | Try these providers first, in this order, then the others in the preset's order. |
| `only` | Use only these providers. |
| `ignore` | Never use these providers. |
| `allow_fallbacks` | `false` stops moving to other providers: without `order` only the first provider is tried, and with `order` only the listed ones. |

A name matches a provider's display name, its tag or the tag's first part, ignoring case. The tags are on the endpoints route, `GET https://api.llm.buzz/api/v1/models/{author}/{slug}/endpoints`. With an `order`, sort suffixes and `provider.sort` no longer apply.

```python
reply = client.chat.completions.create(
    model="moonshotai/kimi-k3",
    messages=[{"role": "user", "content": "Plan the next step"}],
    extra_body={"provider": {"order": ["DeepInfra"]}},
)
```

To pin one provider, for a benchmark or a comparison, add `"allow_fallbacks": False`. Its failure is then your answer. To keep a request on the companies that serve a model directly, add `"ignore": ["llm.buzz"]`.

When your preferences leave the model no provider, the answer is 404 `no_allowed_providers`, its message names the providers that serve the model, and nothing is sent. Fix the request: retrying it unchanged does not help. When the providers you allow are all down, the answer is a retryable 503 `unavailable_route` instead.

## Bound the retries

The `gateway` object sets ceilings for one request on Chat Completions, Responses and Messages. Every field is optional.

```python
extra_body={"gateway": {
    "retry": {"max_attempts_per_route": 2, "max_total_attempts": 3,
              "backoff": {"type": "exponential", "base_delay_ms": 500, "max_delay_ms": 8000}},
}}
```

`max_attempts_per_route` caps calls to one provider, `max_total_attempts` caps calls in all, fallbacks included, and `backoff` sets the wait before calling a throttled provider again. These are ceilings, not promises: the request's time limit, your spending limits and a provider's health can stop it sooner. Once output has reached you, the request stays on the provider that sent it.

## Retry safely

When every provider tried fails, the answer is 502 `all_routes_failed`. Retry a 429, 502, 503 or 504 with backoff, and wait `Retry-After` seconds first when the answer carries it. After an error answer, send the retry with a new key: the old key answers 409 `idempotency_replay_unavailable` after most errors ([What to send next](/ai-gateway/retries-and-idempotency/#what-to-send-next)). Do not resend any other 4xx unchanged.

On Chat Completions and Responses, send an `Idempotency-Key` header. A retry with the same key and the same body never runs the request twice, so a timeout on your side never runs a tool-calling turn twice: the retry returns the first answer, or 409 `idempotency_replay_unavailable` when that answer is not stored where the retry arrived. Reusing a key with a different body is a 409 `idempotency_conflict`.

On `idempotency_replay_unavailable`, llm.buzz accepted the turn and did not run it again. It may still be running, or its answer may exist, so retry with the same key after a short backoff first. Do not send the turn again without the key or with a new one unless running it twice is acceptable, or the first call ended in an error answer, which leaves its key answering 409 for good: a new key runs the turn again and bills it again. [What to send next](/ai-gateway/retries-and-idempotency/#what-to-send-next) has the cases.

```python
reply = client.chat.completions.create(
    model="moonshotai/kimi-k3",
    messages=[{"role": "user", "content": "Plan the next step"}],
    extra_headers={"Idempotency-Key": "run-42-turn-7"},
)
```

A stream is a special case. Once it has started, a failure arrives as one last chunk with an `error` object and `finish_reason: "error"`, followed by `[DONE]`. Check for it, so your agent never takes a cut answer for a complete one.
