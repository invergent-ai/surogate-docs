---
title: "Create a video"
description: "OpenRouter's Video API: submit one clip from a text prompt. The answer is **202** with the job object; poll GET /api/v1/videos/{jobId} until its status is completed, then download the MP4 from GET /api/v1/videos/{jobId}/content. A field left out takes the model's default, and a value the model does not serve is a 400 that lists the served values. With an Idempotency-Key, a retry with the same body answers the same job and starts nothing; another body under the key is a 409. A job bills once, per second of video, when its video is delivered; a refused, failed, expired or undelivered job bills nothing. GET /api/v1/videos/models lists the video models your key can call and the values each takes."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`POST https://api.llm.buzz/api/v1/videos`

OpenRouter's Video API: submit one clip from a text prompt. The answer is **202** with the job object; poll `GET /api/v1/videos/{jobId}` until its `status` is `completed`, then download the MP4 from `GET /api/v1/videos/{jobId}/content`. A field left out takes the model's default, and a value the model does not serve is a 400 that lists the served values. With an `Idempotency-Key`, a retry with the same body answers the same job and starts nothing; another body under the key is a 409. A job bills once, per second of video, when its video is delivered; a refused, failed, expired or undelivered job bills nothing. `GET /api/v1/videos/models` lists the video models your key can call and the values each takes.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Parameters

- `Idempotency-Key` (header string): Replays the same job for a retry with the same body.

## Body

`application/json`, required.

- `model` (string, required): A video model's public name, such as `google/veo-3.1-fast`.
- `prompt` (string, required): What the clip shows, up to 32,000 characters.
- `duration` (integer): Whole seconds the model declares.
- `resolution` (string): A resolution the model declares, such as `720p`.
- `aspect_ratio` (string): A ratio the model declares, such as `16:9`.
- `size` (string): A size the model declares, `WIDTHxHEIGHT`, which names its resolution and ratio.
- `generate_audio` (boolean): Whether the clip has an audio track: `false` is refused on a model that always makes audio, `true` on one that never does.
- `seed` (integer): Forwarded only to a model that takes it.

## Responses

- `202`: The job, `pending`. The `X-Generation-Id` header names its generation record.
- `400`: A field is missing or malformed (`invalid_request`, with `metadata.param`), or the model cannot do what the request asks (`unsupported_capability`).
- `401`: No key, or the key is unknown, expired, revoked or disabled.
- `402`: Your balance is spent and the model is not free, or the request could cost more than your balance.
- `404`: No model has this name, or your key may not call it.
- `409`: The `Idempotency-Key` was used before. `idempotency_replay_unavailable`: the first request was accepted, and its answer is not stored where this retry arrived, so it was not run again; retry with the same key after a short backoff first, when the first call got no answer, and send a new key to run the request again (it is billed again) or after an error answer. `idempotency_conflict`: the key came with a different body; use a new key for each distinct request. Neither runs the request again.
- `429`: Providers are throttling, or the model is at capacity (`unavailable_route`): retry after `Retry-After` seconds. Or a free offer's allowance is used (`free_allowance_exceeded`): your organization's tokens, or your key's requests per minute. Choose a paid model, or for the per-minute limit retry after `Retry-After` seconds.

## Request examples

```bash title="curl"
curl -X POST https://api.llm.buzz/api/v1/videos \
  -H "Authorization: Bearer $LLM_BUZZ_KEY" \
  -H "Content-Type: application/json" \
  -d '{
  "model": "google/veo-3.1-fast",
  "prompt": "A red panda rides a skateboard down a hill.",
  "duration": 4,
  "aspect_ratio": "16:9"
}'
```

## Response examples

```json title="202"
{
  "id": "gen-vid-1795120972-aB3dE5fG7hJ9kL1mN3pQ",
  "generation_id": "gen-5f2c1e0a9b8d4c7e6f5a4b3c2d1e0f9a",
  "polling_url": "https://api.llm.buzz/api/v1/videos/gen-vid-1795120972-aB3dE5fG7hJ9kL1mN3pQ",
  "status": "pending"
}
```

```json title="400"
{
  "error": {
    "code": 400,
    "message": "...",
    "metadata": {
      "error_type": "invalid_request",
      "gateway_code": "invalid_request",
      "param": "messages"
    }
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

```json title="402"
{
  "error": {
    "code": 402,
    "message": "...",
    "metadata": {
      "error_type": "payment_required",
      "gateway_code": "insufficient_credits"
    }
  }
}
```

```json title="404"
{
  "error": {
    "code": 404,
    "message": "The requested model does not exist or is not granted to this key. GET /api/v1/models lists the model aliases available to this key.",
    "metadata": {
      "error_type": "not_found",
      "gateway_code": "model_not_found",
      "param": "model"
    }
  }
}
```

```json title="409"
{
  "error": {
    "code": 409,
    "message": "...",
    "metadata": {
      "error_type": "invalid_request",
      "gateway_code": "idempotency_replay_unavailable",
      "param": "Idempotency-Key"
    }
  }
}
```

```json title="429"
{
  "error": {
    "code": 429,
    "message": "...",
    "metadata": {
      "error_type": "rate_limit_exceeded",
      "gateway_code": "unavailable_route"
    }
  }
}
```
