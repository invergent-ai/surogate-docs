---
title: Agent memory
---

Each agent keeps a small, curated set of facts that lasts from one session to the next, so your users never have to repeat themselves.

This page covers an **agent's runtime memory**: what it remembers between conversations. It has nothing to do with GPU memory during model training.

## What memory holds

Memory is small and file-based on purpose. Two Markdown files hold entries split into sections, so you can read and edit memory yourself:

| File | Holds | Character limit |
|---|---|---|
| `MEMORY.md` | The agent's own notes: environment facts, project conventions, tool quirks, lessons learned | 2,200 chars total |
| `USER.md` | Who the user is: name, role, preferences, communication style | 1,375 chars total |

A section sign (`§`) separates entries, and an entry can span several lines. Limits are counted in characters rather than tokens, so they're the same for every model.

The two files map to the two `target` values the agent writes to: `memory` (its notes) and `user` (the user profile). When memory fills up, user preferences and corrections come first, then environment facts, then procedural knowledge.

## What gets saved — and what doesn't

The agent writes to memory on its own, without being asked, whenever something is worth remembering:

- **Save:** corrections ("remember this" / "don't do that again"), stable preferences and personal details, environment facts (OS, installed tools, project structure), conventions and API quirks specific to the user's setup.
- **Skip:** task progress, session outcomes, completed-work logs, temporary TODO state, raw data dumps, and anything trivial or easily re-discovered. Session search handles recall of past sessions, and reusable procedures belong in a skill.

## How memory is surfaced

Memory goes into the system prompt as a **frozen snapshot** taken when the session starts. Writes during the session are saved to disk straight away but do **not** change the current session's prompt. That keeps the prompt identical across turns, so the provider's prefix cache keeps working. The next session picks up the updated snapshot.

## Editing memory

An agent edits memory through the built-in `memory` tool:

| Parameter | Values | Notes |
|---|---|---|
| `action` | `add`, `replace`, `remove` | |
| `target` | `memory`, `user` | Which file to write |
| `content` | string | The entry text (required for `add` / `replace`) |
| `old_text` | string | Short unique substring identifying the entry to `replace` or `remove` |

Adding an entry that already exists does nothing. A write that would go over the target's character limit is rejected with a "would exceed limit" message, which prompts the agent to replace or remove an entry first.

Operators can read and edit the same entries over REST. `GET /memory` returns both targets with usage strings, and `POST /memory` takes the same `action` / `target` / `content` / `old_text` fields. Writes from the UI and from the agent change the same files.

## Safety

Because memory ends up in the system prompt, every write is scanned before it's stored, whether it comes from the tool or the API. An entry is rejected if it contains prompt-injection or role-hijack phrasing, secret-exfiltration payloads (curl/wget with credentials, reading `.env`/credentials files), SSH-backdoor patterns, or invisible/bidirectional Unicode characters.

## Where memory lives

Memory files are stored per agent and per user in the tenant's object storage (S3 / Garage), under the agent's slice of the memory bucket. Writes are atomic (temp file + rename) and protected by a file lock, so two turns writing at once can't corrupt a file.

## Related

- [Tool catalog → Memory](/develop/reference/tool-catalog/): the `memory` tool at a glance.
- [Sessions](/develop/features/sessions/): how conversations are recorded.
- [Background jobs](/develop/reference/background-jobs/): the idle flush that saves memory before teardown.
