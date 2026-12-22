---
title: "Cline, Kilo Code and Roo Code"
description: "Cline, Kilo Code and Roo Code are coding agents in your editor: Cline and Roo Code in VS Code, Kilo Code in VS Code and JetBrains. Each takes an OpenAI-compatible provider in its settings."
sidebar:
  label: "Cline, Kilo Code, Roo Code"
---

Cline, Kilo Code and Roo Code are coding agents in your editor: Cline and Roo Code in VS Code, Kilo Code in VS Code and JetBrains. Each takes an OpenAI-compatible provider in its settings.

## Fill in the provider

Create a key in the console under [Keys](https://app.llm.buzz/console/keys). In Cline or Roo Code, open the extension's settings (the gear in its panel) and fill in:

| Field | Value |
|---|---|
| API Provider | OpenAI Compatible |
| Base URL | `https://api.llm.buzz/api/v1` |
| API Key | Your llm.buzz key |
| Model ID | A name from llm.buzz, such as `anthropic/claude-sonnet-5.5` or `z-ai/glm-5.3` |

In Kilo Code, open Settings, then Providers, and add a custom provider:

| Field | Value |
|---|---|
| Provider ID | `llm-buzz` |
| Display name | llm.buzz |
| Provider API | OpenAI Compatible |
| Base URL | `https://api.llm.buzz/api/v1` |
| API key | Your llm.buzz key |
| Models | A name from llm.buzz, such as `anthropic/claude-sonnet-5.5` |

Model names are matched exactly. Any model with tool calling works, and the [Claude Code](/ai-gateway/claude-code/) page lists sets that were run on llm.buzz.

## Check that it runs on llm.buzz

Ask the agent anything, then open [Logs](https://app.llm.buzz/console/logs) in the console: the request is listed with the model that answered and what it cost.
