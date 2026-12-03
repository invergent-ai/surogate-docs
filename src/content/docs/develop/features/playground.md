---
title: Playground
sidebar:
  label: Playground
---

The Playground is a chat window for any model that's currently serving. Send it a prompt and watch the reply stream in. It's the quickest way to sanity-check a model or a fine-tune before you wire it into an agent.

Open it from the Develop sidebar, or go straight to a model with `/studio/playground?modelId=<model>`. The Models page links here this way.

## Only serving models appear

![The playground: a served model answering, with the parameters panel beside it](../../../../assets/screenshots/dev-playground.png)

The model picker lists **only models that are serving**: models whose status is `running`, plus proxy (BYO-LLM) models. Anything that isn't being served is hidden.

If nothing is serving, the page says "Start a model to use the playground." and shows an **OPEN MODELS →** button that takes you to `/studio/models`. Start a model there, then come back.

## Picking a model

A dropdown at the top shows the selected model, with a green "serving" dot. Open it to switch to any other serving model.

- If you arrived through `?modelId=`, that model is pre-selected, as long as it's serving.
- When the Playground is embedded elsewhere with a locked model, the picker is read-only and shows just the model name.
- Switching models **starts a fresh chat**. The previous model's conversation isn't carried over.

## Chatting

The center pane is a chat thread. Type a prompt and the model streams its answer token by token. Each model keeps its own thread history.

## Parameters panel

![Temperature, top-p, top-k, max tokens and repetition penalty, with presets below](../../../../assets/screenshots/dev-playground-parameters.png)

The **Parameters** panel on the right controls sampling. Each parameter is a slider:

| Parameter | Range | Step |
|---|---|---|
| **Temperature** | 0 – 2 | 0.05 |
| **Top P** | 0 – 1 | 0.05 |
| **Top K** | 1 – 100 | 1 |
| **Max Tokens** | 64 – 16384 | 64 |
| **Repetition Penalty** | 1.0 – 2.0 | 0.05 |

## Presets

Below the sliders is a row of **Presets**. Click one to apply a set of sampling settings and a matching system prompt in one go. The active preset is highlighted, and each button shows its temperature (`t=…`).

| Preset | Temp | Style |
|---|---|---|
| **Default** | 0.7 | General helpful assistant |
| **Creative** | 1.0 | Imaginative, vivid writing |
| **Precise** | 0.1 | Factual, concise, verified-only |
| **Code** | 0.2 | Clean, documented code with step-by-step reasoning |
| **CX Agent** | 0.3 | Empathetic customer-support persona |

## How it relates to deployed models

The Playground talks to the same served endpoint your agents would use, and it doesn't deploy or change anything. Think of it as a scratchpad for trying prompts and tuning sampling against a live model. To make a model available here, serve it from [Models](/develop/features/models/).
