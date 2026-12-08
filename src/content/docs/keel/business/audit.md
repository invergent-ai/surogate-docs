---
title: The Audit page
sidebar:
  label: Audit (supervisors)
---

As a supervisor, the **Audit** page shows you what was done in your project: who did what, to what, in which case and when. It is one list for everything that matters to someone who has to answer for the project, from a step a person completed to a change of the staff, a sign-in or a refusal. It is the page to open when someone asks "who changed this?" or "who looked at that case?".

Only supervisors have the **Audit** row, under **Supervise** in the left rail (see [The Team page](/keel/business/supervisors/)). Other staff who open its address see "Only the project's supervisors see the audit." Nothing is read for them.

![The Audit page: the filters Kind, Actor, Kind of actor, Case, From and Until, Export CSV, and the list When, What, Who, To, Case and Details.](../../../../assets/screenshots/keel-business-audit.png)

The header says "What was done in this project, by whom and when." The newest entry is first. The page shows a hundred entries at a time. Press **Load more** to read the next hundred. Entries are never changed or removed: what you read is what was written when it happened.

## What an entry says

| Column | What it holds |
|---|---|
| **When** | The date and time, in your own time zone. |
| **What** | What was done, in words, such as "A person was added to the staff" or "Step completed". |
| **Who** | The person's name when Keel knows it, otherwise their id, with whether they are a person, an agent, the system or a service key. An entry nobody did, such as a timer, shows the system. A refusal of someone Keel could not identify shows "Unknown". |
| **To** | What it was done to: the person whose limit changed, the queue, the key. Empty when the entry is about a case. |
| **Case** | The case or process, as a link to its page, when the entry belongs to one. |
| **Details** | The few facts that go with it, such as a limit's scope and amount, a queue's name, or the reason a caller was refused. |

An entry never shows a password, a key's text, a token or what a case holds.

## What the audit holds

| Group | What you find in it |
|---|---|
| **Cases** and **Processes** | Everything that happened to a case or a process instance: it started, a step was completed or drafted, a vote was cast, an agent raised its hand, a timer fired, it was moved to a newer version, a panel was dissolved. The person or agent who did it is named. |
| **Administration** | A person added to the staff or removed; a person made a supervisor or demoted; an authority limit set or removed, for a person or an agent; an agent turned off or on; a queue created or changed; someone put in or taken out of a queue; a clearance changed; a service key created or revoked; a case type retired or reinstated; definitions published; cases or processes moved to a new version; a credential changed. |
| **Sign-in** | A sign-in Keel accepted, and a caller it refused, with the reason. |
| **Other** | Each time a case was opened or read (the views the case's History tab shows), each call to another system, a draw that gave a case to a panel, and each refusal of access to a case. |

What a portal or your organisation's identity provider does to the staff, such as adding a person who signed in or taking someone out, is in the audit under the name of the portal or the provider.

A change that changes nothing, such as turning off an agent that is already off, is not written.

### Sign-ins and refusals

Keel writes an accepted sign-in once for each sign-in token, so a person who works all day has a few entries, not thousands. A service key's use is written once a day. A refusal is written with its reason, "403 forbidden" or "401 unauthenticated" for instance, once for each caller, reason and minute, so a flood of wrong attempts shows as a few lines. A request that carries no sign-in at all is not written, and neither is a request about a project Keel does not know.

## Filters

Change a filter and the list starts again from the newest entry.

- **Kind** keeps one kind of entry, grouped as above. **Any kind** keeps all.
- **Actor** keeps what one actor did. Type the id as the **Who** column shows it for that actor.
- **Kind of actor** keeps what **Person**, **Agent**, **System** or **Key** did.
- **Case** keeps the entries of one case or process. Paste its id. Anything that is not an id shows "Not a case id", and Keel does not use it.
- **From** and **Until** keep a period. **Until** is not included.

If a filter is too wide for the data, Keel says the journal could not answer in time. Narrow the period, the kind or the case.

## Export CSV

**Export CSV**, at the top right, saves what the filters keep as `audit.csv`: one row for each entry, with the columns at, kind, actor, actor_kind, actor_name, case_id, subject, detail, source and id. It saves up to the newest 10,000 entries; when there are more, Keel tells you it saved only the newest. Use the period to export the rest. A cell that a spreadsheet could take for a formula starts with a quote, so opening the file never runs anything.

## Archived months

Your organisation may keep the audit in the database only for so many months. The older audit is moved to an archive, and the page stops showing it. When a month has been archived, an **Archive** section appears above the filters. It lists each archived month with how many entries it holds, its size and when it was archived.

![The Archive section of the Audit page: March 2026 with its entries and size, and a Restore button.](../../../../assets/screenshots/keel-business-audit-archive.png)

- Press **Restore** on a month to read it back. Keel checks each part of the archive against the checksum it wrote down when it archived it, then adds the month's entries to the audit. They show a small **Restored** tag next to what they say, and the filters, the paging and the export treat them like any other entry. The audit also records who restored the month.
- A restored month has a **Restored** tag, and a **Remove** button. Press it when you are done: the entries leave the audit and the archive keeps the month.
- If a month gets more archived entries after you restored it (a case that ended later brings its old events), it is not restored any more. Restore it again.

If Keel says "A part of this month is not what was written, so nothing was restored", the archive has been changed or damaged: tell whoever looks after it. "The archive could not be read. Try again shortly." is usually a passing problem. "No audit archive is configured." means your installation does not archive its audit.

Restoring brings the audit entries back to the audit only. A case that ended before the retention keeps its data, its outline and its decision on its own page, but its **History** tab, its explanation and its system calls are empty, and it cannot be exported or replayed ("This case ended before the audit retention: its log was archived…"). Cases that are still open, cases a step's failure closed, and cases whose panel was drawn under a procedure keep their history whatever their age.

## The audit cannot be changed

Nothing in Keel changes or deletes an entry of the audit, and the database refuses to: an attempt to alter an entry, even by someone who works on the database, fails. The only exception is the archiving that [moves old audit out of the database](#archived-months), which keeps a record of what it moved and of each part's checksum.

Keel also seals the audit. A few seconds after an entry is written, it adds a seal to a chain: each seal holds a fingerprint of its entry and of the seal before it. If someone changes an entry, deletes one or tampers with the chain, a check finds the first place that no longer matches and says which entry it was and what happened to it: "row-changed", "row-missing", "digest-wrong" or "link-broken". The check is a call that your administrators, or another system with a service key made to [read the audit](/keel/builder/settings/#service-keys), can make; it also reports entries that were put into the audit without being sealed. The last fingerprint of the chain, its head, is also sent to your organisation's security monitoring system (SIEM) when one is set up, with the length of the chain. The SIEM then receives a warning if the chain no longer holds the last head it was sent, which happens when its last entries were cut off or the whole chain was rewritten from the inside.

If your organisation sends the audit to a SIEM, each entry reaches it a minute or so after it is written, as a log line or a message that carries the same fields the audit shows: when, what, who, to what, which case and the details. People's names are not sent, only their ids.

## Cases an access policy hides

If a case type has an access policy that keeps supervisors out (see [Access](/keel/builder/case-type-settings/#access)), the audit does not show that case's entries to a supervisor the policy keeps out. The audit does not tell what the case itself does not.

## Another system reads the audit

A project's owner can make a service key that may read the audit, for another system, such as the administration area of a portal. See [Service keys](/keel/builder/settings/#service-keys). That key reads every entry, whatever the access policies say, and nothing else.

## What the audit does not hold

Absences, duty plans, the links between queues and your organisation chart, the settings of notices, invitations sent and a retry of an effect are not in the audit. What was archived is in the archive, and in the audit once its month is restored. The views of a case and the calls to other systems are in the audit but are not part of the seal chain.
