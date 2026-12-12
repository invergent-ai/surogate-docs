---
title: The document page
sidebar:
  label: The document page
---

For everyone: the page of a single document, with its header, the Life of the document card, the viewer and the tabs on the right.

![A document page: header, Life of the document, the viewer and the Metadata tab](../../../../assets/screenshots/dms-doc-page.png)

## The header

The header shows the title, the kind of file, the **state**, a **Personal data** pill when it applies, the star for adding the document to your favorites, and a line with the type, folder, version, size and date. On the right are the buttons you are allowed to use: **Validate**, **Approve**, **Publish**, **Archive** or **Reopen**; **Check out**; **Anonymize**, for a draft, validated or approved document that nobody has checked out, when you hold **Anonymizes documents** ([Anonymizing documents](/dms/work/anonymization/)); **Start an ad-hoc circuit**, when your administrator has set one up and you may start it ([Workflows and cases with Keel](/dms/work/workflows/#starting-an-ad-hoc-circuit)); **Move**; **Register**, when you may register in some register and the document is not archived ([Register from a document](/dms/work/registry/#register-from-a-document)); **Download with the number**, when the document is a PDF held by a registration you may read; **Generate from a template**, when you can read at least one published template ([Generating documents from templates](/dms/work/templates/)); **Hand over the paper copy**, when you may read the document or see its card, which starts a physical handover ([Physical handovers](/dms/work/physical-handovers/)); and, last and in red, **Delete**, only for a draft you may delete.

A document whose current version is the scan of a signed paper shows a pill of the scan check beside **Rejected**: **Being compared** while the text is read, **Differs from the approved copy** when the two texts differ, with **See the differences** to open them, or **Not compared** with the reason ([Add the signed scan](/dms/work/versions/#add-the-signed-scan)). On an approved document, the actions also offer **Add the signed scan** to a person who may edit it. The Versions tab marks the scan **Signed by hand**.

A document that a Keel reviewer rejected, or a signer refused to sign, shows the red **Rejected** pill beside its title. Point at it to read who rejected it and when. See [The Rejected mark](/dms/work/workflows/#the-rejected-mark).

On a document of the type «Șablon», whose file is a Word or Excel template, the actions also offer **Template settings**: the places found in the file, the fields they are bound to and the published versions ([Document templates](/dms/admin/templates/)). A line says **The file changed after publication** when the template should be published again.

A few extra lines appear when they apply. A document held by a registration shows **Registered as** and its numbers under the header, and one for each registration when the document is in several; see [Registering documents](/dms/work/registry/). Choose **Download with the number** to get a copy of the PDF with a registration's number on its first page; with several registrations, the menu asks which number to stamp, each shown as the register and its number. A document filed from a capture says "Captured through {channel} on {date}", with the channel and date filled in. One whose data failed a check at capture shows **Not conforming at capture**; see [Checking the data read from forms](/dms/work/capture-validate/#the-document-afterwards).

## The viewer

The viewer shows the file page by page. Its toolbar zooms and moves between pages. **Full screen** fills the window, and Escape takes you back. **Download** saves the file. **Print** opens your browser's print dialog on the document's PDF: the file itself when it is a PDF, otherwise its archival copy or its PDF preview. A file with none of these says it has no PDF form to print; download it and print it from its own application. Every print is recorded in the audit log, once, when the copy is asked for.

Some types hold **Print** and **Download** until the document is approved. While such a document is a draft or validated, the page says "Printing and downloading open after approval.", and the buttons are not offered, except to the people who prepared the document (the person who made it and anyone who saved a version of it) and to a person who was asked to sign it while that request is open, because signing with a token starts with the download. Reading the document on the screen is never held. Approval, publication or archiving opens printing and downloading for everyone who may read the document.

When you may see only the document's card, there is no viewer and no **Download** ([below](#when-you-see-only-the-card)). See [Viewing, editing and versions](/dms/work/versions/).

## The tabs

| Tab | What it holds |
|---|---|
| **Metadata** | The document's type and values, with **Edit** to change them. Fields the type requires are marked "required"; empty ones read "Not filled in". |
| **Versions** | Every saved file of the document |
| **History** | What happened to the document, newest first |
| **Attachments** | Documents attached to this one |
| **Comments** | Remarks from colleagues |
| **Signatures** | The signatures and refusals for each version, and the buttons to request or give a signature |
| **Workflows** | The Keel cases and processes that hold the document |
| **Archive** | How long the document is kept and why, plus its reception and preservation |
| **Audit log** | For people allowed to consult the audit log: the entries about this document |

The **Workflows** tab appears when your institution has connected the DMS to Keel. See [Workflows and cases with Keel](/dms/work/workflows/).

### Deleting a draft

**Delete** shows on a draft that nobody has checked out, for a person who holds "Deletes drafts". It asks "Delete the draft?" and says the draft is deleted for good, with all its versions. Confirm, and the page closes: you are back in the draft's folder, and the application says "The draft was deleted." Nothing can bring the document back, and no record of it stays in the archive. The audit log keeps that you deleted a draft, with the number of versions and nothing of its title.

A draft that something holds is not deleted. The window stays open and says what holds it:

| What you read | What holds the draft |
|---|---|
| Only documents in the Draft state are deleted. | The document is no longer a draft. A document past Draft leaves the DMS only through a [selection](/dms/archive/selection/). |
| The DMS drew up this document (a proces-verbal), so it is not deleted. | The DMS made it, and it belongs to the archive. |
| The document is checked out or open in the editor; give it back before deleting it. | Someone has it checked out. Return it or cancel the check-out, then delete. |
| The document is in a registration and is not deleted. Take it out of the registration first. | A registration holds it. Ask the registrar to take it out. |
| The document has signatures and is not deleted. | A version is signed. |
| Signing was asked for this document, so it is not deleted. | A signature was asked for, even if the request was cancelled. |
| The document is in an open Keel workflow, or a workflow is starting with it; it is not deleted. | A Keel case or process holds it, or one is starting. Wait for the flow to end. |
| A file of the document is in quarantine; the document is not deleted. | An integrity check found a file damaged. Ask an archivist. |
| The document is being processed right now (its text is being read, for example). Try again in a minute. | A job is working on it. |

A draft in a dosar that is on hold or closed is refused with the dosar's own message ([Folders and dosare](/dms/admin/folders/)).

### When you see only the card

Some people are given the right to see a document's **card** and not the document: its title, type, state, metadata and the name of its file. The page then shows the card, with the line "You can see this document's card, not its content." There is no viewer and no **Download**, and none of what the file holds is shown: no comment or label on a version, no signatures, no reception, no registrations, no history, no mails and no versions list. A person who may also edit the metadata changes it as on any page, but never opens the file in the online editor. Any other way to get the content, a link to it, a copy by e-mail or its text, is refused with "You can see only this document's card, not its content."

What you see on the screen:

- A **Card only** mark beside the title, in the folder's list and in the search results, so a card is told from a document you may read.
- One tab, **Metadata**. The Versions, History, Attachments, Comments, Signatures, Workflows, Archive and Audit log tabs are not shown.
- None of the buttons that read or change the file: **Check out**, **Return**, **Cancel the check-out**, **Unlock**, **Add the signed scan**, **Send by e-mail** and **Generate from a template**. A move that your roles allow stays. A change of state needs the right to read the document, so it is not offered.

Opening a card is written to the audit log like opening a document, marked as a card.

### Edit the metadata

Press **Edit**, change the title, type or values, and press **Save**. A text field lists the values already used in documents you may read, the most used first, when you click in it: choose one, or keep typing. A screen reader announces the list as "Values already used". You can do this while the document is a draft or validated. Switching to a type that has a default folder can move the document into that folder.

![The Metadata tab in edit mode](../../../../assets/screenshots/dms-doc-metadata-edit.png)

### History

Each line shows what changed, who changed it and when, with the value before and after. A classification the automatic detection made reads "Classified by the automatic detection" ([Personal data](/dms/work/personal-data/#detected-automatically)).

![The History tab: state and metadata changes with Before and After](../../../../assets/screenshots/dms-doc-history.png)

### Attachments

You can attach other documents to a document, for example an annex to its contract. **Attach** picks a document you can read; **Detach** removes the link. Attachments can only be added while the document is a draft or validated.

![The Attachments tab with an attached site plan](../../../../assets/screenshots/dms-doc-attachments.png)

### Archive

The **Archive** tab explains why the document is kept and for how long. It shows the nomenclator entry of its dosar, the dosar itself and whether it is open, the term as **Kept** and **Term ends**, how the document **Entered the DMS**, and the result of its reception.

![The Archive tab: retention and reception of a published document](../../../../assets/screenshots/dms-doc-archive-tab.png)

### Audit log

If you are allowed to consult the audit log, a last tab shows the entries about this document.

![The Audit log tab of a document](../../../../assets/screenshots/dms-doc-audit-tab.png)

## Send a document by e-mail

**Send by e-mail** is shown when your administrator has set up mail and you hold the right to send documents. You also need to be able to read the document, and it must not be in quarantine. It sends the **current version**, in your name.

1. Write the **Recipients**: from 1 to 20 addresses, separated by commas, semicolons or new lines.
2. The **Subject** is the document's title unless you write another, up to 200 characters. The **Message** is yours, up to 5,000 characters; the DMS adds a short text with the document's title and your name.
3. Under **How the file goes** choose **As an attachment**, the usual way, or **As a download link**. A link works for the number of days you choose, from 1 to 30 (7 by default), and after that it says it has expired. Whoever has the link can download the file until then, without signing in, and the download is recorded in the audit log as yours, so send a link only to people you trust with the document. Use a link when the file is too large to attach: your administrator sets the limit, 20 MiB unless changed.
4. Press **Send**. The message says "The e-mail leaves in a few moments."

Replies come to your own e-mail address, not to the DMS. The message goes out through your institution's mail server, so it can arrive a few minutes after you press the button. A document with personal data asks for the reason for access first, as a download does.

Under the **History** tab the card **Sent by e-mail** lists what the document has had sent, newest first, with who sent it, the addresses and whether it went as an attachment or a link. Each message says **Sending**, **Sent** with the date, **Sent** with the note that the mail server refused some addresses, or **Not sent** with the reason: the mail server could not be reached, it refused the message or the addresses, the file is too large, links are not set up, or the file is in quarantine. A message that was **Not sent** stays in the list; send the document again once the reason is cleared. The card is shown to people who may send documents, since it holds addresses.
