---
title: "Get the current key"
description: "The key you send, inference or management, in OpenRouter's current-key shape: its label, limit, limit_remaining and limit_reset, its spend over its life (usage) and in the current UTC day, week and month, expires_at, is_management_key, and is_free_tier, true until your organization has bought credit. A key with a limit has one entry in budgets, whose resets_at says when its period ends (null for a lifetime limit). USD amounts are JSON numbers."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/key`

The key you send, inference or management, in OpenRouter's current-key shape: its `label`, `limit`, `limit_remaining` and `limit_reset`, its spend over its life (`usage`) and in the current UTC day, week and month, `expires_at`, `is_management_key`, and `is_free_tier`, `true` until your organization has bought credit. A key with a limit has one entry in `budgets`, whose `resets_at` says when its period ends (`null` for a lifetime limit). USD amounts are JSON numbers.

## Authorization

Any key, inference or management, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Responses

- `200`: The key, as `{"data": ...}`.
- `401`: No `Authorization` header (`missing_authentication`), or the key is unknown, expired, revoked or disabled (`invalid_key`).

## Request examples

```bash title="curl"
curl https://api.llm.buzz/api/v1/key \
  -H "Authorization: Bearer $LLM_BUZZ_KEY"
```

## Response examples

```json title="200"
{
  "data": {
    "label": "CI key",
    "limit": 5,
    "limit_remaining": 3.75,
    "limit_reset": "monthly",
    "include_byok_in_limit": false,
    "usage": 1.25,
    "usage_daily": 0.5,
    "usage_weekly": 1.25,
    "usage_monthly": 1.25,
    "is_free_tier": false,
    "is_management_key": false,
    "is_provisioning_key": false,
    "expires_at": null,
    "budgets": [
      {
        "scope": "key_limit",
        "limit_usd": 5,
        "spend_usd": 1.25,
        "remaining_usd": 3.75,
        "reset_interval": "monthly",
        "resets_at": "2026-11-01T00:00:00Z"
      }
    ],
    "workspace_id": "default",
    "allowed_data_regions": [
      "global",
      "europe",
      "us"
    ]
  }
}
```

```json title="401"
{
  "error": {
    "code": 401,
    "message": "Missing Authentication header",
    "metadata": {
      "error_type": "authentication",
      "gateway_code": "missing_authentication"
    }
  }
}
```
