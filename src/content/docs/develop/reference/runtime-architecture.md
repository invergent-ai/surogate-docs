---
title: How the runtime behaves
---

The platform runs all the infrastructure for you: Kubernetes, model serving, sandboxing, policy enforcement. When you build agents on `ops.surogate.ai` you don't manage any of it, but a few **behavioural guarantees** are worth knowing as you design them.

## Sessions are durable and append-only

Every conversation is recorded as an immutable event log. If the agent crashes mid-turn, it picks up where it left off and no state is lost. Tool calls and results are part of the log, so you can replay and audit any session forever.

**What this means for you**: when you write tools and skills, you can count on the agent's earlier tool calls being visible in later turns. Sessions survive container restarts, and the session ID never changes, so you can share it freely.

## A mid-turn message steers, it doesn't restart

If a user message arrives while a turn is running, it isn't thrown away and it doesn't cancel anything. The model response and tool calls already under way finish, then the message is added at the next iteration boundary as a new user turn and the **same run continues**. Several messages that arrive close together are merged into one turn. A follow-up that lands just as the final response goes out keeps the run going instead of completing the session. Synthetic `user.message` events (mission continuations, harness nudges) never steer.

**What this means for you**: a mid-task "also check Z" doesn't force a re-run. The agent adapts and keeps the work it has already done. An explicit **Stop** is a hard cancel and always beats a steer. One catch: the chat composer that ships with the platform stops the running turn before sending, so in that UI a new message acts like the Stop button rather than queuing. A message sent while the agent is waiting for an `ask_user_question` answer goes straight through.

## The agent runs in an isolated sandbox

Code execution, file I/O and terminal commands run inside a sandbox with **no access** to your tenant's other data, credentials or database. The sandbox sees only its own workspace at `/workspace`. It belongs to the root of a session tree, so a session and every child it spawns share one sandbox and one workspace.

**What this means for you**: even an agent taken over by prompt injection can't steal credentials or reach other session trees. Files the agent writes stay in the tree's workspace, and a child writes into the same `/workspace` as its parent.

## Governance is frozen per wake

The governance gate is built once per wake and frozen for that wake. It starts from a platform floor (workspace path containment and path-argument hygiene, which no agent config can relax) and is narrowed by the agent's own policy. Prompt injection mid-turn can't weaken it.

**What this means for you**: policy edits go into the agent's runtime config with a version bump and a cache invalidation, so live sessions pick up the new policy at their **next wake**. You don't have to wait for new sessions. Within a wake, nothing changes. Two more scoping rules apply. Built-in tools missing from the catalog fail closed, while `mcp__*` tools skip the built-in allow-list (MCP-server attachment and entitlements govern them instead). And the coordination self-tools can never be denied.

## Tools route to different locations

You don't choose where a tool runs, but knowing where helps when you're debugging:

- **In the worker**: fast, no sandbox needed (memory, skill loading, web search, browser, scheduling, sub-agent delegation, `ask_user_question`, `create_artifact`)
- **In the sandbox**: anything that touches files or runs code (`terminal`, `process`, `read_file`, `write_file`, `patch`)
- **Through the MCP proxy**: external systems over the Model Context Protocol. The proxy injects credentials, so the sandbox never sees them
- **In the agent's own editor session**: `office_read` and `office_edit` work through an editor session the platform holds for the agent on each document, so the agent's edits show up in the same live editor the user has open

See [Tool catalog](/develop/reference/tool-catalog/) for the full list.

## An open document has one writer

While an office document is open in the editor, the editor is the only thing that writes to it. The agent changes it only through `office_edit`, and any `write_file` or `patch` to it is refused. A call's ops apply all together or not at all, and if the user changed the target since the agent read it, the call is refused. Every document a turn edited is saved when the turn ends. If the save finds the file changed underneath it, it saves a copy alongside instead of overwriting.

**What this means for you**: in a chat that has a file pane, don't build an office file with a script. The agent's built-in `office` skill does it with `office_edit`, so the user can watch and edit along. A skill that has to produce a file with scripts, such as a PDF with content, should write a new file. See [Office documents](/work/tools/office-documents/).

## Multi-agent topology

Agents start child agents with the `agent` tool, and follow them up with `send_message`, `list_agents` and `stop_agent`. Each child is a full session with its own event log and iteration budget, but it shares the root session's workspace and storage prefix. No separate storage is allocated per child.

Children inherit the tenant's skills, KBs, MCPs and memory, and they inherit the parent's governance policy **verbatim**. A child is created with the parent's `agent_id`, so its gate is built from the same policy, with the same allow-list, deny-list and approval requirements. There's no separate policy profile per sub-agent.

What does narrow a child is its [sub-agent](/work/tools/sub-agents/) definition (`AGENT.md`):

| Frontmatter key | Effect on the child |
|---|---|
| `tools` | Becomes the child's allow-list. It replaces the parent's list rather than being intersected with it |
| `disallowed_tools` | Dropped from the child's toolset. Only takes effect when the definition sets no `tools`, because an allow-list overrides it |
| `model` | Used unless the `agent` call names a model explicitly |
| `max_iterations` | Narrows the child's budget when smaller than the cap |

Both lists work as a **toolset filter**. An excluded tool's schema never reaches the child's model, so there's nothing to deny at runtime and nothing for the model to argue its way around. The iteration cap is **30**. A child gets at most what's left of the parent's budget, so one started late in a long turn has less to work with, and the definition's `max_iterations` can narrow it further.

The depth limit is **2**: a sub-agent of the root may start agents of its own, but those agents may not. This stops trees from running away.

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

---

That's the runtime behaviour you need to know. The implementation internals (the harness loop, lease semantics, the events table schema, K8s topology) live in the [`invergent-ai/surogates` runtime repo](https://github.com/invergent-ai/surogates). They only matter if you're contributing to the platform itself.
