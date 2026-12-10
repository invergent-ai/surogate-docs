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

A flow can also **start** on its own when a document is filed in a folder your administrators picked, or when a dosar's retention term ends. You don't need to do anything: the new process holds the document from the start. The rules behind this are in [Keel integration](/dms/admin/keel-integration/). A capture flow can start one too: its **Keel** step starts a process for each document it files, as described in [Capture flows](/dms/admin/capture-flows/#the-keel-step). You can also start one yourself, for a single document, with an [ad-hoc circuit](#starting-an-ad-hoc-circuit).

## The Workflows tab

When the DMS is connected to Keel, every document has a **Workflows** tab, after **Signatures**. The number in brackets counts the cases and processes currently holding the document. If none holds it, there is no number and the tab says so.

![The Workflows tab of a loan document: one open case and two closed ones, each with Open in Keel](../../../../assets/screenshots/dms-keel-workflows.png)

Each row is one case or process, with open ones first and the newest at the top:

- **Case MPA-000008** or **Process P-000123**, the key of its type, and whether it is **Open** or **Closed**.
- Who added the document, when, and at which step of the flow, for example "Added on 2 Nov 2026, 14:29 by Mihai Dobre, at step file". A flow started by a folder's rule says "Started on … by the rule of the folder …", and an ad-hoc circuit says "Added on … by" the person who started it.
- **Open in Keel**, which opens the case or process in Keel in a new browser tab. This link is missing if your institution has not given the DMS the address of Keel's console.

Under the rows, a start that has not made a process yet is listed too: "The process … is being started in Keel." while it waits to be sent, and "Keel refused to start the process …" with Keel's own words when it refused, for example that Keel does not take documents of this type in this flow. A folder rule's start, a capture flow's start and an ad-hoc start all show here.

A closed case or process stays on the list but no longer receives anything from the DMS. The tab is for viewing only: Keel decides which documents a case holds, so you cannot attach or remove anything here. Anyone who can read the document sees its rows.

Keel shows the link from its side too. A case or process page has a **DMS documents** section listing the documents it holds that you can read, each of which opens in the DMS. See [A loan file held by a Keel case](/dms/examples/loan-file-with-keel/).

## "Through Keel" in the audit log

When a flow acts for you, the audit log entry is in your name, with an extra line naming the case or process, the step and the service account: "Through Keel (Keel): Case MPA-000006, step file. On behalf of Mihai Dobre, through the service account Keel."

![The audit log filtered to actions that start with keel: the link was made for Mihai Dobre through Keel, with the case and the step](../../../../assets/screenshots/dms-keel-audit.png)

A signature request made by a flow on a colleague's behalf says "through Keel, process P-000123, step …" beside the person who asked. Signers are notified as for any other request, and nobody can sign or refuse through a flow.

## Starting an ad-hoc circuit

When your administrator has set up an ad-hoc circuit and you may start it, the header of a document has **Start an ad-hoc circuit**. It asks first ("Keel opens the circuit; in Keel you choose its levels and recipients."). Confirm, and the **Workflows** tab opens.

The circuit is Keel's. You choose its levels and who receives the document in Keel, from the link **Open in Keel** on the new row. Until Keel has taken the start, the tab says the process is being started. Starting a second circuit while the first has not been taken yet is refused: "An ad-hoc circuit for this document is already waiting for Keel's answer." If you are told your account is not linked to a Surogate user, sign in to the DMS once with your Surogate account and try again.

If the button is missing, your administrator has not set up the circuit, the DMS is not connected to Keel, or you do not hold the permission to start one.

## The Rejected mark

A reviewer at a step of a Keel flow can reject a document, and a person who refuses to sign a request has rejected it too. The document then shows the red **Rejected** pill on its page, in the library, in search results, on **My desk** and on your sent signature requests. On the document's page, point at the pill to read who rejected it and when.

The mark tells readers where the work stands and **changes nothing else**: the state stays the same, and the flow decides what a rejection means. It clears when a new version is saved (an upload, a check-in, going back to an older version or the online editor) or when the document is approved. To find marked documents, press **Rejected** in the search filters, or type `respins:da` ([Searching for documents](/dms/work/search/)).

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

A document is deleted through a selection, once its dosar's retention term has ended, and an open case does not prevent this. The one exception is a draft: a person who may delete drafts can delete it from its page ([Deleting a draft](/dms/work/document-page/#deleting-a-draft)), but never while it is in an open case or while Keel has not yet taken the start of a flow for it. For a selection, on the **Selection** page, the commission sees how many of a dosar's documents are in open Keel cases and can choose to hold the dosar. When the document is deleted, the open cases are informed, and the deletion record keeps the links the document had. See [Selection](/dms/archive/selection/).

## A signed scan that differs

When someone adds the hand-signed scan of an approved document and it [differs from the approved copy](/dms/work/versions/#the-comparison-with-the-approved-copy), every case or process the document is attached to is told. A process that was modelled to wait for it can then stop or send the document for a check. A scan that is the same tells them nothing.

## Approval marks and replies by e-mail

Two steps of a flow put work of the DMS on a document, in the name of a person.

- **The approval mark.** When you approve at a step, the flow can put your **scanned signature**, or the **stamp** of your unit, on the document. On a PDF it goes at the bottom right of the last page; in a Word document it goes in place of the first `[[semnatura]]` (or `[[stampila]]`) written in the text, or at the end when there is none. The result is a **new version** labelled **Approval mark** on the Versions tab, with the same file name; the version before it is kept. You need an image uploaded for it: your signature under **My certificates**, and the stamp by an administrator for your unit or a unit above it ([Scanned signatures and stamps](/dms/admin/signatures/)). A document that is signed, encrypted, published or archived does not take a mark, and one that someone has checked out waits. A mark of the same kind that is already on the current version is not put on again.
- **The reply by e-mail.** A flow that answers a registered document can mail the answer to whoever wrote to the institution, at the address of the correspondent of the incoming document's registration, with the answer's current version attached. You need to be able to read both documents. The answer goes once for each version and address, and the registration of the reply records that it was sent by e-mail ([Mailing a reply](/dms/work/registry/#mailing-a-reply)).

## Documents made from templates

A step of a flow can make a letter or a decision for you from a [document template](/dms/work/templates/), with the fields of the case filled in. The flow acts for you: the document is a draft that you made, filed in the folder the template names, and the flow can attach it to the case, so it shows in the **Workflows** tab like any other document of the case. You need the right to read the template and to create documents in that folder.

You open the draft, read it and change it online. If a later step puts your approval mark on it, the signature or the stamp lands in the template's **signature place** ([The approval mark](#approval-marks-and-replies-by-e-mail)). If the flow asked for a PDF and the converter was too slow, the step fails and tries again; nothing was filed. A flow that is stuck on this is for the administrator: see [Documents from templates](/dms/admin/keel-integration/#documents-from-templates-two-more-calls).
