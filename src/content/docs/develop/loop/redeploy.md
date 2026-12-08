---
title: Redeploy phase — rolling out the changes
sidebar:
  label: Redeploy
---

Config changes are cheap to roll out, and model changes take a little more work. Neither one drops traffic.

## What kind of change am I rolling out?

| Change | Mechanism | Downtime |
|---|---|---|
| SOUL.md edit | Save CONFIG | None, applies to new sessions |
| Attach / detach skill | Click ATTACH/DETACH | None, applies to new sessions |
| Attach / detach KB | Click ATTACH/DETACH | None, applies to new sessions |
| Attach / detach MCP server | Click ATTACH/DETACH | None, but new MCP sessions need a security re-scan if the server changed |
| Tool allowlist / denylist | Save CONFIG | None, reaches live sessions on their next wake |
| Web & browser egress rules | Save CONFIG | None, reaches live sessions on their next wake |
| Channel toggle (Slack on/off) | Save CHANNELS | Seconds, while the adapter pod's connection cycles |
| Model swap | Save CONFIG → Model | New sessions use the new model. Existing sessions finish on the old one. |
| Expert endpoint swap | `POST /v1/skills/{name}/activate` with new endpoint | None, the base LLM picks up the new endpoint immediately |
| Helm chart change (advanced) | Helm upgrade | Pod cycle (~30-60s per pod) |

What keeps this safe is the **per-wake freeze**. The governance gate is built once per wake and frozen for that wake, so nothing that happens mid-turn, prompt injection included, can weaken it. Governance edits go into the agent's runtime config with a version bump and a cache invalidation. A live session picks up the new policy at its **next wake**, with no coordinated rollout needed.

## Hub versioning

![Every skill, dataset and model is a Data Hub repository with commits, branches and tags](../../../../assets/screenshots/dev-hub-repo-files.png)

Every artifact (skill, KB, dataset, model, environment) is a Hub repo. So:

- Every change has a **commit** with an author and a message
- You can roll back to a previous tag (`v0.2.0` → `v0.1.0`)
- Branches let you test before merging to `main`
- You can see the diff between any two versions

Skills work like this: when you PUBLISH, you tag a version. The agent uses the tagged version rather than `main`, so editing the skill on `main` doesn't roll anything out yet.

## Roll back a skill version

If a new skill version makes things worse:

1. Open the agent → **Knowledge & Tools** and click **Detach** on the skill's row.
2. Click **+ Attach Skills** and pick the skill again.
3. In its version dropdown, pick the previous tag, then click **Add 1 skill**. New sessions use the older version.

In Work mode, the agent's **Browse Library** attaches the `main` branch only, so roll back a version from Develop.

KBs and MCP servers work the same way. Pick a previous tag if one exists.

## Roll back a model

For the agent's main model, go to CONFIG → Model and switch back to the previous selection. For an expert, re-activate it with the previous endpoint URL.

## Traffic

You don't need to scale an agent. Agents run on the platform's shared runtime, which serves every agent on demand, so there are no replicas, CPU or memory to set. Only [model deployments](/develop/features/models/) have replicas.

## STOP / START

You might STOP an agent to:

- Pause for maintenance: new sessions are refused while you work on it
- Free a slot: a stopped agent doesn't count toward your plan's limit on running agents
- End a trial: you're winding it down

STOP turns the agent off. Work already in progress finishes, but new sessions, and new messages in existing sessions, are refused with a "stopped" error. All config (skills, KBs, MCPs) stays attached.

START turns it back on and new sessions are accepted again. START is refused if the project is already at its plan's limit for running agents or for workspace storage.

## DELETE

The Delete button on the agent detail opens a dialog that checks for synthetic-data runs targeting the agent. While any of those runs is unfinished, **Delete** stays disabled, so cancel the run first. See [DELETE confirmation](/develop/features/agents/#delete-confirmation).

DELETE removes the agent along with its workspace files, session data and API keys, and revokes its service account. It can't be undone. The URL stops responding and the slug is freed, so you can reuse it later.

## Multi-tenant rollout

If several agents in your tenant share a skill or KB (the skill lives at the org-DB layer, or the KB is attached to several agents), updating it affects all of them on their next session.

To roll out one agent at a time, clone the skill or KB, give each agent its own copy, then update them one by one.

## What's next

That's one full loop. From here you can:

- Go back to the [Observe phase](/develop/loop/observe/) with the new version
- Dig into a specific feature: [Agents](/develop/features/agents/), [Skills & Experts](/develop/features/skills-and-experts/), [Knowledge Bases](/develop/features/knowledge-bases/), [MCP & Vault](/develop/features/mcp-and-vault/), [Models](/develop/features/models/), [Datasets](/develop/features/datasets/), [Training](/develop/features/training/), [Evaluations](/develop/features/evaluations/)
- Jump to [Use cases](/develop/use-cases/) for end-to-end multi-step recipes.
