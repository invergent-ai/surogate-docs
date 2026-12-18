---
title: Sessions
sidebar:
  label: Sessions
---

Every conversation is a session, recorded in full so you can inspect it. This page shows you how to get the most out of session data: what to look at, what to filter on, and what to pull out for training and evaluation.

For a lighter walk-through aimed at operators, see [Work mode → Review what your agent did](/work/workflow/review-sessions).

## The detail tabs

![The TOOLS tab with a call expanded to its arguments and result](../../../../assets/screenshots/work-session-tools.png)

| Tab | Use it for |
|---|---|
| **THREAD** | The conversation as the user saw it. Markdown is rendered, artifacts show inline, and files can be downloaded. |
| **EVENTS** | The full, ordered log of every event: user messages, LLM responses, tool calls, governance decisions. This is where you'll do most of your debugging. |
| **TOOLS** | Only `tool.call` and `tool.result`. The fastest way to answer "what did the agent actually do?" |
| **SKILLS** | Which skills loaded into context and which ones the LLM invoked. A gap between the two tells you something: if a skill loaded but didn't fire, the `trigger` keywords don't match or the `description` is wrong. |
| **INFERENCE** | Every call the session made to a model, with when, for whom, how long and a hash of what was sent and returned. **Verify hashes** checks them against the kept text. See [The inference log](#the-inference-log). |
| **POLICIES** | Governance denials (`policy.denied`), plus allowed calls when the deployment enables `governance.log_allowed`. AI-disclosure events (`disclosure.presented` / `disclosure.confirmed`) appear in EVENTS. |
| **METADATA** | Counters (turns, tokens, cost, duration), the 9 quality flags, the agent's frozen config snapshot at session start. |
| **Skill path** | The path the agent took through a procedure skill's steps. The tab appears only when a procedure skill ran in the session. |
| **NLU** | The intent, confidence, entities and emotion detected on each message a person sent. See [Intents and entities](/work/workflow/intents/#see-what-was-detected). |
| **Explanation** | The explanation of a proposal the agent recorded: factors and weights, the confidence score, missing information and alternatives rejected. See [Explanation of a proposal](/work/library/knowledge-bases/#explanation-of-a-proposal). |

Develop mode shows all of these tabs. Work mode's Sessions page shows only **THREAD**, **NLU**, **Explanation**, **TOOLS**, **SKILLS** and **Skill path**, so open a session from **Dev → Sessions** when you need **EVENTS**, **INFERENCE**, **POLICIES** or **METADATA** for auditing. **Export events** in the session header is in both modes.

The Sessions list lets you filter by agent and by status (Active / Processing / Paused / Completed / Failed / Archived), and has a chip for each quality flag (Denied, Overridden, Crashed, Blocked, Reply blocked, 👍, 👎). Filters become URL params, so you can bookmark a filtered view.

## The inference log

The **INFERENCE** tab lists every call the session made to a model: the turn itself, each retry, each fallback to another model, and the smaller calls the agent makes on the side (a title for the session, summarising a long conversation, detecting intents, checking citations, reading an image). Each is one row.

| Column | What it shows |
|---|---|
| **Time** | When the call started. |
| **Purpose** | What the call was for (`turn`, `title`, `compaction`, `nlu`, `vision`, ...). When the agent did not say, the model slot it used (`main`, `summary`, ...). |
| **Caller** | Who the call was made for: a user, a service account, a visitor of your website, a signed-in visitor (by the subject your sign-in gives), or the system. Only ids are shown, never names or emails. A call made by a sub-agent says **via parent session**. |
| **Model** | The model that answered. |
| **Duration** | From sending the request to the end of the reply. |
| **Tokens in / out** | As the provider reported them, when it did. |
| **Input hash**, **Output hash** | The first 12 characters of a SHA-256 of what was sent and of what came back. Hover for the full value, or copy it. |
| **Status** | **OK**; **Error**, with the error type, the HTTP status and the provider's message; or **Interrupted**, when the reply was cut off before the model finished (someone pressed Stop, for example). |

A failed call has no output hash. The tab shows the calls of the whole session, including the ones that wrote no reply into the conversation, which is why it can hold more rows than the THREAD has messages.

### Verify hashes

**Verify hashes** recomputes each hash from the text that was kept and says whether it holds. Each row then gets two badges.

| Badge | Meaning |
|---|---|
| **Match** | The hash was recomputed from the kept text and is equal. |
| **Differs** | The kept text is not what the model returned: the platform masked a secret or repaired the reply before keeping it, or the record was changed later. The output hash tells you the reply was altered; it cannot tell which of these happened. |
| **Not kept** | The text to compare with is not there: for an input, the request was not stored (it did not pass through the platform's model gateway, or the agent keeps only metadata); for an output, the session holds no reply for that call (a retry, or a call that writes no reply into the conversation). |
| **No output** | The call failed or was interrupted, so it returned nothing to hash. |

![The INFERENCE tab of a session after Verify hashes: three calls, a title and two turns, each with its time, caller, model, duration, tokens, input and output hash and status, and the Input check and Output check columns. Both turns read Match twice; the title call reads Match for its input and Not kept for its output.](../../../../assets/screenshots/develop-session-inference.png)

In this example the two turns match on both sides. The title call wrote no reply into the conversation, so its output reads **Not kept**.

Verifying is reading the conversation, so it is recorded in the [audit log](/work/settings/audit/) when you are not the person who started the session, and it is refused while the audit log is unavailable.

To stop the platform keeping the text of model events, see [Inference log: metadata and hashes only](/work/workflow/governance/#inference-log-metadata-and-hashes-only).

### Recompute a hash yourself

You do not have to trust Studio's verdict. The rule is short and public.

- **Canonical JSON.** Write the value as JSON with object keys sorted, no spaces between tokens, and non-ASCII characters as themselves (UTF-8, not `\u` escapes). A hash is the SHA-256 of that text, as 64 lowercase hex digits.
- **Input hash.** The hash of the `messages` list of the request, exactly as it was sent.
- **Output hash.** The hash of an object with two keys. `content` is the reply's text with the reasoning blocks removed and the ends trimmed. A reasoning block is `<name>…</name>` for the names `think`, `thinking`, `reasoning`, `thought` and `REASONING_SCRATCHPAD`, in any letter case. A block that opens at the start of a line and never closes is removed to the end of the text, and a closing tag with no opening tag is removed. `tool_calls` is the list of calls in order, each with `id`, `name` and `arguments` (the arguments as the text the model wrote).

Use **Export events** in the session header to download the session's events, then:

```python
import hashlib, json, re

def sha256_hex(value):
    text = json.dumps(value, sort_keys=True, separators=(",", ":"),
                      ensure_ascii=False, allow_nan=False)
    return hashlib.sha256(text.encode("utf-8", "surrogatepass")).hexdigest()

NAMES = r"think|thinking|reasoning|thought|reasoning_scratchpad"
FLAGS = re.IGNORECASE | re.ASCII
OPEN = re.compile(rf"<(?:{NAMES})>", FLAGS)
CLOSE = re.compile(rf"</(?:{NAMES})>", FLAGS)
STRAY_CLOSE = re.compile(rf"</(?:{NAMES})>[ \t\r\n]*", FLAGS)
BLOCK = re.compile(rf"<({NAMES})>.*?</\1>", FLAGS | re.DOTALL)

def without_reasoning(text):
    kept, at_line_start = [], True

    def keep(piece):
        nonlocal at_line_start
        piece = STRAY_CLOSE.sub("", piece)
        if piece:
            kept.append(piece)
            at_line_start = piece.endswith("\n")

    def opens_a_line(tag):
        before = text[:tag.start()]
        newline = before.rfind("\n")
        if newline == -1:
            return at_line_start and before.strip() == ""
        return before[newline + 1:].strip() == ""

    while text:
        pair = BLOCK.search(text)
        opening = next((t for t in OPEN.finditer(text) if opens_a_line(t)), None)
        if pair and (opening is None or pair.start() <= opening.start()):
            keep(text[:pair.start()])
            text = text[pair.end():]
        elif opening:
            keep(text[:opening.start()])
            closing = CLOSE.search(text, opening.end())
            if closing is None:
                break
            text = text[closing.end():]
        else:
            keep(text)
            break
    return "".join(kept)

def reply_hash(message):
    content = message.get("content") or ""
    if isinstance(content, list):  # a list of parts: join the text parts
        content = "".join(p.get("text", "") for p in content if p.get("type") == "text")
    calls = []
    for call in message.get("tool_calls") or []:
        function = call.get("function") or {}
        arguments = function.get("arguments") or ""
        if not isinstance(arguments, str):
            arguments = json.dumps(arguments, sort_keys=True, separators=(",", ":"), ensure_ascii=False)
        calls.append({"id": call.get("id") or "", "name": function.get("name") or "", "arguments": arguments})
    return sha256_hex({"content": without_reasoning(content).strip(), "tool_calls": calls})

events = json.load(open("session-events.json"))["events"]
calls = {e["data"]["call_id"]: e["data"] for e in events if e["type"] == "llm.call"}

# The output: each kept reply names the call it came from.
for e in events:
    if e["type"] == "llm.response" and e["data"].get("call_id") in calls:
        call = calls[e["data"]["call_id"]]
        print(call["call_id"], reply_hash(e["data"]["message"]) == call["output_sha256"])

# The input: hash the messages of a request you hold.
# sha256_hex(request["messages"]) == call["input_sha256"]
```

A reply the platform changed before keeping it (it masked a secret, or fixed Romanian letters written with a cedilla) reads `False`. For the cedilla fix, the event keeps the model's own wording as `raw_content` when the agent keeps full model events: put it in place of `content` and compare again.

## The 9 quality flags

Each flag is set when the matching event happens during the session:

| Flag | Set by |
|---|---|
| 👍 / 👎 | User feedback in the THREAD view |
| `policy.denied` | Governance gate blocked a tool call |
| `harness.crash` | The agent's runtime crashed mid-session (rare) |
| `saga.compensated` | A multi-step rollback fired |
| `expert.override` | Base LLM rejected an expert's answer |
| `expert.endorse` | Base LLM accepted an expert's answer |
| `security.injection_blocked` | A message was refused as a likely prompt injection. The chip is **Blocked**. See [Prompt injection screening](/work/workflow/governance/#prompt-injection-screening) |
| `output.blocked` | A reply was replaced: the moderation check refused it, or it did not match its skill's output schema. The chip is **Reply blocked**. See [Output validation](/work/workflow/governance/#output-validation) |

Use them to slice your traffic. They combine on the Sessions list, for example "sessions in the last 7 days where the saga compensated AND the user gave a thumbs-down."

## Reading the EVENTS log

![The THREAD tab: the conversation as the user saw it](../../../../assets/screenshots/work-session-thread.png)

Each row is a typed event with a JSON payload. For the full list of event types and what their payloads contain, see [Event types](/develop/reference/event-types/).

The chips above the list filter the events by kind. **OUTPUT** shows what output validation did to the replies:

![The EVENTS tab filtered to OUTPUT: an output.redacted event saying 3 values were masked (one CNP, one IBAN, one card number), and an output.blocked event opened to show that the moderation check replaced a reply, with the first part of the original reply, personal data masked.](../../../../assets/screenshots/work-session-events-output-redacted.png)

![The EVENTS tab filtered to OUTPUT after a reply that did not match its skill's output schema: an output.format_invalid event for the first miss and an output.blocked event with reason format for the second.](../../../../assets/screenshots/work-session-events-output-format.png)

Where to look when something goes wrong:

- **Agent didn't search the KB** → use the SKILLS tab to check that the relevant skill loaded. If it did, check whether the `trigger` keywords match the user's wording.
- **Agent searched but got bad results** → in the TOOLS tab, expand `tool.result` for `kb_read_page`. The problem is often the KB content rather than the agent.
- **Agent looped** → check the iteration count in METADATA. The last few `llm.response` events usually show the repetition.
- **Tool was blocked** → the POLICIES tab records the denial reason.
- **Saga rolled back** → look at `saga.step_failed` (the trigger) and the `saga.compensate` events that followed.

## Export

The session detail has two export actions. **Export events** downloads the session's events as a JSON file, without the streamed token pieces; the download is recorded in the [Audit log](/work/settings/audit/). **Add to dataset** captures the session into a versioned dataset, for building training corpora. See [Datasets](/develop/features/datasets/).

To share a session, copy the browser's address bar. The open session is kept in the URL, so anyone in your tenant can open the same view.

## Per-channel sessions

The channel decides where a session starts and ends, and who can see it and interact with it:

| Channel | Session boundary |
|---|---|
| **Web** | Each "New chat" click. The end user owns it. |
| **Slack DM** | One DM thread = one session. |
| **Slack channel** | Each `@mention` starts a thread-scoped session. |
| **Telegram** | DM thread or forum topic. |
| **Website widget** | One per visitor browser session (resumed through localStorage). Capped by `Session Message Cap` if set. |
| **API channel** | Each `POST /v1/api/prompts` is one session. Owned by the service account, no inbox. |

## API channel sessions are different

API sessions have `channel="api"`, no interactive user (the service account owns them) and no inbox. The service-account token decides which agent runs, so the request body has **no agent selector**. Poll until the session reaches a final status, then read the log:

```python
import json, requests, time

BASE = "https://ops.surogate.ai/v1/api"
H = {"Authorization": f"Bearer {sa_token}"}

# Recognised body fields: prompt, idempotency_key, metadata.
resp = requests.post(f"{BASE}/prompts", headers=H, json={"prompt": "Analyse Q1.csv"})
session_id = resp.json()["session_id"]

while True:
    status = requests.get(f"{BASE}/sessions/{session_id}", headers=H).json()["status"]
    if status in ("completed", "failed"):
        break
    time.sleep(5)

# Events are served as SSE — there is no JSON-list endpoint under /v1/api/.
answer, etype = None, None
with requests.get(f"{BASE}/sessions/{session_id}/events", headers=H, stream=True) as r:
    for line in r.iter_lines(decode_unicode=True):
        if line.startswith("event:"):
            etype = line.split(":", 1)[1].strip()
            if etype in ("session.done", "stream.timeout"):
                break
        elif line.startswith("data:") and etype == "llm.response":
            data = json.loads(line.split(":", 1)[1])
            answer = data["message"].get("content") or answer
print(answer)
```

Watch out for three traps in that flow:

| Trap | What is actually true |
|---|---|
| Unknown body keys | `agent_slug`, `context` and similar keys are accepted and silently ignored. The session still runs against the token's agent. |
| The final answer | An `llm.response` event, text at `data.message.content`. There is no `assistant.final` type. A turn emits several `llm.response` events (the ones in between narrate before a tool call), so take the **last** one. |
| Stream termination | `session.done` is emitted for `completed` / `archived` only. A `failed` session never ends the stream. It idles until the 300s cap and closes with `stream.timeout`. A run longer than the cap needs a reconnect with `?after=<last event id>`. |

Service-account tokens work only under the `/v1/api/` prefix. Every other `/v1/` path rejects them with a 403, and the other way round, `/v1/api/` rejects a user JWT.

See [Use cases → API channel for batch jobs](/develop/use-cases/) for an end-to-end recipe.

## Show the workspace and editor in your own app

An API session has no file pane, so its agent doesn't get `office_read` or `office_edit` and doesn't answer comment mentions. If your app shows the session's workspace and opens its office documents next to its own chat, say so when you create the session with the service-account token:

```http
POST /v1/api/sessions
{"config": {"file_pane": true}}
```

The agent then edits documents live and answers mentions, just as it does in the web chat (see [Office documents](/work/tools/office-documents/)). Only `POST /v1/api/sessions` takes the flag. A session started by `POST /v1/api/prompts` has no file pane.

To open a document in the editor, ask for its editor config on behalf of the person who will see it:

| Request | What it does |
|---|---|
| `GET /v1/api/sessions/{id}/workspace/editor?path=<path>&theme=light` | Returns `document_server_url`, the signed editor `config`, and `mentionable_users` (the agent, where it answers comments). `theme` is `light` or `dark`; `view=true` opens it read-only |
| `POST /v1/api/sessions/{id}/workspace/editor/mention` | Tells the chat that a comment mentioned the agent. Body: `path`, `comment_id`, `message` and `emails`, from the editor's `onRequestSendNotify` event. Answers `202` |

Both need the header `X-Surogate-Acting-User-Id`: the person's id in your app, at most 128 characters, without `:`. `X-Surogate-Acting-User-Name` (URL-encoded, at most 200 characters) is the name the editor shows. Without it, the editor shows the id. Load `<document_server_url>/web-apps/apps/api/documents/api.js`, open the editor with `new DocsAPI.DocEditor(<element id>, config)`, and answer its `onRequestUsers` event with `mentionable_users`. The `@invergent/agent-chat-react` SDK does all of this through its adapter's `getWorkspaceEditorConfig` and `notifyWorkspaceEditorMention`.

## Defining a goal programmatically

An API client sets a goal by posting a `user.define_outcome` event. Sending `/goal …` as a prompt doesn't work:

```http
POST /v1/api/sessions/{session_id}/events
```

```json
{
  "events": [
    {
      "type": "user.define_outcome",
      "description": "Fix every failing test in tests/",
      "rubric": {
        "type": "text",
        "content": "The final response includes the passing pytest command"
      },
      "max_iterations": 5
    }
  ]
}
```

The endpoint is narrow on purpose. `user.define_outcome` is the only type it accepts (anything else gets a 422), and `rubric` is required, in exactly the `{"type": "text", "content": "…"}` shape. `max_iterations` defaults to 20 and is clamped to 1–20.

Do **not** send a user message as well. The handler saves the outcome on `sessions.config['outcome']`, adds the kickoff message itself, reactivates the session if it had already finished, and enqueues it. An extra message would start the work twice. See [Goals](/work/tools/goals/) for the evaluator's verdicts and the iteration budget.

## Sub-agent observability

A session can have children (sub-agents it starts with `agent`, or a project's threads). The session detail shows:

- The **Running** panel in the sidebar: a live sub-agent tree that refreshes every 4s while children are active
- Links to each child: click one to open the child's own session
- The parent's `delegation.*` events showing what each child did

`GET /v1/sessions/{id}/tree` returns the full descendant graph (up to 200 nodes). It has no `/v1/api/` alias, so it only accepts a JWT. Use it to build your own dashboards of sub-agent activity.

## Retention

By default, sessions are kept forever, because they're the record you rely on for compliance and for extracting training data. To delete one, use the trash icon (**Delete session**) beside it in the agent's session list in Work mode. The session detail tabs have no delete button.

![The agent's session list in the left sidebar of Work mode: a session with its trash icon, Delete session, on the right.](../../../../assets/screenshots/work-sessions-delete-icon.png)

**Delete is permanent.** It removes the session, its events and every session under it (sub-agent sessions), the files in its workspace, and the Inbox items, missions and schedules that came from it. Studio doesn't ask you to confirm, and there is no undo. The [Audit log](/work/settings/audit/) keeps a record that someone asked to delete it. What the agent saved to its memory about the person, and datasets already built from the conversation, are not removed by Delete.

**Archive** is in the Copilot's history menu: the **…** button beside a conversation offers **Rename** and **Archive**. It hides the conversation and keeps its row and events in the database, but Studio has no way to show or restore it. It also archives its sub-agent conversations, cancels its schedules, deletes its missions and clears its workspace files.

![The Copilot's history menu with the menu of a conversation open: Rename and Archive.](../../../../assets/screenshots/work-copilot-history-archive.png)
