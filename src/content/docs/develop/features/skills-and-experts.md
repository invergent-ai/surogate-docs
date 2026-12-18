---
title: "Skills & Experts"
sidebar:
  label: "Skills & Experts"
---

The **Skills & Tools** page has two tabs, **SKILLS** and **MCP SERVERS**. In Work mode it's at **Library → Skills & Tools**. Develop mode has no nav entry for it, so go to `/studio/skills`. A skill is a Markdown file (`SKILL.md`) that the agent loads into its prompt. An **expert** is a skill whose `type` is `expert`, backed by a fine-tuned model that runs in a bounded mini-loop.

This page goes deep on both. For an operator's walk-through of writing a skill in the UI, see [Work mode → Skills](/work/library/skills). To build a skill as a flowchart with branches and checks, see [Skill canvas](/develop/features/skill-canvas/).

## `SKILL.md` format

![The skills library, with the selected SKILL.md rendered beside the list](../../../../assets/screenshots/work-library-skills.png)

A skill is Markdown with YAML frontmatter:

```markdown
---
name: code_reviewer
description: Reviews code for quality, security, and best practices
trigger: review code, code review, check this code
type: skill                    # default; use 'expert' for model-backed
tags: [security, quality]
requires_tools: [read_file]
---

You are a code reviewer. When asked to review code:

1. Read the files specified by the user.
2. Check for:
   - Security vulnerabilities (OWASP top 10)
   - Performance issues
   - Code style and readability
   - Missing error handling
3. Provide specific, actionable feedback with line references.
4. Suggest concrete fixes, not just descriptions of problems.
```

### Frontmatter

| Field | Type | Required | Description |
|---|---|---|---|
| `name` | string | yes | Lowercase letters, digits and hyphens, 1-64 chars |
| `description` | string | yes | Shown to the LLM in `skills_list` |
| `trigger` | string \| list | recommended | Keywords/phrases matched against the user message |
| `tools` | list | no | For `type: expert`, the tools the expert may call in its mini-loop. On a regular skill it's only a note for authors, and the runtime doesn't read it. Use `requires_tools` to make a skill depend on which tools are available. |
| `type` | string | no | `skill` (default) or `expert` |
| `tags` | list | no | Metadata for categorisation |
| `requires_tools` | list | no | Hidden unless ALL listed tools are available |
| `fallback_for_tools` | list | no | Hidden when ALL listed tools are available |
| `output_schema` | mapping | no | A JSON Schema the final reply must match while the skill is in use. See [Output schema](#output-schema) |
| `enabled` | bool | no | Parsed but not enforced. A skill file loads whether or not it's set |

The body after the frontmatter is the skill's prompt content. It's inlined into the system prompt when the skill triggers, or returned by `skill_view` when someone invokes it explicitly.

### Output schema

`output_schema` declares the shape of the skill's answer, as a JSON Schema written as a YAML (or JSON) mapping:

```yaml
---
name: invoice-summary
description: Summarises an invoice as data
output_schema:
  type: object
  properties:
    total: {type: number}
    currency: {type: string}
  required: [total, currency]
---
```

- **When it applies.** While the skill is in use, the turn's final reply (the one with no tool call after it) must be only a JSON value that matches the schema, optionally in one code fence. The skill is in use when the model loaded it with `skill_view(name)` in the current turn (a call with a `file_path`, or one that failed, does not count), or when the person ran it with its slash command. A message folded into a running turn starts a turn of its own.
- **When it fails.** A reply that does not match is not stored. The model is told what did not match and asked once more; a second miss is replaced by a fixed message in the agent's disclosure language.
- **What the model is told.** `skills_list` marks a skill that has a schema. `skill_view` returns the schema with a note that loading the skill commits the final reply to it. A slash command's expansion states the schema.
- **Limits.** The schema must be a valid JSON Schema and no larger than 20 000 characters as JSON. Studio and `skill_manage` refuse one that is not; a skill file that already carries one that is not loads without it.
- **Off switch.** **Check replies against a skill's output schema**, on **Configure → Governance**, is on by default. See [Output validation](/work/workflow/governance/#output-validation).

## The 4-layer loading model

Skills load from four layers, each taking precedence over the one before. Layer 1 has two halves, both served from the [Hub](/develop/features/hub/):

```
Layer 1a: System bundle     platform/system-skills repo, <name>/SKILL.md   (lowest)
Layer 1b: Per-agent bundle  agent bundle repo, skills/<name>/SKILL.md
Layer 2:  User files        tenant assets, {org_id}/users/{user_id}/skills/
Layer 3:  Org (DB)          skills table, org-wide (user_id IS NULL)
Layer 4:  User (DB)         skills table, user-specific                    (highest)
```

| Layer | Managed by | How |
|---|---|---|
| 1a System bundle | Platform operator | One Hub repo (`platform/system-skills`) shared by every agent in the cluster, holding the framework built-ins (`brainstorming`, `executing-plans`, …). The runtime reads its latest `v*` tag and caches that snapshot per process, fetching again when the catalog is republished. |
| 1b Per-agent bundle | Org admin | Attaching a Hub-published skill to an agent copies its repo subtree under `skills/<name>/` in that agent's own bundle repo. |
| 2 User files | End user | Written by the agent's `skill_manage` tool during a session. |
| 3 Org (DB) | — | Org-wide rows in the runtime's `skills` table. |
| 4 User (DB) | — | Per-user rows in the same table. Both DB layers are only read: nothing writes to them at the moment, so in practice a skill you write reaches an agent through 1b. |

Higher layers override lower ones by name, so a per-agent skill (1b) **shadows** a built-in of the same name for that agent. The system skill isn't removed, just overridden. Org admins always win: an end user can't override a skill the org admin has set. Disabling a DB skill row doesn't hide a lower layer. The row just drops out of the merge, and the lower layer's version loads instead.

## Conditional activation

Two fields control when a skill is offered:

- `requires_tools`: the skill is included only if **all** listed tools are in the agent's allowlist
- `fallback_for_tools`: the skill is excluded when **all** listed tools are available, so it only appears when at least one is missing

Use `fallback_for_tools` to give the agent a fallback when a tool is missing. For example:

```yaml
---
name: manual-web-search
description: Guides the user through manual web research
fallback_for_tools: [web_search]
---
```

This only loads when the agent's `web_search` tool is denied.

Use `requires_tools` for skills that only make sense with certain tools:

```yaml
---
name: container-debug
description: Diagnoses issues inside running containers
requires_tools: [bash, docker]
---
```

The loader applies these conditions after merging all four layers.

## agentskills.io / Hermes compatibility

Skills written in the [agentskills.io](https://agentskills.io) format load as they are. The loader reads conditional fields and tags from the `metadata.hermes` namespace:

```yaml
---
name: hermes-skill
description: A skill using the Hermes frontmatter convention
metadata:
  hermes:
    requires_tools: [bash]
    fallback_for_toolsets: [web_search]
    tags: [devops, ci]
---
```

Recognised hermes keys:

| Hermes key | Maps to |
|---|---|
| `requires_tools` | `requires_tools` |
| `requires_toolsets` | `requires_tools` |
| `fallback_for_tools` | `fallback_for_tools` |
| `fallback_for_toolsets` | `fallback_for_tools` |
| `tags` | `tags` |

Top-level keys win when both are set.

## Dynamic skill commands

Users can call a skill directly with `/<skill-name> [args...]`:

```
/research vector databases
/babysit-prs
```

The harness resolves a slash command in this order:

1. Builtin commands: `/clear`, `/code`, `/compress`, `/deep-research`, `/goal`, `/loop`, `/mission`
2. Dynamic skill resolution
3. Plain user message if no match

Those eight names are **reserved**. The parser skips them, so a skill named `code` or `deep-research` can never be reached by slash command.

When a skill is invoked this way, the harness calls `skill_view` on the server and inlines the body into the user message.

## Skill REST API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/skills?is_expert=true&project_id=` | List (filter `is_expert` for experts only) |
| `POST` | `/api/skills?project_id=` | Create. Body: `{name, content, description, ...}` |
| `GET` | `/api/skills/{skill_id}` | Detail |
| `PATCH` | `/api/skills/{skill_id}` | Update. Body: partial skill fields |
| `POST` | `/api/skills/{skill_id}/publish` | Tag a version |
| `DELETE` | `/api/skills/{skill_id}` | Delete (409 if in use) |

Skills are addressed by `skill_id`, not by name. A skill created through the API gets its own Hub repo, and attaching it to an agent copies it into that agent's bundle (layer 1b). Skills the agent creates itself (with the `skill_manage` tool) go to the tenant bucket (layer 2).

## Validation rules

| Rule | Constraint |
|---|---|
| Name | Lowercase letters, digits and hyphens, 1-64 chars |
| Name uniqueness | No duplicates within scope (user or org) |
| Frontmatter | Must include `name` and `description` |
| Content size | Body ≤ configured limit (default 100 KB) |
| File path | Must be within tenant's skill directory |

Validation errors return `422 Unprocessable Entity`.

## Publishing — versioning

![Publishing a skill tags a version agents can pin to](../../../../assets/screenshots/work-skill-publish.png)

When you PUBLISH a skill, you tag a version in the skill's [Hub](/develop/features/hub/) repo. Tags are immutable. Editing creates a new draft, and the next PUBLISH creates `v0.1.1`, `v0.2.0`, and so on.

Sessions record which version of each skill they used. You can:

- Roll back to a previous tag
- Pin an agent to a different skill version and re-run your regression set against it
- Audit "which skill version was active for session X"

---

## Experts — model-backed skills

Setting `type: expert` on a skill changes what it is. The body becomes the **expert's system prompt** instead of part of the agent's, and you name a model and an endpoint.

## Example

```markdown
---
name: sql_writer
description: Writes PostgreSQL queries from natural language descriptions
type: expert

model: qwen2.5-coder-7b
endpoint: http://expert-pool.your-cluster.svc:8000/v1
trigger: SQL queries, database schemas, PostgreSQL, data analysis

tools: [terminal, read_file, search_files]
max_iterations: 10
expert_status: draft
---

You are a PostgreSQL expert for this organisation. When given a natural
language description, write a correct, efficient query.

Rules:
- Always use explicit column names (never SELECT *)
- Use CTEs for complex queries
- Include comments explaining non-obvious joins
- Validate against the schema before returning
```

### Frontmatter for experts

| Field | Required | Default | Description |
|---|---|---|---|
| `name` | yes | — | Expert name |
| `description` | yes | — | Shown to the base LLM |
| `type` | yes | `skill` | Must be `expert` |
| `model` | yes | — | Model name passed to the inference endpoint |
| `endpoint` | no | — | OpenAI-compatible URL. Usually filled in from the served model at activation instead of set by hand |
| `trigger` | yes for routing | — | Phrases describing when to select this expert |
| `adapter` | no | — | LoRA adapter path in tenant storage |
| `tools` | no | `[]` | Tools the expert can use in its mini-loop |
| `max_iterations` | no | `10` | Max tool-call rounds before budget exceeded |
| `expert_status` | no | `draft` | `draft` / `collecting` / `active` / `retired` |

## The expert lifecycle

```
1. Define     SKILL.md with type: expert                expert_status: draft
2. Collect    POST /api/experts/{name}/collect          expert_status: collecting
3. Train      In-platform SFT/GRPO run over the dataset (or export the JSONL)
4. Activate   POST /api/skills/{skill_id}/activate      expert_status: active
5. Monitor    expert.result / expert.failure session events (retire manually)
6. Retrain    Collect → train → activate                (loop)
```

Collecting (and inspecting the dataset and trajectories) lives on a separate **experts** router keyed by name (`/api/experts/{name}/...`). Activation and retirement are on the **skills** router keyed by `skill_id` (`/api/skills/{skill_id}/...`).

### 1. Define

Create the SKILL.md with `type: expert, expert_status: draft`, in Studio or with `POST /api/skills`.

### 2. Collect training data

```bash
curl -X POST http://localhost:8000/api/experts/sql_writer/collect \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"project_id": "<project>", "mode": "bootstrap"}'
```

The platform goes through the surogates session events and appends successful trajectories, as fine-tuning JSONL, to the expert's dataset repo in the Hub, committing after each run. There are two modes:

- **Bootstrap**: goes through the skill's trajectories for this name. Use it to train an expert from an existing prompt-based skill.
- **Improve**: goes through the active expert's delegation → tool-call → result chains. Use it once the expert is active, to train on fresh successful trajectories.

Each collect only picks up what's new since the manifest's `last_collect_at` cursor (pass `since` to collect again from an earlier point). Tainted sessions are excluded by default (`exclude_tainted: true`).

To preview candidate counts before a full run, use `GET /api/experts/{name}/trajectories?project_id=&mode=bootstrap`. To inspect the dataset manifest built up so far (row counts, run history, cursor), use `GET /api/experts/{name}/dataset?project_id=`. The improve-mode preview isn't implemented yet. Only the bootstrap preview works.

### 3. Train (in-platform)

You can train on the collected data **inside the platform**. Wrap the expert's JSONL as a dataset and launch an **SFT or GRPO** training run on it, with no external fine-tuning service needed. See [Training](/develop/features/training/) for the run wizard and [Datasets](/develop/features/datasets/) for turning the collected export into a training dataset.

If you prefer, you can still export the JSONL and train elsewhere (OpenAI fine-tuning, Unsloth, Axolotl, or your own `transformers` + `peft` script). Either way, you end up with a model behind an OpenAI-compatible endpoint, which the platform can serve and use for the expert.

### 4. Activate

```bash
curl -X POST http://localhost:8000/api/skills/{skill_id}/activate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"model_id": "<served-model-id>"}'
```

Activation looks up the endpoint from the model's serving service instead of taking a raw URL. So the expert's model **must already be serving a live endpoint**, or activation fails with a 400. An active expert always has a live endpoint. Activation also republishes every agent bundle that includes the skill, so the updated `SKILL.md` reaches the runtime.

Once it's active, the base LLM sees the expert in its system prompt under `# Available Experts`. The harness routes hard tasks that match the expert's triggers to it, and the base LLM can also call `consult_expert("sql_writer", task="...")` directly.

### 5. Monitor

To judge an expert's quality, look at the **session event log**, not the skill row. Every consultation emits an `expert.result` or `expert.failure` event, and the feedback API adds `expert.endorse` / `expert.override` when a user or judge rates a result. Count those per expert to decide whether it's still worth what it costs to serve.

:::caution[The expert usage counters are dead columns]
`GET /api/skills/{skill_id}` returns `total_uses` and `total_successes`, and Studio shows them as a success rate, but **no code writes to them**. They always read `0`, so ignore that tile.
:::

Nothing retires an expert automatically. A failing expert stays `active`, and stays in the base LLM's `# Available Experts` block, until an operator calls `/retire`.

### 6. Retire / retrain

```bash
curl -X POST http://localhost:8000/api/skills/{skill_id}/retire \
  -H "Authorization: Bearer $TOKEN"
```

Retiring sets `expert_status` to `retired` and, like activation, republishes the agent bundles that use the expert. To retrain, collect fresh data, train, then activate against the newly served model.

## The expert mini-loop

When `consult_expert(name, task, context)` is called:

```
1. Load the expert's SKILL.md
2. Make an OpenAI-compatible request to the expert's endpoint
   with model = expert.model
3. The expert can call tools from its restricted set (expert.tools)
4. Iterate up to max_iterations
5. Return the expert's final assistant message to the base LLM
6. Base LLM reviews and either accepts, modifies, or rejects
```

The loop is bounded. The expert can't run forever, can't widen its set of tools, and can't take over the conversation. It answers the question it was given, and that's all.

## REST API for experts

Collection is keyed by expert **name** on the `experts` router, and the lifecycle by **`skill_id`** on the `skills` router:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/skills?is_expert=true` | List experts |
| `GET` | `/api/experts/{name}/trajectories?project_id=&mode=bootstrap` | Preview candidate trajectories (bootstrap only) |
| `POST` | `/api/experts/{name}/collect` | Collect trajectories → append JSONL to the Hub dataset |
| `GET` | `/api/experts/{name}/dataset?project_id=` | Dataset manifest (row counts, run history, cursor) |
| `POST` | `/api/skills/{skill_id}/activate` | Set status to active (requires a live serving endpoint) |
| `POST` | `/api/skills/{skill_id}/retire` | Set status to retired |

## What's next

See [Knowledge Bases](/develop/features/knowledge-bases/) for the other half of what an agent knows, [MCP & Vault](/develop/features/mcp-and-vault/) for external tools, and [Datasets](/develop/features/datasets/) and [Training](/develop/features/training/) for the training pipeline.
