---
title: Templates
---

The **Templates** page lives in Work mode (`ops.surogate.ai/work/templates`). Develop mode has no separate templates page. Its equivalent is the **DEPLOY AGENT** button on the Agents page, which opens the same dialog with the same fields.

The catalog holds a few dozen ready-made agents in categories like strategy, marketing, sales, support and engineering. Each one comes with its skills already attached. You can find one in two ways:

![The template catalog, filtered by category, with the Empty Agent card first](../../../../assets/screenshots/work-templates-browse.png)

1. **Describe what you need** at the top of the page and the catalog narrows to what fits. You can also pick one of the quick starts.
2. **Browse all templates**, filter by category, and click **Use template** on the one you want.

To start with nothing attached, click **Start from scratch** on the **Empty Agent** card.

**Use template** creates the agent straight away. There's no confirmation step, so make sure you've picked the right one.

## The create-agent form

![The create-agent form: name, what it does, an auto-generated slug and the model picker](../../../../assets/screenshots/work-create-agent-form.png)

**Start from scratch** opens a form instead:

| Field | Notes |
|---|---|
| **Agent name** | Human-readable name (e.g. `Acme support bot`) |
| **What does this agent do?** | One or two sentences. This seeds the agent's persona and appears on its overview page. |
| **URL slug** | Generated from the name and used in URLs (`<slug>.cloud.surogate.ai`). You can't change it after creation. |
| **Model** | Defaults to `Surogate`. You can switch it later from Configure. |

Click **CREATE AGENT**. The status moves from `deploying` to `running` in 10-90 seconds. Once it's running, go to the agent's Configure page to attach skills, knowledge bases and MCP servers, and to its Publish page to set up channels.

## When no template fits

Start from the **Empty Agent** card. The **Configure** page walks you through the same attachments a template would have brought (Skills → Knowledge Bases → MCP Servers), and **Publish** covers channels and end-users.

If you keep deploying agents with the same setup, clone an existing agent's config through the REST API instead of filling in the form each time.

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/v1/agents` | Create an agent (same effect as the dialog) |
| `GET` | `/v1/agents/{id}` | Read a full config to clone from |
| `PATCH` | `/v1/agents/{id}` | Apply a config dict produced from a cloned source |

## What's next

See the [Build phase](/develop/loop/build/) for what to do after you create an agent, and [Use cases](/develop/use-cases/) for end-to-end recipes.
