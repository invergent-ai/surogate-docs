---
title: "List image models"
description: "OpenRouter's image model list: one entry per image model your key may call, with architecture (text in, image out), supported_parameters, supports_streaming (always false) and endpoints, the relative URL of its endpoints listing. supported_parameters names each field the model takes with its values: resolution, aspect_ratio, quality, output_format, background and size as enums of the declared values, n and output_compression as ranges, seed as a boolean. OpenRouter lists size as a boolean; here its enum says which sizes the model accepts. A key is required, and the answer is never cached."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/images/models`

OpenRouter's image model list: one entry per image model your key may call, with `architecture` (`text` in, `image` out), `supported_parameters`, `supports_streaming` (always `false`) and `endpoints`, the relative URL of its endpoints listing. `supported_parameters` names each field the model takes with its values: `resolution`, `aspect_ratio`, `quality`, `output_format`, `background` and `size` as enums of the declared values, `n` and `output_compression` as ranges, `seed` as a boolean. OpenRouter lists `size` as a boolean; here its enum says which sizes the model accepts. A key is required, and the answer is never cached.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Responses

- `200`: The image models, as `{"data": [...]}`.
- `401`: No key, or the key is unknown, expired, revoked or disabled.

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/images/models \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

```json title="200"
{
  "data": [
    {
      "id": "qwen/qwen-image-3",
      "name": "Qwen: Qwen Image 3",
      "description": "...",
      "created": 1792900000,
      "architecture": {
        "input_modalities": [
          "text"
        ],
        "output_modalities": [
          "image"
        ]
      },
      "supported_parameters": {
        "aspect_ratio": {
          "type": "enum",
          "values": [
            "1:1",
            "4:3",
            "3:4",
            "16:9",
            "9:16",
            "3:2",
            "2:3"
          ]
        },
        "n": {
          "type": "range",
          "min": 1,
          "max": 6
        }
      },
      "supports_streaming": false,
      "endpoints": "/api/v1/images/models/qwen/qwen-image-3/endpoints"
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
