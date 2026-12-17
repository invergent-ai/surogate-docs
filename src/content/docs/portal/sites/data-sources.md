---
title: Data sources
description: "Named queries and calls that lists, field options and models read: a SQL database, the portal's own data, a JSON web service or a form's submissions."
---

A data source gives a name to rows that come from somewhere else, so listings, form fields and data models can use them.

The rows can come from a SQL query on your own database, a question put to the portal's own data, a call to a web service that returns a list, or what people sent through a form. Once a source has a name, a [listing](/portal/sites/listings/) can show it, a [form field](/portal/sites/forms/#options-from-a-model-a-data-source-or-a-web-service) can take its options from it, and a [data model](/portal/sites/data-models/#a-model-read-from-a-data-source) can be read from it.

Everything that reads rows from outside goes through data sources. That gives you one place to say what is read, with which parameters, and who may use it.

## What people see

**Administrators** make and change data sources under **Data sources** in the console, in the **Data & automation** group:

![The Data sources page with New data source: Authorised operators, Reports by county, Health units and Units by county, each with its kind (SQL query, or Query over the portal's data), what it reads and Edit.](../../../../assets/screenshots/portal-data-sources-list.png)

Each source shows its name, its id, its kind and what it reads: the connector and the start of its query. **New data source** makes one, and **Edit** changes one. A portal has at most 100 data sources.

**Visitors and people signed in** never see a data source itself. They see whatever shows its rows: a listing on a page, or a list of options in a form. And they only see it if the source's **Who may use this source** includes them.

## The kinds of source

- **SQL query:** a single SELECT on a [SQL database connector](/portal/sites/connectors/#sql-databases), which can reach PostgreSQL, Microsoft SQL Server, MySQL or MariaDB, and Oracle. The result is read only.
- **Query over the portal's data:** a single SELECT over the tables of the portal's own [data models](/portal/sites/data-models/). Each person reads only the records the model's permissions let them see.
- **JSON web service:** a GET call to a [web connector](/portal/sites/connectors/#call-a-service) that returns a JSON list. The source says where the list sits in the answer, and where each column sits in an item.
- **Form submissions:** what was sent through a form. The form's reviewers read all of it. With **Each person sees what they sent themselves**, everyone else reads only their own.

A source keeps the kind it was made with. For a different kind, make a new source.

## Make or change a data source

**New data source** asks for:

- **Id:** lower-case letters, digits and hyphens, starting with a letter. You can't change it once the source is saved.
- **Name** and **Description**, in each language.
- **Kind of source.**
- For a SQL query, **SQL database connector** and **Query**. For a query over the portal's data, **Query**. For a JSON web service, **Web connector**, **Path** (such as `/operators`), **Query string**, **Where the list is in the answer** and **Keep the answer**. For form submissions, **Form**.
- **Parameters:** each `:name` in the query takes the value of an expression. The expression can use the person (`user`), the form or dialog being filled in (`form`), the listing's filters (`filters`), the time (`now`) and the language (`locale`). A source has at most 20 parameters.
- **Most rows:** 1 to 10,000 rows, or 1,000 if you leave it empty. The connector's own limit applies as well.
- **Key column:** the column that identifies a row. You need it to remove or open a row.
- **Columns:** if you leave this empty, the columns are whatever the query returns. Name them to give them labels and types: text, whole number, number, yes or no, date, date and time, or time. A source names at most 50.
- **Who may use this source:** people, groups and organizations, picked the same way as everywhere else in the portal. If you leave it empty, only administrators can use it.

![The Data source editor for Units by county: its query, the parameter judet taken from filters.judet, Most rows, Key column, Columns, Who may use this source, and the Try it panel with the first two rows it answered and the kind of each column.](../../../../assets/screenshots/portal-data-source-try.png)

Problems show up at their field, and **Save** waits until they're all fixed. The query is checked as you write it: a single statement, read only, with a value for each `:name`. A statement that changes data, locks rows or reaches outside the database is refused.

**Remove** deletes a source. If a listing, a field's options or a model still uses it, it isn't removed, and the console tells you where it is used.

### Parameters are never written into the text

A query marks where its values go with `:name`. The portal hands each value to the database separately from the query text, so nothing a person types can change what the query does. You can pass a filter, a form field or the person's own attributes to a query this way.

For example, the source in the picture reads the units of whichever county a listing is filtered on. Its query ends in `where judet = :judet`, and the parameter `judet` is `filters.judet`.

## Try it

Once a source is saved, **Try it** runs it and shows the first 20 rows, how long it took and the kind of each column. **As this person (email)** runs it as someone else, with their rows and attributes. Left empty, it runs as you. If the source needs filters or form values, you get a box for each so you can try it with them.

If the database doesn't answer, **Try it** says so in plain words, such as "The database server could not be reached." The database's own messages are never shown to people.

## Add, remove and open a row

A listing that shows a SQL or web service source can let people **Add** and **Delete** rows, and open one, as long as the source says how. In the editor, **What people may do with a row** has a box for each:

![The part of the editor named What people may do with a row: People can add a row ticked, its INSERT statement with the values :cod, :den, :judet, :paturi and :tip, and the parameters taken from the form fields.](../../../../assets/screenshots/portal-data-source-operations.png)

- **People can add a row:** a statement that adds a row (INSERT, UPDATE, DELETE, MERGE or CALL), with a value for each `:name`, given as `form.field`. **What people fill in to add a row** lists the boxes in the Add dialog: a key, a label in each language, a kind, and whether it is required.
- **People can remove a row:** a statement that removes the row. Its key is `:id`.
- **People can open a row:** a SELECT that reads one row. Its key is `:id`.
- For a web service, each of these is a **Path** instead, with `:id` for the row's key: a POST to add, a DELETE to remove and a GET to open.

Adding and removing run on the connector, which must allow changes (see [SQL databases](/portal/sites/connectors/#sql-databases)). The listing then offers them according to its own **People can add** and **People can delete** settings: see [Listings](/portal/sites/listings/#a-listing-of-a-data-source). A person can only remove or open a row that the source shows them. Nobody can type in a key of their own.

![The listing Health units over a SQL data source: Search, Export and Add above a table of six units with their code, name, county, beds and kind, and a Delete button on each row.](../../../../assets/screenshots/portal-data-listing-source.png)

Rows added or removed this way are written to the database under the connector's account, so give that account only the rights the statements need.

## Who reads what

- A data source always reads as the portal, never as each person. You can't use a connector that signs in as each person for a source.
- The source's **Who may use this source** decides who can read it. Everyone else is told there is no such list.
- A query over the portal's data goes one step further: whoever uses it reads only the records the models let them see.
- A SQL source reads inside a read-only transaction, and each connector sends a database at most 5 statements at once. A query waits no longer than the connector's time limit.
- A portal runs at most 3 queries over its own data at once. The next one waits its turn, up to its own time limit, and is then told the portal is busy.
- When a source of form submissions lets each person read only their own, it is narrowed to that person's submissions where they are kept, however many others there are.
- A source reads no more rows than **Most rows** allows. **Try it** tells you when there were more rows than it read. If a JSON web service returns more than 5,000 rows, they aren't shown, and a sentence explains why.

## Failures, in words

When a source can't answer, the list or field that shows it says so in one fixed sentence instead of the database's own words: the server could not be reached, the secure connection failed, the database refused the account, the database does not exist on that server, the query exceeded the time limit, the result is too large, or the source returned too many rows. Administrators see the database's own code in a [job's](/portal/sites/jobs/) log, never on a page anyone else sees.

## Developers

Developers can also write data sources in the site's configuration: see [Developer: Data sources](/portal/developer/data-sources/).
