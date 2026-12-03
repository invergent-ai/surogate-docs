---
title: Inbox
---

The inbox shows the items an agent has deliberately raised with *you*. An empty inbox is normal: it just means no agent has called `ask_user_question` or asked you to complete an action outside the chat.

## The five item kinds

![The inbox with its Active, Updates and History views, and nothing waiting](../../../../assets/screenshots/work-inbox.png)

### `input_required` — the agent called `ask_user_question`

The agent asks up to 5 multiple-choice questions, and you submit your answers. For example:

> "Which Stripe environment should I target?" [Live] [Test] [Other…]

You can also answer by **typing a reply in the chat session** (web and Telegram). While the question is waiting, a plain text message counts as the answer. If it exactly matches a choice label, that choice is selected; anything else is recorded as "Other". Messages with images or attachments don't count as answers. Deleting the item doesn't count either, and the session stays blocked.

#### When nobody answers

If you don't answer within 30 minutes:

- The question closes. The agent says once that it will wait for your answer, then stops.
- A later reply is treated as an ordinary message. The agent asks again if it still needs to know.
- If the agent was working on a task, it doesn't reply. Its task is marked blocked instead.

There is one exception. If you sent the agent a message it hasn't read yet (for example a photo, which doesn't count as an answer), the turn doesn't stop. The agent carries on with that message.

The [tool catalog](/develop/reference/tool-catalog/#when-nobody-answers) has the full details.

### `action_required` — the agent needs you to do something outside the chat

For example: browser login walls, MFA, CAPTCHA, OAuth approval, file pickers, or other manual steps on the web. Open the session to use the agent's browser, and click **I completed this** when you're done. The session then wakes up.

Escalations from [Programs](/work/tools/programs/) land here too. They are titled **Needs your attention: <person>** and marked *🔴 Urgent* or *🟡 Needs attention*. Opening one shows what happened, the last messages of the conversation and what the agent knows about the person, along with **Claim** and **Resolve** buttons. These act on the same record as the Programs **Escalations** tab. See [Team and escalations](/work/tools/programs-team/#in-the-inbox).

### `task_complete` — long-running session finished

For your information only. These come from `/goal`, `/mission` and `/loop`. Acknowledge the item, or open it to see what happened.

### `progress_checkin` — long-running session update

A status update partway through a run. You don't need to do anything.

These are off unless the session was created with a check-in interval. Nothing in Studio sets one, so in practice you only see them on sessions started through the API.

### `governance_gate` — the agent needs your approval for a tool call

Raised when the agent calls a tool that your governance policy marks as needing approval. The item names the tool, gives the reason it was blocked and shows an excerpt of the call's arguments, with **Approve** / **Reject** buttons.

Whichever you choose is posted back into the session, so the agent picks it up straight away. See [Tools that need approval first](/work/workflow/governance/#tools-that-need-approval-first) for what an approval covers and how long it lasts.

## Statuses

`pending` → `acknowledged` / `responded` / `expired` (terminal). The default views hide expired items.

## Triage order

`input_required` → `action_required` → `governance_gate` → informational items. The first two stop the agent completely. An unanswered `governance_gate` leaves the agent without a tool it asked for. The rest are for your information.
