---
title: Skills
---

A **skill** is a short markdown file (a `SKILL.md`) that teaches your agent how to handle one kind of request. Think of it as a reusable mini-prompt: procedural memory the agent loads when a request looks relevant.

> If you build skills in depth (frontmatter, conditional activation, the override model), read [Develop mode → Skills](/develop/features/skills-and-experts). This chapter is the operator's view: how to find, add, edit, publish and attach skills.

## Where skills live

![A skill’s Repository tab: its Data Hub files, commits, branches and tags](../../../../assets/screenshots/work-skill-repository.png)

![The Skills library: every skill in the workspace, with the selected SKILL.md rendered beside the list](../../../../assets/screenshots/work-library-skills.png)

Go to **Library → Skills & Tools → Skills tab**. The page is titled "Skills & Tools" and has two tabs, **Skills** and **MCP Servers**. On the Skills tab you'll find:

- **Left rail**: a search box (`Search skills…`), a **New skill** button, and the list of every skill in your workspace. Each row shows an icon, the display name and a `version · used by N agents` line.
- **Right pane**: the selected skill. You see its display name with a version chip, a **Used by N agents** line, the **Edit / Optimize / Publish / Export / Delete** buttons (on a canvas skill the first one reads **Edit details**), its tags, and three inner tabs: **Content / Repository / Optimization Runs**.

The **Content** tab shows the skill's frontmatter (name, description, trigger) above its rendered markdown body. The **Repository** tab appears once the skill has a repo in the Hub, and opens a file browser over that git-backed repo.

The list only shows skills your workspace created. Platform-default skills that the runtime loads by itself, such as the built-in process skills `brainstorming`, `writing-plans` and `executing-plans`, don't appear here.

You can still change how one of them behaves. Create your own skill with **the same name** and attach it to the agent. For that agent, your skill shadows the platform default. The built-in isn't deleted, and if you detach yours, the original comes back.

## The SKILL.md format

A skill is YAML frontmatter followed by a markdown body:

```markdown
---
name: tldr
description: Summarize text into one tweet-length sentence
trigger: tldr, tweet-length, one-sentence summary
tags: [summarize, writing]
---

When asked to give a tldr, produce exactly one sentence of 240
characters or fewer that captures the most important fact. No
preamble, no "Sure!" prefix, no quotation marks. Just the sentence.
```

Frontmatter fields:

| Field | Required | Notes |
|---|---|---|
| **name** | Yes | Unique slug used to reference and invoke the skill (agent catalog, slash commands). Lowercase letters, digits, `-`, `.`, `_`; must start with a letter or digit; ≤ 64 chars. **Fixed after creation.** The Studio **From scratch** form is stricter (lowercase letters, digits and hyphens only), so use hyphens there. Names with `.` or `_` come in through import or the API. |
| **description** | Yes | One line saying what the skill does and when to use it. The agent reads this to decide whether to apply the skill, so make it specific and action-oriented. |
| **trigger** | No | Comma-separated keywords for when the skill is relevant. The agent sees them as a hint. |
| **tags** | No | Labels for organizing and filtering in the studio. |
| **tools** | No | The tools this skill is allowed to call. |
| **output_schema** | No | A JSON Schema the agent's final reply must match while the skill is in use. In Studio it is the **Output schema** box. See [Output schema](#output-schema). |

Only `name` and `description` are required, but the body can't be empty: it's the set of instructions the LLM actually follows.

## Output schema

Some skills produce an answer a program reads, not a person: a summary as data, a form filled in, a classification. For those, give the skill an **Output schema**: a JSON Schema that describes the reply. It is in the **From scratch** form and in the skill's **Edit** form, under **Tags**. Leave it empty and the skill answers in free text.

The box takes JSON. It is checked as you type: text that is not a JSON object shows **Not valid JSON** and the skill can't be saved. A JSON object that is not a valid schema is refused when you save, and the box shows what is wrong. A schema may not point outside itself: a `$ref` has to start with `#` and name something inside the schema (`#/$defs/item` needs an `item` under `$defs`), a reference may not loop back to itself without reading the reply (a schema that is only `{"$ref": "#"}`), `patternProperties` is not supported, and a pattern has to be a valid regular expression. The save is refused with the reason otherwise.

![The Output schema box of the skill form with a schema that stops half way: the line Not valid JSON in red under the box. The skill cannot be saved until the text is valid.](../../../../assets/screenshots/work-skill-output-schema-not-json.png)

```json
{
  "type": "object",
  "properties": {
    "total": { "type": "number" },
    "currency": { "type": "string" }
  },
  "required": ["total", "currency"]
}
```

![The Output schema box of the skill form with the schema above in it and no message under the box.](../../../../assets/screenshots/work-skill-output-schema-valid.png)

While the skill is in use, the agent's final reply (the one that is not followed by a tool call) must be only a JSON value that matches the schema. A reply inside a single code fence is accepted, and stored without the fence. The skill is in use when the agent loaded it for this question, or when the person ran it with its slash command.

A reply that does not match is not shown. The agent is told what did not match and writes it again, once. If the second reply does not match either, people read a fixed message in the agent's disclosure language and the session is marked **Reply blocked** in Sessions. The agent can turn the check off with **Check replies against a skill's output schema** on **Configure → Governance**; see [Check replies against a skill's output schema](/work/workflow/governance/#check-replies-against-a-skills-output-schema).

Two things to know. A skill that has a schema is marked as such when the agent lists its skills, and loading one tells the agent its final reply is now committed to the schema, so an agent that only wants to describe a skill does not have to load it. And while the check waits for a reply, the reply is not shown word by word.

## Adding a skill

Click **New skill** in the Skills tab to open the **Add a skill** panel. Choose **Write markdown** (the default) or **Procedure canvas**, which builds the skill as a flowchart (see [Skill canvas](/develop/features/skill-canvas/)). **Write markdown** gives you three ways to start:

| Tab | What it is |
|---|---|
| **Browse** | The curated **template** library: categories on the left, a searchable template list in the middle, and a read-only preview on the right (description, triggers, "View full content"). Click **Add to Library** to import a template as your own editable copy. |
| **From scratch** | A form with Name, Display Name, Description, Trigger, Tags, Output schema, and a markdown editor for the content. |
| **Import** | Drop in a `SKILL.md` file or a `.zip` archive (for example one exported from [agentskills.io](https://agentskills.io)). Every file in the archive is uploaded to the skill's repository. |

If an imported `.zip` includes a `SKILL.graph.json` (any zip that **Export** made from a canvas skill does), it stays a canvas skill that you can edit on the canvas. If that `SKILL.graph.json` is invalid, it's dropped and the skill imports as a markdown skill. You need the editor role to import.

All three options put the skill in your workspace Library. If you start from an agent's own **Skills** tab (see below), the skill is also attached to that agent automatically.

:::note[Templates are real, not empty]
The Browse tab reads from a live template registry (`/api/skill-templates`), sorted into categories. Importing a template gives you a full, working skill to customize. You always edit your own copy, never the original.
:::

### Export a skill

Click **Export** in the skill's header, next to **Publish**, to download the skill as `<name>.zip`. The zip holds every file in the skill's repository inside a folder named after the skill, including `SKILL.graph.json` for a canvas skill. **Import** reads that zip back in. **Export** stays disabled until the skill has a repository in the Hub. Anyone who can see a skill can export it; the other header buttons need the editor role.

### Create a skill from a chat

You don't have to use the form at all. Every agent has a built-in `skill_manage` tool. When you finish a hard, multi-step task in a session, the agent can offer to **save the approach as a skill** (`skill_manage(action='create')`). It can also `patch` an existing skill that it finds stale or wrong. These skills go to the user's skills directory and use the same `SKILL.md` format. Letting the agent capture a procedure it just worked out is often the easiest way to build a good skill library.

## Writing a useful skill

The `tldr` example above is already a working skill. Fill in **From scratch**, click **Create skill**, then **Publish** it and attach it.

### Rules of thumb

1. **Be specific about output, not vibes.** "Produce 3-5 bullets, each under 20 words" works better than "be thorough."
2. **Show one example.** A concrete example saves a paragraph of explanation. LLMs are much better at imitating than inferring.
3. **List forbidden behaviours explicitly.** Write "Never include the internal ticket ID" instead of hoping the agent works it out.
4. **Keep triggers precise.** `trigger: refund request, refund policy, customer wants money back` is better than `trigger: help, refund`. Loose triggers make the skill fire on unrelated messages.

### What NOT to put in a skill

- The agent's **identity** ("You are a friendly support agent…"). That belongs in SOUL.md (see [Improve your agent](/work/workflow/improve-agent/)).
- **Long lists of facts**. Those belong in a knowledge base (see [Knowledge bases](/work/library/knowledge-bases/)).
- **Workflows that touch many features**. That's a use case (see [Use cases](/work/use-cases/)).

## Editing a skill

Open the skill and click **Edit**. You can change everything except the **name**, because the slug is locked once the skill exists. Saving rewrites the skill's `SKILL.md` on the Hub and republishes the bundle of every agent that has the skill attached. The change reaches the runtime on the **next** session, not the current one.

## Publishing — versioning your skill

![Publishing a skill tags a version other agents can pin to](../../../../assets/screenshots/work-skill-publish.png)

Each skill is stored in its own small git-backed repo in the Hub, under your project. Click **Publish** to create a tag such as `v1.0.0`. Tags give you three things:

- **Immutability**: a published tag never changes. Edits create new commits, and you publish again to cut a new tag.
- **Rollback**: if a new version makes things worse, you can re-attach the previous tag.
- **Audit**: each session records which skill version it used.

The Publish dialog asks for a **Version tag**. It pre-fills the current version, or `v1.0.0` for a first publish. Semantic versioning is a good habit, but nothing enforces a format.

By default, attaching a skill to an agent pins the `main` branch, so the agent always gets the latest version. Tags are there for when you want to pin a specific one.

## Attach to an agent

Open the agent, click **Configure** in the left nav, then open the **Skills** tab. You have two options:

- **Attach from your Library**: pick one or more existing skills and attach them together.
- **Add skill**: the same Browse / From scratch / Import flow, which creates the skill *and* attaches it to this agent in one step. In the agent view these appear as three cards: **Start from a template**, **Write from scratch**, **Import a file**.

The agent picks up the change on the next session. Sessions already in progress keep their old skill list. To remove a skill, click **Detach** on its row. It stays in your Library, and you can reattach it any time.

## When the agent isn't using your skill

You wrote a skill, attached it, and the agent still ignores it. Check three things:

1. **Did you start a NEW session?** New skills and edits don't apply to sessions already in progress.
2. **Are the triggers specific enough?** The LLM compares the user's message with the description and triggers. Vague triggers fire on everything; overly narrow ones fire on nothing.
3. **Does the skill need a tool the agent doesn't have?** If the skill's `tools` list names a tool that the agent's config denies, the skill can't use it. Either grant the tool or remove it from the skill.

The session's **Skills** panel shows which skills were loaded into context. If yours isn't there, the filter is hiding it.

## Expert skills

Turn on the **Is Expert** switch (in the From-scratch or Edit form) to make a skill an **expert**: a skill backed by its own **deployed model**, which the base LLM can hand work to. A normal skill adds instructions to the base model's context. An expert instead runs its own small agent loop on its own model and returns the answer. Use it to put a specialist model (a fine-tuned coder, a domain classifier) inside an ordinary agent.

An expert skill has extra settings beyond the standard frontmatter:

- **Deployed model**: the model behind the expert. Its endpoint comes from the selected model, and you can't activate the skill until that model is actually serving.
- **Max iterations**: how many tool-call rounds the expert may take before it gives up.
- **Allowed tools**: the tools the expert may use while it works (e.g. `read_file`, `search_files`, `list_files`, `patch`, `write_file`, `terminal`, `web_search`, `web_extract`).
- **Generation parameters**: optional sampling overrides (temperature, top_p, top_k, max_tokens, repetition_penalty). Leave one blank to use the model's default.

In the `SKILL.md`, this shows up as `type: expert` in the frontmatter, plus the model / endpoint / `max_iterations` / `expert_status` / `generation` fields. The skill's markdown body becomes the **expert model's system prompt**.

### Lifecycle

An expert has a status: **draft → active → retired**. The expert detail panel shows the backing model, a usage count, and an **Activate** / **Retire** button. Ignore the usage count: it isn't wired up yet and always reads zero, however much the expert has run. To judge an expert, read the sessions that used it.

- **Activate** puts the expert live. It's refused unless the backing model has a working serving endpoint, because otherwise `consult_expert` would fail at runtime with "no endpoint configured." Deploy and serve the model first.
- **Retire** takes it out of rotation, and the base LLM stops handing work to it.

When the base LLM sees a request that matches an active expert's `trigger`, it calls `consult_expert`. The expert runs its loop and returns an answer, which the base model reviews and then accepts or adjusts. Keep in mind that experts cost money to serve. They pay off when a specific task comes up often and the default model gets it wrong often enough to matter.

## Delete a skill

Detach the skill from every agent first. Then open it and click **Delete**. If the skill has optimization runs, the confirm screen says those are deleted too. Click **Delete** again to confirm. Deleting also removes the skill's Hub repo.

The confirm screen says the delete detaches the skill from every agent using it, but the server does not detach it. It refuses the delete while the skill is attached to a running agent or feeds an active synthetic run.

## What's next

If you've never built a knowledge base, read [Knowledge bases](/work/library/knowledge-bases/). For the tool side of this tab, see [MCP servers](/work/library/mcp-servers/). For a worked example from start to finish, jump to [Use cases](/work/use-cases/).
