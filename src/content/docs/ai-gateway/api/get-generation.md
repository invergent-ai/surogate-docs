---
title: "Get a generation"
description: "One finished request's record and cost, by its generation ID: the X-Generation-Id an image or audio answer carries, or for any request gen- and the 32 hex digits of its x-request-id, which is request- and the same digits. It reads any finished request of your key's organization. total_cost and usage are what you were charged in US dollars; api_type is completions (Chat Completions, Responses and Messages), embeddings, image, stt or tts. Never cached."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/generation`

One finished request's record and cost, by its generation ID: the `X-Generation-Id` an image or audio answer carries, or for any request `gen-` and the 32 hex digits of its `x-request-id`, which is `request-` and the same digits. It reads any finished request of your key's organization. `total_cost` and `usage` are what you were charged in US dollars; `api_type` is `completions` (Chat Completions, Responses and Messages), `embeddings`, `image`, `stt` or `tts`. Never cached.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Parameters

- `id` (query string, required): The generation ID, such as `gen-` and 32 hex digits.

## Responses

- `200`: OpenRouter's `GenerationResponse`, as `{"data": ...}`, with `model`, `provider_name`, `latency` and `generation_time` in milliseconds, and `data_region` (`europe` for a provider in the EU, else `global`).
- `400`: No `id` (`invalid_parameter` on `id`).
- `401`: No key, or the key is unknown, expired, revoked or disabled.
- `404`: Another organization's ID, a malformed one, or one whose request has not finished.

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/generation \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

```json title="200"
{
  "data": {
    "id": "gen-...",
    "model": "hexgrad/kokoro-82m",
    "api_type": "tts",
    "provider_name": "DeepInfra",
    "total_cost": 0.00002277,
    "is_byok": false,
    "upstream_inference_cost": null
  }
}
```

```json title="401"
{
  "error": {
    "code": 401,
    "message": "A valid gateway Bearer key is required. Send the virtual key as 'Authorization: Bearer <key>'.",
    "metadata": {
      "error_type": "authentication",
      "gateway_code": "invalid_key"
    }
  }
}
```
