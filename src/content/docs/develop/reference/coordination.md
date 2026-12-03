---
title: Coordination & the board
---

This page explains how a session becomes a strict coordinator that hands out work instead of doing it, and how the agents it starts work together through a shared, verified board.

## Coordinator sessions

Any session that starts sub-agents with `agent` is acting as a coordinator. Two things turn a session into a **strict** coordinator, where the platform makes it impossible for the agent to "just do the work itself": a mission, and a project's coordinator.

### Missions

Starting a [mission](/work/tools/missions/) with `/mission` marks the session as a strict coordinator. When the mission is created, the platform:

- sets `coordinator = true` and `strict_coordinator = true` on the session config;
- **strips implementation tools**: file I/O, terminal/process, web, browser, vision, KB reads and artifact creation are removed from the effective tool set, so the model can't fall back to doing the work directly.

What's left are the coordination tools: `agent`, `send_message`, `list_agents`, `stop_agent`, `consult_expert`, `ask_user_question`, `memory`, `todo`, `session_search`, the skill tools, and the scheduling tools. The coordinator splits the goal across agents and sequences them itself, starting the next one once a report arrives. It ends criterion-driven rounds with a verifier agent, whose report the evaluator checks. The removed tools are missing from the model's schema entirely, so no prompt can bring them back.

For the operator's view of missions (dashboard, status badges, control commands), see [Missions](/work/tools/missions/). For the sub-agent definitions a coordinator starts, see [Sub-agents](/work/tools/sub-agents/).

## The coordination board

The board is the **shared, verified context** for a group of sub-agents working in parallel. Agents post what they learn, and every member of the group, siblings and coordinator alike, sees it directly instead of getting a diluted version through the parent. When one agent hits a dead end, the next agent reads about it *before* walking into the same one.

### How a group forms

Groups form automatically. There's no flag and, on purpose, no setting to turn it on, because every fan-out gets a board:

1. When a session starts its **first child** (an agent, or a project's thread) it self-assigns `context_group_id = <its own session id>`, and the child inherits it.
2. Every later child, including the agents its agents start, inherits the same id. That gives one board per fan-out tree.
3. Board tools appear automatically for group members and never for solo sessions.

### Note types

| Type | Cap | Meaning |
|---|---|---|
| `FACT` | 200 chars | Concrete reusable knowledge, anchored to a file / symbol / endpoint / error |
| `FAIL` | 200 chars | A dead end actually hit, with the observed reason. The most useful note for peers |
| `CLAIM` | 200 chars | A short-lived "I am working on X" to prevent overlap; expires automatically (default 300 s, renewable by re-posting) |
| `RESULT` | 400 chars | A candidate outcome with mandatory evidence: `outcome=… \| evidence=… \| risk=…` |

A new `RESULT` from the same writer supersedes its previous one. Notes can carry a `ref` pointer to expandable detail.

### Board tools

| Tool | Purpose |
|---|---|
| `share_note` | Post one or more notes (batched). Returns which were `admitted`, which claims were `renewed`, and which were `rejected` with a reason |
| `read_board` | The consolidated **current** state (supersede/expiry applied) at a decision point. Inline history updates may be stale |
| `expand_note` | Follow a note's `ref` to the underlying event or artifact, bounded to 4000 chars, confined to the same group |

### Admission — nothing unverified reaches the board

`share_note` checks every note in two stages. Rejected notes come back as tool feedback and are never stored:

1. **Deterministic pre-checks**: type validity, size caps, the same prompt-injection and secret scans that guard [memory](/develop/features/memory/#safety), duplicate detection, claim-renewal detection, a per-writer claim cap (2 active), and a per-group note cap (300).
2. **LLM verification**: always on, using the tenant's summary model. `RESULT` evidence must describe a check that was *actually run*, with a concrete outcome. `FACT` and `FAIL` notes must be specific and anchored. Vague notes are rejected with a reason the model can learn from. This is **fail-closed**: if the verifier is unavailable, nothing is admitted, so everything you see on a board has passed the check.

Each admitted note emits a `board.note` event on the writer's session, for audit.

### How members read the board

- **Join snapshot**: the first iteration that sees a non-empty board appends one `board.update` with the windowed render (priority `RESULT` > `FACT` > `FAIL` > `CLAIM`, with budget reserved for `FAIL` so dead ends never scroll out).
- **Per-iteration deltas**: each iteration appends a compact `board.update` with new notes and transitions (superseded / expired / renewed). Events always go at the **end** of history, never in the middle, so the provider prefix cache and event replay stay stable.
- **Render format**: `[n42 w3f2/FAIL +2m] content`: note id (for `expand_note`), writer label (`coord` for the group root, `w<hex4>` for another member), age, and remaining TTL for claims.

### Lifecycle

A maintenance sweeper (part of [background jobs](/develop/reference/background-jobs/), running about every 5 minutes) expires lapsed claims. It also purges notes of groups whose root has been terminal for over 7 days, old superseded or expired rows, and orphaned notes whose group matches no session.

### Configuration

You tune the board with `SUROGATES_BOARD_*` environment variables (snapshot window, delta size, claim TTL, per-writer claim cap, per-group note cap, purge age). There's no enable flag. The admission verifier reuses the tenant's existing summary model, so there's no extra model to configure.

### API

`GET /v1/sessions/{session_id}/board` returns `{group_id, notes, render}`. It returns 404 when the session isn't in a coordination group.

## Relationship to missions

A mission coordinator that starts agents is a fan-out root, so a board forms automatically. A later agent reads what an earlier one verified or saw fail, and the coordinator gets live deltas instead of waiting for each report. The board can inform an agent but can't change a mission's verdict. The judge and the mission state machine work as before.

## Related

- [Missions](/work/tools/missions/): starting and tracking a coordinated goal.
- [Sub-agents](/work/tools/sub-agents/): the named definitions a coordinator starts as agents.
- [Background jobs](/develop/reference/background-jobs/): the agent family that forms a coordination group, and the board sweeper.
- [Event types](/develop/reference/event-types/): `board.note`, `board.update`, and the sub-agent events.
