---
title: Build phase
---

In the build phase you set up everything about the agent before anyone uses it: who it is, which tools it may use, what data it can search, where people can reach it, and which governance rules apply.

## Creation paths

![The template catalog, or Start from scratch on the Empty Agent card](../../../../assets/screenshots/work-templates-browse.png)

| Path | How |
|---|---|
| **Templates → Start from scratch** | The current builds ship an empty template catalog. **Start from scratch** opens the DEPLOY NEW AGENT dialog. Fill in Display Name / Slug / Description / Model and click CREATE AGENT. |
| **Develop dashboard → Quick Actions → Deploy Agent** | Same dialog, launched from the dashboard. |
| **REST API** `POST /v1/agents` | From code. Handy when you're cloning an existing agent's config dict. |

You add skills, knowledge bases and MCP servers afterwards on the **Configure** page, and channels on **Publish**.

## The agent's anatomy

When you deploy, you're configuring six areas:

```
┌─────────────────────────────────────────────────┐
│           Your Agent (acme-support)              │
│                                                  │
│   ┌────────────┐   ┌────────────┐   ┌─────────┐ │
│   │   Model    │   │  Persona   │   │ Tools   │ │
│   │ (Surogate, │   │ (SOUL.md)  │   │ (allow/ │ │
│   │  HF, etc.) │   │            │   │  deny)  │ │
│   └────────────┘   └────────────┘   └─────────┘ │
│                                                  │
│   ┌────────────┐   ┌────────────┐   ┌─────────┐ │
│   │   Skills   │   │ Knowledge  │   │ MCP     │ │
│   │  (attached)│   │   Bases    │   │ Servers │ │
│   └────────────┘   └────────────┘   └─────────┘ │
│                                                  │
│   ┌────────────┐   ┌────────────┐   ┌─────────┐ │
│   │  Channels  │   │ Governance │   │  Saga   │ │
│   │ Web/Slack/ │   │ (policies, │   │(rollback│ │
│   │   etc.     │   │  egress)   │   │   on)   │ │
│   └────────────┘   └────────────┘   └─────────┘ │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 1. Model

This is the LLM the agent reasons with. Set it in CONFIG → Model. You can pick from:

- **Surogate default**: the platform's bundled model
- **Local Hub**: a model your team registered in the platform's Models page (see [Models](/develop/features/models/))
- **Hugging Face**: point at an HF repo and revision
- **OpenRouter**: any model OpenRouter serves
- **URL**: any OpenAI-compatible endpoint

The model is the biggest single choice you'll make. The Surogate default is fine for general use. Switch when you have specific needs for cost, latency or capability.

### 2. Persona (SOUL.md)

SOUL.md is up to 20,000 characters of Markdown placed at the top of every system prompt. It defines:

- **Identity**: who the agent is and who it represents
- **Voice**: formal or casual, "we" or "I"
- **Boundaries**: what it does and doesn't do
- **Escalation**: when to hand over to a human

Some things belong elsewhere:

- **Tool instructions** ("when given X, call tool Y") go in **skills**
- **Step-by-step procedures** go in **skills**
- **Long lists of facts** go in **knowledge bases**
- **Secrets** go in the **Vault**

For safety, SOUL.md content passes through `scan_context_content` (12 prompt-injection patterns) before it's injected. Entries that fail are stripped.

### 3. Tool allowlist / denylist

Every agent can use the runtime's built-in tools, but you can narrow that down:

- **Allowlist**: only the listed tools are available
- **Denylist**: these tools are blocked, even if they're on the allowlist

Deny always beats allow. The full list of 40+ tools is in the [Tool catalog](/develop/reference/tool-catalog/).

Some good starting points:

| Agent type | Allow | Deny |
|---|---|---|
| Customer support | `web_search`, `kb_search_pages`, `kb_list_pages`, `kb_read_page`, `memory`, `ask_user_question`, `create_artifact` | `terminal`, `process`, `run_coding_agent`, `write_file`, `patch` |
| Data analyst | All (default) | `cron_*` if no scheduling needed |
| Code reviewer | `read_file`, `search_files`, `list_files`, `web_search` | `write_file`, `patch`, `terminal` |
| Internal admin bot | Denylist only, since the agent needs broad access | Targeted denies (e.g. `delete_*` tools) |

### 4. Attached skills / KBs / MCPs

You can attach three kinds of resources. The agent's **Configure** page has a section for each (Skills, Knowledge Bases, MCP Servers).

- **Skills**: reusable prompt-based behaviours (Markdown files). See [Skills & Experts](/develop/features/skills-and-experts/).
- **Knowledge Bases**: curated document collections. See [Knowledge Bases](/develop/features/knowledge-bases/).
- **MCP Servers**: connectors to external systems. See [MCP & Vault](/develop/features/mcp-and-vault/).

### 5. Channels

Channels are where users reach the agent. Set them up in the **Publish → Channels** section. Web is always on. Slack, Telegram and the Website widget switch on once you add their credentials. See [Agents](/develop/features/agents/) for each channel's settings.

### 6. Governance & Saga

These live in CONFIG:

- **Web & browser egress**: glob-domain allow/deny rules for the URLs that `web_extract` and `browser_navigate` may open. They don't cover the terminal, `web_search` or MCP. Restrict those by denying the tool or detaching the server.
- **EU AI Act transparency**: the AI-disclosure toggle and level (`basic` / `enhanced` / `full`). The disclosure shows as a web banner and is posted as the first message on messaging channels.
- **Saga**: automatic multi-step rollback. When it's ON, tool calls run one after another, and a failed step undoes the completed steps in reverse order. It's opt-in (`saga.enabled: true`) and only shown where the deployment sets `saga_ui_enabled`. See [Agents](/develop/features/agents/).
- **Allowed/Denied tools**: see above.

The policy engine enforces these on **every tool call**, and they're **frozen per wake**. Prompt injection mid-turn can't weaken governance, and your policy edits still reach live sessions on their next wake.

## Deploy the agent

When the config looks right:

1. Click **DEPLOY** (for a new agent) or **SAVE** (for an existing one).
2. For a new agent, the status moves from `deploying` to `running` in 10-90 seconds.
3. For an existing agent, changes apply to **new sessions** immediately. Sessions in progress keep their old config.

The agent is now live at `https://<slug>.cloud.surogate.ai`.

## Verify

Before you call the build done:

1. Click **CHAT** at the top of the agent detail (Develop mode), or **New chat** in the left nav (Work mode). Send 3-5 typical questions.
2. Open the sessions they created and go to the EVENTS tab. Check:
   - Did the LLM understand the query?
   - Did it call the right tools?
   - Did skills load when expected?
   - Did the KB return relevant content?
3. If anything's off, go back to the config.

## What's next

Your agent is built. Next comes the [Observe phase](/develop/loop/observe/): watching what it really does.
