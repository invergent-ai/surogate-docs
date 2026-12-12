---
title: Reports and statistics
sidebar:
  label: Reports and statistics
---

For auditors and archivists: count what people did in the DMS and what the archive holds, save the report, have it run by itself every day, week or month, and take the result away as a file.

A report counts what the DMS knows and shows the count as a table: what people did (the **Activity** report), what the archive holds, the alerts that were raised, who printed which documents. **Reports** in the sidebar is where you run, change and schedule them. The kinds that list paper and prints are explained on [Archive reports](/dms/archive/reports/).

## Who sees what

**Reports** is in the sidebar for people who hold **Consults the audit log**, **Consults the archive** or one of the two alert permissions, for the whole institution. A report needs no permission of its own: it is read with the permission of what it reads.

| You hold | You may read reports of the kind |
| --- | --- |
| **Consults the audit log** | **Activity**: what people did, counted from the audit log; **Prints** |
| **Consults the archive** | **Archive holdings**: the documents as they are now, counted by unit, type, state, term and more; **Annual inventory**; **Automatic archiving exceptions** |
| **Sees the unusual-activity alerts and their rules**, or **Receives the unusual-activity alerts, takes and closes them, and sets the rules** | **Alerts register**: the alerts that were raised, counted by rule, person and conclusion |

You see the models, the saved reports and the runs of the kinds you may read, and no others. A report shows counts and names of units, people and types. It never shows the title of a document, and a list of events never shows what a person searched for.

## The page

**Reports** has two tabs and the button **New report**:

- **Reports**: under **Models**, the reports that come with the DMS, each with **Run** and **Use as a model**; under **Saved reports**, the ones you and your colleagues saved, with their kind, period, schedule and last run.
- **Runs**: every run, newest first, with its name, kind, who asked (a person or "scheduled"), the period, the state and the number of rows. **Mine only** keeps the runs you asked for.

You may have three runs waiting or being calculated at once; a fourth waits until one ends.

## Run a model

Find a model under **Models** and choose **Run**. The page of the run opens and says "The report is being calculated.", then shows the table. The models over activity are: by person and action group for the last month, downloads and exports by person for the last 7 days, refusals by person and action for the last 7 days, changes and deletions by unit for the last month, and changes of rights and configuration for the last month. The models over the holdings count by unit, by nomenclator entry and year, by type and state, the terms that end in the next five years, and the state of conservation by unit.

## The Activity report

The Activity report counts the entries of the audit log ([The audit log](/dms/admin/audit-log/)). It groups by up to three of these, in the order you choose, and the table has a row for each combination:

| Grouping | Groups by |
| --- | --- |
| **Person** | The person who did it |
| **Unit** | The unit the entry belongs to: the unit of the document's folder |
| **Role** | The roles the person held. An entry that carried two roles counts once under each, so the rows add up to more than the total |
| **Action**, **Action group** | The action, or its group: access, download, export, search, change, deletion, integrity check, archive, signing, administration |
| **Result** | Succeeded, refused or failed |
| **Day**, **Week**, **Month** | The day, week or month of the entry, in the institution's time |

For each group it counts **Events**, **Documents** (different documents the events are about) and **People** (different people who did them). The **Total** row counts each event, document and person once, whatever the grouping shows. With **No grouping: the list of events**, the report lists the events one by one.

Filters narrow what is counted: **People** (up to 50), **Unit** (with its subunits), **Role**, **Action groups**, **Actions**, **Result** and **Through a service account**. The report reads only the entries that are still online; when the period starts before the oldest one, the run says where the log begins and that the earlier period is not included.

## Make a model your own

**Use as a model** next to a model opens the editor filled from it. Change what you want, give it a name and choose **Save**; the model itself is not changed. **New report** opens a menu of the kinds you may read. The editor has one card for each part: **Report** (the name, 1 to 200 characters, and the kind), **Period**, **Filters**, **Grouping**, **Measures** and **Schedule**. Nothing is saved until you choose **Save**. **Run now** runs the report as saved, and **Delete** deletes it (its runs stay). Saved reports are shared: everyone who may read the kind sees, runs, changes and deletes them.

The **Period** is one of **Yesterday**, **Last 7 days**, **Last week**, **Last 30 days**, **This month**, **Last month**, **Last quarter**, **This year**, **Last year**, **Last 12 months**, or **Choose the dates** for two days of your own (**From** and **To**).

## Schedule a report

Tick **Run automatically** and choose **How often**: every day, every week (and the weekday) or every month (and the day of the month, 1 to 28), and the hour. A scheduled report needs a period that moves, such as **Last month**; two fixed days would give the same result each time.

When you tick it, the card **Recipients** appears. Add the colleagues who should be told when the run ends, and take one off with the cross next to the name. Only people who hold the permission of the kind can be chosen. When a scheduled run ends, each recipient gets a notification, "The report “{name}” is ready." or "The report “{name}” could not be calculated.", and opening it shows the run. Nobody is told by e-mail, and a run you start yourself notifies nobody. If the DMS was stopped when a report was due, it makes one run when it starts again, not one for every missed time.

## A run's page and the files

The page of a run shows the name, the kind and the state, the period and the filters in words, when and for whom it was calculated, any notes, and the table with its **Total** row, 100 rows to a page. With one grouping, a bar under the first measure shows each row's share. A report that failed shows the reason and **Run again**; the usual reason is that the calculation took more than two minutes, and a shorter period or one more filter fixes it. More than 20,000 matching rows keep only the first 20,000, and the run says so.

**Download** offers four files:

| File | Good for |
| --- | --- |
| **CSV** | A spreadsheet or another program. It opens in Excel with the accents right. |
| **XLSX** | Excel, with numbers as numbers and a second sheet that says how the report was made. |
| **PDF** | Printing and attaching to a file; at most 2,000 rows, with a note that the rest are in the other files. |
| **JSON** | Programs. |

Each download is written in the audit log, as every export is.

## The PDF of the audit log

On the audit log page, **PDF (report)** makes an Activity report in list mode from the filters on the screen and opens its page, where you take the PDF ([The audit log](/dms/admin/audit-log/)).
