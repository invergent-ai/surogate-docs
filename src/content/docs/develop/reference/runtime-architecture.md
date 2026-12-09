---
title: How the runtime behaves
---

The platform runs the infrastructure for you: Kubernetes, model serving, sandboxing and policy enforcement. This page lists the **behavioural guarantees** worth knowing when you design agents on `ops.surogate.ai`.

<!-- summary -->
- Sessions are an append-only event log. They survive crashes and restarts, and the session ID never changes.
- A message sent mid-turn steers the running turn. **Stop** is the only hard cancel.
- Code and files run in a sandbox per session tree, with no access to credentials or other tenants' data.
- Governance is built once per wake. Policy edits apply at the next wake.
- Sub-agents inherit the parent's policy verbatim, are capped at 30 iterations, and nest at most 2 levels deep.

## Sessions are durable and append-only

Every conversation is recorded as an immutable event log, tool calls and results included. If the agent crashes mid-turn, it picks up where it left off and no state is lost. You can replay and audit any session forever.

**What this means for you**: when you write tools and skills, the agent's earlier tool calls are visible in later turns. Sessions survive container restarts, and the session ID never changes, so you can share it freely.

## A mid-turn message steers, it doesn't restart

A user message that arrives while a turn is running is neither thrown away nor a cancel. It works like this:

- The model response and tool calls already under way finish.
- The message is added at the next iteration boundary as a new user turn, and the **same run continues**.
- Several messages that arrive close together are merged into one turn.
- A follow-up that lands just as the final response goes out keeps the run going instead of completing the session.
- Synthetic `user.message` events (mission continuations, harness nudges) never steer.

**What this means for you**: a mid-task "also check Z" doesn't force a re-run. The agent adapts and keeps the work it has done. An explicit **Stop** is a hard cancel and always beats a steer.

A message sent while the agent waits for an `ask_user_question` answer goes straight through.

:::note
The chat composer that ships with the platform stops the running turn before sending. In that UI a new message acts like the Stop button rather than queuing.
:::

## The agent runs in an isolated sandbox

Code execution, file I/O and terminal commands run inside a sandbox with **no access** to your tenant's other data, credentials or database. The sandbox sees only its own workspace at `/workspace`.

The sandbox belongs to the root of a session tree. A session and every child it spawns share one sandbox and one workspace.

**What this means for you**: even an agent taken over by prompt injection can't steal credentials or reach other session trees. Files the agent writes stay in the tree's workspace, and a child writes into the same `/workspace` as its parent.

## Governance is frozen per wake

The governance gate is built once per wake and frozen for that wake. Prompt injection mid-turn can't weaken it.

It starts from a **platform floor** that no agent config can relax: workspace path containment and path-argument hygiene. The agent's own policy then narrows it.

**What this means for you**: a policy edit goes into the agent's runtime config with a version bump and a cache invalidation. Live sessions pick up the new policy at their **next wake**, so you don't have to wait for new sessions. Within a wake, nothing changes.

Three more scoping rules:

- Built-in tools missing from the catalog fail closed.
- `mcp__*` tools skip the built-in allow-list. MCP-server attachment and entitlements govern them instead.
- The coordination self-tools can never be denied.

## Tools route to different locations

You don't choose where a tool runs. Knowing where helps when you debug.

| Where it runs | What runs there | Tools |
|---|---|---|
| **The worker** | Fast work that needs no sandbox | Memory, skill loading, web search, browser, scheduling, sub-agent delegation, `ask_user_question`, `create_artifact` |
| **The sandbox** | Anything that touches files or runs code | `terminal`, `process`, `read_file`, `write_file`, `patch` |
| **The MCP proxy** | External systems over the Model Context Protocol. The proxy injects credentials, so the sandbox never sees them | `mcp__*` tools |
| **The agent's own editor session** | An editor session the platform holds for the agent on each document. The agent's edits show up in the same live editor the user has open | `office_read`, `office_edit` |

See [Tool catalog](/develop/reference/tool-catalog/) for the full list.

## An open document has one writer

While an office document is open in the editor, the editor is the only thing that writes to it:

- The agent changes it only through `office_edit`. Any `write_file` or `patch` to it is refused.
- A call's ops apply all together or not at all.
- If the user changed the target since the agent read it, the call is refused.
- Every document a turn edited is saved when the turn ends. If the save finds the file changed underneath it, it saves a copy alongside instead of overwriting.

**What this means for you**: in a chat that has a file pane, don't build an office file with a script. The agent's built-in `office` skill does it with `office_edit`, so the user can watch and edit along.

A skill that has to produce a file with scripts, such as a PDF with content, should write a new file. See [Office documents](/work/tools/office-documents/).

## Multi-agent topology

Agents start child agents with the `agent` tool, and follow them up with `send_message`, `list_agents` and `stop_agent`.

- **Each child is a full session** with its own event log and iteration budget.
- **Storage is shared.** A child uses the root session's workspace and storage prefix. No separate storage is allocated per child.
- **Resources are inherited.** Children get the tenant's skills, KBs, MCPs and memory.
- **Policy is inherited verbatim.** A child is created with the parent's `agent_id`, so its gate is built from the same policy, with the same allow-list, deny-list and approval requirements. There's no separate policy profile per sub-agent.

What does narrow a child is its [sub-agent](/work/tools/sub-agents/) definition (`AGENT.md`):

| Frontmatter key | Effect on the child |
|---|---|
| `tools` | Becomes the child's allow-list. It replaces the parent's list rather than being intersected with it |
| `disallowed_tools` | Dropped from the child's toolset. Only takes effect when the definition sets no `tools`, because an allow-list overrides it |
| `model` | Used unless the `agent` call names a model explicitly |
| `max_iterations` | Narrows the child's budget when smaller than the cap |

Both lists work as a **toolset filter**. An excluded tool's schema never reaches the child's model, so there's nothing to deny at runtime and nothing for the model to argue its way around.

| Limit | Value |
|---|---|
| Iteration cap | **30**. A child gets at most what's left of the parent's budget, so one started late in a long turn has less to work with. The definition's `max_iterations` can narrow it further. |
| Depth limit | **2**. A sub-agent of the root may start agents of its own, but those agents may not. This stops trees from running away. |

**What this means for you**: you can build coordinator agents that fan out work, but not agent trees of any depth. The 2-level cap is there for safety.

## Saga rollback for multi-step external mutations

With `saga.enabled: true`, the runtime tracks sequential tool calls that change state. If a later step fails, the completed steps roll back through filesystem checkpoints (built-in tools) or declared undo tools (MCP tools).

**What this means for you**: give your MCP servers explicit undo tools (`delete_ticket` undoes `create_ticket`) so the saga can compensate. Without an undo, the saga enters an `escalated` state and a human has to step in.

## Trust boundaries that affect you

| Concern | Where it's enforced |
|---|---|
| Per-session network policy | The sandbox can reach only the MCP proxy and the session tree's storage. Internet, DB and other sessions are denied. |
| Per-tool governance | A synchronous check before every tool call. Denials are always logged (`policy.denied`). Allowed calls are logged too when the deployment enables `governance.log_allowed`. |
| Per-session-tree resource isolation | Each session tree has its own storage path and its own sandbox |
| Per-tenant data isolation | Org-scoped storage, JWT auth, never cross-tenant |

You can read every governance decision after the fact in the session's POLICIES tab.

## Implementation internals

The harness loop, lease semantics, the events table schema and the K8s topology live in the [`invergent-ai/surogates` runtime repo](https://github.com/invergent-ai/surogates). They only matter if you contribute to the platform itself.
