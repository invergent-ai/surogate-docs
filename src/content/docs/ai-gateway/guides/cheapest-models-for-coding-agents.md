---
title: "Cheapest models for coding agents"
description: "A coding agent needs a model that calls tools, and it sends a lot of tokens. These are the cheapest models with tool calling on llm.buzz right now, and how to point Claude Code, Codex, Cline, OpenCode and Aider at them."
---

A coding agent reads files, calls tools and sends the conversation back on every turn, so it spends far more tokens than a chat does. Two things decide which model it can use: whether the model calls tools, and what each million tokens costs.

:::note
The figures on this page come from llm.buzz's public catalog, read on 22 December 2026. Models, providers and prices change: [Models](https://llm.buzz/models) lists them as they are now.
:::

## The cheapest models with tool calling

Right now 59 models on llm.buzz call tools. The table lists the cheapest, by input price and then output price, in US dollars per million tokens.

| Model | Input per 1M | Output per 1M | Context |
|---|---|---|---|
| [DeepSeek: DeepSeek V4.1 Flash 1017](https://llm.buzz/models/deepseek/deepseek-v4.1-flash-1017) | $0.0437 | $0.700 | 1M |
| [OpenAI: GPT-5 Nano](https://llm.buzz/models/openai/gpt-5-nano) | $0.0500 | $0.400 | 400K |
| [Qwen: Qwen3.6 35B A3B](https://llm.buzz/models/qwen/qwen3.6-35b-a3b) | $0.0590 | $0.531 | 256K |
| [Tencent: Hy4 flash](https://llm.buzz/models/tencent/hy4-flash) | $0.0700 | $0.281 | 1M |
| [Google: Gemma 4 26B A4B](https://llm.buzz/models/google/gemma-4-26b-a4b-it) | $0.0700 | $0.340 | 256K |
| [NVIDIA: Nemotron 3 Super](https://llm.buzz/models/nvidia/nemotron-3-super-120b-a12b) | $0.0750 | $0.400 | 256K |
| [Google: Gemini 2.5 Flash Lite](https://llm.buzz/models/google/gemini-2.5-flash-lite) | $0.0800 | $0.320 | 1M |
| [OpenAI: GPT-6 Luna](https://llm.buzz/models/openai/gpt-6-luna) | $0.0800 | $0.400 | 1.1M |
| [Anthropic: Claude Haiku 5.5](https://llm.buzz/models/anthropic/claude-haiku-5.5) | $0.1000 | $0.500 | 1M |
| [Qwen: Qwen3.8 Omni Flash](https://llm.buzz/models/qwen/qwen3.8-omni-flash) | $0.1200 | $0.376 | 1M |

And 49 more models on [Models](https://llm.buzz/models).

*From the public models list, read 22 December 2026, 10:08 UTC.*

Each price is the model's first-ranked provider's, with any running discount applied. The model page lists every provider's price.

Every provider of a model serves every capability the model declares. Before a provider serves a model, an automated check sends it real requests, tool calls included when the model declares tools, and a provider that fails stays out of routing. So a model in this table calls tools on whichever of its providers answers.

## Get a key

Create a key in the console under [Keys](https://app.llm.buzz/console/keys), and keep it in the `LLM_BUZZ_KEY` environment variable.

```bash
export LLM_BUZZ_KEY="exp_vk_..."
```

The examples below use `deepseek/deepseek-v4.1-flash-1017`: the cheapest model with tool calling that has a context window of at least 131,072 tokens and at least two live providers that serve it directly, besides llm.buzz's own route. An agent's session soon outgrows a smaller window, and a second company takes over when one fails. Any name from the table works in its place, so choose one whose context window fits your sessions. Model names are matched exactly.

## Claude Code

Claude Code speaks the Anthropic Messages API. Point it at llm.buzz in your shell, or in the `env` block of `~/.claude/settings.json`. Claude Code's own default model names do not resolve on llm.buzz, so set the models it uses to names from llm.buzz: `ANTHROPIC_MODEL` for the main model, and `ANTHROPIC_DEFAULT_HAIKU_MODEL` for the small model it runs background tasks on.

```bash
export ANTHROPIC_BASE_URL="https://api.llm.buzz/api"
export ANTHROPIC_AUTH_TOKEN="$LLM_BUZZ_KEY"
export ANTHROPIC_MODEL="deepseek/deepseek-v4.1-flash-1017"
export ANTHROPIC_DEFAULT_HAIKU_MODEL="deepseek/deepseek-v4.1-flash-1017"
claude
```

To run Claude Code on Claude, set `ANTHROPIC_MODEL` to `anthropic/claude-sonnet-5.5` and `ANTHROPIC_DEFAULT_HAIKU_MODEL` to `anthropic/claude-haiku-5.5`. If you switch models with `/model`, set `ANTHROPIC_DEFAULT_SONNET_MODEL` and `ANTHROPIC_DEFAULT_OPUS_MODEL` to names from llm.buzz too.

If Claude Code stops at startup over fields the model does not know, also set `CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS=1`, as its gateway docs suggest.

The full setup, with Windows and models that were run with it: [Claude Code](/ai-gateway/claude-code/).

## Codex CLI

Add llm.buzz as a model provider in `~/.codex/config.toml`. Codex speaks the Responses API to custom providers. It ignores the provider in a project's `.codex/config.toml`, so keep it in the file in your home directory. The example is `openai/gpt-6.1-terra`, the cheapest GPT model that was run with Codex on llm.buzz; the [Codex page](/ai-gateway/codex/) lists the other models that were.

```toml
model = "openai/gpt-6.1-terra"
model_provider = "llmbuzz"

[model_providers.llmbuzz]
name = "llm.buzz"
base_url = "https://api.llm.buzz/api/v1"
env_key = "LLM_BUZZ_KEY"
wire_api = "responses"
```

The full setup, with Windows and models that were run with it: [Codex](/ai-gateway/codex/).

## Cline

Open Cline's settings and fill in the provider:

| Field | Value |
|---|---|
| API Provider | OpenAI Compatible |
| Base URL | `https://api.llm.buzz/api/v1` |
| API Key | Your llm.buzz key |
| Model ID | `deepseek/deepseek-v4.1-flash-1017` |

The full setup, with Windows and models that were run with it: [Cline, Kilo Code and Roo Code](/ai-gateway/cline-kilo-roo/).

## OpenCode

Add llm.buzz as a provider in `opencode.json`, in your project or in `~/.config/opencode/`, then pick the model with `/models`.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "llmbuzz": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "llm.buzz",
      "options": {
        "baseURL": "https://api.llm.buzz/api/v1",
        "apiKey": "{env:LLM_BUZZ_KEY}"
      },
      "models": { "deepseek/deepseek-v4.1-flash-1017": { "name": "deepseek/deepseek-v4.1-flash-1017" } }
    }
  }
}
```

The full setup, with Windows and models that were run with it: [OpenCode](/ai-gateway/opencode/).

## Aider

Set the OpenAI variables, then start Aider with the model's name after `openai/`.

```bash
export OPENAI_API_BASE="https://api.llm.buzz/api/v1"
export OPENAI_API_KEY="$LLM_BUZZ_KEY"
aider --model openai/deepseek/deepseek-v4.1-flash-1017
```

Other agents have their own setup on the [Apps](https://llm.buzz/apps) page.

## Let the cheapest provider answer first

A model with several providers tries them in its routing preset's order. Add `:floor` to the model's name and the cheapest provider goes first for that request. It works anywhere the agent takes a model name:

```bash
export ANTHROPIC_MODEL="deepseek/deepseek-v4.1-flash-1017:floor"
```

## Keep a conversation on its cache

An agent resends the same long context on every turn. A `session_id` field in the request, or an `x-session-id` header, names the conversation so its turns stay on the provider that holds its cache. Send it if your agent lets you add a field or a header. Claude models cache only where a request marks the prompt; [Prompt caching](/ai-gateway/prompt-caching/) explains the marker and what a cached read costs.

## See your agent on Rankings

Coding agents that llm.buzz recognizes get their usage counted under their own name on [Rankings](https://llm.buzz/rankings). Most are recognized by their `User-Agent`, so there is nothing to set.
