---
title: What's new
description: New features in Surogate DMS, newest first.
sidebar:
  label: What's new
---

Everything new in Surogate DMS, newest first. Each change links to the page that explains it.

<!-- releases -->

## December 9, 2026: Keel can read the org chart, and drafts can be deleted

### Keel and the DMS
- **Organisation chart.** Keel reads your units, their heads and each person's manager from the DMS, so its queues follow units and a step can name a manager. Mark the head post of each unit on the Org chart page. See [The org chart](/dms/admin/org-chart/#the-head-of-a-unit) and [Keel integration](/dms/admin/keel-integration/#the-organisation-chart).
- **Ad-hoc circuit.** A person starts one circuit for one document from its page, with **Start an ad-hoc circuit**. See [Workflows and cases with Keel](/dms/work/workflows/#starting-an-ad-hoc-circuit).
- **Rejected.** A document that a Keel reviewer rejected, or that a signer refused to sign, shows a red **Rejected** pill, and search finds it with `respins:da`. See [The Rejected mark](/dms/work/workflows/#the-rejected-mark).
- **Keel's refusals.** When Keel refuses to start a process, the document's **Workflows** tab shows Keel's own words. See [When Keel refuses a start](/dms/admin/keel-integration/#when-keel-refuses-a-start).

### Deleting a draft
A person who holds "Deletes drafts" can delete a draft nothing holds, from its page or its row in the library. A draft that was registered, signed, asked to sign, or put in a Keel flow is kept. See [Deleting a draft](/dms/work/document-page/#deleting-a-draft).

## November 6, 2026: Capture reads forms and follows flows

### Templates and the data read from forms

The DMS can now read a scanned form field by field before filing it. See [Capture templates](/dms/admin/capture-templates/).

- **Templates.** Draw a form's zones on a sample page, give each field a type (text, number, amount, date, a choice from a list and more) and the checks its value must pass, then **Try** the draft on a sample before you publish. Once published, a version never changes.
- **Handwriting.** For a field marked as handwritten, the DMS reads a picture of its zone and a person confirms the value.
- **To validate.** When a channel or a template asks for it, a person checks the data read from a part against the words on the page, then files it. A part that fails a check is filed with a mark you can search for. See [Checking the data read from forms](/dms/work/capture-validate/).
- **Download as.** Any version downloads as a PDF, a searchable PDF/A, a Word file or JSON, with the data read at capture. See [Versions](/dms/work/versions/#versions).

### Capture flows

Administrators can now draw a scan flow: the steps a capture goes through, plus rules that send each part to a folder, to a unit's dosar of the year or to a person. **Check** finds problems before you publish. A dry run shows what a flow would do without writing anything. A **Keel** step starts a process for each document it files. See [Capture flows](/dms/admin/capture-flows/).

## November 5, 2026: Capture

### One inbox for scans, mail and uploads

The new **Capture** section brings documents in from paper and from other systems. See [Capturing documents](/dms/work/capture/) and the [capture quickstart](/dms/quickstart-capture/).

- **Four ways in.** Upload in the browser or from a phone camera, a watched folder, a mailbox, or **My printer**, a personal virtual printer. See [Capture channels](/dms/admin/capture-channels/).
- **To process.** The DMS reads each capture, splits it into parts, runs OCR and files it. When it cannot place a part, the part waits for a person, who can split, discard or file it. See [Processing captures](/dms/work/capture-inbox/).

### Separator sheets and registration labels

- **Separator sheets** cut a stack of pages into documents, and a profile's sheet gives each part its type and folder. Blank pages can be dropped.
- **Registration labels** come in eight sizes and carry a QR code, so a scanned letter joins its registration by itself. Print them from a registration or from the registrations list.

See [Separator sheets and registration labels](/dms/admin/separator-sheets/).

## November 3, 2026: Keel files case documents

- **Files straight from a case.** A Keel step can now file a case's file in the DMS as a new document, in the name of the person the step acts for, and link it to the case. See [Workflows and cases with Keel](/dms/work/workflows/).
- **A tidier sidebar.** **Registry**, **Archive** and **Administration** now fold, and **Uploads** and **Import** sit under **Documents**. See [The sidebar](/dms/work/sign-in/#the-sidebar).

## November 2, 2026: Registry, handover, personal data and Keel

### The Registry

Register incoming, outgoing, internal and reply documents in a main register and in service registers. Numbers have no gaps, replies form threads, and each registration links to its documents.

- [Registering documents](/dms/work/registry/) and [finding registrations](/dms/work/registry-lists/), by number, by QR code or by filters, with export and print.
- A [directory of correspondents](/dms/work/correspondents/), with checks of personal and company identification numbers.
- [Registers and address lists](/dms/admin/registers/) for administrators.

### Handover to the National Archives

List the permanent dosare that are due, prepare a handover, build its packages and record the confirmation (in full, in part or refused). You can also export any dosar on its own. See [Handover to the National Archives](/dms/archive/handover/).

### Personal data and the reason for access

Document types and nomenclator entries now give their documents personal-data categories and a purpose. Where the data calls for it, a document opens only for people cleared for its level, and asks once for the reason for access. Search finds documents by level, category and purpose. See [Personal data and the reason for access](/dms/work/personal-data/).

### Reports and alerts

The **Archive** section gains **Reports** and **Alerts**. Reports, built-in or saved, run on a schedule and download as CSV, XLSX, PDF/A or JSON. Alerts flag unusual activity, such as many downloads in a short time. See [The sidebar](/dms/work/sign-in/#the-sidebar).

### Keel integration

Filing a document in a chosen folder, or reaching the end of a dosar's term, can start a Keel process. The document page's **Workflows** tab lists the cases that hold the document, and the audit log names the case and step behind each action. See [Keel integration](/dms/admin/keel-integration/) and [Workflows and cases with Keel](/dms/work/workflows/).

## October 31, 2026: Archival copies, reception and selection

- **Reception.** A document is checked before it is archived, and an electronic archivist can accept one that failed by giving a reason. See [The Archive overview](/dms/archive/overview/).
- **Archival copies.** Office files and PDFs get a PDF/A copy, which is checked and remade if it is damaged. Signed originals are never rewritten. The viewer shows the original or the archival copy.
- **Time stamps.** Signatures and versions can carry a qualified time stamp, and the overview counts what still lacks one.
- **Selection and deletion.** Propose the dosare whose term has ended in one click. The commission reviews them, and they are deleted with a proces-verbal. A hold keeps a dosar from being deleted. See [Selection and deletion of dosare](/dms/archive/selection/).

## October 30, 2026: The nomenclator and integrity checks

- **The nomenclator.** Import an edition from Excel, put it in force and give each folder its entry and year. Every document then shows its retention term, on its page and in search. See [The nomenclator](/dms/admin/nomenclator/).
- **Dosare.** Close and reopen a dosar, and open next year's dosare in one step. See [Folders and dosare](/dms/admin/folders/).
- **Integrity.** The DMS rereads stored files on a schedule. A file that changed is quarantined and can be restored from its original.
- **A sealed audit log.** The log is chained and checked. Older months are sealed and can be loaded again, and investigators can prepare a bundle. See [The audit log](/dms/admin/audit-log/).

## October 29, 2026: Signing, OCR and My desk

- **Signatures.** Ask up to 20 colleagues to sign, sign internally in the DMS or with a qualified certificate on a token, or refuse with a reason. Signatures already on a document are found and checked against the EU trusted lists. See [Sign documents](/dms/work/signing/).
- **Better OCR.** Scanned PDFs and images get a searchable copy with their words in reading order.
- **My desk** is the new landing page. It shows what is waiting for you to review or sign, your documents by state and type, and your recent documents and favorites. Every page also has a new card layout. See [My desk](/dms/work/my-desk/).

## October 28, 2026: Uploads, viewing and search

- **Uploads and import.** Drop files or whole folders onto a folder, follow large uploads as they run, and import many documents at once from a manifest. See [Upload and import documents](/dms/work/upload/).
- **Viewing and editing.** One viewer for PDFs and office files, with search matches marked, and **Edit online** where your institution has an office editor. See [View, edit and keep versions](/dms/work/versions/).
- **Search.** Choose and sort columns, group results, export them, and save a search as a virtual folder in the sidebar. See [Search](/dms/work/search/).
- **Romanian and English.** Everyone picks their own app language with the **EN** / **RO** button.

## October 27, 2026: Surogate DMS

The first release of [Surogate DMS](/dms/): a library of folders, documents that keep every version and move through [five states](/dms/work/lifecycle/), [comments and notifications](/dms/work/comments/), [favorites and collections](/dms/work/favorites-and-collections/), and administration of [document types](/dms/admin/document-types/), the [org chart](/dms/admin/org-chart/), [roles and permissions](/dms/admin/roles/), [people](/dms/admin/people/) and the [audit log](/dms/admin/audit-log/). Start with the [quickstart](/dms/quickstart/) or the [administrator quickstart](/dms/quickstart-admin/).
