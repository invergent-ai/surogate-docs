---
title: "Coding agents"
description: "Point a coding agent at llm.buzz and it runs on one key and one balance: Claude Code, OpenCode and the editor agents on any model the llm.buzz website lists with tool calling, Codex on GPT and the GLM, Kimi and DeepSeek models its page lists. Each page below sets one agent up on macOS, Linux or Windows, with models that were run on llm.buzz with that agent."
sidebar:
  label: "Overview"
---

Point a coding agent at llm.buzz and it runs on one key and one balance: Claude Code, OpenCode and the editor agents on any model the llm.buzz website lists with tool calling, Codex on GPT and the GLM, Kimi and DeepSeek models its page lists. Each page below sets one agent up on macOS, Linux or Windows, with models that were run on llm.buzz with that agent.

## Agents

| Agent | The API it speaks | Models | Setup |
|---|---|---|---|
| Claude Code | Anthropic Messages | Claude, GLM, Kimi, DeepSeek and any model with tool calling | [Claude Code](/ai-gateway/claude-code/) |
| Codex | OpenAI Responses | GPT and the GLM, Kimi and DeepSeek models its page lists; Claude not confirmed | [Codex](/ai-gateway/codex/) |
| OpenCode | OpenAI Chat Completions; Anthropic Messages for Claude | Any model with tool calling | [OpenCode](/ai-gateway/opencode/) |
| Cline, Kilo Code, Roo Code | OpenAI Chat Completions | Any model with tool calling | [Cline, Kilo Code and Roo Code](/ai-gateway/cline-kilo-roo/) |

Other agents and tools have their setup on the [Apps](https://llm.buzz/apps) page.

## Model sets

Claude Code names a model for each of its slots. These sets were each run on llm.buzz with a file edit and a subagent:

| Set | Main | Opus | Sonnet | Haiku and background tasks | Subagents |
|---|---|---|---|---|---|
| Claude | `anthropic/claude-sonnet-5.5` | `anthropic/claude-opus-5.5` | `anthropic/claude-sonnet-5.5` | `anthropic/claude-haiku-5.5` | `anthropic/claude-sonnet-5.5` |
| GLM | `z-ai/glm-5.3` | `z-ai/glm-5.3` | `z-ai/glm-5.3` | `z-ai/glm-5.3-flash` | `z-ai/glm-5.3` |
| Kimi | `moonshotai/kimi-k3.1-pro` | `moonshotai/kimi-k3.1-pro` | `moonshotai/kimi-k3.1-pro` | `z-ai/glm-5.3-flash` | `moonshotai/kimi-k3.1-pro` |
| DeepSeek | `deepseek/deepseek-v4-pro` | `deepseek/deepseek-v4-pro` | `deepseek/deepseek-v4.1-flash` | `deepseek/deepseek-v4.1-flash` | `deepseek/deepseek-v4.1-flash` |

Codex runs on `openai/gpt-6-sol`, `openai/gpt-6-astra`, `openai/gpt-6.1-terra`, `z-ai/glm-5.3`, `moonshotai/kimi-k3.1-pro` or `deepseek/deepseek-v4-pro`.

## Get a key

Create a key in the console under [Keys](https://app.llm.buzz/console/keys). Each agent's page saves it for every new terminal, and also shows how to set it for one terminal session only.

## Pay less, and keep the cache warm

- Add `:floor` to a model's name, such as `z-ai/glm-5.3:floor`, and the model's cheapest provider answers first.
- An agent resends its long context on every turn. llm.buzz keeps a conversation's turns on the provider that holds its cache with nothing to set: Codex names its session in a header, and the other agents' sessions are told apart by how they open. [Prompt caching](/ai-gateway/prompt-caching/) explains what a cached read costs.

## See your agent on Rankings

Coding agents that llm.buzz recognizes by their `User-Agent` are counted under their own name on [Rankings](https://llm.buzz/rankings), with nothing to set.
