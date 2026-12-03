---
title: MCP & Vault
---

The **Model Context Protocol** (MCP) is an open standard for connecting LLMs to external tools and data. Surogate gives you a full MCP client, a proxy that injects credentials, and security scanning for every tool.

You manage MCP servers on the **Skills & Tools → MCP SERVERS tab**, in Develop or Work mode. The **Vault** entry at the top of the left rail takes you to the credential store in **Settings → Vault** (see [Vault](/work/settings/vault/)).

## Architecture

```
Sandbox / Worker
    │
    │  MCP tool call
    ▼
MCP Proxy (separate K8s service)
    │
    │  injects credentials from vault
    ▼
External MCP Server (stdio or HTTP)
```

The proxy is the only thing that handles credentials:

- Sandboxes can only reach the MCP proxy (K8s NetworkPolicy enforces this)
- The proxy holds credentials in memory (fetched from the Vault on connection)
- Outbound calls to MCP servers carry injected headers/args without the sandbox ever seeing secrets

So if you're worried your agent might leak an API key: it can't, because it never has access to keys, even if a prompt injection takes it over completely.

## Two transports

![Registering a remote MCP endpoint](../../../../assets/screenshots/work-configure-add-mcp.png)

The blocks below show the shape of a server's stored config: the same fields the Studio form (or `/api/mcp-servers`) writes into the registry. There's no config file on disk to edit.

### Stdio

The MCP server runs as a subprocess and talks over stdin/stdout. Configuration:

```yaml
mcp_servers:
  github:
    transport: stdio
    command: npx
    args: ["-y", "@modelcontextprotocol/server-github"]
    credential_refs: ["GITHUB_TOKEN"]   # resolved from Vault
    timeout: 120
```

Best for tools you can install locally, like CLIs, and MCP servers shipped as npm packages.

### HTTP / StreamableHTTP

Connect to a remote MCP server over HTTP:

```yaml
mcp_servers:
  jira:
    transport: http
    url: "https://mcp.acme.com/jira"
    auth: oauth
    oauth:
      client_id: "surogates-agent"
      scope: "read write"
    timeout: 120
```

Best for cloud-hosted MCP servers and infrastructure shared across tenants.

## MCP client features

| Feature | Description |
|---|---|
| **Auto-reconnect** | Exponential backoff with up to 5 retries on connection loss |
| **Sampling** | MCP servers can request LLM completions back through the client |
| **Environment filtering** | Only explicitly allowed env vars are passed to stdio servers |
| **Credential stripping** | Secrets are scrubbed from error messages |
| **Per-server timeout** | Configurable per server |
| **Thread safety** | Dedicated background event loop for MCP connections |

## OAuth 2.1 PKCE for protected servers

```
1. Agent needs to call an OAuth-protected MCP tool
2. MCP client checks for cached tokens (on disk)
3. If no valid token:
   a. Start ephemeral localhost HTTP server for redirect
   b. Open browser to authorization URL with PKCE challenge
   c. User approves in browser
   d. Callback server receives authorization code
   e. Exchange code for access + refresh tokens
   f. Store tokens on disk for reuse
4. Attach access token to MCP requests
5. Auto-refresh when token expires
```

Configuration:

```yaml
mcp_servers:
  salesforce:
    url: "https://mcp.salesforce.com/mcp"
    auth: oauth
    oauth:
      client_id: "pre-registered-id"
      client_secret: "secret"
      scope: "api refresh_token"
      redirect_port: 0                # auto-pick available port
      client_name: "Surogates Agent"
      token_dir: "/var/lib/surogates/tokens"
```

## The credential vault

**Settings → Vault** is the project's credential store. Values are write-only: once saved, they're never shown again, and the list API never returns them. The **Vault** entry on the MCP Servers tab links there, and [Vault](/work/settings/vault/) covers the whole tab. An MCP server names entries in its `credential_refs`, and every MCP server in the project can use them.

System-owned credentials (used by platform and system agents) are protected, and the API refuses to delete them (`403`). A credential that a running agent's MCP server still uses can't be deleted until you stop that agent (`409`, in-use conflict).

### How references work

A server config never holds a secret. Instead it has a `credential_refs` array that names Vault entries and says where each value is injected. The short form is a bare name:

```json
"credential_refs": ["GITHUB_TOKEN"]
```

- **stdio** → injected as `env.GITHUB_TOKEN`
- **http** → injected as `headers.Authorization: Bearer <value>`

Use the structured form when the target variable or header differs from the Vault name:

```json
"credential_refs": [
  {"name": "MY_TOKEN", "env": "GITHUB_PERSONAL_ACCESS_TOKEN"},
  {"name": "API_KEY", "header": "X-API-Key"},
  {"name": "AUTH", "header": "Authorization", "prefix": "Bearer "}
]
```

| Field | Notes |
|---|---|
| `name` | Vault entry name (required) |
| `env` | Inject as this environment variable (stdio) |
| `header` | Inject as this HTTP header (http) |
| `prefix` | Added in front of the value, header form only (e.g. `Bearer `) |

With neither `env` nor `header`, the value is injected as an environment variable named after the credential.

You don't have to write these by hand. The Auth dialog on an MCP server writes them for you: **API key** produces `{"name": …, "header": "X-API-Key"}`, **Bearer** produces `{"name": …, "header": "Authorization", "prefix": "Bearer "}`, **OAuth** produces `{"name": …, "env": "CLIENT_SECRET"}`.

At runtime, the proxy looks up each ref in the Vault and injects it into the outbound connection. The sandbox never sees the value, and every lookup is written to the tenant audit log as a `credential.access` entry.

### Encryption

Vault credentials are encrypted at rest with Fernet (AES-128-CBC + HMAC-SHA256). The symmetric key lives in a K8s cluster secret.

## Where MCP servers are registered

![The MCP Servers tab: the vault, the server list, and a server’s transport and exposed tools](../../../../assets/screenshots/work-library-mcp.png)

The registry lives only in the database, in the `mcp_servers` table, which the Studio UI and `/api/mcp-servers` write to. There are no config layers on disk.

Servers are **project (org) scoped**, so every server you register is visible to the whole project. Which ones a session loads depends on the agent. The proxy loads only the servers attached to that agent, so two agents in the same project can get different toolsets from the same registry. Servers that are toggled off are skipped entirely.

The **PLATFORM / ORG / USER** chip on a server row is a label for your own bookkeeping (the REST list can filter on it). It doesn't change who can see the server or the order servers load in.

## Security scanning

Every MCP tool definition is scanned before registration:

| Threat | What it catches |
|---|---|
| **Invisible Unicode** | Zero-width chars, bidi marks in tool names/descriptions |
| **Prompt injection** | Deceptive descriptions that trick the LLM |
| **Hidden HTML** | HTML comments with invisible instructions |
| **Tool poisoning** | Descriptions that manipulate the LLM into dangerous behaviour |
| **Rug-pull** | Tool definitions that change between connections (SHA-256 fingerprinting) |

Tools that fail the scan aren't registered. Scan results go to the tenant audit log:

```sql
SELECT * FROM audit_log
WHERE type = 'mcp.tool_scan'
  AND org_id = $1
ORDER BY created_at DESC;
```

## Rug-pull detection

If a server returns a different tool definition when it reconnects (a different fingerprint), the scanner emits a warning. Usually the upstream MCP server was simply updated, but review the diff before you re-enable it.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/mcp-servers` | List (filter by `project_id`, `enabled`, `layer`) |
| `GET` | `/api/mcp-servers/composio/catalog` | Live Composio toolkit catalog |
| `GET` | `/api/mcp-servers/{id}` | Detail with connected tools |
| `POST` | `/api/mcp-servers` | Add server |
| `PATCH` | `/api/mcp-servers/{id}` | Update config (including the `enabled` toggle) |
| `GET` | `/api/mcp-servers/{id}/in-use` | List agents referencing this server |
| `DELETE` | `/api/mcp-servers/{id}` | Remove server (409 if attached to a running agent) |
| `GET` | `/api/credentials` | List Vault entries (names + timestamps only, never values) |
| `POST` | `/api/credentials` | Store a credential (the same name overwrites, which is how "Update" works) |
| `GET` | `/api/credentials/{name}/in-use` | List MCP servers referencing this credential |
| `DELETE` | `/api/credentials/{name}` | Remove (403 if system-owned, 409 if in use) |

There's no dedicated `/enable` endpoint. Enabling or disabling a server is a `PATCH` that flips the `enabled` flag. Tool security scanning happens in the MCP proxy when tools are discovered, not as a synchronous call on this API. Updating a credential is a `POST` with the same name (the store upserts). There's no `PUT`.

## What's next

See [Hub](/develop/features/hub/) for artifact versioning, [Datasets](/develop/features/datasets/) and [Training](/develop/features/training/) for the training pipeline, and [Use cases](/develop/use-cases/) → "Build an MCP server with OAuth."
