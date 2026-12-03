---
title: Data sources
description: The files behind data sources, the preferences of a listing over a model or a source, a field's options, entities, and the database actions.
---

This page is the configuration behind [Data sources](/portal/sites/data-sources/) and [Database actions](/portal/sites/database-actions/). Those pages explain what people see and what each setting does. The console can write all of this for you; read on if you'd rather write the files yourself.

## A data source's file

Each data source is a file, `data-sources/<id>.yaml`. The id is made of lower-case letters, digits and hyphens, and starts with a letter. A portal can have up to 100.

### A SQL source

```yaml
name: { ro: Unități pe județ, en: Units by county }
description: { ro: Unitățile unui județ, en: The units of a county }
type: sql
connector: siui                       # a SQL database connector
query: select cod, denumire, paturi from unitati where judet = :judet order by denumire
params: { judet: filters.judet }      # name: expression
maxRows: 1000                         # 1 to 10,000; 1,000 when left out
key: cod                              # the column that identifies a row
columns:
  - { key: cod, label: { ro: Cod, en: Code }, type: text }
  - { key: paturi, label: { ro: Paturi, en: Beds }, type: int }
use: [signed-in]
```

- `query`: a single SELECT (or WITH ... SELECT), up to 20,000 characters. Write each parameter as `:name`. The portal refuses a query that contains a second statement, takes a lock (`FOR UPDATE`), changes data or reaches outside the database.
- `params`: an expression for each `:name`, using `user`, `form`, `filters`, `now` and `locale`. Up to 20, and every `:name` needs one.
- `columns`: optional, up to 50. Each has a `key`, a `label` in each language and a `type`: `text`, `int`, `number`, `boolean`, `date`, `datetime` or `time`. If you leave them out, the columns are whatever the query returns.
- `use`: who may use the source, named the way [permissions](/portal/developer/permissions/) name people. If you leave it out, only administrators can.
- The connector must be of kind `sql`, and it can't be one that signs in as each person.

A source can also add, remove and open a row:

```yaml
add:
  query: insert into unitati (cod, denumire, judet) values (:cod, :den, :judet)
  params: { cod: form.cod, den: form.den, judet: form.judet }
  fields:                                 # the boxes of the Add dialog
    - { key: cod, label: { ro: Cod, en: Code }, type: text, required: true }
    - { key: den, label: { ro: Denumire, en: Name }, type: text, required: true }
    - { key: judet, label: { ro: Județ, en: County }, type: text }
delete:
  query: delete from unitati where cod = :id
view:
  query: select cod, denumire, judet from unitati where cod = :id
```

- `add` and `delete` need a connector with `allowWrites: true`. `view` only reads. Each change is a single INSERT, UPDATE, DELETE, MERGE or CALL.
- `fields`: up to 30, each with a `type` of `text`, `number`, `boolean` or `date`. In `params`, their values are `form.<key>`.
- In `delete` and `view`, `:id` is the row's key and needs no entry in `params`.

### A source over the portal's data

```yaml
name: { ro: Raportări pe județ, en: Reports by county }
type: models
query: select judet, count(*)::int as raportari, sum(cantitate) as cantitate from raportari group by judet order by judet
use: [signed-in]
```

The query is PostgreSQL over the tables of the portal's [data models](/portal/developer/data-models/), named without a schema. Whoever reads the source sees only the records the models allow them to see. `params`, `maxRows`, `key` and `columns` work as they do for a SQL source. There's no `add`, `delete` or `view`.

### A JSON web service source

```yaml
name: { ro: Operatori, en: Operators }
type: api
connector: registry                   # an http connector that does not sign in as each person
path: /operators
query: { county: filters.judet }      # query string: name: expression
listPath: data.items                  # where the list is in the answer
key: cui
cacheSeconds: 300                     # 0 to 3,600
columns:
  - { key: cui, label: { ro: CUI, en: Tax id }, type: text }
  - { key: city, label: { ro: Oraș, en: City }, type: text, path: address.city }
use: [signed-in]
add: { path: /operators }             # POST
delete: { path: /operators/:id }      # DELETE
view: { path: /operators/:id }        # GET
```

- The portal makes a GET call. `columns` is required, and each column's `path` says where to find its value in an item (the `key`, if you leave it out).
- The answer can hold up to 5,000 rows.
- `add`, `delete` and `view` are each a path under the connector's address. They can never climb above it.

### A form's submissions

```yaml
name: { ro: Cereri trimise, en: Submitted requests }
type: form
form: cerere
own: true                             # each person reads only what they sent
use: [signed-in]
```

The form's reviewers can always read everything.

## A listing over a model or a source

These preferences go in the page's file (`sites/<site>/pages/<page>.yaml`), on top of the ones in [Listings](/portal/developer/listings/#a-listing-on-a-page):

```yaml
regions:
  main:
    - id: reports
      app: portal
      widget: listing
      preferences:
        model: reports                  # or: source: units
        columns:
          - county
          - period
          - { field: code, label: { ro: Cod, en: Code }, sortable: true, filterable: true, searchable: false, width: 120 }
          - total
        sort:
          - { field: county, dir: asc }
          - { field: period, dir: desc }
        pageSize: 20                    # 20, 50 or 100
        group:
          allow: [county, period]       # columns people may group by
          default: [county]             # at most 2
          totals:
            - { field: total, fn: sum } # sum, avg, min or max
          dateBy: month                 # day, month or year
        export:
          xlsx: [role:administrator]
          csv: [signed-in]
          pdf: [role:administrator]
        add: true
        edit: true
        delete: true
        archive: true
```

- Give exactly one of `model` and `source`.
- `columns`: up to 20. Each is a field or column name, or an object with `field`, `label`, `sortable`, `filterable`, `searchable` and `width`. If you leave them out, you get every column of a source, or a model's title and first fields. A link column shows the linked record's title. A time-of-day column can't be filtered.
- `sort`: up to 3. `group.default`: up to 2. You can group by text, links, yes or no fields, and dates.
- `export`: who may export, per format. Formats you don't name aren't offered. Administrators can always export the formats you name. Excel and CSV take up to 50,000 rows and PDF up to 5,000. Anything larger is refused with a message asking the person to narrow the filters.
- `add`, `edit`, `delete`: as for a model. A source's rows can only be added and removed, and only if the source has `add` and `delete`.
- `archive: true`: the model must keep its history and archive what's deleted. The button that removes a row from the list then becomes **Archive**, and the model's [history](/portal/developer/data-models/) keeps the row.
- A listing's address remembers what people chose, under `p_<placement id>_`: `sort`, `f.<column>` for a filter, `q.<column>` for a column's search, `q`, `page`, `size`, `group`, `open` and `archived`. That means people can share the address and others see the same view.

## A field's options

In the form's file, a choice field can take its options from a model, a data source or a web service:

```yaml
components:
  - type: select
    key: cod
    label: Cod deșeu
    input: true
    optionsFrom:
      kind: model
      model: coduri
      value: cod                      # the option's value; the record's id when left out
      label: denumire                 # the option's label; the model's title when left out
      sort: cod                       # a leading - sorts from the last
      filter: record.activ == true    # over record, form and user
```

```yaml
    optionsFrom:
      kind: source
      source: unitati-judet           # the source's columns value and label are the options
```

```yaml
    optionsFrom:
      kind: api
      connector: registry
      path: /operators
      query: { county: form.county }  # name: expression over form, user and search
      listPath: data.items
      value: cui
      label: name
      cacheSeconds: 300               # 0 to 3,600
```

- `select`, `radio` and `selectboxes` fields accept `optionsFrom`, and then need no options written in the field. The portal queries the source itself; the browser never does. If the source can't answer, the field says "The options cannot be had right now."
- A form that anyone may send can't use options that depend on the person, or options from a source only some people may use.
- A field offers up to 1,000 options. When the form is sent, the portal checks the person's choice again against what the source offers them, and keeps the chosen label next to the value as `<key>__label`.
- A field that depends on another (`record.county == form.county`) reloads its options when the other field changes.

## Entities

In a model's file, `models/<id>.yaml`:

```yaml
name: { ro: Coduri de deșeuri, en: Waste codes }
title: denumire
lookup: true                          # adds the field activ (Active)
fields:
  cod: { type: text, label: { ro: Cod, en: Code }, filterable: true }
  denumire: { type: text, label: { ro: Denumire, en: Name } }
  parent: { type: link, model: coduri, unique: true, label: { ro: Părinte, en: Parent } }
```

- `unique: true` on a `link` field makes it one to one: each record can be linked from at most one other record. You can't turn it on while two records already link to the same one.
- `lookup: true`: the model gets a yes or no field, `activ`. A value that's turned off isn't offered for new choices but stays wherever it was already chosen. A value in use can't be removed, so turn it off instead. The check counts links to it from every model.
- The portal indexes every link column, and the pairs of a many-to-many link.
- Here's a model with no table of its own, read from a data source:

```yaml
name: { ro: Operatori (din registru), en: Operators (from the register) }
title: denumire
source:
  dataSource: operatori
  key: cui                            # the column that identifies a record
  map: { name: denumire }             # optional: a field's column, when it is not the field's own id
fields:
  cui: { type: text, label: { ro: CUI, en: Tax id } }
  denumire: { type: text, label: { ro: Denumire, en: Name }, searchable: true }
permissions:
  view: { all: [signed-in] }
```

A model read from a source is read-only. It has no add, edit or delete, no links, no lookup and no history, and nothing can link to it. Otherwise it works like any other model in the API, GraphQL, listings and the data console, and the portal does the filtering, sorting and searching.

## Database actions

These go in any action list: a job's `actions`, a form's `steps`, or an endpoint's or flow's actions.

```yaml
actions:
  - type: runSql
    connector: siui
    mode: read                        # or write; read when left out
    query: select cod, denumire, paturi from unitati where judet = :judet
    params: { judet: "'Cluj'" }       # expressions: this one is a text
    maxRows: 500                      # optional
    timeout: 20                       # optional, in seconds
    into: unitati                     # vars.unitati.rows, .columns, .rowCount, .truncated, .affected
  - type: importRecords
    model: unitati_locale
    list: vars.unitati.rows
    fields: { cod: item.cod, denumire: item.denumire, paturi: item.paturi }
    match: cod                        # update the record with this value
    atomic: true                      # default: one refused row, nothing written
    into: loaded                      # vars.loaded.created, .updated, .failed, .errors
```

- `connector: portal` reads the portal's own data. It only works in a job that runs as an administrator, with the data console turned on, and it can only read.
- A `write` needs a connector with `allowWrites: true` and a signed-in run. It can't be used in a GET endpoint or in an endpoint anyone may call.
- `importRecords` is for jobs, and the job must run as a person (`runAs`). `fields` gives each field's expression, using `item`, `user` and `now`. `match` must be a field that can be filtered on.
