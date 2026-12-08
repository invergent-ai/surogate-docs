---
title: Templates
---

The **Templates** page is where you start a new agent, either from a pre-built template or from scratch.

Open it at `/work/templates`. The header reads **Templates**, with the subtitle "Start from a pre-built agent." A **Dashboard** link takes you back to `/work`.

## Layout

- **Describe what you need**: a box where you describe what you want the agent to do, plus quick-start chips (one per category, drawn from the real template registry).
- **Best matches**: once you submit a prompt, the templates that fit it best appear here.
- **Browse all templates**: a search box, category filter chips (each with its count), and a grid of every template.

Each template card shows the template's name, its category badge, a description, and the skills it ships with. Hover a skill chip to see its trigger text.

## Finding a template by describing the work

1. In the describe box, type what you want the agent to do, or click a quick-start chip.
2. Press Enter or submit. The page looks for matching templates and shows them as cards under **Best matches based on your prompt**, with a count of how many fit.
3. Use one of the matches, or scroll down and keep browsing.

You can also open the page with a prompt already filled in by adding a `?q=…` query to the URL. The page submits that prompt as soon as it loads.

## Browsing and filtering

- Type in the **Search templates…** box to filter by name, description, or category.
- Click a category chip (for example **All _n_**, or a named category with its count) to filter the grid.
- The footer shows the totals: "_n_ templates · _m_ categories."

## Using a template

![The template catalog, filtered by category](../../../../assets/screenshots/work-templates-browse.png)

1. Click a template card to open its **preview** dialog.
2. In the preview, click **Use**. The same button is also on the card itself.
3. The agent is created in your active project with the template's skills attached. You'll see a confirmation like "_Template name_ created with its skills attached," and then you're taken to the new agent.

You need an active project selected first. If you don't have one, the page asks you to "Pick a project before creating an agent." Your plan may also limit agent creation, in which case you'll see an upgrade prompt.

## Starting from scratch

If no template fits, use the **Empty agent** card. It appears when you're browsing all categories with nothing in the search box. Clicking it opens the create-agent flow at `/work/create-agent`.

### The create-agent flow

The **Create agent** page ("Name it and describe what it does. It's live in ~30 seconds.") has these fields:

| Field | Required | Notes |
|---|---|---|
| **Agent name** | Yes | How the agent appears in your dashboard. |
| **What does this agent do?** | Yes | One or two sentences. This shapes the agent's persona and shows on its overview page. |
| **URL slug** | No | Defaults to a slug of the name, under `cloud.surogate.ai/`. Locked after creation; renaming later changes the public URL and breaks existing integrations. |
| **Model** | No | Defaults to **Surogate**. You can change it later under Configure. |

Steps:

1. Enter the **Agent name** and a description of what the agent does.
2. If you like, adjust the **URL slug**. The server appends a unique suffix, so a name is never rejected as taken.
3. Click **Create agent**. A progress indicator shows the agent deploying (about 30 seconds), then you land back on the dashboard with your new agent live.

New agents are created on the `surogates` harness. As with templates, you need an active project, and your plan may limit creation.
