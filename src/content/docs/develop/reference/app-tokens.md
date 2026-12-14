---
title: App tokens
---

An app token lets an outside app, such as [Superstar](/superstar/), manage agents, skills, Vault entries and MCP servers in one project without your login. It looks like `sk-app-…`.

A token is bound to one project. It acts as the person who created it, so your project role still applies to every request it makes.

## Who can create one

You need the **editor** role in the project. A viewer can't create a token there.

## Create a token

There's no screen for app tokens in Studio yet. You create and manage them through the API, signed in as yourself:

```http
POST /api/app-tokens
Content-Type: application/json

{
  "project_id": "<project id>",
  "name": "Superstar",
  "scopes": ["agents:write", "skills:write"],
  "expires_in_days": 90
}
```

| Field | Meaning |
|---|---|
| `project_id` | The project the token is bound to. |
| `name` | A label for the token, 1 to 255 characters. |
| `scopes` | At least one scope from the [list below](#scopes). An unknown scope is refused with 422. |
| `expires_in_days` | Optional, 1 to 3650. Leave it out and the token never expires. |

The response includes the raw token in `token`. It's shown only this once. Surogate stores only a hash of it, so copy it straight away. If you lose it, revoke the token and create a new one.

## Scopes

A scope opens a fixed set of routes. A `:write` scope also grants the matching `:read` scope, so `agents:write` covers `agents:read` too.

| Scope | What it allows |
|---|---|
| `agents:read` | List agents, read one, and list the MCP servers attached to an agent. |
| `agents:write` | Create and edit agents, start and stop them, and attach or detach skills and MCP servers. |
| `agent-keys:write` | Create, list and revoke an agent's API keys. |
| `skills:read` | List skills, read one, read its files and tags. |
| `skills:write` | Create and edit skills, write and delete their files, and publish them. |
| `credentials:read` | List Vault entries. |
| `credentials:write` | Add, update and delete Vault entries. |
| `mcp:read` | List MCP servers and read one. |
| `mcp:write` | Add, edit and delete MCP servers. |
| `scheduled-work:read` | List an agent's [scheduled work](/work/tools/scheduled-work/). |
| `browser-profiles:read` | List an agent's [browser profiles](/develop/features/browser-profiles/), and the logins its runs may use. |

## How a token is checked

The app sends the token as a bearer token: `Authorization: Bearer sk-app-…`. Each request goes through these checks:

- The route must be one a scope opens. Any other route refuses an app token with 401, including the app token routes themselves, so a token can't create more tokens.
- The token must be live. A revoked or expired token gets 401, and so does a token whose creator's account is deactivated.
- The token must hold the route's scope, or the matching `:write` scope. If not, it gets 403.
- The request must name the token's project and no other. It names a project with a `project_id` query parameter, or with the id of an agent, skill or MCP server, in the path or in the query. A request that names no project, or another project, gets 403.

After that, the route runs its usual role check for the token's creator.

## List and revoke tokens

| Request | What it does |
|---|---|
| `GET /api/app-tokens` | Lists the tokens you created, newest first, revoked ones included. Add `?project_id=` to show one project. The raw token is never returned. |
| `GET /api/app-tokens/self` | Called with the app token itself. Returns its project, scopes and expiry, so an app can check what it holds. |
| `DELETE /api/app-tokens/{id}` | Revokes one of your tokens. It stops working at once. |

You can only list and revoke tokens you created yourself.
