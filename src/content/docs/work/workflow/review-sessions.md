---
title: Sessions
sidebar:
  label: Sessions
---

Every conversation is a **session**, and every session is recorded in full so you can inspect it later. Open the **Sessions** page to review what your agent did, whether something looks wrong or you're looking for good examples to improve the agent with.

## Find a session

There are two ways in:

- **Per-agent**: open an agent, then click into its past sessions from the left sidebar.
- **Global**: the **Sessions** nav item shows every session in your tenant.

In the global view:

```
Left rail: pick an agent (or "All agents")
Top filters: Status combobox (All / Active / Processing / Paused / Completed /
             Failed / Archived)
             Filter chips: Denied · Overridden · Crashed · Blocked · Reply blocked · 👎 · 👍
Search box: title, ID, model
```

The filter chips are the quickest way to find **specific kinds** of sessions:

![The session filters: quality chips plus status, channel, range and sort](../../../../assets/screenshots/work-sessions-filters.png)

- 👎: sessions a user gave a thumbs-down (problems)
- 👍: sessions a user gave a thumbs-up (good examples)
- **Denied**: sessions where the governance gate blocked a tool call
- **Crashed**: sessions where the agent's runtime crashed
- **Overridden**: sessions where a rater gave an expert's answer a thumbs-down
- **Blocked**: sessions where a message was refused as a likely prompt injection. See [Prompt injection screening](/work/workflow/governance/#prompt-injection-screening)

Select **Blocked** to list only those sessions. They also count under **Needs attention**.

- **Reply blocked**: sessions where one of the agent's replies was replaced, because the moderation check refused it or because it did not match its skill's output schema. They count under **Needs attention** too. See [Output validation](/work/workflow/governance/#output-validation)

![The Sessions list with the Blocked chip selected: three website-widget sessions, each marked Blocked, and the same three counted under Needs attention.](../../../../assets/screenshots/work-sessions-blocked-chip.png)

The **Intent** filter narrows the list to conversations where a given intent was detected. It appears once the agent has [intents](/work/workflow/intents/) and at least one was detected.

## The session detail page

![A session header: title, agent, channel, message and tool-call counts, tokens, duration and quality flag](../../../../assets/screenshots/work-session-header.png)

Click a session to open the detail view. The header carries the title, the agent, the channel, and the counts of messages and tool calls, the tokens and the duration. A status chip shows the first quality flag the session has (see [Quality flags](#quality-flags)). **Export events** downloads the session's events; see [Export](#export).

The tabs are across the top. **Work mode shows five**, plus a sixth when a procedure skill ran:

| Tab | What it shows |
|---|---|
| **THREAD** | The conversation as the user saw it. Markdown renders, artifacts display, files are downloadable. Each tool call and its result appear in the order they happened, and a short line says where a message was refused or a reply was replaced. |
| **NLU** | The intent, confidence, entities and emotion detected on each message a person sent. You can confirm or correct them there. See [Intents and entities](/work/workflow/intents/#see-what-was-detected). |
| **Explanation** | The explanation of a proposal the agent recorded: factors and weights, the confidence score and its components, missing information, uncertainties, documents not used and alternatives rejected. See [Explanation of a proposal](/work/library/knowledge-bases/#explanation-of-a-proposal). |
| **TOOLS** | Only the tool calls and their results. |
| **SKILLS** | Which skills loaded into the session, and which the agent actually used. |
| **Skill path** | The path the agent took through a procedure skill's steps. The tab appears only when a procedure skill ran in the session. |

The four audit tabs, **EVENTS**, **INFERENCE**, **POLICIES** and **METADATA**, are not in Work mode. They are in Develop mode, on purpose. Open the same session from **Dev → Sessions** to get them, along with multi-select and **Add to dataset**. [What is only in Develop mode](#what-is-only-in-develop-mode) says what each one holds, and [Sessions (Develop mode)](/develop/features/sessions/) documents them in full.

### THREAD — what the user saw

This is the cleanest view. To share a session with a teammate, copy the link from this tab.

![The THREAD tab: the conversation as the user saw it, with each tool call named inline](../../../../assets/screenshots/work-session-thread.png)

Where a message was refused as a likely prompt injection, the thread shows a short line at that point: "Message blocked: it looked like a prompt injection (direct override). The sender was asked to rephrase." The name in brackets says which kind of attempt it matched, and the last sentence appears for the website widget and the messaging apps only. A message that was only recorded, not refused, reads "Message flagged as a likely prompt injection. It was recorded, not refused." and does not mark the session **Blocked**. A refused message itself is not part of the conversation.

![A session's THREAD tab after a refused message: the visitor's question and the agent's answer, then the line "Message blocked: it looked like a prompt injection (direct override). The sender was asked to rephrase." and the Blocked chip in the header.](../../../../assets/screenshots/work-session-thread-blocked.png)

Where a reply was replaced, the thread shows a short line after it saying why: "Reply replaced after moderation (hate)." when the moderation check refused it, "Reply replaced: the moderation check could not run." when the agent is set to replace a reply it could not check, or "Reply refused: it did not match the output schema of skill …". The reply in the thread is the replacement text, and the session shows the **Reply blocked** chip in its header. The original is not part of the conversation. Its first part, with personal data masked, is in the session's event list, which is in Develop mode: see [Reading the events log](/develop/features/sessions/#reading-the-events-log).

![The THREAD tab after the moderation check replaced a reply: the replacement message, and under it the line "Reply replaced after moderation."](../../../../assets/screenshots/work-session-thread-reply-replaced.png)

You can also click 👍 / 👎 on any assistant turn. Your mark becomes a quality flag on the session, and later feeds into training-data extraction.

### TOOLS — just the calls

![The TOOLS tab with one call expanded to show its arguments and result](../../../../assets/screenshots/work-session-tools.png)

When you care about what the agent **did** rather than what it said, use this tab. It hides everything except tool calls and their results.

Each row shows the tool name, when it was called and how long it took. Click a row to open it: you see the arguments (the JSON the LLM sent) and the result, and a call that has no result yet is marked **PENDING**. A call that governance blocked comes back to the agent as an error that says it was blocked and why, so that is its result here; the tab doesn't mark it any other way. The **Denied** chip on the Sessions list and in the header tells you the session had one.

### SKILLS — what loaded vs what fired

These two are easy to mix up, and the difference is useful:

- **Loaded**: the skill appeared in the agent's context (the LLM could see its description)
- **Invoked**: the LLM actually triggered it

If a skill loaded but never fired, the LLM didn't think it was relevant. The `description` may be too vague, or the `trigger` keywords may not match how users phrase their requests. You can fix both in the Skills library (see [Skills](/work/library/skills/)).

### NLU — check what was detected

The **NLU** tab lists what detection read in each message a person sent. Use **Confirm** when it was right and **Edit** to say what the message really means. Your answers are the labels a model for detection is trained and tested on, and they go away with the conversation when it is deleted. See [Label messages](/work/workflow/intents/#label-messages).

### Quality flags

Each flag is set when the matching thing happens during the session. Most are filter chips on the Sessions list, and the header shows the first one the session has.

- 👍 / 👎: user feedback you set
- `policy.denied`: governance blocked something; the chip is **Denied**
- `harness.crash`: the runtime died mid-session; the chip is **Crashed**
- `saga.compensated`: a multi-step rollback fired
- `expert.override`: an expert's answer got a thumbs-down, either from a person in the UI or from an automated judge; the chip is **Overridden**
- `expert.endorse`: an expert's answer got a thumbs-up, from either of the same two
- `security.injection_blocked`: a message was refused as a likely prompt injection; the chip is **Blocked**
- `output.blocked`: a reply was replaced; the chip is **Reply blocked**

Filter the Sessions list by any combination of these to slice your traffic however you need.

## What is only in Develop mode

Work mode shows you the conversation, what was detected in it, why the agent proposed what it did, and what it did and used. The audit tabs are for the person who has to prove or debug something, and they are in Develop mode: open the session from **Dev → Sessions**.

### EVENTS — the full story

The THREAD doesn't show every step between the user's message and the answer. The EVENTS tab does: the full, ordered log of everything that happened, one typed row each, with its payload:

```
12:43:01  user.message       "What's the refund policy?"
12:43:02  llm.request         model=surogate-default, tokens_in=1247
12:43:04  llm.response        "Let me check that..."  tokens_out=18
12:43:04  tool.call           kb_read_page("billing/refund-policy")     tool_call_id=tc_1
12:43:05  tool.result         "Refunds within 30 days..."    tc_1
12:43:06  llm.request         tokens_in=1429
12:43:08  llm.response        "Our refund policy is..."      tokens_out=146
12:43:09  session.complete
```

The answer the user sees is the **last** `llm.response`. The earlier ones are the agent narrating before a tool call.

There you can see whether the LLM understood the question, whether it searched the right KB, and whether its tool calls succeeded. See [Reading the events log](/develop/features/sessions/#reading-the-events-log) for the chips that filter the list and where to look when something goes wrong, and [Event types](/develop/reference/event-types/) for every event and what its payload holds.

In Work mode, **THREAD** and **TOOLS** show which tools the agent called and what they returned. **Export events** in the session header downloads the same list as a JSON file, without the streamed token pieces. That list also holds evidence that nothing else in Work mode shows, such as the AI-disclosure trail (`disclosure.presented` when a messaging channel posts the notice, `disclosure.confirmed` when a web user accepts the banner). See [Governance & AI disclosure](/work/workflow/governance/).

### POLICIES — governance decisions

Every `policy.denied` event (a tool call the governance gate blocked) is listed here with the tool, the reason, and a timestamp. Not every one is a hard block: a call held for [human approval](/work/workflow/governance/#tools-that-need-approval-first) is denied first, then shows a matching `policy.allowed` once someone approves it. Allowed calls are logged too (as `policy.allowed`) when the deployment enables `governance.log_allowed`. This tab is handy for compliance audits ("which agents tried to do destructive things, and were any of them allowed through?").

In Work mode, the **Denied** chip finds the sessions that had a blocked call, and the call's result in **TOOLS** or in the **THREAD** shows the refusal and its reason.

### INFERENCE — every call to a model

Lists every call the session made to a model, with hashes of what was sent and returned, and **Verify hashes** to check them against the kept text. See [The inference log](/develop/features/sessions/#the-inference-log).

### METADATA — counters and the config snapshot

The counters for the session: turns, user and assistant messages, tool calls, tokens in and out, cost and duration. Then the quality flags, and the agent's frozen config snapshot from when the session started. In Work mode, the header shows the message count, the tool-call count, the tokens and the duration; the quality flags are the chips described above.

## Export

To share a session with a teammate, copy the browser's address bar. The open session is kept in the URL. Only people in your tenant can open it.

**Export events** in the session header downloads the session's events as a JSON file, without the streamed token pieces. The download is recorded in the [Audit log](/work/settings/audit/).

Everything else is in Develop mode. **Dev → Sessions** adds a checkbox per row and an **Add to dataset** action that captures the selected transcripts into a dataset; the full event list is on that view's **EVENTS** tab. See [Datasets](/develop/features/datasets/) for what to do with them.

## Sessions across channels

A session can hold messages from more than one channel: a user might start on Web and carry on in Slack. The session detail shows the messages in order, each with a small channel badge.

Channels are named and drawn the same way everywhere in Studio: **Web chat**, **API**, **Website widget**, **WhatsApp**, **Slack**, **Telegram**, **Voice** and **Teams**. The channel filter on Sessions lists every channel the agents in view have, plus any channel the conversations used, each with its session count. The Users tab, Insights, the Inbox and the Programs **People** tab filter by the same channels, with counts; a channel with nothing in it yet stays listed, dimmed.

Click a person's name in a session to open their person panel (the same one Users, the Inbox and Programs open), with their channels, journeys, timeline, contacts, other conversations and escalations. **Their conversations** on a user's row, or **Open conversation** on an escalation, lands here filtered to them. Sessions, Users and Programs keep themselves up to date while they're open, so you never need to refresh.

## Sessions retention

Conversations are kept until you remove them or the agent's **retention policy** does. By default nothing removes them on its own: that is mostly free, because the storage is dominated by event log rows. An agent's owners can set a number of days after which old conversations are anonymized or deleted automatically: see [Data retention](/work/workflow/governance/#data-retention).

If you need to delete a session yourself (a GDPR right-to-be-forgotten request, or your customer data lifecycle), use the trash icon beside it in the agent's session list. Its tooltip reads **Delete session**.

![The agent's session list in the left sidebar: a session with its trash icon, Delete session, on the right.](../../../../assets/screenshots/work-sessions-delete-icon.png)

**Delete is permanent.** Studio doesn't ask you to confirm, and nothing can bring the conversation back. It removes:

- the conversation's messages and events, and every sub-agent conversation under it;
- the files in its workspace;
- the Inbox items, missions and scheduled work that came from it, and the notes it wrote and the approvals it was given.

The [Audit log](/work/settings/audit/) keeps a record that someone asked to delete it. What the agent saved to its memory about the person, the model requests and responses stored for its model calls, and datasets already built from the conversation, are not removed by Delete. A [retention policy](/work/workflow/governance/#data-retention) removes the stored model requests with the conversation. For bulk deletes by date, set a retention policy, or ask your admin.

**Archive** is a different action, in the Copilot's history menu: the **…** button beside a conversation offers **Rename** and **Archive**. It takes a conversation off your list and keeps its row and events in the database, but Studio has no way to show or restore it. It also archives the conversation's sub-agent conversations, cancels its scheduled work (the history of the schedule stays), deletes its missions and clears its workspace files.

![The Copilot's history menu with the menu of a conversation open: Rename and Archive.](../../../../assets/screenshots/work-copilot-history-archive.png)

### Anonymized conversations

When a retention policy anonymizes a conversation, it stays in the list, with its title masked, and a notice at the top of the page says it was anonymized and on what date. The conversation's text is masked, its files are gone, and it no longer belongs to the person: its counts and costs stay. See [Anonymize or Delete](/work/workflow/governance/#anonymize-or-delete).

## Legal hold

A **project owner** can put a conversation on **legal hold**, for example while a complaint or an inquiry is open. A held conversation is left alone:

- **Retention skips it,** whatever its age and whether or not anyone saved it.
- **Delete and Archive refuse it** in Studio, with the message "This conversation is under legal hold. A project owner must lift the hold first."
- **If the person deletes it,** the conversation is archived as usual but its files are kept.

The hold covers the whole conversation: everything it started, such as its sub-agents' conversations, is held with it, including a sub-agent that starts after the hold was set. The agent itself can't be deleted while one of its conversations is under hold.

To set one, open the conversation and click **Legal hold** in its header. Studio asks for a **Reason**, between 1 and 500 characters, and **Put on hold** applies it. Everyone who can open the conversation sees a **Legal hold** badge. To lift it, an owner clicks **Lift legal hold** and confirms: "Retention and Delete apply to this conversation again." Editors and viewers see the badge and have no button.

![The question Studio asks when a conversation is put on legal hold: the explanation that retention will not remove it, the Reason box filled in, and the Cancel and Put on hold buttons.](../../../../assets/screenshots/work-session-legal-hold-dialog.png)

![The header of a conversation under legal hold: the Blocked chip, the Legal hold badge, and the Lift legal hold button in place of Legal hold.](../../../../assets/screenshots/work-session-legal-hold-header.png)

Each change is recorded in the [Audit log](/work/settings/audit/) as **Legal hold changed**, with the reason and who made it.

## What's next

Once you've reviewed a session and know what you'd change, go and improve the agent: [Improve your agent](/work/workflow/improve-agent/).
