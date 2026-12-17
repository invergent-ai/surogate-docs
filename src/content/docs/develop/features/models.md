---
title: Models
sidebar:
  label: Models
---

On the Models page you register and serve the LLM endpoints your agents call. Click **+ Deploy model** at the top of the page to start. You pick a source, fill in a short form for it, and land on the model's detail page, where you configure and start it.

## The four sources

![Deploying a model: local hub, Hugging Face, OpenRouter, or any OpenAI-compatible URL](../../../../assets/screenshots/dev-models-deploy-sources.png)

The deploy flow opens with **"Where is the model coming from?"** and four cards:

| Source | What it is | When to use |
|---|---|---|
| **Local Hub** | A model already in your tenant's Hub | A model you trained (see [Local Hub](#local-hub)) |
| **Hugging Face** | Pull a public model from the HF Hub by repo and revision | Public bases, quantized variants |
| **OpenRouter** | Use OpenRouter as the backing endpoint | Mix commercial models through one key |
| **URL** | Any OpenAI-compatible endpoint | Your own vLLM server, Anthropic, OpenAI direct, etc. |

The sources fall into two groups. **Local Hub** and **Hugging Face** are *served* models: Surogate provisions GPUs and runs an inference server (vLLM / llama.cpp) for them, so you start and stop them. **OpenRouter** and **URL** are *proxy* models: Surogate just forwards requests to an endpoint someone else runs. There's no GPU and no CONFIG compute step, and you can use them as soon as you save.

Every form ends with a **Display name** and a **Deploy →** button. The display name is what the models list and your agents show, and it defaults to the last path segment of what you picked. The back arrow takes you to the source picker, and **Cancel** to the models overview.

### Local Hub

Serve a model that's already in your hub. This is how a trained model gets into Models, because a finished run is never added here on its own. On the run's page, click **Publish to Hub** (for a LoRA run, also **Merge** or **Promote** it, see [Header actions](/develop/features/training/#header-actions)), then add it here.

| Field | Required | Notes |
|---|---|---|
| **Model** | yes | Dropdown of the `model`-type repos in your hub. Empty state: "No models in your hub yet." |
| **Revision** | — | A commit or tag in that repo. The dropdown groups **Branches** and **Tags** (each shows its short commit) and defaults to the repo's default branch. |
| **Display name** | — | e.g. `support-sft-001`. |

Registered with source `local_hub` and a `hub_ref` of `repo@revision`.

### Hugging Face

![The Hugging Face source: repository, revision and the display name agents will see](../../../../assets/screenshots/dev-models-hf-form.png)

Pull a public base model or fine-tune from the HF Hub.

| Field | Required | Notes |
|---|---|---|
| **Repository** | yes | Type ≥3 characters to search HF, or paste a repo id directly (`owner/name`, e.g. `Qwen/Qwen2.5-Coder-7B`). |
| **Revision** | — | Branch, tag, or commit. The dropdown lists the repo's refs (grouped Branches / Tags) and defaults to `main`. |
| **Quantization** | — | Segmented control: **fp16 · int8 · int4 · GGUF**. Lower precision uses less GPU memory, at slightly lower quality. |
| **Display name** | — | e.g. `qwen2.5-coder-7b`. |

Registered with source `huggingface`, the chosen `quantization`, and a `revision` in the serving config when it isn't `main`.

### OpenRouter

![The OpenRouter source: the model id field autocompletes against the catalogue, with context sizes](../../../../assets/screenshots/dev-models-openrouter-form.png)

Point at a model hosted by OpenRouter and use it as the backing endpoint.

| Field | Required | Notes |
|---|---|---|
| **Model id** | yes | Type to filter OpenRouter's catalog (it shows each model's context length) or paste an id, e.g. `openai/gpt-4o`, `anthropic/claude-3.5-sonnet`. |
| **OpenRouter API key** | yes | Picked from the Vault (see [The key picker](#the-key-picker)). **Deploy** stays off until you choose one. |
| **Display name** | — | e.g. `gpt-4o (judge)`. |

Registered with source `openrouter`, engine `openrouter`, and a reference to the Vault key you picked in the serving config. This is a proxy model: no GPU, no serving config.

This source always uses OpenRouter's global address, `openrouter.ai`. To keep requests in the EU, use the **URL** source as described next.

#### OpenRouter with EU routing

OpenRouter has a separate address, `eu.openrouter.ai`, that processes prompts and answers only in Europe (for OpenRouter, that means the EU/EEA, the UK and Switzerland). To use it, add the model with the [URL](#url) source instead of the OpenRouter one:

| Field | Value |
|---|---|
| **Endpoint URL** | `https://eu.openrouter.ai/api/v1` (copy it in full, including `/api/v1`) |
| **Model name** | The OpenRouter model id, e.g. `anthropic/claude-sonnet-5.5` |
| **API key** | Your OpenRouter key, from the Vault |
| **Context window** | The model's context length on OpenRouter. Blank means 128K. |

Then pick the model in the agent's **Model** tab and send a test message in a new chat. A URL model is listed as available even if its address or key is wrong, so only a real message confirms the setup.

Before you start:

- **Your OpenRouter plan.** OpenRouter offers EU routing on its Business and Enterprise plans.
- **The model.** Not every model is available in the EU. See [OpenRouter's EU list](https://openrouter.ai/models?region=eu). A model that isn't on it returns an error and is never sent outside the region.

See [OpenRouter's in-region routing guide](https://openrouter.ai/docs/guides/features/in-region-routing) for what it covers and which features it excludes.

:::caution[This covers one model, not the whole agent]
The agent's other models (Summary, Vision, Image and Video) and its knowledge bases have their own model settings, so change those too. For features with no model setting, such as search inside knowledge bases, ask your administrator which provider they use.
:::

### URL

Point at any OpenAI-compatible endpoint you already run.

| Field | Required | Notes |
|---|---|---|
| **Endpoint URL** | yes | Your vLLM, OpenAI, Anthropic, or any OpenAI-compatible server, e.g. `https://expert-pool.your-cluster.svc:8000/v1`. |
| **Model name** | — | Passed verbatim to the endpoint (e.g. `expert-router`). |
| **API key** | — | Optional. Picked from the Vault (see [The key picker](#the-key-picker)). |
| **Context window** | — | How many tokens the model accepts, as a whole number. Agents compact their context to fit it. Leave it blank for 128K. |
| **Display name** | — | e.g. `expert-pool`. |

Registered with source `url`, engine `openai_compat`, and the endpoint (plus a reference to the Vault key, if you picked one) in the serving config. This is a proxy model too, so you can use it straight away.

### The key picker

On OpenRouter and URL models the API key is a dropdown of the keys in your project's [Vault](/work/settings/vault/), not a text box. The model stores only a reference to the key, never its value. The choices are:

- **Select a key** (OpenRouter) or **No key** (URL): none chosen.
- Each Vault key by name, with the agent that uses it when there is one. Keys that belong to a single agent's own account aren't offered.
- **+ New key…**: asks for a name and value. **Save** adds the key to the Vault and selects it.

If a key is removed later, the reference shows as **(missing)** until you pick another. The server refuses a deploy or save that names a key that isn't in the Vault. The same picker appears on a proxy model's **Config** tab as **API key**, next to **Context window**, and you can change both there later.

## The model detail page

![A served model: its status, throughput and latency counters, deployment info, connected agents and model card](../../../../assets/screenshots/dev-models-detail.png)

After deploying, you land on the model's detail page. The header shows the display name, a source badge and a status pill: `Creating` (amber), `Serving` (green), `Stopped`, or `Error`. Proxy models always show a `Proxy` pill. The pencil next to the name (**Rename**) lets you edit it in place. Press Enter or click away to save, or Esc to cancel. Saving an empty name restores the old one. Renaming changes only the display name and needs the editor role or higher. Viewers can open **Rename**, but the save is refused. The action buttons sit top-right: **Stop** / **Start** (or **Restart** after an error), **View job** (jumps to the serving job in the workload queue) and **Delete**. Once a served model is up, a green **"Serving — ready to use"** banner offers to switch it on for an agent.

The page has up to six tabs.

### Overview

- **KPIs:** Throughput (tok/s), Avg Latency (ms), Queue Depth, Requests (24h), each with a sparkline.
- **GPU Resources** (served models, while running): GPU-utilization and VRAM gauges, plus GPU type/count, VRAM used/total, tensor-parallel size and batch size. Shows "no GPU allocated" when stopped.
- **Deployment Info:** replicas (current / desired), engine, quantization, context window, namespace, uptime, error rate, last deploy, deployed-by.
- **Connected Agents**, **Tokens (24h)** (input → output), and a **Model Card** (family, parameters, base, hub ref).

### Performance

A period selector (**Last hour / Last 24h / Last 30d**) controls five KPIs (Tokens/sec, Avg Latency, Total Tokens, Requests, Success Rate), sparkline charts for throughput / latency / total tokens / requests, and a breakdown of prompt versus completion tokens.

### Config

![The Config tab: generation defaults with presets, and the serving parameters passed to the backend](../../../../assets/screenshots/dev-models-config.png)

The serving configuration. For **served** models it has three parts:

- **Deployment configuration**
  - **Compute**: pick a provider and instance offer (or a Modal GPU). `kubernetes` and `ssh` back-ends use pre-existing nodes and skip the offer picker.
  - **Engine**: **vLLM** or **llama.cpp**. Modal serving is vLLM-only.
- **Generation defaults**: presets (Default / Creative / Precise / Code) plus editable rows: temperature, topP, topK, maxTokens, repetitionPenalty, stopSequences.
- **Serving parameters**: engine flags as key/value rows. vLLM starts with `max_model_len`, `tensor_parallel_size`, `gpu_memory_utilization`, `quantization`, `enforce_eager`, `attention_backend`, `reasoning_parser` and `tool_call_parser`. llama.cpp starts with `ctx_size`, `threads` and `reasoning_format`. You can add any parameter you like, and each is passed to the serving command as `--kebab-cased-key`. On Modal, an extra card exposes snapshot mode (CPU+GPU / CPU / off), the scale-to-zero window, the startup timeout, and max concurrent requests per replica.

To start, you only need **Engine** and **Compute**. Quantization can stay unset. The yellow **"Required before serving"** note names the same two. Settings are locked while the model is serving or starting: **Stop to edit**.

**Proxy** models (OpenRouter / URL) have no compute or engine to configure. CONFIG only has generation defaults and the endpoint/API-key serving fields, and it never locks.

### Conversations

Sessions that used this model, which you can filter and search. It's a good way to see how the model handles real production traffic.

### Fine-tunes

Served models only. Lists the fine-tuned models built on this base, each with its training run, success rate and status. The **+ NEW FINE-TUNE** button launches another training run from this base.

### Playground

Send prompts to the model right from the detail page. Proxy models work straight away. A served model has to be running first, or you'll see a "start to test" prompt.

## Starting a model

![The models list, filterable by source and status](../../../../assets/screenshots/dev-models-list.png)

**Start** stays disabled until CONFIG is complete. For served models, that means an engine plus a GPU (or a `kubernetes`/`ssh`/llama.cpp setup where the GPU is resolved at schedule time). Then:

1. Click **Start** and confirm.
2. The platform provisions compute on the selected backend: dstack (Kubernetes / cloud) or Modal.
3. The model is downloaded, loaded and exposed at an endpoint.
4. The status moves from `creating` to `serving`, usually in 1–10 minutes. Downloading from HF and loading can be slow, and you pay while it runs.

The endpoint is then available to your agents (through each agent's model selection) and to any skill that references it.

## Stopping a model

**Stop** drops the model's replicas to 0, and the endpoint stops responding. The model record is kept, so **Start** brings it back. Model files are cached, so it usually doesn't download again.

## Scaling replicas

Studio has no replica control. The REST API stores a replica count: `POST /api/models/{id}/scale` with a `replicas` count (editor role or higher). It's refused (400) unless the model is serving, and it doesn't resize the running deployment. The new count takes effect the next time the model is stopped and started.

## Connecting a model to an agent

Open the agent, go to CONFIG → Model, and pick the model from the dropdown.

- New sessions use the new model.
- In-progress sessions keep their old model (session-start freeze).

The **"Switch on for an agent →"** button on a serving model's banner takes you straight there.

## Models for experts

A served model can also power an **expert**: a skill (`type: expert`) that the base LLM hands work to when a request matches its trigger. The expert runs its own small agent loop on this model and passes the answer back. That way you can put an LLM that's specialised in one thing (a fine-tuned coder, a domain classifier) inside an ordinary agent. The expert references the model and its endpoint, and it can't be activated until the model is serving. See [Skills & Experts](/develop/features/skills-and-experts/) for the expert setup.

## BYO LLM

If you'd rather use your own provider for everything instead of Surogate-served models, enable **BYO LLM** in Settings → Billing. Your agents send LLM calls to your own provider and you pay them directly. Surogate charges only for platform usage. See [BYO LLM](/develop/features/byo-llm/).

## REST API

All routes are mounted at `/api/models`.

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/models` | List models (filters: `project_id`, `status`, `search`, `limit` ≤ 200) |
| `GET` | `/api/models/{id}` | Model detail |
| `POST` | `/api/models` | Register a model (any source) |
| `PATCH` | `/api/models/{id}` | Update serving / generation config |
| `POST` | `/api/models/{id}/start` | Provision and serve |
| `POST` | `/api/models/{id}/stop` | Drop replicas |
| `POST` | `/api/models/{id}/restart` | Restart a serving model |
| `POST` | `/api/models/{id}/scale` | Store the replica count for the next start |
| `GET` | `/api/models/{id}/in-use` | Active + historical references to the model |
| `DELETE` | `/api/models/{id}` | Unregister (409 if anything still references it) |
| `GET` | `/api/models/artifacts` | List indexed model artifacts (filters incl. `project_id`, `hub_repo`, `hub_ref`, `source_kind`, `limit` ≤ 500) |
| `GET` | `/api/models/artifacts/{artifact_id}/lineage` | Artifact plus its parents/children |
| `POST` | `/api/models/artifacts/{adapter_id}/merge` | Merge an adapter into its base and publish to the hub |
| `POST` | `/api/models/artifacts/{adapter_id}/promote` | Promote train-time-merged weights into their own repo |

## What's next

See [Skills](/develop/features/skills-and-experts/) to reference a served or fine-tuned model from a skill, and [Training](/develop/features/training/) to produce a fine-tuned model of your own.
