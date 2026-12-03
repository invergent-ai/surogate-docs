---
title: Listings
description: A data model's records on a page, searchable, filterable and sortable, with add, edit and delete in place.
---

A listing puts the records of a [data model](/portal/sites/data-models/), or the rows of a [data source](/portal/sites/data-sources/), on a page as a table. People see the records they may see. They can sort, filter, search, group and export them, open one, and, where they are allowed, add, edit and delete them in place.

## What people see

A listing is a table of the model's records, with a search box and, for people who may add records, an **Add** button. Each row has **Open** and, where the person may, **Edit** and **Delete**:

![A page titled Request register: a Search box and the Add button above a table of five permit requests, with Reference and address, Applicant, Email and Property address, and Open, Edit and Delete on each row.](../../../../assets/screenshots/portal-listing-register.png)

**Open** shows a record's details below the list:

![The register with one request open below the table: its reference, applicant, email, address, surface, type of work, fee, status and registered applicant, and a Close link.](../../../../assets/screenshots/portal-listing-open.png)

**Add** opens a small form with the model's fields, and **Choose** picks the record a link points at:

![The Add form over the register: a field for each of the model's fields, "Registered applicant" with Nothing chosen and Choose, and the Save and Cancel buttons.](../../../../assets/screenshots/portal-listing-add.png)

## Place a listing

A listing is one of the portal's widgets, and you place it on a page. It shows the records of one model, or the rows of one data source, with the columns, sorting, grouping and export that the page chooses. The page also decides whether it offers **Add**, **Edit**, **Delete** and **Archive**, but the model's [permissions](/portal/sites/data-models/#who-may-do-what) still decide who may use them. Someone who may only edit their own records sees **Edit** only on theirs.

On [Pages](/portal/console/pages/#the-portals-widgets), add **Listing** with **Add a widget…**, then fill in its settings in its row:

![The page Monthly reports open in the page editor, its Listing widget open: Where the rows come from (Data model, Monthly reports), then Columns, each with its field, its label in each language, Sortable, Filterable, Searchable and its width.](../../../../assets/screenshots/portal-data-listing-settings.png)

- **Where the rows come from:** **Data model** or **Data source**. It is required. If a source does not name this person among the people who may use it, the listing shows nothing.
- **Columns:** the columns to show, in order, at most 20. For each one: its field (or the source's column), its label in each language (the field's own label if left empty), whether it is **Sortable**, **Filterable** and **Searchable** (only text can be searched), and its **Width in pixels**. Until you add a column, a listing of a source shows every column the source returns, and a listing of a model shows its title and its first fields.
- **Default sort:** at most 3 columns, each ascending or descending.
- **Rows per page:** 20, 50 or 100. People can change it.
- **Grouping:** the columns people may **group on**, at most 2 grouped by default, the **Totals of a group** (sum, average, smallest or largest of a column of numbers), and whether dates are grouped by **day, month or year**. Only text, links, yes or no and dates can be grouped.
- **Export:** who can export to each of Excel (xlsx), CSV and PDF. Nobody can until you name someone.
- **Row operations:** **People can add**, **People can edit**, **People can delete** and **People can archive**. A source's rows can only be added and removed, and only when the source says how.
- **Form that adds and opens records**: a [form bound to the model](/portal/sites/model-forms/). With one set, **Add** opens that form, and **Open** and **Edit** open it on the record, instead of the details below the list and the small dialog. The choice lists the forms bound to the model you chose, including the model's own.
- **Show the map too**: for a model with a location, a [map](/portal/sites/maps/#a-map-on-a-page) above the table that follows its search and filters.
- **Add opens this form in a pop-up window** and **Edit opens this form in a pop-up window**: one of the site's forms for either button, used instead of the listing's own small form. See [Pop-up windows](/portal/console/pages/#a-listings-add-and-edit).

Developers: see [Developer: Data sources](/portal/developer/data-sources/#a-listing-over-a-model-or-a-source) and [Developer: Listings](/portal/developer/listings/#a-listing-on-a-page).

A search box appears when the model has searchable fields or the listing has searchable columns. A listing shows its rows a page at a time, with **Previous**, **Next** and the page numbers, and **Total: n rows** underneath.

## Sort, filter and search

Each column heading is a link. Click it to sort by that column, and click again to reverse the order. Under the heading, **…** opens the column's menu:

![The listing Monthly reports with the menu of the column Quantity (kg) open: Sort ascending, Sort descending, Add to sort, a choice of how to compare, a box for the value and Apply.](../../../../assets/screenshots/portal-data-listing-column-menu.png)

- **Sort ascending**, **Sort descending** and **Add to sort**. A listing sorts by up to 3 columns: the first one sorted shows 1, the next 2, and so on. Shift-clicking a heading also adds it to the sort.
- **A filter**, by how the column's values compare. Text: contains, is, starts with, is empty, is not empty. Numbers, dates and times of day: =, ≠, <, ≤, >, ≥, between two values, is empty, is not empty. Yes or no: is yes or is no. A link: one of the records, chosen from those the person may read. A time of day can only be filtered on empty or not empty.
- A searchable column has its own search. A column of files has none of these.

![The listing Monthly reports sorted by County then by Period, filtered to a quantity of at least 100: the line "Quantity (kg): ≥ 100" with Clear filters, and the rows under it.](../../../../assets/screenshots/portal-data-listing-sorted.png)

Active filters show as a line above the table, one entry per filter, with **Clear filters**. The page's address keeps the sort, the filters, the search and the page number, so you can share or bookmark a view. An address that names just a column sorts on it ascending, and a minus before the column sorts descending.

## Group

**Group by** groups the rows by a column, and **then by** a second one, up to 2 columns. Each group is a line with its name, how many rows it holds and its totals (such as the sum of a quantity). Click a group to open its rows, and click again to close it.

![The listing Monthly reports grouped by County: a line for each county with its number of rows and the sum of the quantity (Alba 2 rows, Bihor 2 rows, Cluj 3 rows, Iași 3 rows, Timiș 2 rows), Cluj open with its three rows, and Total: 12 rows.](../../../../assets/screenshots/portal-data-listing-grouped.png)

Dates are grouped by day, month or year, as the listing says. A page shows 20 groups, and an open group shows its first 50 rows.

## Export

The people the listing names can **Export** what they see as **Excel (XLSX)**, **CSV** or **PDF**, each format only for those named for it. The file holds what the listing shows with its current filters, sorting and search, in the order shown, with the column labels in the person's language. The PDF also says which filters apply, who exported it and when.

![The listing Monthly reports with Export open: Excel (XLSX), CSV and PDF.](../../../../assets/screenshots/portal-data-listing-export.png)

- An Excel or CSV file holds at most 50,000 rows, and a PDF at most 5,000. Above that, the export is refused and says how many rows there are, so the person can narrow the filters. Nothing is cut off silently.
- A person exports one file at a time.
- Each export is written to the [audit log](/portal/console/audit/) as **listing.export**, with who did it, the listing, the format, which columns were filtered and how many rows.
- A cell that starts with `=`, `+`, `-` or `@` is written as text, so a spreadsheet never runs something a visitor typed.

## A listing of a data source

A listing can show a [data source](/portal/sites/data-sources/) instead of a model: a SQL query, the portal's own data, a JSON web service or a form's submissions. Everything above works the same way: columns, sorting, filtering, searching, grouping and export.

![The listing Health units over a SQL data source: Search, Export and Add above a table of six units with their code, name, county, beds and kind, and a Delete button on each row.](../../../../assets/screenshots/portal-data-listing-source.png)

- The source's own **Who may use this source** decides who sees the listing.
- A source's rows are read, not edited. A SQL or web service source can offer **Add** and **Delete** when it says how: see [Add, remove and open a row](/portal/sites/data-sources/#add-remove-and-open-a-row).
- When the source cannot answer, the listing says so in one sentence, with **Try again**.
- For a source with many rows, the portal reads as many as the source allows, then filters, sorts and groups them itself.

## Archive

For a model that keeps its history and archives what is deleted, the button that removes a row says **Archive**. It asks for a reason where the model wants one, and takes the row out of the list. The record is kept, with its history. The people the model names see **Archived** next to **Active**, and can **Restore** an archived row. An archived row cannot be changed, only restored.

## What each person sees

- Everyone sees only the records they may see, which may be only their own.
- Someone who may neither see the records nor add any sees nothing of the listing.
- Adding, editing and deleting are offered only to people signed in, never to visitors.
- A row that the model's [lock](/portal/sites/data-models/) has closed, such as a sheet from a year that has ended, has **Open** only. The same goes for rows that a search, a sort or **Load more** brings in later, which the page checks with the portal.
- Values show as text, dates and times in the person's own time, and web addresses as links only when they are http, https or mailto.
- A [File](/portal/sites/data-models/#files-in-records) column shows the names of the record's files, each one a download for people who may read the record. It has no filter, sort or search, and a listing cannot group on it.

**Open** shows a record's details below the list, with the titles of the records it links to when the person may see them. You can share its address: `?p_<placement id>_record=<record id>`. Search engines are told not to keep such addresses.

**Add** and **Edit** open a small form with the model's fields. You choose a link with **Choose**, from a list of the linked model's records, as a form's [record field](/portal/sites/forms/#pick-a-record) does. A change sends only what was changed. If the model refuses a value, the message shows at its field.

For a model that calculates figures, checks its records, hides fields on a condition, has states or has a File field, the dialog runs the model's own logic as the person types, just like a [form for records](/portal/sites/model-forms/). What the portal calculates shows grey, what is required has a star, each message shows at its field, and the state's moves are buttons beside **Save**:

![The Add dialog of an orders listing. Quantity of 150 shows the message At most 100 pieces in one order. Total, calculated, is grey. Management approval, asked for because the total is over 1000, has a star.](../../../../assets/screenshots/portal-forms-model-dialog.png)

A File field in the dialog is the same drop zone a form has: **Choose a file** or **Choose files**, the limits underneath, and each file with its size, **Uploaded** and **Remove**:

![The Add dialog of a requests listing: Applicant filled in, Copy of ID and Supporting documents with Choose a file and Choose files and their limits, and certificat-urbanism.pdf uploaded, with Save and Cancel.](../../../../assets/screenshots/portal-model-file-dialog.png)

## Archiving and the history

Where the model keeps its [history](/portal/sites/data-models/#history-and-archiving) and archives what is deleted, a listing says **Archive** where it would say **Delete**. An archived record leaves the list. When the model asks for a reason, the listing asks for it first, and nothing is archived without one.

![The Monthly sheets listing: the Archived filter next to Search, and Open, Edit and Archive on each row.](../../../../assets/screenshots/portal-history-listing.png)

People who may see archived records have an **Archived** filter next to the search. It lists what is archived, with **Restore** for those who may restore, and without **Edit** or **Archive**.

![The Monthly sheets listing filtered on Archived: the sheet that was entered twice, with its Restore button.](../../../../assets/screenshots/portal-history-archived.png)

**Open** on a record shows **History** to people who may see it: the versions, each one's values, a comparison of two, the check of the sealed versions, and the record as it was on a date. **Go back to this version** is offered to people who may change the record. See [Reading the history](/portal/sites/data-models/#reading-the-history).

## A model's own pages and form

A model can make its own page on a site, with a listing that offers everything. The page's title is the model's name unless the model gives another. A path that a page already has is refused. Add it on the model's **Pages** tab: see [On pages](/portal/sites/data-models/#on-pages). Developers: see [Developer: Listings](/portal/developer/listings/#a-models-own-page).

Each model also has its own form, `model-<id>` (an `_` in the id becomes `-`), which you place like any [form](/portal/sites/forms/). It has one field for each of the model's fields, with links as [record fields](/portal/sites/forms/#pick-a-record), and sending it makes a new record. It is bound to the model, so it also opens records to edit and shows what the model calculates: see [Forms for records](/portal/sites/model-forms/). Who may send it is who may add records. When everyone may add records, that includes visitors, even if the form is placed on no page. The record holds what was sent, and the form keeps its own copy for a day only.
