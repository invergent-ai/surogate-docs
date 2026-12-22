---
title: "Responses WebSocket"
description: "The same Responses API over a WebSocket, the transport the Codex CLI uses. Send response.create frames; each Responses stream event arrives as one text frame, and a request that fails arrives as an {\"type\": \"error\", ...} frame. The key is checked before the upgrade is accepted. A GET without an upgrade answers 426."
---

<!-- Generated from src/data/ai-gateway/openapi.json by `npm run gateway:api`. Edit the document, not this page. -->

`GET https://api.llm.buzz/api/v1/responses`

The same Responses API over a WebSocket, the transport the Codex CLI uses. Send `response.create` frames; each Responses stream event arrives as one text frame, and a request that fails arrives as an `{"type": "error", ...}` frame. The key is checked before the upgrade is accepted. A `GET` without an upgrade answers 426.

## Authorization

An inference key, as `Authorization: Bearer KEY`.

See [Authentication](/ai-gateway/authentication/) for keys and their limits.

## Parameters

- `Upgrade` (header string, required): `websocket`.

## Responses

- `101`: The connection switches to the WebSocket.
- `401`: No key, or the key is unknown, expired, revoked or disabled.
- `426`: A `GET` without a well-formed upgrade. Clients such as Codex fall back to `POST /api/v1/responses`.

## Response examples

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
