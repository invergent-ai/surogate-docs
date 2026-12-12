---
title: Archive reports
sidebar:
  label: Archive reports
---

Three kinds of report help the archive: the inventory of a year, the documents that automatic archiving could not move, and the prints of documents. This page shows what each one lists and what to do with it.

## Where to find them

The **Reports** page lists the models that come with the DMS and the reports your colleagues saved. Press **New report**, choose the kind, and the editor opens. The editor, the schedule and the files you take away (CSV, XLSX, PDF and JSON) work as for every report ([Reports and statistics](/dms/archive/statistics/)); the kinds below differ only in what they list and who may read them.

| Kind | What it lists | Who may read it |
|---|---|---|
| **Annual inventory** | The dosare of a year with the documents in them | People who consult the archive |
| **Automatic archiving exceptions** | The documents that are due to be archived by the rule of their type and are still waiting | People who consult the archive |
| **Prints** | The prints of documents | People who consult the audit log |

## The annual inventory

The inventory lists the dosare of one year, each with the documents filed in it, in the columns of the inventory handed over with the dosare: the number of the dosar, its compartment, indicativ, content, years and retention term, then the number, title, date, state and registration of each document.

In the editor, choose the year in **Year** (**Choose the year**), or take **Last year** or **This year**, and, if you like, a unit with its subunits. A dosar belongs to the year when its years include it. After the dosare, the documents made in that year that sit in a folder with no dosar come last, with the columns of the dosar empty. A report for a year that has not ended lists what is filed today.

The model **Last year's inventory** is ready to run. To receive the inventory regularly, use it as a model, give it a name, schedule it every month on day 1 and add the colleagues who should be told. The one that arrives in January is the first that is final. A report with a fixed year cannot be scheduled, because it would give the same result each time; **Last year** moves with the calendar.

## Automatic archiving exceptions

A type can archive its documents by itself a number of days after they are approved, published or their dosar is closed ([The life of a document](/dms/work/lifecycle/#archived-by-the-system)). This report lists the documents that were due and that the daily run could not archive, each with its reason. It has no period: it shows what waits now, and a document leaves it once it is archived.

| Reason | What it means | What to do |
|---|---|---|
| Reception has not finished | The check of the file when it was received is still running. | Nothing: the next run archives the document once the check has passed. |
| Reception failed | The check failed and nobody accepted the version. | Open the document and settle the check, as you would before pressing **Archive** by hand (the **Reception** tile of the [archive overview](/dms/archive/overview/) lists the documents that failed). |
| The document was not checked at reception | The current version has no check at all. | Ask the archive administrator to have the version checked. |
| The document is checked out | Someone has the document checked out. | Ask them to check it in. |
| The document is not in a state it can be archived from | For example, a draft in a dosar that was closed. | Approve the document, or move it out of the dosar. |
| The person who set the rule is no longer active | The rule archives in the name of the person who last saved it, and that person is deactivated. | An administrator opens the type, presses **Make the archives in my name** and saves ([Document types](/dms/admin/document-types/)). |
| Archiving failed | The step was refused for another reason, for example the person who set the rule may not read or archive the document. | Check the access of that person, or take the rule over. |

The list shows the document's title, its type, its folder, the reason, the day it was first left and the day of the last attempt, the longest-waiting first. To receive it each morning, save it as a report with a schedule.

## Prints

**Prints** counts what people printed with **Print** in the viewer, by person, unit, type, document, day or month, or lists the prints one by one with the form that was printed. A print that was refused, such as one for a document held until approval, is not counted; a print dialog you cancel still counts, because the print is recorded when the copy is asked for. Choose a period, as for an activity report. Only people who read the audit log can run it, and they see the titles of the documents ([The audit log](/dms/admin/audit-log/)).
