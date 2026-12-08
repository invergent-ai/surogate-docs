---
title: Create an agent
---

In Develop mode, click **Deploy Agent** on the Agents page. It opens the **Deploy New Agent** dialog:

| Field | Notes |
|---|---|
| **Display Name** | Human-readable name (e.g. `My Agent`) |
| **Slug** | Filled in from the name until you edit it. A unique suffix is added automatically |
| **Description** | What the agent does |
| **Model** | The serving model |
| **Summary Model** | The model for titles and context compression. Defaults to **Platform default** |
| **Vision Model** | The model for image understanding. Defaults to **Platform default** |

If you pick your own deployed model for the summary or vision role, that role goes through your provider and Surogate doesn't bill it. Click **Create Agent**.

## Templates in Work mode

The **Templates** page lives in Work mode (`ops.surogate.ai/work/templates`). Develop mode has no templates page.

The catalog holds a few dozen ready-made agents in categories like strategy, marketing, sales, support and engineering. Each one comes with its skills already attached. You can find one in two ways:

![The template catalog, filtered by category, with the Empty Agent card first](../../../../assets/screenshots/work-templates-browse.png)

1. **Describe what you need** at the top of the page and the catalog narrows to what fits. You can also pick one of the quick starts.
2. **Browse all templates**, filter by category, and click **Use template** on the one you want.

To start with nothing attached, click **Start from scratch** on the **Empty Agent** card.

**Use template** creates the agent straight away. There's no confirmation step, so make sure you've picked the right one.

### The Create agent page

![The create-agent form: name, what it does, an auto-generated slug and the model picker](../../../../assets/screenshots/work-create-agent-form.png)

**Start from scratch** opens the **Create agent** page instead:

| Field | Notes |
|---|---|
| **Agent name** | Human-readable name (e.g. `Acme support bot`) |
| **What does this agent do?** | One or two sentences. This seeds the agent's persona and appears on its overview page. |
| **URL slug** | Generated from the name and used in URLs (`<slug>.cloud.surogate.ai`). You can rename it later under **Identity** → **Rename**, which changes the public URL. |
| **Model** | Defaults to `Surogate`. You can switch it later from Configure. |

Click **Create agent**. The status moves from `deploying` to `running` in 10-90 seconds. Once it's running, go to the agent's Configure page to attach skills, knowledge bases and MCP servers, and to its Publish page to set up channels.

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
