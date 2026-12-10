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

A **start rule** lets the DMS start a Keel process on its own. There are two kinds:

- **For each new document in a folder**. When a document is filed in that library folder, or in a personal folder inside it, the process starts and holds the document from the start. A bulk import never starts processes.
- **When a dosar's retention term ends**. Once a day the DMS finds the dosare that the [Selection](/dms/archive/selection/) page lists as candidates and starts the process for each. It starts it only once per rule, dosar and year in which the term ended.

Every start sends the name of the document's type to Keel, so a flow that takes only some types of documents can refuse the others. A document with no type is refused only by a flow that limits its types.

A process can also start from the **Keel** step of a [capture flow](/dms/admin/capture-flows/#the-keel-step), which starts one for each document the flow files. You set that up in the flow itself. If a start rule on the destination folder would start the same process, the flow's check warns you that two processes would start.

![The Start rules tab with no rule yet](../../../../assets/screenshots/dms-keel-rules-empty.png)

### Add a rule

Press **Add a rule** and choose **When it starts**. For the first kind, also choose the **Folder**. Pick the **Keel process** from the list Keel offers, and press **Create**. If Keel cannot be reached, the dialog lets you type the process name exactly as Keel writes it.

![The Add a rule dialog: when it starts, and the Keel process to start](../../../../assets/screenshots/dms-keel-rule-dialog.png)

A rule on a folder needs the permission to manage folders over that folder's unit. A retention rule needs the permission to prepare the selection for the whole institution.

### Work with a rule

Each rule reads as a sentence, for example "For each new document in Contracts 2026, the process Loan review starts." It also shows how many processes it has started, when it last started one, and the reason if the last attempt was refused.

- **Stop** pauses the rule without deleting it. **Start** turns a stopped rule on again.
- **Delete** removes the rule after you confirm. Processes it already started, and their links, stay; their rows on the **Workflows** tab then say "started by a start rule that no longer exists".
- Deleting a folder deletes the rules on it.

### The ad-hoc circuit

A person can also start one circuit for one document, without a rule. The people who run your installation choose the Keel process it starts (none by default, and the action is then hidden everywhere; Keel's sample process is `circuit`). The page of a document then offers **Start an ad-hoc circuit** to anyone who holds "Starts ad-hoc circuits in Keel" and may read the document. After a confirmation the DMS starts that process for the document, with the person as its initiator. In Keel the initiator chooses the levels and the recipients.

Keel makes the process, and the DMS links it to the document as the person's: the **Workflows** tab says "Added on … by" the person, where a rule's start says "Started on … by the rule of the folder". The audit log records the start under the person's name. A person who has never signed in to the DMS with a Surogate account cannot start one, since Keel names the initiator by that account, and a second start while Keel has not yet taken the first is refused, so a double click makes one process. Before they set the process, check that it exists in Keel.

### When Keel refuses a start

When Keel refuses to start a process, for example because the flow does not take documents of that type, the DMS keeps Keel's own words beside its code. The **Workflows** tab of the document lists the starts that are waiting or ended without a process, each with Keel's message, whether a rule, a capture flow or a person started it. The **Events** tab shows the same message under the code.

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

## The Events tab

The DMS tells Keel what happens to a document that a case or process holds: a change of state, a new version, a move to another folder, the result of the reception, the deletion of the document, and the end of a signature request that a flow made. An event carries only its name and the case it is for. When Keel needs more, it reads the document through the DMS.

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

## Links over time

Keel does not tell the DMS when a case closes, so the DMS asks Keel about open links from time to time, one case or process at a time. When a case has closed or a process no longer runs, its links close too. They stay on the document page as **Closed** and get no more events. If Keel does not answer, the links stay as they were.

## The audit log

The audit log records when a document is linked to a Keel workflow, when a link is removed, when a start rule is added, changed or deleted, when an event is sent again, when a person starts an ad-hoc circuit, when a rejection is recorded, and when a head post is set or taken off. When a flow acts for a person, the entry is under that person's name, with the line "Through Keel". See [Audit log](/dms/admin/audit-log/).

## Approval marks and replies, two more calls

Two more calls of a step are made as a person, never as Keel alone.

- **Approval mark.** The step puts the approver's scanned signature or their unit's stamp on a document. The call names the document, the approver and the kind (a signature or a stamp), and is made as the approver. It is refused when the approver has no image, when the document carries signatures, is encrypted, published or archived, or is checked out.
- **Reply by e-mail.** The step mails a reply to the sender of the incoming document it answers, as the person who wrote the reply. It is refused when mail is off, when the correspondent has no address, or when the person cannot read both documents.

Two samples in Keel's own guide use these calls and can now be published: one for the approver's mark and one for the answer mailed to the sender. See [Approval marks and replies by e-mail](/dms/work/workflows/#approval-marks-and-replies-by-e-mail) for what a person sees.
