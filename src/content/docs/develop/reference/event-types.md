---
title: Event types
---

The EVENTS tab in the Sessions UI and the `GET /v1/sessions/{id}/events` API both return a stream of typed events. This page lists the events you'll see and what each one tells you. The definitive list is the harness `EventType` enum.

## Conversation

| Type | When | Payload |
|---|---|---|
| `user.message` | Input was added to the session | `content`. Channel messages carry a `source` **object** (`platform`, `chat_id`, `chat_type`, `user_id`, `user_name`, `thread_id`, `ts`) plus a `principal_user_id` / `principal_service_account_id` stamp. Server-generated messages carry `synthetic` instead (e.g. `outcome_continuation`) |
| `llm.request` | One LLM call started. The agent may make many per turn | — |
| `llm.call` | One call to a model, written when the call ends. It covers the turn's call, each retry and fallback, and the agent's side calls (title, summary, intent detection, ...), which write no `llm.response`. It holds no text, only hashes. It can arrive after the `llm.response` of the same call: match them by `call_id`. See [The inference log](/develop/features/sessions/#the-inference-log) | `call_id`, `purpose`, `slot`, `caller` (`agent_id`, `channel`, `principal`, `parent_session_id`), `model`, `served_model`, `started_at`, `duration_ms`, `input_sha256`, `output_sha256`, `finish_reason`, `input_tokens`, `output_tokens`, `status` (`ok`, `error` or `interrupted`), `error` (`type`, `status`, `message`), `request_event_id` |
| `llm.delta` | A streamed token chunk. Very high volume, so filter it out when reading a timeline | — |
| `llm.heartbeat` | The upstream went quiet past the heartbeat interval but is still inside the stale-timeout window. The model is reasoning silently and the stream is still alive | — |
| `llm.thinking` | An extracted reasoning block (depends on the provider). It's the complete snapshot for the iteration, not a delta | `reasoning` |
| `llm.response` | The model answered. **The user-visible text is `message.content`**. There's no separate final-answer event | `message` (`{role, content, tool_calls?}`), `call_id` (the `llm.call` it came from; absent on replies the platform wrote itself), `model`, `input_tokens`, `output_tokens`, `reasoning_tokens`, `cache_read_tokens`, `finish_reason`, `context_window`; `cost_usd` when the serving model has a catalog rate, `cost_unpriced_model` when it does not; `output_blocked` (`moderation` or `format`) on a reply that was replaced, whose `message.content` is then the replacement text; `moderation` (`model`, `flagged`, `input_tokens`, `output_tokens`) on a reply the moderation check looked at |
| `ask_user_question.response` | The user answered an `ask_user_question` prompt | `tool_call_id`, `responses` |
| `channel.form` | The agent sent a WhatsApp form with `send_form`. It's delivered to the channel, and a submitted form's `flow_token` is checked against this record | `form`, `flow_token`, `interactive` |
| `iteration.summary` | One LLM iteration finished, with a one-line imperative recap | — |
| `turn.summary` | The final iteration of a turn finished, with a recap and a curated list of artifacts | — |

## Tool execution

| Type | Payload |
|---|---|
| `tool.call` | `tool_call_id`, `name`, `arguments` (path-sanitized: the absolute workspace path is replaced with `__WORKSPACE__`), plus `checkpoint_hash` on file-mutating tools |
| `tool.result` | `tool_call_id`, `name`, `content` (the result body, often JSON-encoded), `elapsed_ms` |

**Tool errors come back in `tool.result`**. There's no `tool.error` event. A failure shows up as a `content` like `{"error": "Tool execution failed: …"}`. A rejection that never reached the tool at all, such as a governance denial or an allow-list block, carries `elapsed_ms: 0`.

For most debugging, the EVENTS tab's TOOLS sub-view filters these for you. The API has no server-side filter, so pull the log and select on `event.type` yourself (see [Querying via the API](#querying-via-the-api)).

## Skills and plan

| Type | When | Payload |
|---|---|---|
| `skill.invoked` | The harness expanded a `/<skill> …` user message: it loaded the skill server-side and inlined the body before the LLM saw the message. The original text stays in the preceding `user.message` | `skill`, `raw_message`, `staged_at` (workspace path where the skill's supporting files were staged, or `null`); a SkillOpt rollout adds `override_source`, `skillopt_run_id`, `candidate_id`. Emitted at most once per user message. Re-expansion during crash recovery doesn't emit it again |
| `todo.updated` | The agent wrote its plan with the `todo` tool. The full list is written every time, so recovery reads the latest row instead of replaying a log of changes | `todos` |
| `kb.page_read` | A session of a Keel case read a knowledge-base page. It's written on the case's root session, so the step's report to Keel carries every page its sessions read | `kb_id`, `path`, `sha256` (of the content read), `compile_id` (the compile that last wrote the page, or `null`) |
| `skill.step` | The agent marked a step of a procedure skill as started, completed or skipped, with `skill_step`. The skill canvas replays a session over the skill's graph from these | `skill`, `step`, `status`, `tool_call_id` |

If the SKILLS tab shows a skill as loaded but there's no `skill.invoked`, nobody invoked it with a slash command. The model was free to use it and didn't.

## Sub-agents, project threads and the board

When a session starts sub-agents with `agent`, their outcomes come back as events in the parent's log.

| Type | When | Payload |
|---|---|---|
| `delegation.start` | A sub-agent's child session was created and queued | `child_session_id`, `goal`, `depth`, `agent_type` |
| `delegation.complete` / `delegation.failed` | The sub-agent's run ended well, or failed or timed out |
| `delegation.stale` | A foreground sub-agent went quiet past a threshold (once per child) |
| `delegation.progress` | The sub-agent made a tool call, so the parent's chat shows it working | `child_session_id`, `tool` (the latest call's name), `tool_calls` (the count so far) |
| `agent.notification` | A background sub-agent, background command or monitor ended or reported. The session reads it as a notification at its next model request, and it wakes a session at rest | `agent_id`, `kind`, `status`, `summary`, `result`, `usage` |
| `worker.spawned` / `worker.complete` / `worker.failed` | A project's thread started, reported a turn, or failed: the coordinator reads each as a notification, the thread's files in a `<files>` block |
| `coordinator.message` | A project coordinator's follow-up to one of its threads. The thread reads it as a message typed into it, but it is never the user's | `content` |
| `history.redo` | A project thread was told to redo its change to files its landing left out | `files` |
| `history.redo_held` | The wake for a thread's redo was held back, by its user's limit or because ops was unreachable. The thread rests and its next turn redoes the change | `redo` |
| `board.note` | A note passed admission on the writer's session |
| `board.update` | The rendered snapshot or delta that re-enters a reader session's conversation on replay |

See [Coordination](/develop/reference/coordination/) for how the board admits notes.

## Missions

Emitted on the coordinator chat session. The mission dashboard polls them.

| Type | When |
|---|---|
| `mission.defined` | A mission was created |
| `mission.evaluation.start` / `mission.evaluation.end` | One mission evaluation pass |
| `mission.continuation` | The mission queued another round |
| `mission.paused` / `mission.resumed` / `mission.cancelled` | Operator-driven mission state changes |
| `mission.refinement_proposed` | The evaluator proposed a new rubric instead of a verdict, and the mission paused to wait for a decision. This event is where `/mission accept` reads the new rubric from. Payload: `mission_id`, `old_rubric`, `proposed_rubric`, `evidence`, `held_verdict`, `explanation` |
| `mission.amended` | The operator accepted the proposed rubric with `/mission accept`. Payload: `mission_id`, `old_rubric`, `new_rubric`, `evidence`, `typed_at` |

## Governance

| Type | When |
|---|---|
| `policy.denied` | A tool call was blocked by the governance gate. Payload: `tool`, `reason`, `timestamp` |
| `policy.allowed` | Comes in two shapes. A gate pass-through, emitted only when the deployment enables `governance.log_allowed` (off by default, and it doubles event volume): `tool`, `check: "governance_gate"`, `timestamp`. An approved retry of a gated call: `tool_name`, `reason: "human approval"`, `tool_call_id` |
| `disclosure.presented` | A messaging channel (Slack / Telegram / WhatsApp) posted the AI disclosure as the first message of a new conversation. Payload: `level`, `channel`, `delivery: "channel_message"` |
| `disclosure.confirmed` | A web user accepted the disclosure banner. Payload: `level`, `source: "web_banner"` |
| `security.injection_blocked` | The prompt-injection detector refused a user message sent through the sessions API (web chat, API channel, and comment mentions in office documents, which go the same way). `/code` commands aren't screened. The request gets a 422 and no `user.message` is recorded, so this event is what shows the block in the timeline. Payload: `source` (`web_channel` or `api_channel`), `explanation`, `threat_level`, `confidence`, `injection_type`, `matched_patterns` (up to 10), `content_preview` (first 2000 characters) |
| `output.redacted` | Personal data was masked in a reply (**Configure → Governance → Output validation**). Written right after the `llm.response` it names. Payload: `response_event_id`, `total`, `by_type` (counts by kind: `cnp`, `iban`, `credit_card`, `ssn`, `email`, `phone`, `ip`). It never holds a value |
| `output.blocked` | A reply was replaced by a fixed text: the moderation check refused it (`reason` `moderation`), the check could not run and the agent is set to replace the reply (`moderation_unavailable`), or the reply did not match its skill's output schema twice (`format`). The session gets the **Reply blocked** chip. Payload: `response_event_id`, `reason`, `categories`, `explanation`, `model`, `skill`, `errors`, `content_preview` (the first 2000 characters of the original reply, personal data masked) |
| `output.moderation_failed` | The moderation check could not run (a timeout, an error or no usable answer) and the agent is set to send the reply anyway. Payload: `response_event_id`, `model`, `error` |
| `output.format_invalid` | A reply did not match the output schema of the skill in use and the model was asked once more. The reply is not stored. Payload: `skill`, `attempt`, `errors` |

A denial of a tool named in the policy's `require_approval` list is **overridable**. Alongside `policy.denied`, it emits `inbox.governance_gate` and gives the model `policy_blocked_overridable` instead of a hard error, so the call can be retried once a human decides.

The two `disclosure.*` events are your evidence trail for Art. 50 compliance. See [Governance & AI disclosure](/work/workflow/governance/).

## Saga (multi-step rollback)

When the agent's CONFIG has Saga enabled:

| Type | When |
|---|---|
| `saga.start` | Saga activated at session start. Payload: `saga_id`, `session_id`, `timestamp` |
| `saga.step_begin` / `saga.step_committed` / `saga.step_failed` | Per-step tracking. Payload: `saga_id`, `step_id`, `tool_name`, `state`, `timestamp`, plus `tool_call_id`, `arguments`, `compensation_tool`, `compensation_args`, `checkpoint_hash`, `result`, `error` when set |
| `saga.compensate` | A rollback fired. Payload: `saga_id`, `steps_rolled_back`, `reason`, `timestamp`, and `failed_steps` when present. **A non-empty `failed_steps` means escalation**: a compensation step itself failed and an operator has to step in |
| `saga.complete` | Saga finished. Payload: `saga_id`, `status`, `steps_executed`, `timestamp` |

There's no `saga.escalated` event. Escalation is a saga *state*, shown through `failed_steps` on `saga.compensate`.

## Experts and feedback

| Type | When | Payload |
|---|---|---|
| `expert.delegation` | The base LLM called `consult_expert` | `expert`, `task` (truncated to 500 chars), `tools`, `max_iterations` |
| `expert.result` | The expert finished successfully | `expert`, `success` (always `true`), `iterations_used`, `content` (the deliverable) |
| `expert.failure` | The expert errored or exhausted its iteration budget | `expert`, `success` (always `false`), `iterations_used`, `error` |
| `expert.endorse` / `expert.override` | A **user or judge** rated an `expert.result` thumbs-up / thumbs-down through the feedback endpoint. The base LLM doesn't make this call | `expert`, `target_event_id`, `rating` (`up` / `down`), `source` (`user` / `judge`), `rated_by_user_id` or `rated_by_service_account_id`, plus `reason`, `rationale`, `score`, `criteria` when supplied |
| `user.feedback` | The same thumbs, but on a regular `llm.response`. Training-data selection uses it to filter rated trajectories | Same payload, minus `expert` |

## Outcomes (`/goal`)

| Type | When | Payload |
|---|---|---|
| `user.define_outcome` | A goal was set **through the API**, with `POST /v1/sessions/{id}/events`. The `/goal` command doesn't emit this | `description`, `rubric` (`{type, content}`), `max_iterations` (clamped to 20), `outcome_id`, `processed_at` |
| `outcome.defined` | The goal was saved on the session by `/goal`. The API path emits `user.define_outcome` instead | `outcome_id`, `description`, `rubric`, `max_iterations` |
| `span.outcome_evaluation_start` / `span.outcome_evaluation_ongoing` | The evaluator span opened around one turn | `outcome_id`, `iteration`; `start` also carries `response_event_id` |
| `span.outcome_evaluation_end` | The evaluator returned a verdict | `outcome_id`, `outcome_evaluation_start_id`, `iteration`, `result` (`satisfied`, `needs_revision`, `blocked`, `failed`, `max_iterations_reached`, or `paused` when the evaluator returned unparseable output too many times in a row), `explanation`, `feedback`, `parse_failed` |
| `outcome.continuation` | A continuation was queued. The synthetic `user.message` that follows carries `synthetic: "outcome_continuation"` | `outcome_id`, `iteration`, `status_event_id` |
| `outcome.paused` | The goal was paused by `/goal pause`, the only thing that emits this | `outcome_id`, `reason` (always `user-paused`) |
| `outcome.cleared` | The goal was removed by `/goal clear` | `outcome_id` (`null` when nothing was active) |

## Inbox

The agent raised something with the user:

| Type | What it surfaces |
|---|---|
| `inbox.input_required` | An `ask_user_question` prompt |
| `inbox.action_required` | An external action needed (browser login, MFA, etc.) |
| `inbox.task_complete` | An informational completion |
| `inbox.governance_gate` | An overridable policy denial awaiting a human decision. Payload: `tool_name`, `tool_call_id`, `arguments_excerpt`, `deny_reason`, `policy_id`. Answer with `POST /v1/inbox/{item_id}/respond` and `{"decision": "approve"}` or `{"decision": "reject"}`. Approving creates an approval grant for that exact call, which the retry uses up |
| `inbox.progress_checkin` | A long-running-session status update |

## Browser and coding-agent runs

| Type | When |
|---|---|
| `browser.provisioned` / `browser.destroyed` | An agent browser was allocated or torn down |
| `browser.unavailable` | A browser tool ran on a local-folder session's computer that has no supported browser |
| `browser.profile_unavailable` | A new browser started logged out, because its saved login couldn't be used. The model is told on its next browser tool result. Payload: `session_id`, `profile_id`, `reason` |
| `browser.control_granted` / `browser.control_returned` | A user took over the live browser view, then handed control back |
| `code.run_started` | A `/code` run began. Carries the source user-event id for crash-recovery idempotency |
| `code.run_progress` | Batched streamed output from the coding agent. Web UI only, never delivered to channels |
| `code.run_channel_update` | A throttled "still working" heartbeat, emitted only for channel sessions so a Slack or Telegram user isn't left silent for the minutes a run takes |
| `code.run_result` | The final message plus token usage |

Credentials never appear in any `code.*` payload.

## Local computer and documents

Emitted on sessions that work in a folder on a user's computer, and on sessions with an open document editor.

| Type | When | Payload |
|---|---|---|
| `device.waiting` | The session's work is waiting on its computer: it is offline, or it is making the thread's first copy of the folder | `device_id`, `device_name`, `reason` (`offline` or `copying`), plus `folder` for `copying` |
| `device.resumed` | The wait ended | `device_id` |
| `office.saved` | A save from the document editor that had been waiting for its computer landed | `path` |
| `office.save_waiting` | A save is waiting for the computer its file is on. Emitted when the wait starts, and again if the reason changes | `path`, `computer`, `reason` (`offline`, or `waiting` for the computer's user to allow it) |
| `office.save_failed` | A save from the document editor failed | `path`, plus `status` or `attempts`; or `reason: "declined"` and `computer` |
| `office.conflict` | The file changed outside the editor, so the save landed as a sibling copy and the editors were told to reload | `path`, `conflict_path` |

## Lifecycle

| Type | When |
|---|---|
| `harness.wake` | A worker took the session's lease and began processing. It's the first event of every turn. Payload: `worker_id`, `cursor`. The background memory/skill review reuses this type with `review_memory` / `review_skills` instead of `cursor` |
| `session.pause` / `session.resume` / `session.complete` / `session.fail` | Session-level transitions |
| `session.stopped` | A channel `/stop` aborted the running turn out-of-band. Unlike `pause`, the session stays `active` |
| `session.model_escalated` | The model was swapped mid-turn to get past a provider behaviour the current model could not (today: repeated empty completions), so the tier change is visible in cost attribution. Payload: `reason`, `model` (the model escalated to) |
| `session.title_updated` | Auto-title landed on the session outside the chat-turn flow, so SSE subscribers can patch it in place |
| `harness.crash` | The runtime raised and the turn died |
| `harness.recovered` | The orphan sweeper found a session abandoned by a dead worker (hard-killed by SIGKILL, OOM or pod eviction). No exception was raised. The event records the gap and triggers the retry path on the next wake |
| `context.compact` | The session's context window was compressed automatically |
| `artifact.created` | A `create_artifact` call produced an inline chat artifact. The event carries only metadata, so fetch the body from the artifacts API |
| `loop.result` | A scheduled loop run's final answer, delivered inline on the parent session. See [Background jobs](/develop/reference/background-jobs/) |

## Reserved names

These are declared in the `EventType` enum, but **nothing in the runtime emits them today** (some still appear in client-side type unions). Don't build on them.

`session.start`, `session.reset`, `memory.update`, `artifact.updated`, `ambient.tick`, `ambient.post`, `sandbox.provision`, `sandbox.execute`, `sandbox.result`, `sandbox.destroy`.

## Querying via the API

```bash
# Stream live (SSE) — this is what /events is; it takes only `after`
GET /v1/sessions/{id}/events?after=<last_id>

# Read back as JSON (user JWT only — there is no /v1/api/ alias)
GET /v1/sessions/{id}/events/poll?after=<last_id>&limit=50
```

There's **no server-side type filter**, and `?type=` is silently ignored on both routes. Pull the page and filter on `event.type` yourself. Service-account tokens can reach the SSE route under `/v1/api/sessions/{id}/events` but not `/poll`.

See the API reference for full schemas. Slack and Telegram channel sessions have the same event stream. The channel adapters just translate the part the user sees into the channel's own format.

## Stability

Event type names and their documented payload keys are a stable contract. **New keys may be added at any time**, while renaming or removing one goes through a deprecation cycle. If you query events from code, read specific keys (`event.data.tool`) instead of relying on the full payload shape.
