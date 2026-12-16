---
title: Agents
---

The Agents page in Develop mode is the busiest screen in the platform, and every setting on it changes how your agent behaves. This page walks through each tab.

For a lighter walk-through aimed at operators, see [Work mode → Run an agent](/work/workflow/run-agent).

## The agent's anatomy (recap)

An agent bundles six things, configured through six tabs (five on enterprise installations, which have no **MONETIZE** tab):

| Tab | What lives here |
|---|---|
| **OVERVIEW** | Four 24h stat cards (requests, error rate, latency incl. p95, tokens) and four hourly bar charts, a Conversations card for the last 7 days (Sessions, Resolved, Flagged, and Time worked when available), and the Connected skills/MCPs card. |
| **KNOWLEDGE & TOOLS** | Attach and detach Skills, Knowledge Bases and MCP Servers, with a DETACH button per row and an ATTACH dropdown. |
| **USERS** | Per-agent end-user accounts. Add Web users, set passwords or SSO, manage display names. |
| **CHANNELS** | Web (always on), Slack (credentials, threading, mentions), Telegram (Bot token, DM/group toggles), WhatsApp (access token, app secret, Business Account ID), Website widget (publishable key, allowed origins, embed code, session message cap). |
| **MONETIZE** | Charge end users for access to the agent. See [Monetize your agents](/work/monetize/). |
| **CONFIG** | Persona (SOUL.md), Tool Access, Web & Browser Egress, EU AI Act Transparency, Saga, Session Reset, Environment Variables. |

There are also three action buttons:

- **CHAT**: open a new chat session
- **STOP / START**: turn the agent off or back on (see [STOP and START](#stop-and-start))
- **DELETE**: delete the agent (see [DELETE confirmation](#delete-confirmation)). Refused while an unfinished synthetic-data run targets it, and for system agents

## Persona — SOUL.md

![The Identity tab, where SOUL.md is edited](../../../../assets/screenshots/work-configure-identity.png)

SOUL.md is up to 20,000 characters of Markdown placed at the top of every system prompt for this agent. Here's an example:

```markdown
# Acme Support Agent

You are the Acme Corp customer support assistant. You speak in the
first person plural ("we") when referring to Acme. You never disclose
internal ticket IDs to users.

Tone: warm, concise, technically literate. Avoid corporate boilerplate.

## Things you can do
- Look up an account by email
- Explain product features and pricing
- Open a support ticket
- Refund up to $100 without human approval (use the refund tool)

## Things you must not do
- Disclose another customer's information
- Make legally binding statements
- Promise feature delivery dates

When in doubt, say: "Let me get a human on this" and call the
`escalate` skill.
```

SOUL.md is the place for:

- **Identity**: who the agent is and what role it plays
- **Voice**: tone, "we" or "I", how formal to be
- **Boundaries**: what the agent does and doesn't do
- **Escalation**: when to hand over to a human

Keep these out of SOUL.md:

- Procedures ("when given X, do Y") belong in **skills**
- Lists of facts belong in **knowledge bases**
- Tool instructions belong in skills or the [tool catalog](/develop/reference/tool-catalog/)
- Secrets go in the [Vault](/develop/features/mcp-and-vault/)

For safety, SOUL.md content passes through `scan_context_content` before it's injected. It checks 12 prompt-injection patterns, including jailbreak phrases, hidden-instruction markers, role-override attempts and invisible Unicode. Anything it detects is stripped out.

## Tool Access

Tool Access has two lists:

- **Allowed Tools**: only these tools are visible to the LLM
- **Denied Tools**: these are blocked, even if they're on the allowlist

Deny beats allow. See the [Tool catalog](/develop/reference/tool-catalog/) for all 40+ built-in tools.

For suggested starting points by agent type, see the [Build phase](/develop/loop/build/).

## Knowledge & Tools tab

This tab handles three kinds of resources. Click + ATTACH to add one and X to remove it.

| Category | What it is |
|---|---|
| **Skills** | Reusable prompt-based behaviours. See [Skills & Experts](/develop/features/skills-and-experts/). |
| **Knowledge Bases** | Curated document collections. See [Knowledge Bases](/develop/features/knowledge-bases/). |
| **MCP Servers** | Connectors to external systems. See [MCP & Vault](/develop/features/mcp-and-vault/). |

Order matters for skills. They're attached in the order listed, and the LLM sees them in that order in `skills_list` results.

When several skills share a name, precedence decides which one wins: **user-specific overrides org-wide overrides platform-default**.

## CHANNELS tab — multi-channel deployment

Sections for [Web](/work/channels/web/) (always on), [Slack](/work/channels/slack/), [Telegram](/work/channels/telegram/), [WhatsApp](/work/channels/whatsapp/) and the [Website widget](/work/channels/website-widget/) (the last four switch on and off). [Discord](/work/channels/discord/) and [Microsoft Teams](/work/channels/teams/) are connected from Work's Channels screen, where [Voice](/work/channels/voice/) (phone calls) is also listed.

### Web

Always on, at `https://<slug>.cloud.surogate.ai`. You manage end-user accounts on the USERS tab. Once you've added any users, sign-in is required. Until then, the web chat is anonymous.

### Slack

Toggle it ON, then paste the App ID, Signing Secret and Bot Token. The options are Require @mention (default ON), Mode (`Team member` / `Personal assistant`), Allow Bots (`None` / `Mentions only` / `All`), Reply in Thread (default ON), Reply Broadcast (default OFF) and Free Response Channels (comma-separated channel IDs where no @mention is needed). See [Slack](/work/channels/slack/) for setup, scopes and Request URLs.

### Telegram

Toggle it ON and paste the Bot Token (`123456:ABC-DEF...`). The options are Require @mention, Mode (`Team member` / `Personal assistant`), Reply Threading (`First chunk only` / `All chunks` / `Off`), Message Reactions, Per-User Group Sessions. Photos, documents, audio and video arrive as attachments. Voice notes arrive as audio files the agent can't transcribe, because this channel has no speech-to-text.

### WhatsApp

Toggle it ON and paste the access token, app secret and WhatsApp Business Account ID. Voice notes arrive as audio files the agent can't transcribe. See [WhatsApp](/work/channels/whatsapp/) for the full setup.

### Website widget

Toggle it ON to reveal:

- **Publishable Key** (`pk_live_...`), masked. Click SHOW to reveal it, COPY to copy it to the clipboard (disabled until you SAVE), and ROTATE to invalidate the current key.
- **Allowed Origins**: the exact URLs where the widget will be embedded. No wildcards.
- **Session Message Cap**: `0` means no cap. Handy for keeping costs in check.
- **Embed code**: a JavaScript snippet to paste into your site's HTML.
- **Appearance**: title, subtitle, logo, accent colour, welcome message, position and up to 6 **suggested questions**, with a live preview. They are written into the embed code. See [Look and suggested questions](/work/channels/website-widget/#look-and-suggested-questions).

## USERS tab

These are end-user accounts for this agent, separate from operator accounts.

| Field | Notes |
|---|---|
| **Email** | The user's login |
| **Display name** | Optional, what shows in chat |
| **Password** | Optional, leave blank for SSO-only |
| **AUTH** | Database / Google SSO / GitHub SSO |
| **CREATED** | When the user was added |

Add users with **+ ADD USER**. Edit, disable or delete them from the row menu.

For bulk changes (>20 users), use the REST API.

## CONFIG tab — the deepest screen

![The Configure tab bar](../../../../assets/screenshots/work-configure-tabs.png)

It has these sections:

### Identity
- **NAME**: display name, editable
- **SLUG**: locked. Click **Rename** to change it.
- **DESCRIPTION**: multi-line Markdown

### Knowledge Bases / Skills / MCP Servers attachments

(Same as Knowledge & Tools tab.)

### Channels (same as CHANNELS tab)

### Web & Browser Egress

```yaml
default_action: deny
rules:
  - domain: api.openai.com         ports: [443]  action: allow
  - domain: api.github.com         ports: [443]  action: allow
  - domain: "*.amazonaws.com"      ports: [443]  action: allow
```

Rules are checked from top to bottom, and the first match wins. Domains match as globs (`*.acme.com` covers subdomains), and CIDR ranges are **not** supported. These rules only govern the URL arguments of `web_extract` and `browser_navigate`. They don't cover `web_search`, the terminal, coding agents or MCP servers. The terminal has its own fixed sandbox allowlist, and MCP is governed by which servers are attached. So `default_action: deny` doesn't mean "no internet". See [Governance & AI disclosure](/work/workflow/governance/) for the three network planes.

### EU AI Act Transparency

Each agent has its own AI disclosure, stored as `policy.transparency = {enabled, level}` with levels `none | basic | enhanced | full`. The public `GET /v1/transparency` endpoint serves the disclosure the server builds for the agent, `{enabled, level, text}`. The web app shows it as a blocking banner, and Slack / Telegram / WhatsApp post it as the first message of every new conversation. The session log records it as `disclosure.presented` / `disclosure.confirmed` events.

### Governance Policy Enforcement (on/off)

When it's ON, the governance gate checks **every tool call** against the combined policy (the platform floor plus this agent's rules). When it's OFF, the agent's own rules are dropped, but the platform floor (workspace containment, path hygiene) still applies and disclosure falls back to the deployment default. Keep it on for production agents.

### Saga (multi-step rollback)

The Saga card is hidden unless the deployment sets `saga_ui_enabled` on the server. It's off on the hosted platform and can be turned on for on-prem installs. Wherever it's available, it works like this.

```yaml
enabled: true
default_step_timeout: 300
default_max_retries: 2
retry_delay: 1.0
```

When it's ON:

- Tool calls run **one at a time** (no parallelism)
- Each state-changing call gets a filesystem checkpoint (built-in tools) or a declared undo (MCP tools)
- If a step fails, the completed steps are undone in reverse order
- If an undo fails too, the saga enters the `escalated` state and an operator has to step in

Use it for agents that change external systems (write files, create tickets, send emails, run migrations). Skip it for read-only or research agents.

### Session Reset

```yaml
enabled: true
mode: idle              # daily | idle | both | none
idle_minutes: 1440      # 24 hours
at_hour: 4              # 0-23 (only for daily/both)
flush_max_iterations: 8
```

A background job spots idle sessions, runs a temporary LLM to save the important facts into MEMORY.md / USER.md, then tears down the sandbox pod.

### Environment Variables

Env vars for this agent, passed to the sandbox. For example:

- `SUROGATES_STORAGE_BUCKET`: override the default workspace bucket
- `OPENAI_BASE_URL`: a custom endpoint
- Constants your skills explicitly read

Don't put secrets here, because they're visible in the sandbox. Use the [Vault](/develop/features/mcp-and-vault/) instead.

## STOP and START

Agents run on the platform's shared runtime, which serves every agent on demand. An agent has no pods of its own, so there's nothing to scale: no replica count, CPU or memory setting. Only [model deployments](/develop/features/models/) have replicas.

STOP turns the agent off. Work already in progress finishes, but new sessions, and new messages in existing sessions, are refused with a "stopped" error. A stopped agent does not count toward your plan's limit on running agents.

START turns it back on. START is refused if the project is already at its plan's limit for running agents or for workspace storage.

## DELETE confirmation

The dialog's title is **Delete** followed by the agent's name. It first checks what uses the agent, which for an agent means synthetic-data runs that target it.

- While an unfinished run targets the agent, the dialog lists it and **Delete** stays disabled, so cancel the run first. The API refuses the same case with a 409.
- With none, it says "No references found. Safe to delete." Finished runs are listed under a collapsed **Used in N items** and don't block.

Deleting removes the agent along with its workspace files, session data and API keys, and revokes its service account. It can't be undone. If a clean-up step fails, the delete still goes ahead and the server logs the failure. System agents can't be deleted (403).

## REST API for agents

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/agents/agents` | List agents (filters: `project_id`, `status`, `harness`, `limit`) |
| `GET` | `/api/agents/agents/{id}` | Agent detail |
| `POST` | `/api/agents/agents` | Create an agent |
| `PATCH` | `/api/agents/agents/{id}` | Update config |
| `POST` | `/api/agents/agents/{id}/start` | Turn the agent on (refused at the plan's limit) |
| `POST` | `/api/agents/agents/{id}/stop` | Turn the agent off |
| `DELETE` | `/api/agents/agents/{id}` | Delete the agent and its data, revoke its service account (409 while synthetic runs use it, 403 for a system agent) |

See [Runtime architecture reference](/develop/reference/runtime-architecture/) for full schemas.

## What's next

See [Sessions](/develop/features/sessions/) to watch what your agent does, or [Skills & Experts](/develop/features/skills-and-experts/) for what you can attach.
