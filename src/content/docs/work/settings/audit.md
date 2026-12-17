---
title: Audit log
---

The **Audit** tab shows who looked at conversations and who changed what in your project. Only the project's owners can open it.

<!-- summary -->
- Reading someone else's conversation, exporting it, archiving or deleting it, and changing an agent's settings or a knowledge base are recorded.
- If the audit log can't be written, the conversation does not open.
- Owners filter the log by user, action, agent and dates, and download it as CSV.
- Opening or exporting the log is recorded too.

You'll find the tab in **Settings**. It shows the active project.

![The Audit tab in Settings: the filters for user, action, agent and dates, and the latest entries with their time, action, who did it, the agent and what changed.](../../../../assets/screenshots/work-settings-audit-log.png)

## What is recorded

| Action | When |
|---|---|
| **Opened a conversation** | Someone reads a conversation they did not start: its messages, events, tool calls, files, artifacts or the agent's browser. One entry per person and conversation per 30 minutes. |
| **Exported** | Someone downloads a conversation's events (**Export events** on the session), downloads a file from its workspace, or builds a dataset from other people's conversations. |
| **Asked to archive / delete a conversation** | Before the conversation is archived or deleted. |
| **Changed an agent** | Its SOUL and other prompts (with the lines added and removed), governance, channels, attached knowledge bases, phone numbers or intents. Secret values are never written to the log: for environment variables only the names that changed are shown. Changes made through the copilot, a simulation fix or the platform itself are recorded with who or what made them. |
| **Changed a knowledge base** | Created, renamed, deleted, sources or files added or removed, released or built. |
| **Read the audit log** | An owner opened or exported this log. |

Reading your own conversations is not recorded. Each entry shows who did it, when, on which conversation or agent, and what changed. An administrator acting as another user is recorded as themselves.

## When the audit log is unavailable

Every read of a conversation is recorded before the conversation is shown. If the record can't be written, the conversation does not open: Studio shows **Conversation not opened** with the reason and a **Try again** button. Exports, archives and deletes are refused in the same way, so nothing happens without a record.

## Reading the log

Open **Settings**, then **Audit**.

- **User** matches the start of a username, ignoring case.
- **Action** narrows to a kind of entry. By default the log shows the actions above; other platform entries (sign-ins, tool calls) only when you pick them.
- **Agent** and the **From** / **To** dates (your local days) narrow it further. Click **Apply**.
- Click a row to see its details. For a prompt change you see the lines removed and added.

![A row of the log opened: the intents added to an agent and the entity that was added with them.](../../../../assets/screenshots/work-settings-audit-entry.png)
- **Load more** shows older entries.

**Export CSV** downloads the entries that match the filters, up to 20,000 rows; if there are more, Studio tells you to narrow the dates. Times in the file are in UTC.
