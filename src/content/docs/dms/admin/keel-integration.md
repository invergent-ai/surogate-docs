---
title: Keel integration
sidebar:
  label: Keel integration
---

The **Keel integration** page shows administrators how the DMS and Keel are linked, which rules start Keel processes when documents arrive, and which events the DMS sends to Keel.

This page also covers what the DMS gives Keel besides events: its organisation chart, the rejection mark and the ad-hoc circuit. It describes the DMS against Keel 0.17.0.

[Keel](/keel/) runs the processes and cases of your institution, and the DMS keeps the documents. A flow in Keel can read and move documents, and the DMS tells any flow that holds a document when something happens to it. For what your colleagues see of this, read [Workflows and cases with Keel](/dms/work/workflows/).

## Who can open the page

**Administration** › **Keel integration** appears in the menu for people who manage people, manage the selection, or manage folders in some unit. Each of them sees different tabs:

| Tab | Who sees it |
|---|---|
| **Connection** | People who manage people |
| **Start rules** | Everyone who may open the page. Each rule offers only the actions that reader may take |
| **Events** | People who manage people |

## The Connection tab

This tab tells you whether the DMS is talking to Keel.

![The Connection tab: the address and project of Keel, the last send, the events waiting and one open link](../../../../assets/screenshots/dms-keel-connection.png)

- **Address** and **Project** name the Keel the DMS talks to and the project of your institution in it.
- **Last successful send** shows when Keel last accepted an event, or "No successful send yet".
- When sending is on hold, a line says why: "Keel did not answer the last send; trying again at …", or "Keel refused the DMS key … Sending is stopped until …". The DMS tries again by itself.
- **Events waiting** and **failed events** count what has not reached Keel yet and what the DMS gave up on. The **Events** tab has the details.
- **Open links with Keel** counts the cases and processes that hold documents now.
- **Check the connection** asks Keel which processes the DMS may start. The answer reads "The connection works. Processes that can be started: 3." or "Keel answered with an error: …".

If the page says that sending events to Keel is not configured, the DMS sends Keel nothing. Ask the people who run your installation to connect it. In the meantime, a flow in Keel can still reach the DMS.

## The Start rules tab

A **start rule** lets the DMS start a Keel process on its own. There are three kinds:

- **For each new document in a folder**. When a document is filed in that library folder, or in a personal folder inside it, the process starts and holds the document from the start. A bulk import never starts processes.
- **For each registration in a register**. When a registration is made in that register, the process starts. A registration entered from paper after an outage ([Emergency register](/dms/work/emergency-register/)) starts it too. A registration taken over from an earlier registry system starts nothing: it is history.
- **When a dosar's retention term ends**. Once a day the DMS finds the dosare that the [Selection](/dms/archive/selection/) page lists as candidates and starts the process for each. It starts it only once per rule, dosar and year in which the term ended.

A start for a registration carries the registration, its number as written, the register, the name of its document type, the date and hour of the registration with their offset from UTC, and whether it was made in the DMS or entered from paper. For a registration entered from paper the date and hour are those written on the paper. A flow that counts a deadline from the day a document was registered should count from this date, not from the day the process starts, because paper entered after an outage starts its process days after it was registered. The Keel process must declare these values. No link to a document is made, since a registration is not a document. The starts are written whether Keel is switched on or not, and while it is off they wait.

The starts of one import of paper registrations go to Keel one after the other, in the order of the dates on the paper: a start waits while an older start of the same import has no answer. While Keel cannot be reached, the first waits and the others wait behind it, and they arrive in order and once each. The starts of other imports, of documents and of retention terms are not held back, so the order is kept inside one import, not between imports. A registration that is cancelled before its start has reached Keel still starts its process: cancel or stop it in Keel.

Every start sends the name of the document's type to Keel, so a flow that takes only some types of documents can refuse the others. A document with no type is refused only by a flow that limits its types.

A process can also start from the **Keel** step of a [capture flow](/dms/admin/capture-flows/#the-keel-step), which starts one for each document the flow files. You set that up in the flow itself. If a start rule on the destination folder would start the same process, the flow's check warns you that two processes would start.

![The Start rules tab with no rule yet](../../../../assets/screenshots/dms-keel-rules-empty.png)

### Add a rule

Press **Add a rule** and choose **When it starts**. For the first kind, also choose the **Folder**. For **For each registration in a register**, choose the **Register**. Pick the **Keel process** from the list Keel offers, and press **Create**. If Keel cannot be reached, the dialog lets you type the process name exactly as Keel writes it.

![The Add a rule dialog: when it starts, and the Keel process to start](../../../../assets/screenshots/dms-keel-rule-dialog.png)

A rule on a folder needs the permission to manage folders over that folder's unit. A retention rule needs the permission to prepare the selection for the whole institution. A rule on a register needs **Manages the registers**, for the whole institution.

### Work with a rule

Each rule reads as a sentence, for example "For each new document in Contracts 2026, the process Loan review starts." It also shows how many processes it has started, when it last started one, and the reason if the last attempt was refused.

- **Stop** pauses the rule without deleting it. **Start** turns a stopped rule on again.
- **Delete** removes the rule after you confirm. Processes it already started, and their links, stay; their rows on the **Workflows** tab then say "started by a start rule that no longer exists".
- Deleting a folder deletes the rules on it.

### The ad-hoc circuit

A person can also start one circuit for one document, without a rule. The people who run your installation choose the Keel process it starts (none by default, and the action is then hidden everywhere; Keel's sample process is `circuit`). The page of a document then offers **Start an ad-hoc circuit** to anyone who holds "Starts ad-hoc circuits in Keel" and may read the document. After a confirmation the DMS starts that process for the document, with the person as its initiator. In Keel the initiator chooses the levels and the recipients.

Keel makes the process, and the DMS links it to the document as the person's: the **Workflows** tab says "Added on … by" the person, where a rule's start says "Started on … by the rule of the folder". The audit log records the start under the person's name. A person who has never signed in to the DMS with a Surogate account cannot start one, since Keel names the initiator by that account, and a second start while Keel has not yet taken the first is refused, so a double click makes one process. Before they set the process, check that it exists in Keel.

### When Keel refuses a start

When Keel refuses to start a process, for example because the flow does not take documents of that type, the DMS keeps Keel's own words beside its code. The **Workflows** tab of the document lists the starts that are waiting or ended without a process, each with Keel's message, whether a rule, a capture flow or a person started it. The **Events** tab shows the same message under the code. For a registration entered from a continuity kit, the report of the import shows the refusal on the registration's row: **Keel start: refused** or **Keel start: not started**, with Keel's code ([Emergency register](/dms/work/emergency-register/#keel-processes)).

## Moving a document from a process

A flow in Keel can file a document in another folder: a system step asks the DMS to move it, for example from the folder where a draft was written to the dosar of the case when the decision is approved. The move changes only the folder. The state of the document never changes, and the DMS tells any flow that holds the document that it moved (the **Events** tab).

The step acts under the account that Keel signs in with, so that account needs the rights of the move and nothing more. Within the library folder where the document already is, it needs **Edits documents** over the document. To another library folder, it needs **Moves documents** where the document leaves and **Uploads documents** where it enters, as a person would. Without them the step is refused and the process sees the refusal. When the step acts for a person, the DMS applies that person's rights instead of the account's, as for every call a step makes.

The move is recorded in the audit log like a move by hand, with the name of the account, and shows in the **History** tab of the document.

## The organisation chart

Keel reads the DMS's organisation chart every few minutes, so a queue can follow a unit and a step can name a person's manager. The chart holds each unit with its parent and its head, and each person with their unit and manager. People are named by their Surogate user id; the DMS's own ids and the people's names never go to Keel.

Only a service key acting as itself may read it. **No role is needed**: the key Keel holds for this (`KEEL_DMS_ORG_KEY`) is best a key of a service account of its own, with no permission at all, so that the key that reads the chart can do nothing else. A person's sign-in is refused. The read is not written to the audit log.

What the chart says comes from the [org chart](/dms/admin/org-chart/):

- **The head of a unit** is whoever holds the unit's head post. When nobody holds it, or the holder is deactivated, is a service account or has never signed in, the unit has no head.
- **A person is in the chart** when they are active, have signed in to the DMS once and hold at least one position. Anyone else is left out, and Keel treats them as a stranger: a step that names one lands in Keel's error queue.
- **A person's unit** is the unit whose head post they hold (the one nearest the top, if they head several), or else the unit of the position they were given first.
- **A person's manager** is the head of the nearest unit above, counting their own unit first, whose head is someone else. A head's manager is the head of the unit above.
- **Limits:** a chart of more than 5,000 units or 50,000 people is refused and nothing partial is sent. Keel keeps the chart it had.

## The rejection mark

A step in Keel can tell the DMS that a person rejected a document. The DMS shows the red **Rejected** pill on it ([The Rejected mark](/dms/work/workflows/#the-rejected-mark)) and changes nothing else; a flow decides what a rejection means. The person named must hold "Marks rejections at approval" over the document, which a reviewer who may only read and comment can hold. The reason is kept as written, with control characters removed and cut to 2,000 characters; it is never refused for being long. The mark clears when a new version is saved or the document is approved. A signer's refusal marks the document in the same way.

## Publishing an anonymized decision

Keel can hold the verification of an anonymized decision. The verification is a person's task, and it ends on the DMS page **Anonymization**, where the person presses **Anonymization verified** ([Anonymizing documents](/dms/work/anonymization/)). The flow then asks the DMS to publish the document, as it does for any document. For a type set to **Anonymize before publishing**, the DMS refuses until the current version is a confirmed anonymization, with "The document is published only as an anonymized, confirmed version: anonymize it and confirm the result." or, when personal data is still there, "The anonymized version or the document's title still holds data that the records give or that a pattern finds: anonymize the document again, or change the title." A process can send both refusals back to the verification task. Confirming the anonymization saves a new version, so Keel hears about it as it hears about any new version.

## The Events tab

The DMS tells Keel what happens to a document that a case or process holds: a change of state, a new version, a move to another folder, the result of the reception, the deletion of the document, the end of a signature request that a flow made, and a signed scan that differs from the approved copy (`dms.document.mismatch`, described [below](#a-scan-that-differs-from-the-approved-copy)). An event carries only its name and the case it is for. When Keel needs more, it reads the document through the DMS.

![The Events tab: events for three cases, two that nobody waited for and six refused, with their tries and last code](../../../../assets/screenshots/dms-keel-events.png)

The filter above the list shows **All** events, or only those that are **Waiting**, **Failed**, **Refused**, **Not awaited** or **Delivered**. Each row shows the event, the case or process it is for, the document, its state, the number of tries, Keel's last answer, and when the event was written and when it ended.

| State | What it means | What to do |
|---|---|---|
| **Waiting** | The event has not been sent yet, or Keel did not answer and the DMS tries again later. | Nothing. |
| **Delivered** | Keel took the event. | Nothing. |
| **Nobody waited for it** (filter **Not awaited**) | Keel answered that the flow was not waiting for it. | Nothing: a flow only waits for the events it needs. |
| **Refused** | Keel did not accept it, for example because the case is already closed. | Nothing, as a rule. |
| **Failed** | Keel answered that the event was not valid, or the answer could not be read. | Look at the last code, then press **Send again**. |

**Send again** appears on rows that failed, were refused or were not awaited. Each use is recorded in the audit log.

## The panel of a case

A case may be heard by a panel, and the documents of each panel should be read only by its members. Keel writes the panel on the documents of the case after the case is assigned, in a field such as `complet`. The document type must have that field: a type without it refuses the write. The [access rule](/dms/admin/roles/#access-rules) on that field then decides who reads: the people of the panel it names read the document and the others do not. Lock the field with **Changed by** only to a role the Keel clerk holds, because Keel acts as an ordinary clerk.

## A scan that differs from the approved copy

When someone adds the [scan of a signed paper](/dms/work/versions/#add-the-signed-scan) to an approved document and the comparison finds that it differs from the approved copy, the DMS tells every open case or process that holds the document, by the event `dms.document.mismatch`. A scan that is the same tells nobody anything. The event carries no payload: the process reads the document, and the document's answer gives the scan check with the counts and the two versions.

A process that must stop when a signed scan does not match what was approved has to **wait** for it: a message catch event, or, in a case type, a wait on the case event of that name, on a branch beside the one that waits for the document's next step. A process that does not wait for it shows the event on the **Events** tab as **Nobody waited for it**. That is normal: a flow takes only the events it needs.

## Links over time

Keel does not tell the DMS when a case closes, so the DMS asks Keel about open links from time to time, one case or process at a time. When a case has closed or a process no longer runs, its links close too. They stay on the document page as **Closed** and get no more events. If Keel does not answer, the links stay as they were.

The documents of a dosar taken over from an earlier registry system are linked to the case Keel made for that dosar, either by the case written in the migration's file or later from the migration's page: **Dosare of the earlier system** lists each dosar, and **Link to a Keel case** takes the case's identifier, number and type and links every document of the dosar to it ([Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system)). Keel may also link them itself.

## The audit log

The audit log records when a document is linked to a Keel workflow, when a link is removed, when a start rule is added, changed or deleted, when an event is sent again, when a person starts an ad-hoc circuit, when a rejection is recorded, and when a head post is set or taken off. When a flow acts for a person, the entry is under that person's name, with the line "Through Keel". See [Audit log](/dms/admin/audit-log/).

## Approval marks and replies, two more calls

Two more calls of a step are made as a person, never as Keel alone.

- **Approval mark.** The step puts the approver's scanned signature or their unit's stamp on a document. The call names the document, the approver and the kind (a signature or a stamp), and is made as the approver. It is refused when the approver has no image, when the document carries signatures, is encrypted, published or archived, or is checked out.
- **Reply by e-mail.** The step mails a reply to the sender of the incoming document it answers, as the person who wrote the reply. It is refused when mail is off, when the correspondent has no address, or when the person cannot read both documents.

Two samples in Keel's own guide use these calls and can now be published: one for the approver's mark and one for the answer mailed to the sender. See [Approval marks and replies by e-mail](/dms/work/workflows/#approval-marks-and-replies-by-e-mail) for what a person sees.

## What the DMS reads from Keel

One page of the DMS reads Keel's own work lists: [My register](/dms/work/my-register/). Keel's work routes refuse a service key, because a service key owns no work items. The DMS therefore calls them with the signed-in person's own token, the one it received at sign-in, and never with its own key.

- **The person's open items**, with no cap. My register lists the ones that came to the person in the period shown.
- **What the person closed or voted on in the period.** The DMS follows Keel's pages for at most 20 pages, which is 2,000 entries. When more would be needed, the page says so.

All the calls of one read share a budget of 5 seconds. Several items of the same case or process are one entry, with the latest time. The entries are matched to the links between documents and Keel cases and processes, open and closed, to find the documents. A person who signed in through the Surogate Portal or through a service account has no token of their own for Keel, so their page shows no workflow entries.

This needs Keel to accept the token the person signed in to the DMS with. If Keel refuses it, every person sees that on My register until the cause is fixed. Keel records each read in its own log as a list view of each case or process it answers for, once a day for each.

## Documents from templates, two more calls

A step that makes a document from a template (a letter, a decision) calls two routes, with the person's own login or with a service key acting for the person. A step needs no other header for them. The people who build the templates read [Document templates](/dms/admin/templates/).

- **The list**, `GET /api/templates`, answers the templates the person may read that have a published version, by title. Each has an id, a name, the formats it can make (the file's own, and `pdf` while the online editor is on) and its fields: name, label, type (`string`, `number`, `date`, `bool` or `choice`), whether it is required, the choices, and, when it starts with `case.` or `user.`, the source, which is where Keel reads the value from. Formulas, pictures and signature places are filled by the DMS and are not listed. The `case.` names of the shipped templates are in [The shipped set](/dms/admin/templates/#the-shipped-set).
- **The generation**, `POST /api/templates/{id}/generate`, takes the `data` for the fields (at most 200 keys; a date is `YYYY-MM-DD`, a number is a JSON number or a string with `.` or `,`), the `formats` (one or two of `docx`, `xlsx` and `pdf`, each once), and optionally a `folder_id` that replaces the template's output folder, a `context` (a document, a registration and one of its parties, whose data fill the `document.*`, `registration.*` and `party.*` sources) and a `link`. It answers one document for each format, in the order asked, each with its id, title, format and the address to edit it online. The documents are drafts made by the person the step acts for.

`link` names a case or a process (`subject`, `id`, `number`, `type`). With it, each document is linked to the case or process, as the link call of a step does. A step that links the documents itself may leave it out.

Send an `Idempotency-Key` with the generation. A person's own login is otherwise not affected by that header, but on these routes a call that Keel sends again after a timeout answers what the first call answered and makes one document for each format. The same key with another body is refused. A failure stores no answer, so a retry runs again.

### What a step can be refused

| The answer | Why | What the step does |
|---|---|---|
| `invalid` | The body cannot be read, or a party is named without its registration. | Fix the step. |
| `template-not-found` | The template does not exist, is not published, or is archived. | Publish it, or choose another. |
| `forbidden` | The person may not read the template, or may not file in the folder. | Act for another person, or choose another folder. |
| `invalid-data` | A value is missing, of the wrong kind, fails a check, or a format is not offered. The answer names each field. | Correct the data. |
| `document-not-found`, `registration-not-found`, `party-not-found` | The context names something the person may not read, or that does not exist. | Fix the context. |
| `keel-subject-invalid` | The `link` is not a case or a process Keel can name. | Fix the link. |
| `dosar-closed`, `folder-not-found`, `invalid-metadata` | The folder is closed or missing, or the output type's other fields are not valid. | Choose another folder, or fix the template's type. |
| `template-unreadable` | The template's file, a picture it pins or the visual identity cannot be read, or the converter refused the file itself. | A person repairs the template. A retry will not help. |
| `too-large` | The template or the filled file passes the largest size. | A person makes the template smaller. |
| `office-unavailable` | The online editor did not make the PDF in time, or is not available. Nothing was filed. | Retry with the same key. |

A refusal files nothing and keeps nothing.

### The time a step waits

A PDF is made while the call waits, and Keel waits at most 30 seconds for one call. When a step asks for `pdf`, set `KEEL_DMS_TIMEOUT_SECONDS=30` in Keel; its default is 5. The DMS gives the converter 20 seconds by default and never more than 25, and then answers `office-unavailable`, so the answer always comes before Keel gives up.
