---
title: Project settings
sidebar:
  label: Project settings
---

The **Settings** page, under **Project** in Keel Builder's left rail, is where you find what applies to the whole project: "The business app's address, service keys, notifications and effects." Settings for a single case type live elsewhere, on the designer's Settings tab (see [Case type settings](/keel/builder/case-type-settings/)).

![The Settings page: the Business app address with Copy, the Service keys table and the Effects table on its Failed tab](../../../../assets/screenshots/keel-builder-settings.png)

What you see depends on your role in the project. Every role sees **Business app**. Editors and owners also see **Notifications** (editors read it, only owners change it) and **Effects**. Only owners see **Service keys** and the **New service key** button.

## Business app

**Business app** gives you the address of this project's Work page in the business app: "Send this address to the project's staff." Press **Copy**, then send it to the people who work the project's cases. Every role sees it.

## Service keys

A **service key** lets another system start cases on the project's behalf, and, when you allow it, read the project's audit. That might be a core banking system or a web form your team connects to Keel. Treat a key like a password. Only owners see this section.

### Create a key

1. Press **New service key** in the page header.
2. Type a **Name**. The dialog says: "Systems sign in to Keel with a service key. Name it after the system that uses it."
3. Tick **May read the audit journal** only for a system that shows the project's audit, such as the administration area of a portal. The key can then read every entry of the [Audit](/keel/business/audit/), whatever a case's access policy says. Leave it off for any other system. The right cannot be changed later: create another key to change it.
4. Leave **May read personal data** ticked unless the system must not read the values of the fields marked as [personal data](/keel/builder/data/#personal-data): it then reads `•••` in their place, wherever it reads a case. The right cannot be changed later: create another key to change it.
5. Press **Create**.
6. The dialog shows the **Service key**: "Copy the key now. It is not shown again." Copy it, then press **Done**. The dialog stays open until you do, so a stray click cannot lose the key.

![The New service key dialog: a Name field, the May read the audit journal and May read personal data checkboxes, Cancel and Create](../../../../assets/screenshots/keel-builder-new-service-key.png)

Keel cannot show the key again. If you lose it, create a new key and revoke the old one.

![The Service keys table: Core banking sync, Reporting export with a No personal data tag, and Portal administration with an Audit tag.](../../../../assets/screenshots/keel-builder-service-keys-personal-data.png)

### Revoke a key

The table lists each key with its **Name**, an **Audit** tag when it may read the audit, a **No personal data** tag when it may not read personal data, when it was **Created** and when it was **Revoked**. Until you create the first key, it reads "No service keys yet."

To revoke a key, press **Revoke** on it. Keel asks **Revoke *name*?**: "Systems using it can no longer sign in." Press **Revoke** to confirm. A revoked key stays in the list with its revoke date. You cannot turn it back on.

## Notifications

**Notifications** is where the project's owner decides what Keel emails to the people who work the project, and in which words. Editors can read everything on it, and preview a text, but only owners change it. A person's own choices on [Your settings](/keel/business/settings/) stay beneath it: a kind of notice you turn off here goes to no one in the project, whatever they chose.

"What the project emails. A kind turned off here goes to no one, whatever people chose for themselves; the others are still theirs to turn off." If your Keel installation sends no email yet, the section says so: "This installation sends no email yet. These choices are kept, and apply once it does."

### Language and operations queue

- **Language** is the language of the project's emails. Pick **Romanian** or **English**, or **Same as the installation**, which follows the installation's language and says which it is, for example "Same as the installation (Romanian)". The installation's language is Romanian unless your administrator set it otherwise. The email that invites a person to join the project follows this language too.
- **Operations queue** is a queue whose people are told, with the project's supervisors, when a call to another system fails for good. Pick **No queue** for none. The queue must be one of the project's queues.

### The kinds of notice

The table has one row for each kind of notice, with a switch in its **Email** column. Every switch starts on. Turning one off stops that kind for the whole project: nothing of it is written, and an email of that kind that was already waiting is dropped. Turn it on again and Keel notices again whatever nears from then on. A kind is turned off for people, never for Keel's own screens: **Needs me** and **Updates** still show everything.

| Notice | When Keel emails |
|---|---|
| **An item reaches a person** | A step, a vote or an agent's question is given to someone. |
| **An item reaches a queue** | One email for each person of the queue every few minutes, listing what arrived. |
| **An agent asks a queue** | One email for each person of the queue every few minutes, listing the questions. |
| **A goal nears** | An item nears its goal: its holder, or the queue it waits in, is told. |
| **A deadline nears** | An item nears its deadline: its holder, or the queue it waits in, is told. |
| **A followed case moves** | The people who follow a case are told when it moves. Changes close together make one email. |
| **Someone is mentioned** | A person is mentioned in a document of a case. |
| **A date is set or moved** | The people a case concerns get a calendar invitation for a date the case type marks, an update when it moves, and a cancellation when it is cleared or the case closes. See [Calendar invitations](/keel/builder/data/#calendar-invitations). |
| **A call to a system fails** | A call fails for good: the supervisors, and the people of the operations queue, are told. |

A call that fails for good is one Keel tried again until its attempts ran out, or that the other system refused. The email names the case or process, the call and the reason, and links to the case or process, where a supervisor retries it. If your administrator set the builder's address, it also links the project's **Effects**. It never shows what the other system answered. A service that is only down for a while leaves one incident, and one email, however many times the schedule tries again.

### The words of each email

Press **Edit text** on a kind to see, and change, the words of its email in the project's language. Editors see **Read text** instead. The dialog is headed **Text of** and the kind's name, and has one block for each form of the email the kind has:

- **One notice for a person**: the email a person gets for themselves.
- **A queue's notice of one item** and **A queue's notice of several items**: the email a queue's people get, which lists everything that arrived in the few minutes it was gathered.

The dialog opens in the project's language. **Language of the text** lets you write the other language's texts ahead of switching the project to it.

Each block has a **Subject** and a **Body**. Write `{placeholders}` where Keel should fill in a value: the case's number `{case_number}`, its type `{case_type}`, the step `{step}`, the queue `{queue}`, how many items `{count}`, the goal or deadline `{due}`, who mentioned someone `{author}`, the failed call `{call}` and its reason `{code}`. `{items}` is the list of what the email is about, with a link for each, and it must be in the body; `{more}` is the line that says how many more there are when the list is long, and the body of a queue's email of several items must have it, because a list is cut at 50 lines; `{link}` is the link of the first item; `{settings_link}` is the page where a person chooses their emails. Under the body, the dialog lists the ones this email can use. To write a brace of your own, write it twice: `{{` and `}}`.

**Where the links lead.** Every entry of `{items}` ends in a link, and `{link}` is the first of them. In an email about an item (an item reaches a person or a queue, an agent asks a queue, a goal or a deadline nears), the link opens the item itself in the business app's **Work** page, with the item picked: see [Open an item from an email](/keel/business/work/#open-an-item-from-an-email). In the other emails (a followed case moves, someone is mentioned, a call fails, a date is set), the link opens the case or the process instance. A queue's email of more than 50 items lists the first 50 and ends with one link to the queue. The links point to the business app of the project, so an email written in your own words keeps them as long as the body holds `{items}`.

Press **Preview** to see the email Keel would send, made from sample values, before you save. **Save** keeps the text, and says "Saved."; the next email of that kind says it. Keel refuses a text it cannot send, and says why next to the text: a placeholder the email does not have (`{items}` and `{more}` belong in the body only), a body without `{items}`, a several-items body without `{more}`, a subject of more than one line, a brace alone, or a text that is too long (a subject is at most 200 characters and a body at most 5000). Preview and Save refuse it alike. **Restore the built-in text** appears once you have your own, and brings Keel's words back: "The built-in text applies again."

A text is for one language, and each language has its own built-in words.

### When it nears

By default, Keel tells the person holding an item, or the queue it waits in, once: an hour before the item's goal or deadline, or whatever your administrator set. **When it nears** lets an owner say more: how far ahead of a goal or a deadline people are told, and how often they are told again until the item closes. Editors can read the rules; only owners change them.

"How far ahead of an item's goal or deadline people are told, and how often they are told again until the item closes. A rule for a step wins over one for its case type or process, and that over the project's. A new rule applies to the items already open too." With no rule, the section says: "No rule yet: an item is told once, ahead of its goal or deadline by the time your administrator set."

The table has one row for each rule: **Applies to** (the whole project, a case type or process, or one of its steps), **Notice** (**Goal** or **Deadline**), **First notice**, such as "3 working days before", and **Then**, such as "Every 1 working day" or "Not again". Press **Add a rule** to make one, **Change** to change one, and **Delete** to remove one: Keel asks "Delete the rule?" first.

In the **New rule** dialog:

1. **Applies to**: **Whole project**, a **Case type** or a **Process**. For a case type or process, **Step** lists its steps, and **Every step** applies the rule to all of them. A rule for one step wins over the rule for every step, and that over the project's.
2. **Goal** or **Deadline**: a rule is for one of them. Make a rule for each when you want both.
3. **First notice, before it**: a number of minutes, hours or days. Switch on **Count working time** to count working days and hours on the calendar the case type or process names, so "3 days" before a Friday at the close of the working day is Tuesday at the close, not Wednesday. A case type or process with no calendar has no working time: Keel refuses a rule that asks for it there ("That case type or process names no calendar, so it has no working time: use clock time.").
4. **Repeat until the item closes**: switch it on and say **Repeat every**, at least an hour, in minutes, hours or days, again with **Count working time** if you want working days. Until you say how often, the dialog says "Say how often." and **Save** waits. Without a repeat, Keel tells once.

A notice repeats from the slot before it, not from when it was sent, and it goes on after the goal or deadline has passed, until the item closes. If Keel could not send for a while, it sends the latest one that was due, not each one it missed. An item that someone cannot be told about yet, because an agent holds it, a raised hand is waiting on it, or its holder is away, is told as soon as that changes. A kind of notice the project turned off is not sent. A rule you save, change or delete applies to the open items at once: one not yet told gets its first notice by the new rule, one already told goes on from its next slot and is never told twice for the same slot. A notice that was sent before the rule stays sent.

## Effects

An **effect** is work Keel does after a transition. It might start or resume an agent on a step, start or stop an agent's work on a work item, call another system for a system step, start the process a case's process node asks for, or start the case a process's task asks for. Keel runs each effect and tries again if it fails. When the last attempt fails too, Keel marks the effect **Failed**. This section is where you find those and retry them. Editors and owners see it.

Each tab shows the effects in one status: **Failed**, **Pending**, **Running**, **Done** or **All**. The section opens on **Failed**. A tab with nothing in it says so, for example "No failed effects." The table shows each effect's **Type**, its **Case** (a case's id, or **Process** and the instance's number for an effect of a process, such as `Process P-000003`), its **Status**, its **Attempts**, its **Last error**, when it was **Created** and when it was **Done**. It never shows what the effect carries, because that holds case data.

Press **Retry** on a failed effect to run it again. Keel says **The effect runs again.** If the effect is no longer failed, or Keel no longer has it, you see Keel's reason instead and the list reloads.

You decide what happens to a case when a system step's call fails for good on the step itself, under **When it fails for good** (see [Steps](/keel/builder/steps/#a-system)). When an agent fails for good on an agent step, the step goes to the people in its raised-hands queue.
