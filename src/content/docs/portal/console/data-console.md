---
title: Data console
description: Read-only SQL over the portal's data models, with exports and saved queries, for administrators.
---

The **Data console** lets you, as an administrator, ask questions of the portal's [data models](/portal/sites/data-models/) in SQL. How many requests came in each month? Which records have no owner? What does a link table hold? It only ever reads, so you can't change anything by accident. To open it, go to **Data** and press **Query**.

## What you see

On the left you see the tables a query can read, with their columns. Next to them is a box for your SQL. Press **Run** and the answer appears as a table below:

![The Data console: the tables cereri and cetateni with their columns on the left, a query that counts the requests and adds up their fees by status, and its answer as a table of three rows under Run, Download CSV, Download XLSX and Download JSON.](../../../../assets/screenshots/portal-data-console-query.png)

## Turn it on

The data console starts switched off. On its page, press **Turn it on** (or **Settings**, once it's on) to open its settings:

- **Administrators may query the data models:** on or off. The console warns you before you turn it on, because administrators can then read every record of every model, whatever its permissions say.
- **Rows a query shows at most:** 1 to 10,000. Leave it empty for 1,000.
- **Seconds a query may take:** 1 to 30. Leave it empty for 5.

If you turn it off, the console remembers your limits for next time. These settings belong to this portal alone: a version you send to another portal doesn't carry them. Where the portal doesn't keep its own files, whoever installs the portal turns the console on. Developers, see [Developer: Data console](/portal/developer/data-console/).

![The data console's settings: Administrators may query the data models ticked, and the rows and seconds left empty, showing their defaults, 1000 and 5.](../../../../assets/screenshots/portal-data-console-settings.png)

If the page says the console can't run here, ask the install's operators to allow the portal to set it up.

## What a query may read

A query is a single `SELECT`. It can read:

- each model's table, by the model's id, with its fields as columns and `id`, `owner_id`, `created_at`, `created_by`, `updated_at` and `updated_by`;
- each many-links field's table, `<model>__<field>`, with `from_id` and `to_id`;
- where a model [keeps its history](/portal/sites/data-models/#history-and-archiving), the table `portal__versions` and two views. The table holds every version of every such model: a `seq` that only grows, the model, the record, the version number, the time, what was done, who did it, the values as JSON, and whether the version is sealed. The view `portal__reference` holds, for each record, its last sealed version in the model's state of a closed period.

The view `portal__settled` holds only the versions that no open transaction can still add to. A reporting tool reads it with `where (tx, seq) > (<the last it took>) order by tx, seq`. That way it gets everything new, nothing twice, and never misses a version that was written before another but lands after it. Don't use `seq` alone as your bookmark: a version gets its `seq` when it is written, but only lands when its transaction ends.

Archived records stay in their model's table, with `archived_at` filled in.

The page lists all of these tables and their columns next to the query box. You can use joins, subqueries, `WITH` (not recursive), `GROUP BY`, window functions, `CASE` and casts to the usual types, plus the common functions for counting, adding up, text, numbers and dates. If a query asks for anything else, or names a table with another prefix, the console refuses it before it runs and tells you why.

```sql
select date_trunc('month', created_at) as month, count(*)
from requests
group by 1
order by 1
```

A query shows at most the number of rows you allowed, and tells you when there were more. A query that runs longer than the time allowed is stopped. The portal runs one query at a time.

## Download and keep

**Download CSV**, **Download XLSX** and **Download JSON** run the query again and save the answer as a file. In the CSV, any text cell that a spreadsheet would read as a formula starts with `'`, so it stays plain text.

To keep a query, give it a **Name** and press **Save**. You'll find it again under **Saved queries**. Your saved queries are private unless you share them with the other administrators, and only you can change or delete them.

## Who may use it

Only the portal's administrators can use the data console, and never while seeing the portal as someone else. An app's token needs `tenant:read` and `data` access. Every query that runs goes into the [audit log](/portal/console/audit/) with the tables it read and how many rows it showed. The query text itself is never logged.
