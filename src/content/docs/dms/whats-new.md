---
title: What's new
description: New features in Surogate DMS, newest first.
sidebar:
  label: What's new
---

What changed in Surogate DMS, newest first, with a link to the page that explains each change.

## November 6, 2026: Capture reads forms and follows flows

### Templates and the data read from forms

A scanned form can now be read field by field before it is filed. See [Capture templates](/dms/admin/capture-templates/).

- **Templates.** Draw a form's zones on a sample page, give each field a type (text, number, amount, date, a choice from a list and more) and the checks its value must pass, then **Try** the draft on a sample before you publish it. Published versions never change.
- **Handwriting.** A field marked as handwritten is read from a picture of its zone, and a person confirms it.
- **To validate.** Where a channel or a template asks for it, a person checks the data read from a part, with the words of the page beside it, and files it. A part that fails a check is filed with a mark you can search for. See [Checking the data read from forms](/dms/work/capture-validate/).
- **Download as.** Any version downloads as a PDF, a searchable PDF/A, a Word file or JSON, with the data read at capture. See [Versions](/dms/work/versions/#versions).

### Capture flows

Administrators draw a scan flow: the steps a capture goes through, and rules that send each part to a folder, to a unit's dosar of the year or to a person. **Check** finds problems before you publish, a dry run shows what a flow would do without writing anything, and a **Keel** step starts a process for each document it files. See [Capture flows](/dms/admin/capture-flows/).

## November 5, 2026: Capture

### One inbox for scans, mail and uploads

The new **Capture** section brings documents in from paper and from other systems. See [Capturing documents](/dms/work/capture/) and the [capture quickstart](/dms/quickstart-capture/).

- **Four ways in.** Upload in the browser or from a phone camera, a watched folder, a mailbox, or **My printer**, a personal virtual printer. See [Capture channels](/dms/admin/capture-channels/).
- **To process.** Each capture is read, split into parts, run through OCR and filed. A part the DMS cannot place waits for a person, who can split, discard or file it. See [Processing captures](/dms/work/capture-inbox/).

### Separator sheets and registration labels

- **Separator sheets** cut a stack of pages into documents, and a profile sheet gives each part its type and folder. Blank pages can be dropped.
- **Registration labels** in eight sizes carry a QR code, so a scanned letter joins its registration by itself. Print them from a registration or from the registrations list.

See [Separator sheets and registration labels](/dms/admin/separator-sheets/).

## November 3, 2026: Keel files case documents

- **Files straight from a case.** A Keel step can now file a case's file in the DMS as a new document, in the name of the person the step acts for, and link it to the case. See [Workflows and cases with Keel](/dms/work/workflows/).
- **A tidier sidebar.** **Registry**, **Archive** and **Administration** fold, and **Uploads** and **Import** sit under **Documents**. See [The sidebar](/dms/work/sign-in/#the-sidebar).

## November 2, 2026: Registry, handover, personal data and Keel

### The Registry

Register incoming, outgoing, internal and reply documents in a main register and in service registers, with gapless numbers, threads of replies, and the documents linked to each registration.

- [Registering documents](/dms/work/registry/) and [finding registrations](/dms/work/registry-lists/), by number, by QR code or by filters, with export and print.
- A [directory of correspondents](/dms/work/correspondents/), with checks of personal and company identification numbers.
- [Registers and address lists](/dms/admin/registers/) for administrators.

### Handover to the National Archives

List the permanent dosare that are due, prepare a handover, build its packages and record the confirmation, in full, in part or refused. Each dosar can also be exported on its own. See [Handover to the National Archives](/dms/archive/handover/).

### Personal data and the reason for access

Document types and nomenclator entries give their documents personal-data categories and a purpose. A document whose data asks for it opens only for people cleared for its level, and asks for the reason of the access once. Search finds documents by level, category and purpose. See [Personal data and the reason for access](/dms/work/personal-data/).

### Reports and alerts

The **Archive** section gains **Reports**, built-in and saved, run on a schedule and downloaded as CSV, XLSX, PDF/A or JSON, and **Alerts** for unusual activity such as many downloads in a short time. See [The sidebar](/dms/work/sign-in/#the-sidebar).

### Keel integration

A document filed in a chosen folder, or a dosar whose term has ended, can start a Keel process. The document page's **Workflows** tab lists the cases that hold a document, and the audit log names the case and step behind an action. See [Keel integration](/dms/admin/keel-integration/) and [Workflows and cases with Keel](/dms/work/workflows/).

## October 31, 2026: Archival copies, reception and selection

- **Reception.** A document ready to archive is checked first, and an electronic archivist can accept one that failed, with a reason. See [The Archive overview](/dms/archive/overview/).
- **Archival copies.** Office files and PDFs get a PDF/A copy that is checked and made again if it is damaged; signed originals are never rewritten. The viewer shows the original or the archival copy.
- **Time stamps.** Signatures and versions can carry a qualified time stamp, and the overview counts what still lacks one.
- **Selection and deletion.** The dosare whose term has ended are proposed in one click, reviewed by the commission and deleted with a proces-verbal, and holds keep a dosar from being deleted. See [Selection and deletion of dosare](/dms/archive/selection/).

## October 30, 2026: The nomenclator and integrity checks

- **The nomenclator.** Import an edition from Excel, put it in force and give each folder its entry and year; every document then shows its retention term, in its page and in search. See [The nomenclator](/dms/admin/nomenclator/).
- **Dosare.** Close and reopen a dosar, and open next year's dosare in one step. See [Folders and dosare](/dms/admin/folders/).
- **Integrity.** Stored files are read again on a schedule; a file that changed is quarantined and can be restored from its original.
- **A sealed audit log.** The log is chained and checked, older months are sealed and can be loaded again, and investigators can prepare a bundle. See [The audit log](/dms/admin/audit-log/).

## October 29, 2026: Signing, OCR and My desk

- **Signatures.** Ask up to 20 colleagues to sign, sign internally in the DMS or with a qualified certificate on a token, or refuse with a reason. Signatures that come with a document are found and checked against the EU trusted lists. See [Sign documents](/dms/work/signing/).
- **Better OCR.** Scanned PDFs and images get a searchable copy with their words in reading order.
- **My desk** is the new landing page: what waits for you to review or sign, your documents by state and type, and your recent documents and favorites. Every page has a new card layout. See [My desk](/dms/work/my-desk/).

## October 28, 2026: Uploads, viewing and search

- **Uploads and import.** Drop files or whole folders on a folder, follow large uploads, and import many documents at once from a manifest. See [Upload and import documents](/dms/work/upload/).
- **Viewing and editing.** One viewer for PDFs and office files, with search matches marked, and **Edit online** where your institution has an office editor. See [View, edit and keep versions](/dms/work/versions/).
- **Search.** Choose and sort columns, group results, export them, and save a search as a virtual folder in the sidebar. See [Search](/dms/work/search/).
- **Romanian and English.** Each person chooses the language of the app with the **EN** / **RO** button.

## October 27, 2026: Surogate DMS

The first release of [Surogate DMS](/dms/): a library of folders, documents that keep every version and move through [five states](/dms/work/lifecycle/), [comments and notifications](/dms/work/comments/), [favorites and collections](/dms/work/favorites-and-collections/), and administration of [document types](/dms/admin/document-types/), the [org chart](/dms/admin/org-chart/), [roles and permissions](/dms/admin/roles/), [people](/dms/admin/people/) and the [audit log](/dms/admin/audit-log/). Start with the [quickstart](/dms/quickstart/) or the [administrator quickstart](/dms/quickstart-admin/).
