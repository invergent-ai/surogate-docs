---
title: Data models
description: Your own tables of records, with fields, links, permissions per role and an API.
---

A data model is a kind of record the portal keeps for you: customers, requests, permits, appointments. You make it in the console, under **Data**. The portal then makes its table, keeps the table in step with the model, and serves the records to people, pages and [action lists](/portal/sites/actions/#records).

## What people see

**Administrators** see the models under **Data** in the console: how they link to each other, the fields of each model and roughly how many records it holds:

![The Data page, with Query and New model: Permit requests linked to Residents, drawn as two boxes with an arrow, and under them the two models with their fields, their number of records and Edit.](../../../../assets/screenshots/portal-data-models-console.png)

**Visitors and people signed in** see records on pages through a [listing](/portal/sites/listings/), and add them through a form, as far as the model's permissions allow. Programs read and write them through [the API](#the-api).

## A model

A model has a name in Romanian and English, a title field that names each record in lists, its fields and its permissions. The Data page lists each model's name and id.

On **Data**, **New model** makes a model and **Edit** changes one. The editor has nine tabs: **Fields**, **Rules**, **Lines**, **States**, **Lock**, **Access**, **History**, **Pages** and **Figures**. The four tabs after Fields, and the **Behaviour** area of each field, are covered in [Calculated fields and checks](/portal/sites/model-logic/) and [Lines, values from other records and states](/portal/sites/model-lines-states/). **Save** stays off until the model has an id, a name in each language and at least one field. Anything still missing is listed above the form, and a problem shows next to the field that has it.

![The model editor on its Fields tab: the model cereri, its name in each language, and its fields, each with its type, its label in each language and its options.](../../../../assets/screenshots/portal-model-edit.png)

Model ids and field ids use lower-case letters, digits and `_`, start with a letter, and are at most 30 characters long. A model's id never starts with `pg_`. A portal has at most 50 models, and each model has at most 100 fields. The id is the table's name, so it cannot change once the model is saved. To call a model something else, change its name.

**Remove** takes the model away. Its table and records stay, out of reach, until someone makes a model with the same id again. That model then gets the old records, with its own permissions. **New model** warns you before you save if its id is one of these. A model that a form, a listing, an action or another model's link still uses is not removed, and the console lists what uses it, file by file.

Developers can also write a model as a file: see [Developer: Data models](/portal/developer/data-models/#a-models-file).

## Fields

| Type | Holds |
|---|---|
| Text | Text, up to 10,000 characters (500 when filterable or sortable) |
| Long text | Text, up to 1,000,000 characters |
| Number | A number |
| Amount | An amount with up to 4 decimals |
| Exact decimal | A number kept exactly, with 0 to 6 places that you choose; sums and comparisons never drift, and a point is its separator |
| Date, Date and time, Time | A day, a day and a time, or a time of day |
| Yes or no | Yes or no |
| Email, Phone, Web address | Checked as what they are; a web address is http, https or mailto |
| Link | One record of the model it points at |
| Links | Several records of the model it points at |
| Location | A point or a simple polygon on a map: see [Maps](/portal/sites/maps/) |
| File | One file, or several: documents, pictures, archives. See [Files in records](#files-in-records) |

A field can be required, searchable (text that search finds), filterable and sortable. Long texts, Links, Locations and Files cannot be filtered or sorted on. Every record also has its id, its owner, and when and by whom it was made and last changed.

On the **Fields** tab, **Add field** adds a field with its id, its type, its label in each language and its options. A Link or Links field also names the model it points at. **Title field** picks the field that names a record.

Each field also has **Hidden from roles**: the roles that do not see the field at all. See [Fields hidden from a role](/portal/sites/row-access/#fields-hidden-from-a-role).

### Instructions on a field

Each field also has **Instructions**: the words that help a person fill it in, such as "The number of beds the unit has on the last day of the month." Write them on the field's card, in a box for each language:

![The model editor's card of the field Number of beds: its label in each language and, under them, its Instructions (ro) and Instructions (en), with what they are for.](../../../../assets/screenshots/portal-model-instructions-editor.png)

When the console is in Romanian, it shows the same card in Romanian:

![The same card in the Romanian console: Instrucțiuni (ro) and Instrucțiuni (en).](../../../../assets/screenshots/portal-model-instructions-editor-ro.png)

- Instructions are plain text, up to 500 characters in each language. Markup is refused, and the field shows what is wrong.
- Write one language or both. If one language is empty, its readers see the other, so nobody gets a blank.
- Leave both empty for a field that needs no help. The file then holds no instructions for it.
- A form translates a text by its words. So two fields cannot share the same Romanian instructions with different English ones, and instructions cannot be worded the same as a label that is translated another way. The console refuses the save and tells you which field to reword.
- They appear wherever the field is filled in, and a screen reader reads them out when the person reaches the field. That means under the field in a [form for records](/portal/sites/model-forms/#instructions-on-the-fields), in the model's own form, in a listing's **Add** and **Edit** window, and behind a **?** on the column of a grid of lines.
- Someone who may not see a field because it is [hidden from their role](/portal/sites/row-access/#fields-hidden-from-a-role) does not see its instructions either.

A saved field keeps its id, and the model a link points at. Its type can only change among the text types, which are stored the same way: Text, Long text, Email, Phone and Web address. Changing to a type that does not take an option you set, such as a Long text that is filtered on, drops that option.

When you remove a saved field, its values stay in the table, and the editor tells you so. If you add a field with the same id again, the values come back. It must have the type it had before, and the editor reminds you until it does. If the removed field was the title field, the model has no title field until you pick one.

When a record is deleted, links to it are cleared, and the record's own links to others go with it. Where a model [keeps its history](#history-and-archiving), deleting archives the record instead, and links to an archived record stay.

Developers: see [Developer: Data models](/portal/developer/data-models/#fields).

## Files in records

A **File** field keeps documents with a record: the plans for a permit request, a copy of an ID, a signed contract. A model can have several File fields, each with its own limits.

On the **Fields** tab, choose the type **File** for a new field. The field then asks for:

- **Several files**: tick it to accept more than one file. **Most files** then asks how many, from 1 to 20. A field for one file takes one.
- **Allowed extensions**: tick at least one of pdf, doc, docx, xls, xlsx, odt, ods, csv, txt, jpg, jpeg, png and zip. Files that run, such as exe, js or html, are never offered and never allowed. A file must also hold what its extension says, so a program renamed `plan.pdf` is refused.
- **Largest file, in KB**: from 1 KB to 25,600 KB (25 MB). The default, 10,240 KB, is 10 MB.
- **Files with the same name**: what happens when someone adds a file with a name the field already has. **Rename the new one** keeps both (`report.pdf`, then `report (1).pdf`). **Replace the first** keeps only the new one. **Refuse the new one** says "A file named report.pdf is already there." Names that differ only in capitals count as the same.
- **Required** and **Hidden from roles**, as for any field.

![The editor card of the field Supporting documents, of type File: Several files ticked, Most files 3, Largest file 5120 KB, Files with the same name set to Rename the new one, and the extensions pdf, docx, xlsx, jpg and png ticked.](../../../../assets/screenshots/portal-model-file-editor.png)

A File field cannot be filtered, sorted, searched, calculated or filled in from another record. A model that holds the lines of another model cannot have a File field (put it on the model the lines belong to), and neither can a model read from a data source.

### Adding and removing files

People add files wherever they write the record: a [form for records](/portal/sites/model-forms/), the model's own form, the **Add** and **Edit** dialog of a [listing](/portal/sites/listings/), or the API. The field is a drop zone with its limits shown underneath. Each file uploads as soon as it is chosen, one at a time, with its progress, and **Remove** takes it off. The record is saved with the files that uploaded successfully.

![The model's own form for Permit requests: Applicant filled in, Copy of ID with buletin.png uploaded, and Supporting documents with plan-situatie.pdf and memoriu-tehnic.pdf uploaded, each with its size, Uploaded and Remove.](../../../../assets/screenshots/portal-model-file-form.png)

- A signed-in person may add files wherever they may add records or change some. A visitor may add files only where the model lets everyone add records, and only from the form that does so. A visitor can upload at most 30 files a minute from one network, and a signed-in person 60.
- A file waits for its record. If the record is not saved within a day, the file is removed, and a file that has waited more than a day can no longer be saved with a record. A visitor's file can only be used by the form the visitor sent it with, from the same network.
- Saving the record keeps its files with it. Taking a file off and saving removes the file for good. Deleting the record removes its files. Where the model [keeps its history](#history-and-archiving) and deleting archives the record, the archived record keeps its files.
- Going back to an older version of a record does not bring back a file taken off since then. The older version still names it, but the file is gone. If you remove a File field from a model, its files are kept for 30 days in case that was a mistake, then removed.
- When a person is [erased](/portal/console/users/), the files they uploaded but had not yet saved are removed. Records keep their files, as they keep their other values.

### Who reads the files

A file is downloaded from its record, and the portal checks every download the same way it checks a read of the record. The person must be able to read the record (only their own records, or those a [row rule](/portal/sites/row-access/) picks), and the field must not be [hidden from their roles](/portal/sites/row-access/#fields-hidden-from-a-role). A file from a past version downloads only for people who may see the record's history, and only while the record still holds the file. A download is always a download: the browser never opens the file, and it never runs.

### Lists, exports, expressions and the API

A [listing](/portal/sites/listings/) shows the names of a record's files as download links to anyone who may read the record:

![A listing of permit requests: Applicant, Copy of ID and Supporting documents. Each file name is a link: buletin-ionescu.png, plan-situatie.pdf and memoriu-tehnic.pdf.](../../../../assets/screenshots/portal-model-file-listing.png)

An export lists the file names but never includes the files, for example `plan-situatie.pdf; memoriu-tehnic.pdf` in one cell. A record's history shows the names each version held. In a model's [expressions](/portal/sites/model-logic/), the field is a list of files, each with `name`, `size` (in bytes) and `type`, as in `record.documents.all(f, f.type == 'application/pdf')`. The portal's own id for a file never appears there. Developers: see [Developer: Data models](/portal/developer/data-models/#files).

## What a model can do with its values

The portal can calculate a field, require it only when it applies, take it from another record, let only some people change it, and check it against other fields. A model can have lines, states with moves between them, and a lock after a date. See [Calculated fields and checks](/portal/sites/model-logic/) and [Lines, values from other records and states](/portal/sites/model-lines-states/).

## Links in depth: one to one, lookups and speed

A **Link** field points at one record of another model. The portal keeps every link fast to follow and to filter on, with nothing for you to set up: link columns are looked up quickly, and so are the pairs in a **Links** field.

- **One to one:** on a Link field, tick **One to one: each record is linked from at most one record**. Each record of the other model can then be chosen by only one record of this one. The portal refuses to turn this on while two records already point at the same one, and lists them. Use it for a record that has exactly one detail record, such as a person and their ID card.
- **Lookup:** a model that is a list of values people pick from, such as a list of waste codes, can be a **lookup**. In the model's **Lookup and where the records are kept** section, tick **Lookup: its values can be turned off**. The model then gets the field **Active**. A value that is turned off is no longer offered when someone picks a value, but it stays where it was already chosen: it still shows there and can be saved again. A value that a record uses is never removed. Deleting it is refused with a count of the records that use it, so you turn it off instead. This holds even when a record choosing the value is made at the same instant, because the value is held while it is counted.

![The model editor's section Lookup and where the records are kept: Lookup: its values can be turned off, ticked, with its explanation, and Where its records are kept set to A table in the portal's database.](../../../../assets/screenshots/portal-data-model-lookup.png)

## A model read from a data source

A model's records don't have to live in the portal's database. A model can read them from a [data source](/portal/sites/data-sources/): a SQL query, the portal's own data or a JSON web service. The register stays where it is, and the portal makes no table for it. You set this with the model's **Where its records are kept**.

![The model editor of Operators from the register: Where its records are kept is the data source operatori, Column that identifies a record is cui, and each field has the column it reads.](../../../../assets/screenshots/portal-data-model-source.png)

- **Where its records are kept:** a table in the portal's database (the usual choice) or a data source. With a source, the model asks for **Column that identifies a record**, which must be different for every record, and **Column of each field**. If you leave a field's column empty, it reads the column with the same name.
- It is read only: no adding, editing or deleting, and no **Lookup**, no history, and no links to or from other models. Otherwise it answers the API, listings, exports and a form's options like any other model, and the portal filters, sorts, searches and groups the rows it reads. It is not offered to GraphQL, to the record actions or to the [data console](/portal/console/data-console/), which work on the portal's own tables. Read it through a listing or the API instead.
- Its rows belong to no one, so they are read whole or not at all. Someone who may only read their own records of it reads none.
- The source decides who may use it, and the model's permissions say who may view the records.
- A source whose rows are form submissions cannot be a model.

## Who may do what

For each role, a model says whether it may view, edit and delete **all** records or only its **own**, and who may **add** records. People and roles are named the same way as everywhere else in the portal: everyone, people signed in, administrators, one person, a group, an organization. Administrators may always do everything, and a model that says nothing is open to them alone.

A record is someone's own when they added it. A visitor owns nothing, so when everyone may add records, a public form can add records that its visitors then cannot see.

The **Access** tab has a list for each of these: read every record, read their own, add records, change every record, change their own, remove every record, remove their own. **Add** in a list adds people signed in, a group, an organization or one person. A list left empty means administrators only.

**Everyone**, signed in or not, is only offered for reading every record and for adding records, and the editor warns you when you choose it. Everyone reading makes a public register, and everyone adding makes a public form. Changing and removing records always needs someone signed in.

![The Access tab of the model cereri: administrators read every record, anyone signed in reads their own, and everyone adds records, with the warning that this makes a public form.](../../../../assets/screenshots/portal-model-edit-access.png)

To give a verb to some people for some records only, such as the sheets of their own county, and to record who worked for which entity, see [Access to records by condition](/portal/sites/row-access/).

Developers: see [Developer: Data models](/portal/developer/data-models/#who-may-do-what).

## History and archiving

A model can keep every version of its records and archive what is deleted. Turn this on in the model's **History** tab with **Keep the history of records**. It is off until you do, and a model without it works as it always has.

![The History tab of the model Monthly sheets: Keep the history of records is on, Deleting archives is on, Ask for a reason when archiving is on, and the state of a closed period is accepted.](../../../../assets/screenshots/portal-history-model-tab.png)

With the history on:

- **Every save makes a version.** A version holds the whole record as it was after the save, who made it (with their name and email as they were then), when, how (a form, a listing, the API, GraphQL, a job or an endpoint), and which fields changed. A save that changes nothing makes no version, and neither does a refused one. Versions are numbered 1, 2, 3 for each record, with no gaps, even when two people save at once.
- **A version is never changed or removed.** Nothing in the console or the API can do it, not even for an administrator. An attempt is refused and recorded in the [audit log](/portal/console/audit/). Every new version is recorded there too, with the model, the record, the version number and what was done, but never the values.
- **The records that are already there** get a first version after you save the setting. The system makes these in the background, a batch at a time, and marks each as the first. A record saved before its turn gets its first version at that save. If the history was off for a while, a version of what the record became covers what changed in the meantime.
- **The person who made a version stays named.** If their account is disabled, the history says so beside their name, and if it is erased, the history says the account is deleted. The name and email stay on purpose, so what was reported can always be traced. Before you erase a person, the console tells you how many versions keep their name: see [Users](/portal/console/users/#personal-data).
- **Lists, searches, figures, exports, the API and the choices in link fields all show the current version only.** You read earlier versions on purpose, from the history.

### Archiving

**Deleting archives** is on by default once the history is on. A record that is deleted from a listing, the API, GraphQL or an [action](/portal/sites/actions/) is marked archived and kept with its versions. Nothing is removed for good, not even by an administrator. An archived record is left out of lists, searches, figures, exports and the choices in link fields. It can no longer be changed, and people who may not see archived records are told it does not exist.

**Ask for a reason when archiving** makes whoever archives a record say why. The reason is kept with the record. An action that deletes records can give a reason too.

Other records that link to an archived one keep their link. A listing shows the linked record's name followed by "(archived)", and the archived record is no longer offered when someone picks a record to link to.

Turn **Deleting archives** off if you want to keep versions but let deleting remove records for good. The record's last version then says it was deleted, from that moment the past that reports read no longer holds it, and records that linked to it get a version in which the link is cleared.

You cannot turn a model's history off while it has archived records, because they would reappear in lists and could then be deleted for good. Restore them first.

### Restoring and going back

Someone who may restore opens the archived records in a listing, and **Restore** brings a record back exactly as it was archived, in the state it had. A restore is a new version. It is refused, and nothing changes, if the record has a required link to an archived record, or if a rule of the model says another active record already holds the same values. The message says which field.

From a record's history, **Go back to this version** writes an old version's values as a new version. The versions in between stay. It is a save like any other: the model's rules apply, and a record that may not be changed now, because of its state, cannot be sent back.

### Who sees the history

Once the history is on, the model's **Access** tab has five more lists:

| List | Who it is for |
|---|---|
| See the history of records | Those who open a record's versions. Left empty, only administrators. |
| Archive every record, Archive their own records | Those who may delete, as archiving. |
| See archived records | Those who list the archived and open them. |
| Restore archived records | Those who bring a record back. |

![The Access tab of the model Monthly sheets, with the lists for the history, archiving, the archived and restoring below the lists for reading, adding and changing.](../../../../assets/screenshots/portal-history-model-access.png)

Someone sees a record's history only if they are on that list **and** may read the record. A person who may only read their own records sees the history of their own records. Everyone else is told the record does not exist, and nothing reveals that it, or its history, is there. Only people who see archived records see the history of an archived record.

### Reports and closed periods

The past belongs to the history. Reading a record or a list as it was on a date, or as accepted, needs the right to see the history, and a record that is archived now appears in that past only for people who see archived records. A model can name one of its states, such as accepted, as its **State of a closed period**. The version sealed when a record enters that state is the one a report reads for a closed period, whatever the record looks like now: see [Developer: Data models](/portal/developer/data-models/#reports-and-closed-periods).

A version made when a record enters a state that seals it is marked **Sealed**, with a label such as "Accepted 12.11.2026 09:30", and gets a fingerprint of its content and of the sealed version before it. **Check integrity** in the history recalculates the chain and tells you either that the sealed versions are intact or which version was changed. A correction never changes a sealed version. The record goes back to a state that may be changed, the changes make new versions, and sending it again seals a new one.

## Reading the history

Where a model is shown in a [listing](/portal/sites/listings/#archiving-and-the-history), a person who may see the history opens a record and finds **History**. It lists the versions with their number, date and time, author, what was done, how, and the fields that changed. **Sealed versions only** shows just the sealed ones. A version opens with its values, read only. You can compare two versions side by side, with the differing fields marked. **See as of** shows the record as it was at a date and time, in Romanian time.

![A record of Monthly sheets open in a listing, with its history: three versions made by two people, and the buttons to check integrity, compare and see the record as of a date.](../../../../assets/screenshots/portal-history-record.png)

![Version 1 and version 3 of a sheet compared: the quantity went from 100 to 120 and the notes changed; the fields that did not change are not listed.](../../../../assets/screenshots/portal-history-compare.png)

## When a model changes

When you change a model, the portal adds what the change adds: a new model gets its table, and a new field gets its column. It never takes anything away. A field or model you take out keeps its data, and gets it back if you put it back.

A field's type can only change among the text types. Any other type change is refused when you save, and the portal keeps what was live. Add a new field with the new type instead.

A change the portal could not carry out, such as removing a field that a form still uses, is refused when you save. The console lists each problem with the file that has it, and nothing changes. If a change is saved but cannot go live yet, the console tells you, and the portal carries on with the model as it was. [Versions](/portal/console/versions/) says why.

## On pages

Records appear on pages through a [listing](/portal/sites/listings/), and a model can make its own page and form: see [A model's own pages and form](/portal/sites/listings/#a-models-own-pages-and-form).

On the **Pages** tab, **Add page** makes a page with the model's list on a site. Pick the site, write its path, such as `/cereri/registru`, and optionally a title, in both languages or in neither. **Add dashboard** makes a page of the model's [KPIs](/portal/sites/kpis/) the same way, and is offered once the model has a KPI. A model makes at most 10 pages and 5 dashboards. Each page has **Show in the main menu**, ticked for a new page, and **Under**: see [Menus](/portal/sites/menus/#a-data-models-pages).

## The API

Programs read and write a model's records through an API at the portal's address. They can list records (filtering on filterable fields, searching the searchable ones, sorting, and paging through at most 100 at a time), read one record, add one, change the fields they send, and delete one.

Adding, changing and deleting need someone signed in, and an app's token needs the `data` access. A record the caller may not see is treated as if it did not exist. A value that does not fit its field is refused, with the field named.

The calls are in [Developer: Data models](/portal/developer/data-models/#the-api).

## KPIs

A model can declare [KPIs](/portal/sites/kpis/): counts, sums and averages over its records, shown as tiles and bars. You make them on the **Figures** tab.

## GraphQL

The same records answer GraphQL, under the same rules as the API above. Each person sees only the models they may reach. A request can read one record, list records, and create, update and delete them. Changes are offered only to someone signed in: never to visitors, and never while an administrator is viewing the portal as someone else. A link returns the linked record if the person may see it.

A request may nest 6 levels deep, ask for 10 things at its top level and name 500 fields in total. One that would read more than 2000 records stops with a single error and no data. A refused value names its field. Every change goes into the [audit log](/portal/console/audit/), one entry each.

The calls, with some examples, are in [Developer: Data models](/portal/developer/data-models/#graphql).

## Relations

**Data** in the console draws how the models link, and also says it in words: each link, the model it points at, and whether it holds one record or many.
