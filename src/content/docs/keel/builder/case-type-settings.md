---
title: Case type settings
sidebar:
  label: Settings tab
---

The designer's **Settings** tab holds everything that applies to the whole case type rather than to one step. It has eleven sections.

![The Settings tab of Mortgage pre-approval: Case type (Name, Number prefix, Calendar), Service level of the case, and Pinned rules.](../../../../assets/screenshots/keel-builder-case-type-settings.png)

## Case type

- **Name**: the case type's name, as builders and staff see it.
- **Number prefix**: the start of each case number, such as `LR` for `LR-000001`. It may be up to 32 letters, digits, `-` and `_`, starting with a letter or a digit. No two case types in the project can share one.
- **Calendar**: **None**, or one of the project's [calendars](/keel/builder/rules/#calendars). Pick a calendar if service levels and waits should count business time only.

If you leave the name blank or type a prefix Keel would refuse, it stays on screen but is not saved.

## Service level of the case

Set a **Goal** and a **Deadline** for the whole case, counted from when it starts. If the case type has a calendar, you can turn on **Count business time**, and **Past the deadline, escalate to** picks a queue. These work just like a step's service level (see [Service level](/keel/builder/steps/#service-level)). **Clear** removes the service level. While a case waits on the client, this clock pauses.

Each stage also has a service level of its own. Set it with the pencil beside the stage's name on the [board](/keel/builder/workflow/#primary-stages).

## Pinned rules

Pin a rule when every case should be decided by the rule as it stood on the day the case started, even if the rule changes later. As the tab puts it: "A case keeps the version of each that was in effect when it started." A rule that is not pinned is used at the version in effect when the case reaches it. The **Add** menu adds one. With none, the section says "It pins no rules."

## Knowledge

These are the knowledge bases the case type's agent steps may use, picked from the project's knowledge bases (which you create in Studio). The **Add** menu adds one. Each agent step can narrow this list under [May use](/keel/builder/steps/#may-use), but never widen it. With none, the section says "Its agent steps use no knowledge."

Business users never see the knowledge bases themselves. In a case's history, what a step read appears as the policy and the page, under **Policies read**.

## Intake agents

These are the project's agents that may start a case of this type. You pick them from the agents created in Studio. The **Add** menu adds one, and never offers the project's helpers (the case agent and the designer agent). With none, the section says "No agent starts its cases."

## Document types

These are the DMS document types the case type takes, by the names the DMS gives them, such as `Contract` or `Invoice`. Type a name in the box that says **Name a document type** and press **Add type**; a chip with a remove button shows each one. A name is added once, whatever its capitals or the spaces round it, and a case type takes up to 50. With none, the section says "It takes every type.", and nothing is refused.

With a list, a document of another type cannot be linked to a case of this type, and a case cannot start from the DMS with one. See [DMS documents](/keel/business/open-case/#dms-documents). A document the DMS gives no type is refused too. The DMS has to tell Keel the document's type when it starts a case; ask whoever sets up the DMS to send it.

## Access

By default every member of the staff reads every case of the case type. **Access** limits a case to a **panel**: the members of one queue, which the case itself names.

Add a **Queue** field to the case type for the panel, and fill it when the case starts or as it goes: the queue it holds is the case's panel. Then pick that field under **Panel queue field**. **Nobody: every case is open to the staff** takes the limit away again. A field that holds personal data cannot be the panel.

With a panel, the people who read a case are:

- the members of the case's panel;
- the members of the queues listed under **Queues that always have access**, whatever a case's panel is;
- the supervisors, unless you turn off **Supervisors read every case**, which a panel of judges needs: a supervisor is then no exception;
- whoever holds a step of the case.

Anyone else finds the case in no list, search or count, and gets "No such case." if they open its address. A case whose panel field is empty is read by the supervisors, the always queues and the people who hold a step.

Two rows of checkboxes say what each group may do besides read the case: **The panel** and **Queues that always have access** may each **add documents**, **change fields** (complete its steps, vote, move it, send it an event or write to its agent) and **remove documents**. A person who is not allowed a thing gets "Your place on this case does not let you do this." Whoever holds a step can do the step and add documents whatever the boxes say, but removes a document only if they are allowed to. Taking a step from its queue needs the right to change fields. Keel keeps a journal of each refusal: who, which case, what and when.

Take care when you rename the panel field or remove it: the cases of the old name are no one's panel, and the access limit goes with a field you remove.

## Allocation

**Allocation** hands each new case to one of several panels by chance, so no one chooses who gets which case. A panel is a [queue](/keel/builder/queues/); the one a case is handed to is written into a **Queue** field of the case, and the steps after that assign their work to the queue the field names.

Add a Queue field to the case type for the panel, then pick it under **Panel field**. **Nobody: cases are not allocated** takes the allocation away. If the case type also limits its cases to a panel (see [Access](#access)), the two sections share this field: change it in one and it changes in the other. Add the panels under **Panels**. A panel with nobody present is never drawn.

How a panel is drawn:

- **By chance, evened out.** Each panel is weighted by the people present in it: a panel of five is drawn five times as often as a panel of one. A person is present unless they have an absence of a kind ticked under **Away from work** (all five are ticked at first).
- **Over a month and a quarter.** A panel may take a case only if, with it, no panel has more cases for each present person than another by more than **Difference allowed in a month** (and **in a quarter**), both counted over the calendar month or quarter in UTC. Both start at 2. If no panel can take the case within the difference, the one that breaks it least takes it.
- **No model decides.** Keel keeps the draw: every panel it saw, its numbers and the random seed, so any allocation can be reproduced from what was kept.

Cases of one **procedure** can stay with one panel. Pick the field that holds a case's procedure under **Procedure field**, such as a file number; cases with the same value are one procedure. Then:

- while a case of the procedure is open, its next case goes to the same panel;
- after the last case closes, the next one still goes to that panel for **Days the same panel keeps a procedure** (0: only while one of its cases is open);
- after that, it goes to a panel the procedure has not had before, drawn by chance;
- a case started for each item of a list by a process, or a case whose **Split-off field** (a yes or no field) is yes, is drawn like any other, whatever its procedure had.

A panel that was dissolved, or has nobody present, is never sent a case: the case is drawn instead.

To hand a case to a panel, give the case type a step that Keel's system runs, at the start of its flow: a **System** step with a connection to Keel itself (its address starts with `https://`, with the project's service key as its credential, which you create in Keel Builder, and the idempotency header set), method `POST`, the path `/api/projects/<project>/allocations`, the body `{"case_id": {"$case": "id"}}`, and the output `panel` set to `$.body.queue`, with the panel field in the step's writes. The call is safe to repeat: a case is allocated once.

**A panel for each case.** Turn on **A panel for each case** instead of naming panels, for classified cases: Keel makes a panel for each case from the staff, drawn by chance. **People on the panel** says how many (1 to 20, 3 at first) and **Clearance needed** the lowest [clearance](/keel/business/supervisors/#clearance) a person may have (1 to 9). The people are present, and on no other special panel whose case is still open. Publish asks for the Access section on the same panel field with **Supervisors read every case** off: otherwise the case would be seen by people outside its panel. The allocation journal reads such a draw's candidates as people.

**Procedural incidents.** The same kind of step can fill a panel after a recusal, an abstention or an incompatibility: a **System** step with a connection to Keel itself (as above), method `POST`, the path `/api/projects/<project>/fillings`, the body `{"case_id": {"$case": "id"}, "kind": "recusal", "member": {"$field": "judge"}}` (`kind` is `recusal`, `abstention`, `incompatibility` or `other`, and the member is the one the incident is about, except for `other`), and the output `person` set to `$.body.person`, written to the field the next steps assign to with **Person from**. It chooses from the panel's [duty plan](/keel/business/supervisors/#planning). The call is safe to repeat. The act that records the incident can be made with the standard generate-document action.

**Dissolving a panel.** Under **Case type of the decision**, pick the case type of the decision to dissolve a panel, and under **Its panel field** the Queue field of that case type that names the panel. A supervisor can then dissolve a panel from the [Allocation page](/keel/business/supervisors/#allocation) once a case of that type names it and holds a document.

## Personal data retention

**Personal data retention** sets how long a closed case keeps the values of its [personal data](/keel/builder/data/#personal-data) fields. Type a number of days, from 1 to 36500: Keel then anonymizes each closed case of the type that many days after it last moved, by itself, and a supervisor sees it in the [Audit](/keel/business/audit/) as done by Keel. Leave it empty to keep the values until a supervisor anonymizes a case. The setting shows only when a field of the case type is marked as personal data; publishing refuses it for a case type that has none.

It counts from the day of the case's last move, and it follows the case type's current version, so a case closed under an older version is anonymized by the newest version's number. A case Keel cannot anonymize yet, because it still has calls to send, waits and is done on a later round. A case a failed step closed is never anonymized by it: a supervisor may still reopen it.

![The Personal data retention setting of a case type, set to 90 days.](../../../../assets/screenshots/keel-builder-personal-data-retention.png)

## Case events

A case event is a named signal another system can send to a case of this type, such as `documents_received`. Each event has:

- **Name**: the name systems send. No two events can share one.
- **Interrupts the case**: when on, the event withdraws all the case's open work and moves the case where **Goes to** says. When off, it starts an optional action alongside the current work.
- **Goes to**: where the case goes. An interrupting event moves the case to a node, the next stage, a stage, or a close. An event that does not interrupt starts an optional action, so you need one first: "It starts an optional action: add one first."
- **Label**: what people see.

Type a name in **Name an event** and press **Add event**. Before removing one, Keel warns: "A case it reaches no longer reacts to it."

A [wait](/keel/builder/flow-nodes/#waits) for an event of the same name takes precedence. If a case is waiting for the event, the wait moves on and the case type's event does not fire.

## Title

The title is what staff see beside each case's number, such as `{applicant}` for the applicant's name: "Staff see it beside the case number, such as {applicant}." Type text, with field names in braces, or use **Insert field** to add a field at the cursor. Without a title, a case shows only its number.

## Summary fields

These are the fields that sum up a case at a glance, in order, such as the amount and the term. The case page's header shows them all, and the **Summary** column of the case list shows the first. The **Add** menu adds one, and you can move each up or down or remove it. With none, the section says "It shows no fields."
