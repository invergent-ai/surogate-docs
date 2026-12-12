---
title: The audit log
sidebar:
  label: Audit log
---

The audit log shows who did what, and when. This page is for auditors and administrators: what the log records, how to filter and export it, and how to prepare an investigation bundle.

## What it records

The log records what people do to documents (open, download, change, move, sign, delete), their searches, administration work and the DMS's own work, such as building a package. Each line has a date, the person and their roles, the action, the target and the result: **Succeeded**, **Refused** or **Failed**. When the DMS acts on its own, the system appears as the person. Among the entries are **Printing a document** (every press of **Print**), **Automatic archiving run** (the daily run of the types that archive by themselves) and **Creating an attribute**, with its changes and deletion ([The attribute library](/dms/admin/attribute-library/)). The report **Prints** counts the prints by person, unit, type, document or date ([Archive reports](/dms/archive/reports/#prints)). The text you type into a search is kept for 12 months and is dropped once that month is archived.

## Entries

**Administration** › **Audit log** opens on the **Entries** tab. You can filter by **Person**, by the start of the **Action**, by **Result**, by **From** and **Until** dates, by **Role**, by **Unit (with its sub-units)**, by **Kind of target** and **Target id**, by actions **Through a service account**, by **Keel case** or by **Dosar**, or by **Text in the details**. **Keel case** takes the number of a case or process, such as C-000123, and shows every entry about the documents it holds or held; **Dosar** takes a folder from the tree and shows every entry about its documents and about the folders in it. The address keeps both. They apply to the entries you see, not to **PDF (report)** or the investigation bundle: with one of them chosen, those two are off. A text search covers at most 31 days. **Filter** applies your choices and **Reset the filters** clears them.

![The audit log filtered by one person](../../../../assets/screenshots/dms-audit-entries.png)

Above the filters, the card **Sent to the SIEM** shows whether your institution's security monitoring system receives the log: **Not configured.**, **Up to date.**, how many entries wait to be sent, when the last one went, or since when the system has refused them. Every entry is also sent to that system when your IT team connects one, in the order it was written, and the entries made while it was unreachable follow when it is back.

Open **Details** on any line to see the values that changed. **Export CSV**, **Export JSON** and **PDF (report)** save whatever the filters show.

The paper records are logged under these actions:

| Action as the page shows it | What it records |
| --- | --- |
| **Physical handover recorded** | A handover was made: its number, the receiver and how many items. |
| **Receipt confirmed** | The receiver confirmed it, or the person who handed it over confirmed it for someone outside. |
| **Physical handover cancelled** | The person who handed it over cancelled it, with the reason. |
| **Dosare returned to the archive** | A loan was returned. |
| **Handover slip printed** | Someone printed the slip of a handover. |
| **Dosar location changed** | A dosar's depot, shelf or box was set or cleared. |
| **Archive inventory register changed** | The register the archive enters its handovers in was chosen or cleared. |

The emergency register is logged under these actions:

| Action as the page shows it | What it records |
| --- | --- |
| **Emergency numbers reserved** | A block was reserved: the register, how many numbers, and the first and last number. |
| **Emergency numbers takeover started** | A person started the takeover of a block. |
| **Emergency numbers given up** | Numbers of a block were given up, with the reason. |
| **Emergency numbers takeover closed** | The takeover was finished, or an unused reservation was released: how many numbers were used and given up, and whether it was a release. |
| **Registration from paper entered** | A row of a continuity kit became a registration: its numbers, the date and hour on the paper, who registered it on paper, the block and the import. |
| **Continuity kit downloaded** | Someone downloaded a kit: the document type and the block. |

The migration from an earlier registry system is logged under these actions:

| Action as the page shows it | What it records |
| --- | --- |
| **Migration started** | A migration was started: the name of the earlier system. |
| **Migration finished** | A migration was finished. |
| **Registration taken over from an earlier system** | A row of a registrations part became a registration: its numbers, the date and hour of the earlier system, who took it over, the migration and the part. |
| **Migration dosar linked to a Keel case** | The case of a dosar taken over was set, and its documents were linked to it. |

## Templates and postal documents

Work with [document templates](/dms/admin/templates/) and with the parties of a registration is recorded under these actions:

| Action as the page shows it | What it records |
| --- | --- |
| **Template definition changed** | A draft was saved: the template and how many fields it has. |
| **Template published** | The version made and how many fields it has. |
| **Document generated from a template** | The template, its version, the formats, the documents made, how many fields were filled, and how many documents were linked to a Keel case. For a postal document it also names the registration and how many parties; for a combination, the templates joined. |
| **Template derived** | The template it came from and the new template. |
| **Visual identity changed** | The document chosen as the identity, or none when it was cleared. |
| **Shipped templates installed** | How many templates were installed and how many were skipped because they were there already. The target is the folder. |
| **Party role changed** | A role of the parties was added, renamed or taken out of the offer. |
| **Party added to a registration**, **Registration party changed**, **Party removed from a registration** | The registration and the party. |
| **Address labels printed** | The registration and how many labels. |
| **Postal docket printed** | The day, the filters and how many rows. The target is the register. |

Capture connections have three: **Capture connection created**, **Capture connection changed** and **Capture connection tried** (the outcome and the number of rows, never the value or a row, and never the secret). A hand-signed scan has two: **Hand-signed scan added** and **Scan compared with the approved copy**. Registers have two more entries: **Register configuration exported** and **Register imported from a configuration**. They hold ids and counts only. The entry of a grant of a role names its kinds of registration, when it has any.

The target of these entries is **Template** (the template document), **Party role**, a registration, a folder or a register. Each document a generation makes has its own entry for its creation, and a document linked to a Keel case has one for the link.

Notification settings have three: **Notification settings changed** (the kind and each setting that changed, before and after), **Notification text changed** (the kind and the language, never the text) and **Notification preferences changed** (a person's choices of the kinds that also reach their mailbox).

## Other tabs

- **Log integrity** shows whether the log's checks found a mismatch.
- **Log archive** lists the months of the log that have been archived.
- **Bundles** lists the investigation bundles prepared so far.

## Investigation bundle

When an inspector asks for evidence, **Investigation bundle** prepares a zip they can check without the application. It holds the entries that match your filters (at most 10,000), proof that the log was not altered and a proces-verbal. Write the **Reason**, such as the number of the inspection or request, in 10 to 1,000 characters, and press **Prepare the bundle**.

![The Investigation bundle dialog with its criteria and a reason](../../../../assets/screenshots/dms-audit-bundle.png)

## A document's own log

The last tab of a document, **Audit log**, shows the entries about that document. Only people who may consult the log see it.
