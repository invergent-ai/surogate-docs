---
title: "Download a video"
description: "A completed job's MP4, streamed from its provider as video/mp4. A job that is not completed yet, or failed, is a 409; one whose provider no longer holds the video is a 410. Downloading bills nothing."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/videos/{jobId}/content`

A completed job's MP4, streamed from its provider as `video/mp4`. A job that is not completed yet, or failed, is a 409; one whose provider no longer holds the video is a 410. Downloading bills nothing.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Parameters

- `jobId` (path string, required): The job's `id`, `gen-vid-<unix seconds>-<20 alphanumerics>`.
- `index` (query integer): 0, the job's one video.

## Responses

- `200`: The MP4.
- `400`: A field is missing or malformed (`invalid_request`, with `metadata.param`), or the model cannot do what the request asks (`unsupported_capability`).
- `401`: No key, or the key is unknown, expired, revoked or disabled.
- `404`: No model has this name, or your key may not call it.
- `409`: The `Idempotency-Key` was used before. `idempotency_replay_unavailable`: the first request was accepted, and its answer is not stored where this retry arrived, so it was not run again; retry with the same key after a short backoff first, when the first call got no answer, and send a new key to run the request again (it is billed again) or after an error answer. `idempotency_conflict`: the key came with a different body; use a new key for each distinct request. Neither runs the request again.

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/videos/{jobId}/content \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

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
