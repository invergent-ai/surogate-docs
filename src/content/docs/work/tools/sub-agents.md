---
title: Sub-agents
---

The **Sub-agents** page is a catalog of specialised helper agents your agent can hand work to. Each one is a preset bundle of system prompt, tool filter, model and iteration cap.

Open it from the left navigation under **Library**, below Knowledge Bases, or go to `/work/sub-agents`. The catalog is **project-wide**: every agent in the project sees and shares the same sub-agents, which is why it lives in the Library and not under a single agent. (The old per-agent URL, `/work/agents/<agentId>/sub-agents`, redirects here.)

The page reads and edits the catalog through a running agent, so if no agent is running, the page tells you.

## What a sub-agent is

A sub-agent is a named definition: an `AGENT.md` file with YAML frontmatter and a system prompt. An agent starts it as a child with the `agent` tool (`agent_type=<name>`), and the child runs with that bundle applied. This lets a running agent hand a focused task, such as a code review or a piece of research, to a purpose-built persona with its own tool permissions and model.

Sub-agents managed here are **project-wide**, shared by every agent in the project, every operator and every session. The page shows this as an orange warning near the top.

## Layout

The page has two panes, a list and a detail view:

- **Left list**: sub-agents grouped by source, with a search box and a **New** button.
- **Right pane**: the full definition of the selected sub-agent, or a prompt to pick one if none is selected.

### Sources

Sub-agents are grouped by where they come from:

| Group | Label | Editable |
|---|---|---|
| `user` | **My sub-agents** | Yes |
| `org` | **Organization** | Yes |
| `platform` | **Built-in** | No (read-only) |

Built-in (platform) sub-agents live on the runtime filesystem, so you can't edit or delete them here. You can edit and delete organization and user sub-agents.

## The detail view

When you select a sub-agent, you see:

- **Header**: the name, a "disabled" badge if it is turned off, and a description. Editable sub-agents also get an **Edit** button and a delete (trash) button.
- **Meta row**: the source, plus the category and tags if they are set.
- **Configuration** panel: model, max iterations, allowed tools and disallowed tools, for whichever of these are set.
- **System prompt**: the rendered prompt body.

## Creating a sub-agent

![The new sub-agent form: name, category, and the AGENT.md frontmatter it expects](../../../../assets/screenshots/work-subagent-new.png)

1. Click **New** at the top of the list.
2. In the **New sub-agent** dialog, fill in:
   - **Name**: must match the `name` field in the frontmatter (for example, `code-reviewer`).
   - **Category (optional)**: for example, `review` or `research`.
   - **AGENT.md content**: the full definition. The dialog starts you off with a template that has `name`, `description`, `tools`, `disallowed_tools`, `model` and `max_iterations` in the frontmatter, plus a system-prompt body.
3. Click **Create**. The new sub-agent is added project-wide and selected in the detail pane.

The definition understands these frontmatter fields: `name`, `description`, `tools`, `disallowed_tools`, `model`, `max_iterations`, `preloaded_skills`, `category`, `tags` and `enabled`. Any other key is ignored.

**Max iterations** is capped at 30. A higher number in the frontmatter is reduced to 30, and a lower one limits the sub-agent further. When an agent starts a sub-agent mid-conversation, it can only pass on the iterations it has left, so late in a long session a sub-agent may start with fewer.

## Editing and deleting

- **Edit** (editable sub-agents only) opens a dialog with the reconstructed `AGENT.md`. Replace the whole content and click **Save**. The `name` in the frontmatter must stay the same. Changes apply project-wide.
- The **delete** (trash) button asks you to confirm, then permanently removes the sub-agent for every agent in the project. After that, any `agent` call that names the deleted `agent_type` is refused.

## Searching

The search box filters by name, description, category and model. If nothing matches, the list shows "No sub-agents match your search."
