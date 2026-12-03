---
title: Observe phase — what the agent actually does
sidebar:
  label: Observe
---

Sessions tell you what your agent really did. Every conversation, tool call, LLM response and governance decision lands in the event log. This page shows you where to look when something goes wrong, and how to turn what you find into datasets and tests.

## Where to look, by symptom

| Symptom | Where in the session detail |
|---|---|
| Agent didn't call a tool you expected | SKILLS tab: did the skill load? If it did, the LLM chose not to use it. Tighten `trigger` or `description`. |
| Agent called the right tool but got junk back | TOOLS tab: inspect the args and the result. The problem is often the KB content or the MCP server's response rather than the agent. |
| Agent crashed | METADATA tab: `harness.crash` flag. This is almost always on the platform side, so it's safe to retry. |
| Tool was denied | POLICIES tab: `policy.denied` events with a reason. Either the allowlist needs adjusting or the agent tried something off-policy. |
| Agent looped indefinitely | METADATA → iteration count maxed out. Look for repetition in the last few `llm.response` events in EVENTS. |
| Saga rolled back | METADATA → `saga.compensated` flag. The `saga.step_failed` event names the failing step. |

## Filter, don't scroll

![Session filters: quality chips plus status, channel, range and sort](../../../../assets/screenshots/work-sessions-filters.png)

The Sessions list has filter chips and a search box. Both become URL params, so you can bookmark any filtered view.

- **By quality flag**: chips for Denied / Overridden / Crashed / 👍 / 👎
- **By status**: Active / Completed / Failed / Archived
- **By agent**: left rail
- **Full-text**: title / ID / model

Filters combine. "Sessions from `customer-support-bot` in the last 7 days where the saga compensated AND the user gave a thumbs-down" is a single URL.

## Programmatic access

To automate this, query the REST API:

```bash
# List sessions matching filters
GET /v1/sessions?agent_id=<uuid>&flag=thumbs_down&since=2026-04-01

# Read the event log as JSON (no server-side type filter — select client-side)
GET /v1/sessions/{id}/events/poll?after=<last_id>&limit=50

# Live tail via SSE
GET /v1/sessions/{id}/events?after=<last_id>
```

The API returns the same data as the EVENTS tab in the UI. See [Event types](/develop/reference/event-types/) for what each event payload contains.

## Regression testing

There's no one-click replay, but you can build a regression loop from the pieces that exist:

1. Keep a "regression set" of 10-50 thumbed-down sessions. The 👎 filter gives you exactly this list.
2. Turn it into a dataset (**Dev → Sessions** → select → **Add to dataset**), or an eval benchmark from that dataset.
3. Before any major change, re-run the benchmark against the new config and compare scores.

See [Evaluations](/develop/features/evaluations/) for the scoring side. To recheck a single conversation, start a fresh session and ask the same question. An existing session keeps the config it started with.

## Capture signal as a dataset

Once you've found sessions worth using for training or evaluation:

1. Sessions list → filter to your candidate set.
2. Datasets → **NEW DATASET** → source type "From Conversations" → set filters.
3. The dataset appears in the Hub as a versioned repo.

Datasets feed [Training](/develop/loop/train/) and [Evaluations](/develop/features/evaluations/). See [Datasets](/develop/features/datasets/) for the source types and formats.

## What's next

[Train phase](/develop/loop/train/): use what you observed to improve the agent.
