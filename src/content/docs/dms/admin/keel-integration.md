---
title: Keel integration
sidebar:
  label: Keel integration
---

The **Keel integration** page shows administrators how the DMS and Keel are linked, which rules start Keel processes when documents arrive, and which events the DMS sends to Keel.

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

The audit log records when a document is linked to a Keel workflow, when a link is removed, when a start rule is added, changed or deleted, and when an event is sent again. When a flow acts for a person, the entry is under that person's name, with the line "Through Keel". See [Audit log](/dms/admin/audit-log/).
