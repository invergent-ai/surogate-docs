---
title: Database actions
description: Run a SQL query on your own database from a job, a form or a flow, and load the rows it answers into a data model.
---

Read from or write to your own SQL database from a job, a form or a flow, and load the rows you get back into a data model.

Two actions in the **Databases** section do this. **Run a SQL query** reads from, or changes, a database through its [connector](/portal/sites/connectors/#sql-databases). **Load records from a list** writes each row of a list, such as the rows a query returned, into a [data model](/portal/sites/data-models/). Both are available in every action list: a form's [steps](/portal/console/forms/#steps), and a job's, an endpoint's or a flow's actions.

## What people see

An administrator adds **Run a SQL query** from **Add an action…**, under **Databases**, and sets it up in its row:

![A job's Actions tab with Run a SQL query on the connector siui open: the Database, Most rows and Most seconds, the parameter judet with the value 'Cluj', the query select cod, denumire, paturi from unitati where judet = :judet, its Mode, and the name unitati the answer is kept as.](../../../../assets/screenshots/portal-data-action-runsql.png)

People never see the action itself, only what it does: a [listing](/portal/sites/listings/) showing the rows a job loaded, a form that was answered from the database, or a record that appeared.

## Run a SQL query

- **Database:** the connector to run on. The list offers the portal's SQL database connectors, plus the portal's own data (see below).
- **Query:** a single statement. Write each value as `:name` and give it under **Parameters**. Values are bound separately from the text, so nothing a visitor types can change what the statement does.
- **Parameters:** a name and an expression for each `:name`, such as `form.county` or `user.email`. Each value is a single text, number, or yes or no.
- **Mode:** **read** (the default) runs a SELECT. **write** runs an INSERT, UPDATE, DELETE, MERGE or CALL. Anything else, such as schema changes, grants, transactions, and the database's own procedures, is never run. One statement only.
- **Most rows** and **Most seconds:** how many rows a read keeps, and how long it may take. If you leave them empty, the connector's own limits apply.
- **Keep the answer as:** a name. Later actions read the answer as `vars.<name>`, with its `rows`, `columns`, `rowCount`, `truncated` (whether there were more rows) and, for a change, `affected`.

The portal checks the query when its files are saved: there is exactly one statement of the chosen mode, every `:name` has a value, and the connector exists and allows what the query does.

### Changing data

A change is allowed only when:

- the connector has **Allow changes** turned on;
- the run doesn't belong to a visitor, and nobody is viewing the portal as someone else;
- it isn't in a GET endpoint, or in an endpoint anyone may call.

Each change is written to the [audit log](/portal/console/audit/) as **sql.change**, with who made it, which connector, which job or form, and how many rows changed. The values and the rows themselves are never written there.

### The portal's own data

**The portal's data** lets you read the tables of your [data models](/portal/sites/data-models/) with SQL. It is only for [jobs](/portal/sites/jobs/) that run as an administrator, and only when the [data console](/portal/console/data-console/) is on. It can read but never change anything. A job that needs to change records uses the record actions, or **Load records from a list**.

### When it fails

The action fails with a one-sentence reason: the server couldn't be reached, the database refused the account, the query ran over its time limit, and so on. In a job that runs as an administrator, the database's own error code follows in the run's log. Nobody else ever sees the database's own words. The action's error handler reads `error`, as with any other failure.

## Load records from a list

**Load records from a list** takes a list, usually the rows a query returned, and writes each row into a model as a record. It is meant for jobs, and runs as a person.

- **Model:** where the records go. You can't write to a model that is read from a [data source](/portal/sites/data-models/#a-model-read-from-a-data-source).
- **The list:** an expression, such as `vars.units.rows`.
- **Field to expression over item (the row):** for each field of the model, the expression that gives its value from `item`, the row.
- **Match on this field:** the field used to find the record a row belongs to. A row that matches one record updates it. A row that matches none adds a record. A row that matches several is refused. If you leave this empty, every row adds a record.
- **All or nothing:** on by default, so if any row is refused, nothing is written. Turned off, the rows that pass are written and the others are listed.
- **Keep the answer as:** the name the counts are kept under: `created`, `updated`, `failed` and `errors`. Each error says which row, which field and why. At most 100 errors are listed.

A load takes at most 10,000 rows. Each row goes through the same checks as any other write: the field's type, its limits, the links it points to, and the model's permissions for the person the job runs as.

## A job that loads each night

A typical job runs at night, reads a register with **Run a SQL query**, and loads the answer with **Load records from a list**, matching on the register's code. A listing on a page then shows the records, ready to search, sort and filter, with the model's permissions deciding who sees what. See [Jobs](/portal/sites/jobs/).

Developers can also write these actions in the site's configuration: see [Developer: Data sources](/portal/developer/data-sources/#database-actions).
