---
title: The audit log
sidebar:
  label: Audit log
---

The audit log shows who did what, and when. This page is for auditors and administrators: what the log records, how to filter and export it, and how to prepare an investigation bundle.

## What it records

The log records what people do to documents (open, download, change, move, sign, delete), their searches, administration work and the DMS's own work, such as building a package. Each line has a date, the person and their roles, the action, the target and the result: **Succeeded**, **Refused** or **Failed**. When the DMS acts on its own, the system appears as the person. The text you type into a search is kept for 12 months and is dropped once that month is archived.

## Entries

**Administration** › **Audit log** opens on the **Entries** tab. You can filter by **Person**, by the start of the **Action**, by **Result**, by **From** and **Until** dates, by **Role**, by **Unit (with its sub-units)**, by **Kind of target** and **Target id**, by actions **Through a service account**, or by **Text in the details**. A text search covers at most 31 days. **Filter** applies your choices and **Reset the filters** clears them.

![The audit log filtered by one person](../../../../assets/screenshots/dms-audit-entries.png)

Open **Details** on any line to see the values that changed. **Export CSV**, **Export JSON** and **PDF (report)** save whatever the filters show.

## Other tabs

- **Log integrity** shows whether the log's checks found a mismatch.
- **Log archive** lists the months of the log that have been archived.
- **Bundles** lists the investigation bundles prepared so far.

## Investigation bundle

When an inspector asks for evidence, **Investigation bundle** prepares a zip they can check without the application. It holds the entries that match your filters (at most 10,000), proof that the log was not altered and a proces-verbal. Write the **Reason**, such as the number of the inspection or request, in 10 to 1,000 characters, and press **Prepare the bundle**.

![The Investigation bundle dialog with its criteria and a reason](../../../../assets/screenshots/dms-audit-bundle.png)

## A document's own log

The last tab of a document, **Audit log**, shows the entries about that document. Only people who may consult the log see it.
