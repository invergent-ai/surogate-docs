---
title: "List video models"
description: "OpenRouter's video model list: one entry per video model your key may call, with the durations, resolutions, aspect ratios and sizes it serves, whether it makes audio and takes seed, and pricing_skus, its price per second in US dollars in OpenRouter's SKU names (duration_seconds_with_audio, or one per resolution such as duration_seconds_720p). A key is required, and the answer is never cached."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/videos/models`

OpenRouter's video model list: one entry per video model your key may call, with the durations, resolutions, aspect ratios and sizes it serves, whether it makes audio and takes `seed`, and `pricing_skus`, its price per second in US dollars in OpenRouter's SKU names (`duration_seconds_with_audio`, or one per resolution such as `duration_seconds_720p`). A key is required, and the answer is never cached.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Responses

- `200`: The video models, as `{"data": [...]}`.
- `401`: No key, or the key is unknown, expired, revoked or disabled.

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/videos/models \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

```json title="200"
{
  "data": [
    {
      "id": "google/veo-3.1-fast",
      "canonical_slug": "google/veo-3.1-fast",
      "hugging_face_id": null,
      "name": "Google: Veo 3.1 Fast",
      "created": 1795120972,
      "description": "...",
      "supported_resolutions": [
        "720p"
      ],
      "supported_aspect_ratios": [
        "16:9",
        "9:16"
      ],
      "supported_sizes": [
        "1280x720",
        "720x1280"
      ],
      "supported_durations": [
        4,
        6,
        8
      ],
      "supported_frame_images": null,
      "upscale_factor": null,
      "creativity": null,
      "generate_audio": true,
      "seed": false,
      "pricing_skus": {
        "duration_seconds_with_audio": "0.15825"
      },
      "allowed_passthrough_parameters": []
    }
  ]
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
