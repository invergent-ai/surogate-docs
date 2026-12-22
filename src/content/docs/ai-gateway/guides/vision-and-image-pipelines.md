---
title: "Vision and image pipelines"
description: "Some models read images and some make them. Here are the models live on llm.buzz for each, with the request shapes for sending an image in and for getting one back."
---

An image pipeline has two halves: a model that reads an image and answers in text, and a model that makes an image from a prompt. Right now 51 models on llm.buzz read images and 9 models make them.

:::note
The figures on this page come from llm.buzz's public catalog, read on 22 December 2026. Models, providers and prices change: [Models](https://llm.buzz/models) lists them as they are now.
:::

## Models that read images

| Model | Input per 1M | Output per 1M | Context |
|---|---|---|---|
| [DeepSeek: DeepSeek V4.1 Flash 1017](https://llm.buzz/models/deepseek/deepseek-v4.1-flash-1017) | $0.0437 | $0.700 | 1M |
| [OpenAI: GPT-5 Nano](https://llm.buzz/models/openai/gpt-5-nano) | $0.0500 | $0.400 | 400K |
| [Qwen: Qwen3.6 35B A3B](https://llm.buzz/models/qwen/qwen3.6-35b-a3b) | $0.0590 | $0.531 | 256K |
| [Tencent: Hy4 flash](https://llm.buzz/models/tencent/hy4-flash) | $0.0700 | $0.281 | 1M |
| [Google: Gemma 4 26B A4B](https://llm.buzz/models/google/gemma-4-26b-a4b-it) | $0.0700 | $0.340 | 256K |
| [Google: Gemini 2.5 Flash Lite](https://llm.buzz/models/google/gemini-2.5-flash-lite) | $0.0800 | $0.320 | 1M |
| [OpenAI: GPT-6 Luna](https://llm.buzz/models/openai/gpt-6-luna) | $0.0800 | $0.400 | 1.1M |
| [Anthropic: Claude Haiku 5.5](https://llm.buzz/models/anthropic/claude-haiku-5.5) | $0.1000 | $0.500 | 1M |
| [Qwen: Qwen3.8 Omni Flash](https://llm.buzz/models/qwen/qwen3.8-omni-flash) | $0.1200 | $0.376 | 1M |
| [OpenAI: GPT-4o-mini](https://llm.buzz/models/openai/gpt-4o-mini) | $0.1200 | $0.480 | 128K |

And 41 more models on [Models](https://llm.buzz/models).

*From the public models list, read 22 December 2026, 10:08 UTC.*

Every provider of a model serves every capability the model declares. Before a provider serves a model that takes images, an automated check sends it a small image and asks about it, and a provider that fails stays out of routing.

## Send an image

On Chat Completions, an image is an `image_url` content part beside the text. The URL is a data URL with the image in base64, or an `https` URL that the provider fetches.

```python
reply = client.chat.completions.create(
    model="deepseek/deepseek-v4.1-flash-1017",
    messages=[{
        "role": "user",
        "content": [
            {"type": "text", "text": "What does this receipt total?"},
            {"type": "image_url", "image_url": {"url": "data:image/png;base64,iVBORw0KGgo..."}},
        ],
    }],
)
```

A data URL keeps its own MIME type, and `detail` is passed on.

An agent that takes screenshots can return them where they belong: a `role: "tool"` message accepts `image_url` parts beside its text. A provider whose tool results are text only gets the image in a user message right after the tool messages.

## Models that make images

| Model | Input | Output | Context |
|---|---|---|---|
| [OpenAI: GPT Image 2](https://llm.buzz/models/openai/gpt-image-2) | $5.00/M | $30.00/M | -- |
| [OpenAI: GPT Image 2.5 Flare](https://llm.buzz/models/openai/gpt-image-2.5-flare) | $5.00/M | $30.00/M | -- |
| [OpenAI: GPT Image 2.5 Sunburst](https://llm.buzz/models/openai/gpt-image-2.5-sunburst) | $5.00/M | $30.00/M | -- |
| [Black Forest Labs: FLUX.2 Pro](https://llm.buzz/models/black-forest-labs/flux.2-pro) | n/a | $0.03/image | -- |
| [Qwen: Qwen Image 3](https://llm.buzz/models/qwen/qwen-image-3) | n/a | $0.03/image | -- |
| [Google: Nano Banana 2 Lite (Gemini 3.1 Flash Lite Image)](https://llm.buzz/models/google/gemini-3.1-flash-lite-image) | n/a | $0.0336/image | -- |
| [Google: Nano Banana 2 (Gemini 3.1 Flash Image)](https://llm.buzz/models/google/gemini-3.1-flash-image) | n/a | $0.0672/image | -- |
| [Black Forest Labs: FLUX.2 Max](https://llm.buzz/models/black-forest-labs/flux.2-max) | n/a | $0.07/image | -- |
| [Google: Nano Banana Pro (Gemini 3 Pro Image)](https://llm.buzz/models/google/gemini-3-pro-image) | n/a | $0.1344/image | -- |

*From the public models list, read 22 December 2026, 10:08 UTC.*

Image generation models answer `POST https://api.llm.buzz/api/v1/images` and `/images/generations`; a chat model that draws returns its images in a chat answer, below.

## Get an image back

An image generation model answers OpenRouter's Image API, `POST https://api.llm.buzz/api/v1/images`, and the OpenAI Images API, `POST https://api.llm.buzz/api/v1/images/generations`, which the OpenAI SDK calls. Neither is streamed, and every image comes back as base64 in `b64_json`.

```bash
curl https://api.llm.buzz/api/v1/images \
  -H "Authorization: Bearer $LLM_BUZZ_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model": "openai/gpt-image-2", "prompt": "A line drawing of a beehive"}'
```

| Field | Values |
|---|---|
| `prompt` | 1 to 32,000 characters. |
| `n` | 1 to 10 images, 1 when omitted, and at most the model's most images per request. |
| `size` | One of the model's sizes, `WIDTHxHEIGHT` or `auto`, or a resolution tier such as `1K` or `2K`. |
| `aspect_ratio`, `resolution` | Pick one of the model's sizes by its ratio or its tier. With no `size`, `aspect_ratio` or `resolution`, the model's first size applies. |
| `quality`, `background`, `output_format` | One of the values the model takes; a model that takes none ignores the field. `output_format` is `png`, `jpeg` or `webp`. |
| `output_compression`, `seed` | Sent only to a model that takes them. |

With your key, `GET https://api.llm.buzz/api/v1/images/models` lists each image model's sizes and the values its fields take. A model priced per image bills each image it returns; a model priced per token bills the input and output tokens the provider reports. A refused call bills nothing, and so does one whose provider answers an error or never receives it. A timeout, or a client that gives up, is charged what the call reserved, since the provider may have made images nobody received: for a model priced per image, the `n` images asked for. So give a slow image a long client timeout. The `provider` object steers the request as on chat, and the [Images docs](/ai-gateway/images/) cover every field, refusal and billing rule.

A model that does not make images through these routes answers 400 `unsupported_capability` on `model`, and its message names `GET /api/v1/images/models`.

## Images in a chat

A Chat Completions model that makes images returns them in `message.images[].image_url.url`, and in `delta.images` while streaming. Each is a complete base64 image. To continue the conversation, send it back as an assistant `image_url` content part. Such a model serves Chat Completions only: Responses and Messages refuse it. A provider that cannot take an assistant image refuses a conversation that sends one back.
