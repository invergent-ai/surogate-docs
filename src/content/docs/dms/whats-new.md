---
title: What's new
description: New features in Surogate DMS, newest first.
sidebar:
  label: What's new
---

Everything new in Surogate DMS, newest first. Each change links to the page that explains it.

<!-- releases -->

## December 12, 2026: taking over an earlier registry system

### Migration
- **A migration and its parts.** A person who holds **Takes over an earlier registry system** starts a migration on **Registry** › **Migration** and takes the earlier system over in parts, each a file made from a template: registrations first, then their documents. Every row is checked before anything is taken over. See [Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system).
- **Registrations with their old numbers and dates.** Each is marked **Migrated**, and the list filters them with the source **Migrated**. They start no Keel process and tell nobody.
- **Numbering that continues.** The years of the earlier system are closed in the register's history, and the next registration made in the DMS takes the number after the last one taken over.
- **Correspondents.** A person or company of the file is matched by the earlier system's code, its CNP or its CUI, or its name, and made only when the directory has none. A row already there is never changed.
- **Documents with their registrations.** The scanned files are filed in the register's folder and linked to their registrations.
- **Dosare and Keel cases.** The documents of a dosar taken over are linked to the case Keel made for it, from the file or later from the migration's page.

## December 12, 2026: registering on paper when the DMS is down

### Emergency register
- **Emergency numbers.** Before an outage an administrator reserves a block of numbers for a register on **Registry** › **Emergency register**. No other registration can take them, and the next one follows the block. See [Emergency numbers](/dms/admin/registers/#emergency-numbers).
- **The continuity kit.** Download a spreadsheet for a register and a document type, with lists and checks, and fill in one row for each paper registration. See [Emergency register](/dms/work/emergency-register/).
- **The takeover and its check.** After the repair, a person who holds **Takes over the emergency register** starts the takeover: the register takes no registration of its own until it is finished. The filled kit is checked row by row before anything is entered, then entered in the order of the dates on the paper.
- **Offline registrations in the list.** Each shows **Offline** beside its number, with the number, date and hour of the paper, and the list filters them with the source **Offline**.
- **Keel processes for registrations.** A start rule on a register starts a process for each registration, with the date of the paper for the ones entered afterwards. See [The Start rules tab](/dms/admin/keel-integration/#the-start-rules-tab).

## December 12, 2026: paper handovers, dosar locations and loans

### Physical handovers
- **Hand over from the registry list.** Tick registrations and choose **Hand over ({count})**, or hand a document or a dosar over from its own page. The handover is numbered and has a slip to print with the paper. See [Physical handovers](/dms/work/physical-handovers/).
- **The receiver confirms.** The person, the head of the unit, the archive's managers or, for someone outside, the person who handed the paper over confirms the receipt. Registrations show **Handed to** and **Received by** under their number.

### The physical archive
- **A place and a history for each dosar.** The card **Physical dosar** shows the depot, shelf and box and the **Movements** of the dosar. See [Physical archive](/dms/archive/physical-archive/).
- **Loans.** Lend a dosar with a return date, and see the loans that are **Overdue**; the person who lent it and the person who holds it are told once.
- **The inventory register.** Choose a register on **Physical archive** and each handover the archive confirms is entered in it. See [The archive's inventory register](/dms/admin/registers/#the-archives-inventory-register).

## December 12, 2026: notifications by e-mail, reminders and My desk per complet

### Notifications by e-mail
- **In your mailbox.** Notifications can also reach your mailbox, in your language, with a link. You choose the kinds under **By e-mail**; an administrator with **Manages notifications** switches kinds off, adds recipients and edits the texts. See [Notification settings](/dms/admin/notifications/) and [Comments and notifications](/dms/work/comments/#notifications-in-your-mailbox).
- **Signature reminders.** A signature request may carry a **Due date (optional)**; the people who have not answered are reminded until they sign or refuse. See [Signing documents](/dms/work/signing/#ask-colleagues-to-sign).
- **Registrations tell their people.** A registration tells the head of the unit it is for and the person its register names. See [The registry](/dms/work/registry/#register-a-document) and [Registers](/dms/admin/registers/#tell-a-person-of-each-registration).

### The audit log
- **By case and by dosar.** Filter the entries by **Keel case** or by **Dosar**. The card **Sent to the SIEM** shows the feed to your security monitoring system. See [The audit log](/dms/admin/audit-log/#entries).

### My desk
- **A window and a complet.** Choose **24 hours**, **7 days** or **14 days**, and a unit or a folder; the address keeps the choice. See [My desk](/dms/work/my-desk/#the-window-and-the-complet).

## December 11, 2026: printing, automatic archiving and the numbered export

### Controlled printing
- **Print.** **Print** in the viewer opens the browser's print dialog on the document's PDF, and every print is recorded. See [The document page](/dms/work/document-page/#the-viewer).
- **Held until approval.** A type can hold **Print** and **Download** until its documents are approved; the people who prepared a document, and a person asked to sign it, still can. See [Document types](/dms/admin/document-types/).
- **The Prints report.** People who read the audit log count the prints by person, unit, type, document or date. See [Archive reports](/dms/archive/reports/#prints).

### The archive
- **Automatic archiving.** A type can archive its documents by themselves a number of days after approval, publication or the closing of the dosar, and the report **Automatic archiving exceptions** lists what waited and why. See [The life of a document](/dms/work/lifecycle/#archived-by-the-system) and [Archive reports](/dms/archive/reports/).
- **The annual inventory.** The report **Annual inventory** lists the dosare of a year with their documents, and can be scheduled every month for the year that ended. See [Archive reports](/dms/archive/reports/#the-annual-inventory).
- **The numbered export.** **Export the dosar** can number every page "Fila n", cut the dosar into volumes and add the opis and a document of transmittal. See [Handover to the National Archives](/dms/archive/handover/#numbering-the-pages-of-a-dosar).

### Document types
- **The attribute library.** A field defined once for the whole institution, which any number of types include; a change reaches every type at once. See [The attribute library](/dms/admin/attribute-library/).

## December 11, 2026: signing from your computer with your token

### Signing with your token, without a download
- **The signing app.** A small program on your computer signs with the certificate on your token. Press **Sign with the signing app**, compare the document's fingerprint in the app's window with the one on the page, type the PIN there, and the DMS checks the signature against the EU trusted lists. See [Sign with the signing app](/dms/work/signing-app/).
- **The signing folder.** Sign in with your token, see what waits for your signature, and sign one document or many with one PIN, each with its own resolution. See [The signing folder](/dms/work/signing-folder/).
- **Connected computers.** Connect each computer once under **My certificates** › **Signing apps**, and press **Disconnect** to end it. Administrators see every connection under **Administration** › **Signatures**. See [The signing app](/dms/admin/signing-app/).
- **Checking a signed file.** A connected system can have the DMS check a signed file that came from somewhere else, and gets the result for each signature. Nothing is filed and nothing is kept.

## December 11, 2026: personal data found and anonymized

### Personal data found by the DMS
- **Automatic detection.** After a file's text is read, the DMS looks for a CNP with a valid control digit, an identity card, an IBAN, an e-mail address, a phone number and an address, and can ask the language model for names. It marks a document only when an administrator has switched automatic marking on. See [Detected automatically](/dms/work/personal-data/#detected-automatically).
- **Review and learning.** Confirm or reject what the scan found on a document. A rejection holds on that document, and repeated rejections make a pattern ask for more matches on that type of document. See [Detected automatically](/dms/work/personal-data/#detected-automatically).
- **The Detection tab.** Administrators set the threshold, the patterns and their weights, the allowed values and what a name is replaced with, and can scan every document. See [The Detection tab](/dms/work/personal-data/#the-detection-tab).
- **A filter.** **Detected automatically** in the search finds what the detection marked, and `date_personale:neconfirmat` what nobody has confirmed. See [Filters](/dms/work/search/#filters).

### Anonymization
- **Anonymize.** Make a second version of a document in which names, identifiers and addresses are replaced, review it beside the original and confirm it. The original stays as it is. See [Anonymizing documents](/dms/work/anonymization/).
- **Anonymize before publishing.** A document type can require a confirmed anonymization before a document is published. See [Document types](/dms/admin/document-types/#make-or-change-a-type).
- **Keel and the publish check.** A flow's verification is a person's task on the review page, and publishing is refused until it is done. See [Publishing an anonymized decision](/dms/admin/keel-integration/#publishing-an-anonymized-decision).

## December 10, 2026: documents from templates, finer access, groups and a smarter registry

### Documents from templates
- **Generate from a template.** Fill a template's fields on a document, a registration or a folder, and the DMS files the Word, Excel or PDF document as a draft. See [Generating documents from templates](/dms/work/templates/).
- **The shipped case templates.** Administrators install 19 ready-made letters, decisions and postal templates with one action, and adjust them. See [Document templates](/dms/admin/templates/#the-shipped-set).
- **Parties and postal documents.** An outgoing registration or a reply may have several parties in roles. Make a letter for each, print address labels and the day's postal docket. See [Parties and postal documents](/dms/work/registry/#parties-and-postal-documents).
- **The template factory.** Visual identity, formulas, pictures, signature places, derived templates and combining several Word templates into one document. See [Document templates](/dms/admin/templates/).
- **Keel's generation step.** A Keel step lists the templates and generates a document with the case's fields. See [Documents from templates](/dms/admin/keel-integration/#documents-from-templates-two-more-calls).

### Registers and the registry
- **Configurable registers.** Each register has its own columns, receipt rows and map from a document's metadata, can be saved as a file and imported elsewhere, and can take documents from other registers. See [Registers](/dms/admin/registers/#columns).
- **Rights by kind of registration.** A grant of a registry role may cover only some kinds. See [Kinds of registration](/dms/admin/roles/#kinds-of-registration).
- **Register from a document.** Start a registration from a document's page, or tick **Register after upload**. See [Register from a document](/dms/work/registry/#register-from-a-document).
- **New sources, receipts and numbering.** Fax, military post and picked up in person; a receipt whose QR code carries the number, the sender and a link; numbers that start again every month; one document in several registers with a number from each. See [Registers](/dms/admin/registers/#the-automatic-reset).
- **My register.** One list of what you registered, made, were asked to sign and hold in a workflow. See [My register](/dms/work/my-register/).

### Capture
- **Registering from capture.** A flow's **Registration** step, or a mailbox's **Register automatically**, registers what it files and can send the sender the receipt. See [The Registration step](/dms/admin/capture-flows/#the-registration-step).
- **Connections.** Look a value up in a database or a web address and fill other fields, and call a service from a flow step. See [Capture connections](/dms/admin/capture-connections/) and [The Service call step](/dms/admin/capture-flows/#the-service-call-step).
- **Patterns on the page text.** A template field can find its value with a pattern, and a flow rule can read the text of the pages. See [Capture templates](/dms/admin/capture-templates/#fields).
- **The signed scan.** Add the scan of a paper copy signed by hand to an approved document, and the DMS compares it with the approved copy. See [Add the signed scan](/dms/work/versions/#add-the-signed-scan).

### Mail and approval marks
- **Send by e-mail, mail a reply, and approval marks.** Send a document by e-mail from its page, let an approved reply go to the correspondent, and let a Keel step put your scanned signature or your unit's stamp on a document. See [E-mail](/dms/admin/email/) and [Scanned signatures and stamps](/dms/admin/signatures/).

### Search
- **Search suggests as you type.** Titles and labels appear under the box, with **Did you mean:** for a misspelled word and a setting for typos. See [Suggestions as you type](/dms/work/search/#suggestions-as-you-type).
- **Better ordering.** Documents opened recently rank higher among equal matches, and the order of the columns is kept in saved searches. See [The results](/dms/work/search/#the-results).
- **Values already used.** A text field of the metadata lists the values already used. See [Edit the metadata](/dms/work/document-page/#edit-the-metadata).

### Access, groups and people
- **Finer access.** Give a role on one folder or one document, restrict a document to the people given access, let a person see only a document's card, and let access rules read a metadata field to decide who reads. See [Access on a folder or a document](/dms/admin/roles/#access-on-a-folder-or-a-document) and [Access rules](/dms/admin/roles/#access-rules).
- **Fields shown to or changed by some roles.** See [Fields](/dms/admin/document-types/#fields).
- **Groups.** Make a group by hand or follow a group of your identity directory, and grant roles and share collections to it. See [Groups](/dms/admin/roles/#groups).
- **A person's page and active connections.** See the groups, the last sign-in and the positions of a person, switch a person to read only, and see who was active lately. See [A person's page](/dms/admin/people/#a-persons-page).
- **Encrypted files.** Files are encrypted in storage with a key only the DMS holds. Nothing changes for people.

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
