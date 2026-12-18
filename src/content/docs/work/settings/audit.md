---
title: Audit log
---

The **Audit** tab shows who looked at conversations and who changed what in your project. Only the project's owners can open it.

<!-- summary -->
- Reading someone else's conversation, exporting it, archiving or deleting it, searching across conversations, and changing an agent's settings or a knowledge base are recorded.
- If the audit log can't be written, the conversation does not open.
- Owners filter the log by user, action, agent and dates, and download it as CSV.
- Opening or exporting the log is recorded too.
- Your administrator can forward the log, and the security events of conversations, to your organisation's security system (a SIEM). The Audit tab shows whether that is running.

You'll find the tab in **Settings**. It shows the active project.

Who signed in to Studio, who was refused and who signed out are not here: they belong to the whole installation, not to one project. Platform administrators read them in **Settings → Sign-in → Sign-in activity** (see [Sign in with your organisation account](/work/settings/sign-in/#sign-in-activity)).

![The Audit tab in Settings: the filters for user, action, agent and dates, and the latest entries with their time, action, who did it, the agent and what changed.](../../../../assets/screenshots/work-settings-audit-log.png)

## What is recorded

| Action | When |
|---|---|
| **Opened a conversation** | Someone reads a conversation they did not start: its messages, events, tool calls, files, artifacts or the agent's browser. One entry per person and conversation per 30 minutes. |
| **Exported** | Someone downloads a conversation's events (**Export events** on the session), downloads a file from its workspace, or builds a dataset from other people's conversations. |
| **Asked to archive / delete a conversation** | Before the conversation is archived or deleted. |
| **Searched conversations** | Someone asked the [Copilot](/develop/tools/copilot/#looking-things-up) to find conversations by what was said in them. One entry per search, with who asked, which agents were searched, what they asked for, and how many passages were read and matched. |
| **Changed an agent** | Its SOUL and other prompts (with the lines added and removed), governance, channels, attached knowledge bases, phone numbers or intents. Secret values are never written to the log: for environment variables only the names that changed are shown. Changes made through the copilot, a simulation fix or the platform itself are recorded with who or what made them. |
| **Retention run** | An agent's retention policy ran. One entry per agent per run, even when nothing was removed: "Retention anonymized 3 conversations", "Retention deleted 1 conversation, 2 failed" or "Retention found no conversations to remove". Open it to see the settings it ran under, how many conversations were kept because they were saved or on hold, how many were left for the next run, and the first conversations it handled. A run that was stopped because the policy changed, or because retention was turned off, says so. See [Data retention](/work/workflow/governance/#data-retention). |
| **Legal hold changed** | A project owner put a conversation on legal hold or lifted the hold, with the reason. See [Legal hold](/work/workflow/review-sessions/#legal-hold). |
| **Changed a knowledge base** | Created, renamed, deleted, sources or files added or removed, released or built. |
| **Changed organisation groups** | An owner or administrator changed which directory groups give a role in the project (see [Organisation groups](/work/settings/members/#organisation-groups)). |
| **Read the audit log** | An owner opened or exported this log. |

Reading your own conversations is not recorded. Each entry shows who did it, when, on which conversation or agent, and what changed. Retention runs show as **Retention**, not as a person.

An entry names a conversation by what it is called now: rename it and the entry shows the new name, anonymize it and the entry shows the masked name, delete it and the entry says "a deleted conversation". New entries don't copy the conversation's title, because a title comes from what the person wrote. Entries written before this change keep the title they had. An administrator acting as another user is recorded as themselves.

## Searches across conversations

The Copilot can search the conversations of the agents you can see, for example "where did people get stuck" or "who asked about prices". Reading many people's conversations this way is access to what they wrote, so every search that reads conversations is recorded as **Searched conversations**, whoever runs it and whether or not it finds anything. Open the entry to see what was asked for and the counts.

- **The record comes first.** If the entry can't be written, the Copilot returns no results and says the search couldn't be recorded, in the same way a conversation doesn't open without its record.
- **The Copilot gets a paraphrase, not a quotation.** By default it learns why a conversation matched in a sentence of its own and doesn't quote what the person wrote. Your administrator can allow quotations, or turn the search off for the whole deployment.
- **Who can search.** People with the editor or owner role on the project, and platform administrators. A viewer gets no results.

## When the audit log is unavailable

Every read of a conversation is recorded before the conversation is shown. If the record can't be written, the conversation does not open: Studio shows **Conversation not opened** with the reason and a **Try again** button. Exports, archives and deletes are refused in the same way, so nothing happens without a record.

## Reading the log

Open **Settings**, then **Audit**.

- **User** matches the start of a username, ignoring case.
- **Action** narrows to a kind of entry, for example **Retention and legal holds**. By default the log shows the actions above; other platform entries (sign-ins, tool calls) only when you pick them.
- **Agent** and the **From** / **To** dates (your local days) narrow it further. Click **Apply**.
- Click the arrow at the start of a row to see its details. For a prompt change you see the lines removed and added.

![A row of the log opened: the intents added to an agent and the entity that was added with them.](../../../../assets/screenshots/work-settings-audit-entry.png)

![The Audit tab with the Action filter set to Retention and legal holds: two Legal hold changed entries, one for putting a conversation on hold and one for lifting it, and a Retention run entry that says Retention found no conversations to remove.](../../../../assets/screenshots/work-audit-retention-entries.png)

![A Retention run entry opened: the settings the run used (3650 days, anonymize, keep saved conversations), how many conversations it handled, kept because they were saved or held, and skipped, and the first conversations it handled.](../../../../assets/screenshots/work-audit-retention-run-open.png)

- **Load more** shows older entries.

**Export CSV** downloads the entries that match the filters, up to 20,000 rows; if there are more, Studio tells you to narrow the dates. Times in the file are in UTC.

## Forwarding to your security system

Many organisations send their audit trail to a security information and event management (SIEM) system, so their security team can search it, correlate it with other systems and raise alerts. Surogate can send this log there as it is written. Your administrator sets it up for the whole installation; there is nothing to switch on in Studio. Ask your administrator if you want it on.

What is sent:

- **This log.** Every entry in it, including the actions Studio records: who opened, exported, archived or deleted a conversation, who changed an agent or a knowledge base, and who read the audit log.
- **Security events of conversations.** A message blocked as a prompt injection, a tool call the agent's governance refused, and the AI notice shown to or confirmed by a visitor.

Each entry carries when it happened, who did it, the project, the agent and the conversation, so the security team can follow one conversation from the blocked message to the people who later opened it.

By default, entries leave Surogate without the words visitors and users wrote: the title of a conversation and the text of a blocked message are replaced by a fingerprint. The fingerprint lets your security team confirm that a conversation matches an entry without reading it in the SIEM. A fingerprint of a short or common text can still be guessed by someone who tries candidates, so it hides the text from a reader but is not anonymous. Some things are sent as written, and you should know them before you ask for forwarding:

- **The text itself, if your administrator chooses it.** The administrator can set forwarding to include the conversation titles and the text of blocked messages instead of fingerprints. This is a setting for the whole installation, not for one project.
- **Changes to agents.** When someone changes an agent, the entry holds what changed, including the lines of the agent's SOUL and other prompts that were added or removed. Secret values are never in it.
- **The reason a message was blocked.** The explanation written when a message was refused as a prompt injection is sent as it is, and it can quote or paraphrase what the visitor wrote.
- **Who did it.** User names, which can be email addresses, go with every entry.

At the top of the **Audit** tab, a card says in what state forwarding is, for the project's owners:

| The card says | It means |
|---|---|
| **Security event forwarding: off.** | Your administrator has not turned it on. |
| **Security event forwarding: on.** | Entries are being sent. The card says in which format and by which route, and when the last entry was sent. Hover over the time to see it exactly. If sending is failing, it also shows the last problem, such as the receiver not answering. |
| **Security event forwarding: stopped.** | Nothing has been heard from the sender for a while. The card shows when it was last seen and, if there is one, the last problem. Entries are kept and are sent when it resumes. |

This is the card when forwarding is off:

![The top of the Audit tab with the forwarding card in the off state: "Security event forwarding: off.", then that the administrator can send this log and the conversations' security events to the organisation's SIEM, set in the installation's configuration.](../../../../assets/screenshots/work-settings-audit-forwarding.png)

<!-- Screenshot owed: the card in the "on" state. It needs a running sender, which this installation does not have yet. -->

The card is for reading only. If it says **stopped** and you did not expect that, tell your administrator.

Two limits to know:

- Sign-ins to Studio itself are not recorded in this log yet, so they are not forwarded either.
- An entry is sent after it is written. A conversation that is deleted before its entries were sent will not have them at the security system.
