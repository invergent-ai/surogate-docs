---
title: "Get a video job"
description: "One video job of your organization: status is pending, in_progress, completed, failed or expired. A completed job adds unsigned_urls (its content route) and usage, whose cost is in US dollars; a failed or expired one adds error. Polling every few seconds is fine: a poll reads the job and never calls the provider."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/videos/{jobId}`

One video job of your organization: `status` is `pending`, `in_progress`, `completed`, `failed` or `expired`. A completed job adds `unsigned_urls` (its content route) and `usage`, whose `cost` is in US dollars; a failed or expired one adds `error`. Polling every few seconds is fine: a poll reads the job and never calls the provider.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Parameters

- `jobId` (path string, required): The job's `id`, `gen-vid-<unix seconds>-<20 alphanumerics>`.

## Responses

- `200`: The job.
- `401`: No key, or the key is unknown, expired, revoked or disabled.
- `404`: No model has this name, or your key may not call it.

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/videos/{jobId} \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

```json title="200"
{
  "id": "gen-vid-1795120972-aB3dE5fG7hJ9kL1mN3pQ",
  "generation_id": "gen-5f2c1e0a9b8d4c7e6f5a4b3c2d1e0f9a",
  "polling_url": "https://api.llm.buzz/api/v1/videos/gen-vid-1795120972-aB3dE5fG7hJ9kL1mN3pQ",
  "status": "completed",
  "unsigned_urls": [
    "https://api.llm.buzz/api/v1/videos/gen-vid-1795120972-aB3dE5fG7hJ9kL1mN3pQ/content"
  ],
  "usage": {
    "cost": 0.6,
    "is_byok": false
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
