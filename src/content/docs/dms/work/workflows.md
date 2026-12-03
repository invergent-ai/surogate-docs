---
title: Workflows and cases with Keel
sidebar:
  label: Workflows with Keel
---

For everyone: what you see in the DMS when a Keel case or process holds a document, what the flow is allowed to do with it, and what to do when a flow gets stuck.

Your institution may run [Keel](/keel/) alongside the DMS. Keel runs business processes. A **case** is a long-lived file that moves through stages, and a **process** is a workflow of steps completed by people, agents and systems. Either can hold a document. The DMS keeps the document and enforces its rules, while Keel runs the flow around it: asking for an approval, asking colleagues to sign, waiting for a document to be archived, and so on.

If the document page has no **Workflows** tab, your institution has not connected the DMS to Keel.

## What a flow may do with a document

A flow can read a document, move it through its states (validate, approve, publish, archive), ask people to sign it and accept its reception. Two rules keep this safe:

- A flow acts **for a person**, with that person's access. If you cannot approve a document, a flow acting for you cannot either, and the refusal goes to whoever the flow routes it to. A step that no person completes, such as a timer, acts as a service account with only the rights an administrator gave it.
- A flow never signs for you. Only you can sign or refuse to sign.

A flow can also **start** on its own when a document is filed in a folder your administrators picked, or when a dosar's retention term ends. You don't need to do anything: the new process holds the document from the start. The rules behind this are in [Keel integration](/dms/admin/keel-integration/). A capture flow can start one too: its **Keel** step starts a process for each document it files, as described in [Capture flows](/dms/admin/capture-flows/#the-keel-step).

## The Workflows tab

When the DMS is connected to Keel, every document has a **Workflows** tab, after **Signatures**. The number in brackets counts the cases and processes currently holding the document. If none holds it, there is no number and the tab says so.

![The Workflows tab of a loan document: one open case and two closed ones, each with Open in Keel](../../../../assets/screenshots/dms-keel-workflows.png)

Each row is one case or process, with open ones first and the newest at the top:

- **Case MPA-000008** or **Process P-000123**, the key of its type, and whether it is **Open** or **Closed**.
- Who added the document, when, and at which step of the flow, for example "Added on 2 Nov 2026, 14:29 by Mihai Dobre, at step file". A flow started by a folder's rule says "Started on … by the rule of the folder …".
- **Open in Keel**, which opens the case or process in Keel in a new browser tab. This link is missing if your institution has not given the DMS the address of Keel's console.

A closed case or process stays on the list but no longer receives anything from the DMS. The tab is for viewing only: Keel decides which documents a case holds, so you cannot attach or remove anything here. Anyone who can read the document sees its rows.

Keel shows the link from its side too. A case or process page has a **DMS documents** section listing the documents it holds that you can read, each of which opens in the DMS. See [A loan file held by a Keel case](/dms/examples/loan-file-with-keel/).

## "Through Keel" in the audit log

When a flow acts for you, the audit log entry is in your name, with an extra line naming the case or process, the step and the service account: "Through Keel (Keel): Case MPA-000006, step file. On behalf of Mihai Dobre, through the service account Keel."

![The audit log filtered to actions that start with keel: the link was made for Mihai Dobre through Keel, with the case and the step](../../../../assets/screenshots/dms-keel-audit.png)

A signature request made by a flow on a colleague's behalf says "through Keel, process P-000123, step …" beside the person who asked. Signers are notified as for any other request, and nobody can sign or refuse through a flow.

## When a flow cannot go on

A flow runs into the same refusals you would. When that happens, Keel hands the work to a person. The common cases:

| What the DMS says | Why | Who settles it |
|---|---|---|
| The document is already in the requested state. | The state was reached already, for example you approved it a moment earlier. | Nobody: the flow goes on. |
| You do not have the permission needed. | The person the flow acts for may not do this. | The owner of the flow sends the task to someone who holds the right. |
| The document is checked out, or open in the online editor. | Someone is working on it. | Wait: the flow tries again, or an administrator ends the check-out. |
| The reception of the current version has not concluded, or it failed. | Archiving needs a passed or an accepted reception. | An archivist, from the **Archive** tab. See [Reception](/dms/archive/overview/). |
| The metadata is incomplete. | The type needs fields before the document can be validated. | The owner of the document fills them in. |
| The signer is not known to the DMS. | The person has never signed in to the DMS. | Ask them to sign in once. Then the flow can ask them to sign. |

A message that mentions a header, a key or an account points to a configuration error in the flow. Tell your administrator.

## When a document is deleted

A document can only be deleted through a selection, once its dosar's retention term has ended, and an open case does not prevent this. On the **Selection** page, the commission sees how many of a dosar's documents are in open Keel cases and can choose to hold the dosar. When the document is deleted, the open cases are informed, and the deletion record keeps the links the document had. See [Selection](/dms/archive/selection/).
