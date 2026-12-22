---
title: "What's new"
description: "What changed on llm.buzz for callers of the API and people choosing a model, newest first."
sidebar:
  label: "What's new"
---

Here is what changed on llm.buzz, newest first. Each change links to the page that explains it.

## December 21, 2026: Notifications

- **A notification center in the console.** A bell beside the account box and a Notifications page list your organization's notices, with an unread count. Each notice opens the page it is about.
- **Notices by email.** Each new notice also arrives by email. Turn emails off for your account under Preferences.
- **For providers.** Review verdicts, what an operator did to your supplier account, and changes to a model you list each reach Notifications, with what changed. See [List your model as a provider](/ai-gateway/guides/listing-your-model-as-a-provider/).

## November 26, 2026: Activity and Logs for busy organizations

- The console's Activity page for a 7, 30 or 90 day window, and its Logs page, load again for organizations with a lot of traffic.

## November 21, 2026: Coding agents on every model

- **Codex on any model.** Codex's default Responses requests are served on every model. A model's reasoning survives tool calls even when a request moves between providers: the provider that wrote it gets it back as it was, another provider gets only its text. See [Reasoning](/ai-gateway/reasoning/) and [Codex](/ai-gateway/codex/).
- **A Codex fix on Claude.** A history that records a function call before its message no longer fails with a 400 on Claude.
- **Coding agents docs.** A [Coding agents](/ai-gateway/coding-agents/) group with setups for [Claude Code](/ai-gateway/claude-code/), [Codex](/ai-gateway/codex/), [OpenCode](/ai-gateway/opencode/) and [Cline, Kilo Code and Roo Code](/ai-gateway/cline-kilo-roo/), for zsh, bash and PowerShell, each with models that were run with it.
- **Setup when you create a key.** The console's key reveal shows copy-ready setup for Claude Code, Codex CLI and OpenCode.
- **Messages** accepts `thinking.block_binding`. See [Messages](/ai-gateway/messages/).

## November 20, 2026: Video generation

- **Video models.** `POST /api/v1/videos` starts a job and answers 202, `GET /api/v1/videos/{jobId}` polls it, and `GET /api/v1/videos/{jobId}/content` downloads the MP4. A job is billed once, per second of video, when its video is delivered. A refused, failed, expired or undelivered job costs nothing. See [Create a video](/ai-gateway/api/create-video/).

## November 18, 2026: Claude Fable 5.2 and Mythos 5.2

- Claude Fable 5.2 and Claude Mythos 5.2 refuse a forced tool choice and a trailing assistant turn. A request that forces a tool on them is served with `auto`, and the change is named in `x-sgr-ignored-parameters`. See [Tools and structured output](/ai-gateway/tools-and-structured-output/).

## October 29, 2026: Large images

- An inline image larger than 5 MiB is served. The only limit llm.buzz sets is the 64 MiB request body; a provider with a narrower limit answers its own 400. See [Images in requests](/ai-gateway/images-in-requests/).
- A provider's verdict on your own content, such as Anthropic's `image exceeds 5 MB maximum`, reaches you as the provider wrote it.

## October 27, 2026: Reasoning across providers

- **A model reasons the same way on every provider.** Your earlier reasoning is replayed to the provider that serves the next turn, and the answer tells you when a fallback could take only its text. See [Reasoning](/ai-gateway/reasoning/).
- **Long prompts.** Where a provider bills long prompts at a higher rate, llm.buzz bills the same. OpenAI, for example, bills a whole request at a higher rate above 272,000 input tokens on its larger GPT-5 and GPT-6 models. See [Pricing and discounts](/ai-gateway/pricing/).
- Chat Completions accepts `seed` instead of refusing it. No provider promises the same answer for the same seed, so it is dropped and named in `x-sgr-ignored-parameters`.

## October 26, 2026: Fairer billing on failures

- A request a provider refused with an error status costs nothing.
- A request that timed out before any token arrived costs nothing.
- Errors speak to you, the caller, and say what to do. See [Errors](/ai-gateway/errors/).
- Messages refuses a `reasoning` object whose `enabled`, `effort` and `max_tokens` disagree.

## October 25, 2026: Embeddings and image generation

- **Embeddings** on `POST /api/v1/embeddings` and **image generation** on `POST /api/v1/images` and `/images/generations`, in OpenRouter's and OpenAI's formats. See [Embeddings](/ai-gateway/embeddings/) and [Images](/ai-gateway/images/).

## October 23, 2026: Directory, Playground and phones

- **The Playground compares up to four models** side by side: chat, with images and reasoning, and audio.
- **Free offers.** A provider discount can reach 100 percent, with a token allowance per organization. See [Pricing and discounts](/ai-gateway/pricing/#free-offers).
- The website and the console work on phones and tablets.
- A speech model's page lists its voices.

## October 22, 2026: Audio, organizations and discounts

- **Speech to text and text to speech** on `/api/v1/audio/transcriptions` and `/api/v1/audio/speech`, priced per second of audio and per character. See [Audio](/ai-gateway/audio/).
- **Organizations.** Members, invites, roles and one credit wallet per organization. See [Authentication](/ai-gateway/authentication/#organizations).
- **Provider discounts.** A provider can run a discount for a set time; `smart` and `cheapest` routing compare the discounted prices, and the endpoints route lists them with `discount`. See [Discounts](/ai-gateway/models-and-routing/#discounts).
- **Prices from provider lists.** Each provider's prices sync from its own published price list. Euro prices are converted to US dollars at the European Central Bank's daily rate plus 3%. See [Which providers serve](/ai-gateway/models-and-routing/#which-providers-serve).
- **Sampling settings a model refuses** are dropped and named in `x-sgr-ignored-parameters`, instead of failing the request. See [Errors](/ai-gateway/errors/).

## October 21, 2026: Smart routing and a longer time limit

- New models start on the `smart` routing preset, which orders providers by price and time to first token together. Every provider passes an automated capability check before it serves. See [How a provider is chosen](/ai-gateway/models-and-routing/#how-a-provider-is-chosen).
- A request can run for 600 seconds, up from 120. A stream cut at the limit ends cleanly and is billed only for what you received. See [API reference](/ai-gateway/api/#time-limit).
- The website searches the whole site from its header, and model pages show modalities and features at a glance.

