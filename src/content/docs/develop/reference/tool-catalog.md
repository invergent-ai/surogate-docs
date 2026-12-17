---
title: Tool catalog
---

Here are the built-in tools an agent can call. Most are names the Governance policy accepts in **Allowed tools / Denied tools**, except the ones in [Tools you can't add to a list](#tools-you-cant-add-to-a-list). The catalog mirrors the runtime's tool registry, which has the final say, and unknown names are rejected when you save. (`execute_code` and `web_crawl` aren't tools. For a shell, use `terminal`.)

The agent picks which tool to use on each turn. Your job is to decide which tools to **expose**.

The coordination board's tools (`share_note`, `read_board`, `expand_note`) are listed below for completeness, but you **can't configure** them in the allow/deny lists. Denying them could leave work stuck, so the policy API refuses them.

### Tools you can't add to a list

Some tools can't be taken away by an agent's allow or deny list. A project's coordinator always keeps `agent`, `send_message`, `list_agents` and `stop_agent`: they are how it gives out its threads. A sub-agent always keeps `send_message`, but when it's kept only for that reason it can reach the agent that started it and nobody else. A session with agents running always keeps `send_message`, `list_agents` and `stop_agent`, so a policy can't leave work stuck waiting on them. Anywhere else, a policy that denies `agent` denies starting sub-agents. `end_call` is always available on a phone call, and an allowlist doesn't block it. `whiteboard_draw`, `browser_upload_file`, `office_read` and `office_edit` can't be named in either list, so an agent that uses an allowlist doesn't get them. The same goes for `cron_get`, `cron_update`, `cron_pause`, `cron_resume`, `cron_run_now`, `post_to_channel`, `fetch_cloud_file`, `load_tools` and the folder tools (`request_folder_access`, `copy_files`, `move_files`, `move_to_trash`, `put_back`): the policy catalog doesn't list them yet. A Keel step's `complete_step` and `raise_hand`, and a work item's `complete_item` and `return_item`, are protected like the board's tools.

## File I/O

| Tool | Use for |
|---|---|
| `read_file` | Read workspace files with line numbers and pagination (`offset` / `limit`). Parses documents and describes images |
| `write_file` | Write a file (sensitive paths such as SSH keys, shell rc and credentials are denied) |
| `patch` | Apply a unified diff or V4A patch |
| `search_files` | Regex across workspace files |
| `list_files` | Directory listing, optionally recursive |
| `fetch_cloud_file` | Copy a OneDrive or SharePoint file into the chat's workspace (up to 50 MB), then read it with `read_file`. Uses the agent's own connection (in a test chat, the accounts chosen for the run) and policy (a call its policy would send for approval is refused, not asked); never overwrites a file; offered to agents whose connected accounts go through Composio (in a test chat, only when OneDrive or SharePoint is among its chosen accounts); without a OneDrive or SharePoint connection, a call fails with the provider's error |

`read_file` handles more than text. It parses `.pdf`, Word (`.doc` / `.docx` / `.docm`), Excel (`.xls` / `.xlsx` / `.xlsm`), PowerPoint (`.ppt` / `.pptx` / `.pptm`), OpenDocument (`.odt` / `.ods` / `.odp`) and `.rtf` to text itself, and a vision model describes image files. Call `read_file` on those paths directly. There's no need to shell out to `pdftotext` or pip-install a parser through `terminal`. Plan around two limits: `limit` defaults to 500 lines and caps at 2000, and a single read over roughly 100K characters is rejected outright (an operator can change this default). Page through large files with `offset` / `limit`.

## Files outside the chat's folder (Surogate Desktop)

Offered only in a chat on a folder of the user's computer, and refused in a project's thread. Each one opens a window on the user's computer, and the user confirms there.

| Tool | Use for |
|---|---|
| `request_folder_access` | Ask the user to let this chat read a folder outside its own: Desktop, Downloads, Documents, Pictures, or an absolute path. Once allowed, `list_files` and `read_file` work there, read-only, for this request or for the whole chat |
| `copy_files` | Copy files into the chat's folder, out of it, or between two granted folders. A copy never overwrites: a taken name gets ` (1)` |
| `move_files` | Move files to the chat's folder or a granted folder. Each original goes to the computer's trash, where the user can restore it |
| `move_to_trash` | Delete files outside the chat's folder by moving them to the computer's trash |
| `put_back` | Put a changed copy back in place of its original outside the chat's folder. The original goes to the trash. Refused while the original is open in another program or changed since it was copied |

## Shell

| Tool | Use for |
|---|---|
| `terminal` | Shell command in the sandbox (180s default timeout, 50K-char output cap, optional `background=true`) |
| `process` | Manage background processes started with `terminal(background=true)`: list / poll / log / wait / kill / write / submit |

## Web

| Tool | Use for |
|---|---|
| `web_search` | Public-web search (Tavily / Exa backends) |
| `web_extract` | Fetch and extract one or more URLs |

## Browser (Chromium)

A browser for the session. Supports **user-control handoff** for login / MFA / CAPTCHA.

| Tool | Use for |
|---|---|
| `browser_navigate` | Open a URL |
| `browser_get_state` | Page as a markdown outline with stable `@eN` refs (`format: "json"` for the raw node tree with coordinates) |
| `browser_evaluate` | Run JavaScript in the page and return its value, such as a whole table, a hidden input, or every option of a `<select>`, in one call |
| `browser_click`, `browser_type`, `browser_press_key` | Interact |
| `browser_scroll`, `browser_drag`, `browser_wait` | Navigate / wait |
| `browser_upload_file` | Give files from the chat's folder to the page's file input (up to 10). Click the upload button or the file input first. Offered only in a Surogate Desktop chat on a folder of the user's computer, not in cloud sessions |
| `browser_screenshot` | Save PNG to workspace |
| `browser_close` | Close the session's browser |

`browser_evaluate` runs JavaScript the agent wrote, with the page's full privileges, against whatever the browser is signed in to. Governance covers it like any other tool, but it can do more than anything else in the browser toolset. On agents where you allow the rest of `browser_*`, consider denying it explicitly. See [Agent browser](/develop/features/browser/).

## Vision

| Tool | Use for |
|---|---|
| `vision_analyze` | Analyse a workspace image path, HTTPS URL, or `data:image` base64 (raster only: PNG/JPEG/WEBP/GIF) |

## Media generation

| Tool | Use for |
|---|---|
| `generate_image` | Generate an image from a text prompt (optionally image-to-image). Saved to the workspace and shown inline |
| `generate_video` | Generate a video from a text prompt (optionally from a first-frame image). Waits until rendered, then saves to the workspace |

Each tool is **dropped from the agent's toolset entirely** when no model is wired for its role (a per-agent pick under Configure → Model, or a platform preset), so the LLM never sees a tool it can't use. Generation on a platform model bills the project's **media wallet**: a flat few cents per image, and a video's reported provider cost. Surogate doesn't meter BYO image/video models. When the wallet is empty, the tool returns a `media_budget_exhausted` error that says what to do, and nothing is generated or charged. On monetized agents, a buyer without media credits gets `media_credits_exhausted` with the buy link. See [Media generation](/develop/features/media-generation/).

## Memory

| Tool | Use for |
|---|---|
| `memory` | add / replace / remove entries in `MEMORY.md` (agent's notes) or `USER.md` (user facts) |

## Skills & experts

| Tool | Use for |
|---|---|
| `skills_list` | List skills attached to this agent (the LLM uses this implicitly) |
| `skill_view` | Read a specific skill's body |
| `skill_manage` | Create / update / delete skills from inside a session |
| `consult_expert` | Delegate to a configured expert (model-backed skill) |
| `skill_step` | Mark where the agent is in a numbered procedure skill: `started`, `completed` or `skipped` for a step id such as `s3`. It only records the step, which the skill's path replay shows. Offered only when an attached skill has a procedure graph. If the agent uses a Tool Access allowlist, the allowlist must name `skill_step`, or the governance gate refuses the call |

## Knowledge base

| Tool | Use for |
|---|---|
| `kb_search_pages` | Hybrid search (keywords plus meaning) across the agent's attached knowledge bases. Returns ranked source and wiki passages with their KB, path and title; the agent reads the best hits with `kb_read_page`. Falls back to keyword matching if the embedding provider is down |
| `kb_find_precedents` | Find the decisions most similar to a case in knowledge bases with decision details on. Each comes with its similarity, solution, outcome on appeal and date, and the answer says how consistent they are: the majority solution and its share, and how often decisions were kept on appeal. `order_by` is `similarity` or `consistency`; `draft_solution` compares a draft's solution with the majority. Offered only when an attached knowledge base has decision details on. See [Find precedents and check a draft](/develop/features/precedents/) |
| `kb_list_pages` | List all pages in a knowledge base, grouped by page type (index / summary / concept) |
| `kb_read_page` | Read the full markdown content of a single wiki page |

Offered only when the agent has a knowledge base attached (and, on a monetized agent, the buyer's package includes it).

## Channel history

| Tool | Use for |
|---|---|
| `fetch_channel_messages` | Read recent messages in this Slack channel: `limit` (default 50, max 200), `since` (`24h`, `7d`, or `2026-07-01`), `user` (a Slack user id or `<@U…>` mention). Returns oldest-to-newest |
| `fetch_channel_file` | Fetch a file shared in this Slack channel (by name or Slack file id) into the workspace |

Both are **Slack-only**. On a session whose effective channel isn't Slack (Telegram, WhatsApp, website, web), they return an error, so allow-listing them on a non-Slack agent does nothing. Ambient sessions count as Slack. Attachments sent on the other channels still reach the workspace the usual way.

## Posting to a channel

| Tool | Use for |
|---|---|
| `post_to_channel` | Post a new message into a channel of a connected Slack workspace, e.g. a scheduled report into `#growth`, or privately to one person. Takes `text`, optional Block Kit `blocks`, an https `image_url` and a `thread_ts`. Returns the message permalink. Not for replying in the current conversation |

## Cloud files

| Tool | Use for |
|---|---|
| `fetch_cloud_file` | Download a OneDrive or SharePoint file into the chat's workspace, so `read_file` can read it. Takes a path, or a OneDrive `item_id` and `file_name`. Files over 50 MB are refused. It changes nothing in OneDrive or SharePoint |

## Phone calls

| Tool | Use for |
|---|---|
| `end_call` | End the phone call once the caller says goodbye or the conversation is finished. The agent says one short goodbye first, and the call hangs up once it's been spoken. Offered only on voice calls |

## Whiteboard

| Tool | Use for |
|---|---|
| `whiteboard_draw` | Draw on the shared whiteboard canvas: text, formulas, simple sketches, filling an empty box the user drew, or placing an artifact. Offered only in whiteboard sessions of an agent with the whiteboard enabled |

## Programs

| Tool | Use for |
|---|---|
| `step_outcome` | Close a journey step: `outcome` (`completed`, `declined`, or `skipped` with the reason in `note`), optional `label` (the business's category for the answers, e.g. `green` or `red`). Messages nobody. `checkin_outcome` is its older name: the runtime still accepts it, and a tool policy that names it is rewritten to `step_outcome` |
| `escalate` | Raise something with the team now: `reason`, `severity` (`red` when the person got urgent instructions, else `yellow`), optional `to` (team members by name, chosen by what they handle). Reaches the team on their channels and the responsible operator's Inbox, and is recorded in the Escalations queue |
| `followup_enroll` | Enrol the person writing, or someone they write for, in a journey, after they agreed to be contacted on this channel |
| `followup_status` | The journeys offered and the enrolments of the person writing |
| `followup_update` | Correct the person's start date, name, who answers for them, phase, timezone or preferred channel; pause or end their follow-up |
| `followup_contacts` | List, add, remove or confirm the people who answer for the person followed. Never linked on a name or a newcomer's word alone |
| `followup_withdraw_consent` | Stop messages to the one writing on this channel, the moment they ask |
| `send_form` | Send a published WhatsApp form instead of asking its questions one by one |
| `team_overview`, `team_message_person`, `team_update_person`, `team_enroll_person` | Team only: a digest of everyone followed, a message to a person word for word, changes to someone's follow-up, enrolling someone. Each change is previewed and confirmed first |
| `team_escalation` | Team only: take (`claim`) or `resolve` an escalation, by person or the latest alert received. The rest of the team is told |
| `team_tell_member` | Team only: pass a team member's words to one colleague, signed. The answer comes back the same way |

A due step, a reply to it and its deadline each wake the agent with a step context block (journey, step, the person's day and local date, who is writing, recent outcomes, why it's awake). If the agent answers `NO_MESSAGE`, nothing is sent. See [Programs](/work/tools/programs/) and [Team and escalations](/work/tools/programs-team/#team-commands-in-chat).

## Office documents

| Tool | Use for |
|---|---|
| `office_read` | Read a Word document (`.docx`), spreadsheet (`.xlsx`), presentation (`.pptx`) or PDF (`.pdf`) through the agent's own live editor session, with everyone's latest edits: `view` `outline` (default, paged with `start`), `block` (`target`; for other types `range`, `slide` or `page`) or `search` (`query`). Gives each block's id and hash, comment threads, tracked changes by author in Word, and who else has it open |
| `office_edit` | Edit a `.docx`, `.xlsx`, `.pptx` or `.pdf` live: `ops` applied all or none. Word: `insert`, `replace`, `delete`, `move`, `comment`, `reply`, `resolve`, with Markdown content, placeholder (`pending`), chart and image blocks. Spreadsheet: `set`, `format`, `chart`, `sheet`. Deck: `slides` (whole slides as HTML, built as native shapes), `text`, `notes`, `order`, `remove`. PDF: `pages`, `fill`, `add_field`, `redact`, `annotate` (`free_text` or `stamp`). In the other types `reply` and `resolve` work on existing comment threads. A target changed since it was read is refused, so the user's edit wins. A missing document is created blank |

Both exist only where the platform offers the office editor, and only in a chat with a file pane: the web chat, Studio's Work chat, Surogate Desktop, a project's threads, and an API session created with `"config": {"file_pane": true}`. A project's coordinator and a `/mission` chat don't get them.

- **The editor is the only writer.** While a document is open in the editor, it changes only through `office_edit`. Where the agent has `office_edit`, any `write_file` or `patch` to a `.docx`, `.xlsx`, `.pptx` or `.pdf` is refused, whether the file is open or not.
- **Pictures** are read from the workspace: PNG or JPEG up to 5 MB each (SVG too on slides), at most 12 MB per call.
- **Time.** An edit has up to 300 seconds. One that times out may still have been applied, and the result says so.
- **Busy.** When the platform has as many documents open for agents as it can hold, the call fails with *The office service has as many documents open as it can hold; try again in a minute.*
- **Saves.** Every document a turn edited is saved when the turn ends.

Where the agent has no `office_edit`, the built-in `docx`, `xlsx`, `pptx` and `pdf-forms` skills build and change the same files with scripts. See [Office documents](/work/tools/office-documents/).

## GitHub & coding

| Tool | Use for |
|---|---|
| `github` | GitHub REST API on the agent's configured repos, without a checkout. Read (default) or write issues/PRs/files/labels |
| `run_coding_agent` | Run Claude Code or Codex on a configured repo. It checks out a branch, implements, commits, pushes and opens a PR (the `/code` tool) |

## Sub-agents & coordination

| Tool | Use for |
|---|---|
| `agent` | Start one sub-agent from a short `description` and a `prompt` that stands alone, optionally of a pre-configured `agent_type`. In a main session it runs in the background: the call returns its `agent_id` at once and the report arrives as a notification. `run_in_background=false` waits for the report instead. Several calls in one response run in parallel. |
| `send_message` | Send a running or finished agent a follow-up, a correction or an answer. A finished agent resumes with its context. A sub-agent reaches its parent with `to: "parent"`. |
| `list_agents` | List the agents the session started, or read one |
| `stop_agent` | Stop an agent, with the agents it started, or a background command |
| `monitor` | Run a command and turn each line it prints into a notification (it counts as `terminal`, so a rule on `terminal` covers it) |

Coordination board (parallel agents in a group share verified notes):

| Tool | Use for |
|---|---|
| `share_note` | Post a verified FACT / FAIL / CLAIM / RESULT note to the group's board |
| `read_board` | Read the group's consolidated current board state |
| `expand_note` | Expand a board note (by `n<ID>`) into its underlying source content or artifact |

Ambient channel:

| Tool | Use for |
|---|---|
| `mate_ambient_post` | Post a proactive, confidence-gated message into the channel during an ambient review (Surogate Mate) |

Project threads: a project's coordinator gives out its threads with the same tools.

| Call | Use for |
|---|---|
| `agent` | Start a thread: a separate agent session that does one piece of the project's work in its own copy and reports back. Returns at once |
| `send_message` | Send a follow-up to a thread. A finished thread runs again with what it already knows |
| `stop_agent` | Stop a working thread. A follow-up starts it again. With `resolve: true`, mark its work done: it moves to Resolved, and a follow-up reopens it |
| `list_agents` | List the project's threads with where each stands and its status line. With `agent_id`, read a thread's latest report, its files and any question it's waiting for the user to answer |

Only a project's coordinator can resolve threads. In a project on the user's computer, a thread starts once Surogate Desktop on that computer sets up its copy of the project's folder. A thread's report reaches the coordinator as a notification, with its files in a `<files>` block.

The depth limit is 2 levels of sub-agents below the root session.

## Deep research

| Tool | Use for |
|---|---|
| `research_memory` | Curated evidence bank for deep research: add / retrieve / list cited sources |
| `research_outline` | The working research outline (Markdown): set / get |

## Scheduling

| Tool | Use for |
|---|---|
| `cron_create` | Create a recurring scheduled prompt (5-field cron expression) |
| `cron_list` | List the agent's schedules: cadence, timezone, status, next run, runs so far and the last error |
| `cron_get` | One schedule in full, with its last run and why it ended, if it did |
| `cron_update` | Change a schedule's prompt, name, cadence or timezone. The agent confirms with the user first |
| `cron_pause` | Pause a schedule: no runs until it's resumed |
| `cron_resume` | Resume a paused schedule from its next run after now |
| `cron_run_now` | Start an extra run of an active schedule now, only when the user asks |
| `cron_delete` | Cancel a schedule for good (a run in progress stops). A scheduled run can also end its own schedule this way |
| `loop_wait` | (Dynamic-loop only) set the next delay in 60–3600s, or signal completion |
| `loop_complete` | (Fixed-cron loop only) mark the loop finished from inside a run |

## Keel cases

These tools work through [Keel](/keel/). The runtime offers each group only in the session it belongs to.

| Tool | Use for |
|---|---|
| `start_case` | (Intake agent) Start a case of a type Keel grants the agent, for the person in the conversation |
| `case_read`, `case_history`, `case_files`, `case_file_read` | (Case agent, on a case) Read the case, its history, its file list, and one file as text |
| `case_draft_form` | (Case agent) Draft values into the person's form on an open step, with sources, for the person to check and submit |
| `process_read`, `process_history`, `process_waits`, `process_move_check` | (Case agent, on a process instance) Read the instance, its history, what it waits for, and whether it can move to the newest process version |
| `process_draft_form` | (Case agent) Draft values into the person's form on an open task of the instance |
| `complete_step`, `raise_hand` | (Step session) End the step with one of its outcomes, or ask a person when the step can't be finished |
| `complete_item`, `return_item` | (Work-item session) Complete the item's step, cast its vote or answer its raised hand, or give the item back with a reason |
| `draft_files`, `draft_read`, `draft_main`, `draft_save_file`, `draft_save_scenario`, `draft_dry_run` | (Designer agent) List, read and save the draft's definition files and test scenarios, read the published definitions, and dry-run the draft. None of them publishes |
| `draft_process_read`, `draft_process_save`, `draft_process_edit`, `draft_process_check`, `draft_process_reference` | (Designer agent) Read, save, edit and check the draft's BPMN process files, and read Keel's reference for them |

## User interaction

| Tool | Use for |
|---|---|
| `ask_user_question` | Ask the user up to 5 questions (each up to 4 labeled choices, or up to 10 on Slack, Telegram and WhatsApp, + optional "Other") in a tabbed chat widget, and wait for the batched answers, for up to 30 minutes. With no answer by then, the turn ends (see [When nobody answers](#when-nobody-answers)). |

How answers arrive depends on the channel:

| Channel | Widget | Typed reply |
|---|---|---|
| **Web** | Yes | Yes. A plain text message sent while the question is pending counts as the answer |
| **Telegram** | Yes | Yes, same rule |
| **Slack** | Modal | No. A typed reply gets a nudge toward the modal |
| **API service accounts** | Respond route only | Never converted |

Here's how a typed reply maps to an answer. Text that exactly matches a choice label (case-insensitive) selects that choice. Anything else is recorded as an "Other" answer. In a multi-question prompt, the whole reply is recorded against each question. Messages with images or attachments are never converted, and conversion stops shortly before the 30-minute cap. Once the tool call has a response, later messages are ordinary messages.

### When nobody answers

When no answer comes within 30 minutes, the tool returns `cancelled: true` with `reason: "timeout"`, and the turn ends there:

- Tool calls queued after the question in the same batch are skipped.
- The model gets one more reply with tools switched off, asked to say only, in one short line, that it will wait (in the person's language on Slack, Teams, Telegram, WhatsApp and Discord).
- The question's inbox item expires and takes no more answers. A later reply arrives as an ordinary message, and the tool result tells the model to ask again then if it still needs the answer.
- If a message the model has not read yet arrived during the wait, the turn does not end: it goes on with that message.
- A sub-agent isn't offered `ask_user_question`. It has no way to reach the user, so it asks the agent that started it with `send_message` instead.

## Inline output

| Tool | Use for |
|---|---|
| `create_artifact` | Render a markdown / table / chart / HTML / SVG artifact inline in the chat (500KB max per artifact, 200 per session) |

## Other

| Tool | Use for |
|---|---|
| `todo` | Per-session multi-step task tracker |
| `session_search` | Full-text search the session's event history |
| `user_reports` | Operator-only: read the agent's per-user and cohort reports (overview / get / list) |
| `load_tools` | Load held-back tool groups into the session. Offered only when the agent's prompt profile declares tool groups. The loaded tools are available from the next step |

## MCP-proxied tools

Any tool an MCP server registers becomes available to the agents it's attached to. The MCP proxy injects credentials from the Vault, so the agent's sandbox never sees secrets. See [MCP & Vault](/develop/features/mcp-and-vault/) for setup.

MCP tools (`mcp__*`) sit **outside the built-in allow/deny lists**. An allowlist doesn't reject them, and a denylist won't accept an `mcp__*` name. What governs them is which servers you attach (and, on monetized agents, the buyer's package). Egress and sandbox checks still apply, and the approval list below is the only place you can single out one MCP tool by name.

## Allowed, denied, and approval-required

Three lists govern a tool call. You set the allowlist and denylist for each agent in CONFIG → Tool Access:

- **Allowlist**: only these built-in tools pass the governance gate. An empty allowlist means all tools (minus the denylist). A tool outside the allowlist is still *advertised* to the LLM. It's blocked when called, with a `Blocked: <reason>` result, rather than hidden from the schema.
- **Denylist**: always blocked. Deny beats allow, and the two lists can't overlap.
- **Approval-required** (`require_approval` on the agent policy): the call is held and sent to a human as a `governance_gate` inbox item. Approving lets the agent's retry of that exact call through. Lists are checked in the order **deny → approval → allow**, so a denied tool can never be approved, and this is the only list that accepts `mcp__*` names. Set it through the agents API. The tool-access form doesn't show it, and saving that form drops it. See [Tools that need approval first](/work/workflow/governance/#tools-that-need-approval-first).

Lists take **exact tool names**, with no prefix or wildcard matching. Some common setups:

| Agent type | Suggested |
|---|---|
| Customer support | Allow: `kb_search_pages`, `kb_list_pages`, `kb_read_page`, `web_search`, `ask_user_question`, `create_artifact`, `memory`. Deny: `terminal`, `write_file`, `patch` |
| Code assistant | Allow: read tools + `web_search` + `github`. Deny: `write_file`, `patch`, `terminal` |
| Data analyst | Allow everything. Deny: `cron_create`, `cron_delete`, `cron_list` if no scheduling |
| Internal automation bot | Start with a denylist only, and block the dangerous tools by name |
