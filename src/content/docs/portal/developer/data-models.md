---
title: Data models
description: A model's file, its fields and permissions, and the REST and GraphQL calls that read and write its records.
---

This page is the configuration behind [Data models](/portal/sites/data-models/). Go there for what a model holds, who sees its records, and what happens when it changes.

## A model's file

Each model lives in its own file, `models/<id>.yaml`. The portal creates the model's table and keeps it in step with the file. Here's `models/requests.yaml`:

```yaml
name:
  ro: Cereri
  en: Requests
title: subject
fields:
  subject:
    type: text
    label: { ro: Subiect, en: Subject }
    required: true
    searchable: true
    sortable: true
  status:
    type: text
    label: { ro: Stare, en: Status }
    filterable: true
  amount:
    type: money
    label: { ro: Sumă, en: Amount }
  citizen:
    type: link
    model: citizens
    label: { ro: Cetățean, en: Citizen }
permissions:
  view: { all: [group:clerks], own: [signed-in] }
  add: [everyone]
  edit: { all: [group:clerks] }
  delete: { all: [role:administrator] }
```

- `name`: what the model is called, in Romanian and English.
- `title`: the field that names a record in lists.
- `fields`: each one keyed by its id, with a `type` from the [field types](#fields) and a `label` in both languages. Add `required`, `searchable`, `filterable` or `sortable` as needed. A `link` names the `model` it points at.
- `permissions`: who may `view`, `edit` and `delete` all records or only their own, and who may `add`. See [Who may do what](#who-may-do-what).
- The model's id (here `requests`) and each field's id use lower-case letters, digits and `_`, start with a letter, and are at most 30 characters long. A portal can have up to 50 models, each with up to 100 fields.

A model can also declare [KPIs](/portal/sites/kpis/) and have its own pages. See [Developer: KPIs](/portal/developer/kpis/) and [Developer: Listings](/portal/developer/listings/).

## Fields

| Type | Holds |
|---|---|
| `text` | Text, up to 10,000 characters (500 when filterable or sortable) |
| `largeText` | Text, up to 1,000,000 characters |
| `number` | A number |
| `money` | An amount with up to 4 decimals, answered as text such as `12.5000` |
| `decimal` | An exact decimal with `decimals` places (0 to 6, 2 by default), answered as text such as `125.750`; sent as a number or as text with a point; more places than the field has are refused, never rounded |
| `date`, `datetime`, `time` | `2026-11-10`, `2026-11-10T09:30:00Z`, `09:30` |
| `boolean` | `true` or `false` |
| `email`, `phone`, `url` | Checked as what they are; a `url` is http, https or mailto |
| `link` | One record of the model named by `model` |
| `links` | Several records of the model named by `model` |
| `location` | A GeoJSON point or polygon; `shape` and `snapshot` are its own keys: see [Maps](/portal/developer/maps/#a-location-field) |
| `file` | A list of files; `multiple`, `maxFiles`, `extensions`, `maxSizeKb` and `duplicates` are its own keys: see [Files](#files) |

A field can be `required`, `searchable` (text fields, searched by `q`), `filterable` and `sortable`. Links, long texts, locations and files can't be filtered or sorted on. Every record also has an `id`, an owner, and a note of when and by whom it was created and last changed.

### Instructions

A field can have `instructions`: the help a person reads under it while filling it in, in the page's languages.

```yaml
fields:
  amount:
    type: decimal
    label: { ro: Cantitate (kg), en: Amount (kg) }
    instructions:
      ro: Introduceți cantitatea lunară, cu punct zecimal.
      en: Enter the monthly amount, with a decimal point.
```

- **Shape:** a map with `ro`, `en` or both, each a text that isn't blank. Each is at most 500 characters, the same limit as a [form field's](/portal/developer/form-fields/#label-position-and-instructions) `instructions`. They are plain text, so `<`, `{{` and `{%` are refused. Anything else wrong is reported as the problem `instructions`, with the path of the language concerned, such as `/fields/amount/instructions/en`.
- **Which text:** the page's language if there is one, otherwise Romanian, otherwise English.
- **Where it shows:** under the field in a form [bound to the model](/portal/developer/forms/#a-form-bound-to-a-model) and in the model's own form `model-<id>`; in the listing's **Add** and **Edit** window; and behind a `?` on a column heading in a `lines` grid. Each is tied to its control with `aria-describedby`, while a column heading's accessible name is its label alone.
- **In a bound form:** when the configuration loads, every input component whose `key` is one of the model's fields and that has no `instructions` of its own takes the model's, in the form's `language`. The other languages go into the form's `i18n`, reusing the same text where the model has none in that language. A component with its own `instructions` keeps them, translation included. A component with `instructions: ""` says it wants none, so the model's aren't used. The console's builder never writes that (it drops empty texts), so it's only for hand-written files. The form's file itself isn't changed, only the form as loaded.
- **Same words, two translations:** a form looks up translations by the words themselves. So if the model's instructions use the same words as another text in the form (a label, another field's instructions, or the form's own translation of them) but are translated differently, the configuration is refused with `instructions_conflict`. The problem points at the form's component, or at `/fields/<id>/instructions/<language>` of the model for the model's own form. Reword one of them, or give the component its own instructions.
- **Hidden fields:** for a person who can't see a field listed in `hiddenFor`, its instructions are left out along with the component and its words.

When a record is deleted, links pointing to it are cleared, and its own links to other records go with it.

### Files

A `file` field holds uploaded files.

```yaml
fields:
  documents:
    type: file
    label: { ro: Documente justificative, en: Supporting documents }
    multiple: true        # several files; one when left out
    maxFiles: 3           # 1 to 20, with multiple; 5 when left out
    extensions: [pdf, docx, jpg, png]
    maxSizeKb: 5120       # 1 to 25600; 10240 when left out
    duplicates: rename    # rename (default), overwrite or refuse
```

- `extensions` is required: at least one of `pdf`, `doc`, `docx`, `xls`, `xlsx`, `odt`, `ods`, `csv`, `txt`, `jpg`, `jpeg`, `png` and `zip`, each listed once. Anything that can run (`exe`, `js`, `html`, `svg`, a document with macros and the like) is refused in the model's file, with its own reason. Uploaded files are also checked by their content, not just their name.
- The field can't be `filterable`, `sortable` or `searchable`, and takes no `calculated`, `prefill`, `validators` or `system`. It isn't allowed on a model that holds another model's lines (one with a link marked `lineOf`), or on a model with a `source`. `required`, `hiddenFor`, `editableBy`, `activeWhen` and `instructions` work as for any field.
- A form bound to the model keeps these limits. A `file` field goes into the form as a `files` component keyed by the field's id, and no other kind of component may use that key. Its settings for the extensions, count and size always come from the model, whatever the component says. A `files` component on any other key is the form's own upload, as before.

A record's value for the field is a list of `{ id, name, size, type }`: the id the portal keeps the file under, its name, its size in bytes and its media type. An empty field is `[]`. The API returns it in that shape, GraphQL gives `docs { id name size type }`, and an expression can read only `name`, `size` and `type`.

**Upload.** You send a file before the record that holds it:

```
POST /_portal/api/data/<model>/files?field=<field>&name=<file name>
content-type: application/octet-stream

<the bytes>
```

It answers `201` with `{ id, name, size, type }`. A visitor also gets a `claim`, a secret given only to the uploader.

To upload, the person must be signed in with the `data` access (an app's token works too) and be allowed to add or change records of the model. A visitor can upload where the model lets everyone add. If the field is hidden from them, the answer is `404`.

Refusals come as `400` with `file_name`, `file_empty`, `file_extension` or `file_content`; as `413` with `file_size`; and as `429` with `too_many` (more than 60 uploads a minute for a person, or 30 for one visitor network), or with `too_many_files` and `uploads_full` when too many files or bytes are waiting (100 files and 512 MB for one sender, 2 GB for all visitors, 4 GB in total).

An uploaded file waits a day for its record. After that, no write can use it. Meanwhile the bytes sit in the tenant's own files, under a name no folder uses.

**Write.** List the files in the record's values, by id:

```json
{ "applicant": "Maria Ionescu", "documents": [{ "id": "7f1e…" }, { "id": "c3d2…" }] }
```

Each entry is either a file the record already holds, which is kept as it is, or an upload by the same sender to this field. To keep existing files, send the list back as you read it, minus anything you want to remove. The name, size and type always come from the portal, whatever you send.

The file count, the rule for names already taken (`duplicates`) and the other checks all apply. A file that doesn't exist, belongs to another sender, or has waited more than a day is refused with `400` at the field.

When no signed-in person makes the write (a visitor's form, an endpoint or a job), name a visitor's upload together with its claim: `{ "id": "7f1e…", "claim": "…" }`. A bound form used by visitors also accepts it only from the network the file was uploaded from.

The record claims its uploads in the same transaction that writes it, whether through the API, GraphQL, actions, a bound form or a listing's dialog. A refused write claims nothing. A file left out of the new list is released and removed once the change is saved. `null` or `[]` releases them all, and so does deleting the record. A model that archives keeps an archived record's files. If you remove a `file` field from the model, its files stay for 30 days and are then deleted.

**Download.** `GET /_portal/api/data/<model>/<id>/files/<field>/<file id>` returns the bytes as `Content-Disposition: attachment`, with `X-Content-Type-Options: nosniff` and a `Content-Security-Policy: sandbox` that lets nothing run. It counts as reading the record: the person must be able to reach the record (through their own records and their row rules), and the field must not be hidden from them. Otherwise the answer is `404`. For people who see archived records, `?includeArchived=true` reads an archived record's file. For people who see the record's history, `?version=<n>` and `?asOf=<time>` serve a file from a past version, as long as the record still holds that file.

Going back to a version with `revert` leaves the file fields as they are. Files that were removed stay removed.

## Logic in a model's file

The model editor writes these keys, and you can also write them by hand. [Calculated fields and checks](/portal/sites/model-logic/) and [Lines, values from other records and states](/portal/sites/model-lines-states/) explain them for everyone else. Expressions are CEL with exact decimals, in the language those pages describe.

Besides `type`, `label`, `required`, `searchable`, `filterable`, `sortable` and `model`, a field can take:

```yaml
fields:
  grad_ocupare:
    type: decimal
    decimals: 2              # 0 to 6
    separator: point         # point, comma; left out: the page's language
    thousands: true
    min: 0
    max: 100
    calculated:
      expression: paturi_ocupate / (paturi_total * zile_luna) * 100
      when: se_aplica && paturi_total > 0      # empty when false
  media_an:
    type: decimal
    decimals: 4
    calculated:
      expression: avg(set.map(r, r.kg_pat_luna))
      when: luna == 12 && size(set) == 12
      over:                  # over other records; they are `set`
        model: fisa
        match: { unitate: unitate, an: an }     # their field: an expression of this record
        where: row.stare in ['transmisa']       # optional, over `row` and `record`
  paturi_ocupate:
    type: decimal
    decimals: 0
    required: true
    requiredAt: submit       # save (default) or submit
    requiredMessage: { ro: …, en: … }
    requiredWhen: { when: paturi_total > 0, at: save }
    activeWhen: se_aplica
    inactive: hidden         # or disabled
    editableBy: [group:dsp, role:administrator]
    validators:
      - kind: integer        # integer, positive_integer, email, date
        message: { en: Whole beds only }
      - expression: paturi_ocupate >= 0        # true when valid
        when: se_aplica
        message: { ro: …, en: … }
        severity: warning    # error (default) or warning
        at: submit
  cant_sp:
    type: decimal
    prefill:
      model: fisa_linie
      match:
        fisa.unitate: parent.unitate           # a field, or a link's field
        fisa.luna: "parent.luna == 1 ? 12 : parent.luna - 1"
        cod_deseu: cod_deseu
      field: cant_rs                           # or: expression over `source`
      missing: { value: "0", message: { ro: …, en: … } }
      states: [ciorna, corectat]               # default: every state that is not checked
      manualFlag: sp_manual
  fisa:
    type: link
    model: fisa
    lineOf: true             # this model's records are lines of fisa
  stare:
    type: text
    system: true             # only the portal writes it
```

A model can take:

```yaml
results: { problemCount: nr_probleme, complete: complet }
rules:
  - id: paturi
    label: { ro: …, en: … }
    check: paturi_ocupate <= paturi_total * zile_luna   # true when valid
    when: se_aplica                                      # optional
    field: paturi_ocupate                                # where the words are said
    message: { ro: "Maximum {{paturi_total * zile_luna}}", en: "At most {{paturi_total * zile_luna}}" }
    severity: error          # or warning
    at: save                 # or submit
    disabled: false
  - id: unica
    label: { ro: …, en: … }
    unique: [unitate, an, luna]
    field: luna
    message: { ro: …, en: … }
lines:
  model: fisa_linie
  rows:
    mode: fixed              # one line for each record of `from`
    from: nom_cod
    where: { activ: true }
    order: ord
    field: cod_deseu         # the line's link field that takes the record
    # or: { mode: free, min: 0, max: 20 }
states:
  field: stare
  initial: ciorna
  submittedAt: transmis_la   # optional
  submittedBy: transmis_de   # optional, the person's id
  list:
    ciorna: { label: { ro: …, en: … }, editableBy: [group:furnizori] }
    transmisa: { label: { ro: …, en: … }, checked: true }
  transitions:
    - id: transmite
      label: { ro: Transmite, en: Submit }
      from: [ciorna]
      to: transmisa
      by: [group:furnizori]
      when: complet           # optional
      comment: false          # true asks for one
lock:
  editable: now < startOfDay(an + 1, 4, 1) || user.roles.exists(r, r == 'administrator')
  message: { ro: …, en: … }
  covers: [update, delete, transition]   # default: all three
```

### What a write answers

Every way of writing a record refuses in the same shape. A write that breaks a check answers `400` with `error: "record_invalid"` and the full list of `problems`:

```json
{
  "error": "record_invalid",
  "message": "Maximum 3000 (beds × days in the month)",
  "field": "paturi_ocupate",
  "problems": [
    {
      "field": "paturi_ocupate",
      "line": null,
      "message": "Maximum 3000 (beds × days in the month)",
      "severity": "error",
      "at": "save",
      "rule": "paturi"
    }
  ]
}
```

For a problem on a line, `line` is `{ "index", "id", "key" }`: the line's position in the record's lines, its id once saved, and, for a fixed row, the id of the record it was made from. `at` is `save` or `submit`. A record held by its lock answers `403` with `error: "record_locked"` and the lock's message. A record in a state where nobody may change it answers `403` with `state_locked`. In GraphQL, the error's `extensions` carry `code`, `field` and `problems`. In an action, the message lists the problems with severity error.

A write that succeeds returns the record as usual, plus `_problems` (the ones that didn't block it: warnings, and checks that only apply on submit) and, for a header, `_lines`. If a value to be taken from another record wasn't found, the answer adds `_notes`. `GET /_portal/api/data/<model>/<id>` on a header includes `_lines` too, and GraphQL records have `_problems` and `_lines`.

### Lines

A header's `POST` and `PATCH` take `lines`: a list of `{ "id"?, …fields }`, written together with the header in one transaction. Fixed rows are matched by `id` or by the row's link field, and are never added or removed. With free rows, the list you send replaces the whole list. You can also write, change or delete a single line on its own at `/_portal/api/data/<line model>`; the header is recalculated in the same transaction. In GraphQL, `create_<model>` and `update_<model>` take `lines` among their `values`.

### What a form needs

`POST /_portal/api/data/<model>/evaluate` takes `{ "id"?, "values"?, "lines"? }` and writes nothing. It answers with what the write would do: `values` (including calculated values and values taken from other records), `active`, `required` (`save`, `submit` or `null`), `editable` (taking rights, the lock, the state and portal-only fields into account), `lines`, `problems`, `notes`, `locked`, `state`, and the `transitions` the person may make from the record's current state. This is how a form opens with last month's value already filled in, and how it checks itself while being filled.

### States

- `POST /_portal/api/data/<model>/<id>/transition` takes `{ "to"` (or `"transition"` for a move's id)`, "comment"?, "values"?, "lines"? }`. The values and the move are a single write. It returns the record the way `PATCH` does.
- `GET /_portal/api/data/<model>/<id>/transitions` returns the log: `items` with `from`, `to`, `transition`, `by` (`id`, `name`), `at` and `comment`.
- GraphQL has `transition_<model>(id, to, transition, comment, values)`.
- The action `changeState` takes `model`, `id`, `to` and, optionally, `comment` and `values`, all expressions.
- `POST /_portal/api/data/<model>/recalculate` takes `{ "filter"?, "after"? }`, where `filter` uses filterable fields. It recalculates the fields calculated from other records, 1,000 records per page, and is open to people who may change every record. It answers `{ "recalculated", "failed", "next" }`; call again with `"after": <next>` until `next` is `null`. The action `recalculateRecords` takes `model` and `where` and works through all the pages for you.
- `GET /_portal/api/tenant/data/model-log?model=<id>&limit=<n>&before=<id>` returns the model's log, newest first, for administrators: `{ "items": [{ "id", "at", "model", "recordId", "field", "rule", "line", "kind", "message" }], "next" }`.

A write is refused if it tries to change a calculated field, a field the portal writes itself (the state, the recorded results of the checks, the flag marking a value typed by hand), or, for people not named in its `editableBy`, a field that has that key.

## History

With `history`, the model keeps a version of every write and archives what's deleted. See [History and archiving](/portal/sites/data-models/#history-and-archiving).

```yaml
history:
  enabled: true
  archive: true
  archiveReason: true
  referenceState: accepted
permissions:
  history: [group:auditors]
  archive: { all: [group:clerks], own: [signed-in] }
  viewArchived: [group:clerks]
  restore: [role:administrator]
```

- `enabled`: keep every version. This is the default once `history` is present. `false` turns it off but keeps the versions already written.
- `archive`: deleting archives the record. This is the default while history is on. With `false`, versions are still kept but deleting is permanent.
- `archiveReason`: archiving needs a reason. Not allowed with `archive: false`.
- `referenceState`: the state whose sealed version represents a closed period. You read it with `version=accepted`.
- `permissions.history`: who sees the versions of the records they may read. If you leave it out, only administrators do. `archive`, `viewArchived` and `restore` say who archives (all or own, as with deleting), who sees archived records and who restores them. All four need `history`.
- A model with history gets the columns `archived_at`, `archived_by` and `archive_reason`, so no field may use those as its id. It also gets a table of versions, `portal__versions`, and a view of each record's reference version, `portal__reference`, both readable from the [data console](/portal/console/data-console/).

## Who may do what

`permissions` says, for each role, whether it may view, edit and delete **all** records or only its **own**, and who may **add** records. It uses the same principals as the rest of the portal: `everyone`, `signed-in`, `role:administrator`, `user:<email>`, `group:<name>`, `organization:<path>`. Administrators can always do everything, and with no `permissions` at all, only they can.

A record is someone's own if they added it. Visitors own nothing, so with `add: [everyone]` a public form can add records that the visitors who sent them can't see afterwards.

### Access by condition

`permissions` can also hold `rules`, a `holder`, and who may work on the holder's behalf. A rule grants a verb (`view`, `add`, `edit` or `delete`) to some principals, but only for the records a [CEL](/portal/developer/actions/) condition picks, using `record` and `user`:

```yaml
permissions:
  view: { all: [role:user_vizualizare] }
  rules:
    view:
      - to: [role:user_dsp]
        when: record.entitate.judet == user.fields.judet || record.entitate.retea == user.fields.retea
      - to: [role:user_furnizor]
        when: record.entitate in user.fields.entitati
    edit:
      - to: [role:user_furnizor]
        when: record.entitate in user.fields.entitati
  holder: entitate
  onBehalf:
    - to: [role:user_dsp]
      when: user.fields.judet != null
  reasons:
    - Spitalul nu are acces la internet
```

The condition can read `record.<field>` (plus `record.<link>.<field>` up to four links deep, `record.owner` and `record.id`), `user.id`, `user.roles` and `user.fields.<key>`. It may use `==`, `!=`, `<`, `<=`, `>`, `>=`, `&&`, `||`, `!` and `in`. If the person has no value for something the condition reads, the condition is false. The file is refused if a condition doesn't parse, names a field or user field that doesn't exist, or compares values of different kinds.

If the model has `states`, `holder` can change only while the record is in `states.initial`. An attempt in any other state is refused with `holder_locked` and recorded in the audit log.

A field can name the roles it's hidden from with `hiddenFor: [user_viz]` (role codes, each listed once). The field disappears for anyone whose counted roles are all on the list. See [Fields hidden from a role](/portal/sites/row-access/#fields-hidden-from-a-role).

`holder` names a link field of the model. `onBehalf` says who may work on a record whose holder isn't one of the person's own entities, with an optional condition. `reasons` lists the reasons the console offers. Every such change needs a reason: `reason` on the REST API (as a query parameter, or the percent-encoded `X-Portal-Reason` header), `reason` on a GraphQL change, and `reason` on the record actions. See [Access to records by condition](/portal/sites/row-access/).

### User fields

The fields the portal keeps for each person are listed in `users/fields.yaml`. Besides `text`, `number`, `boolean`, `date`, `email` and `phone`, a field can be a `link` or `links` with the `model` it points at. `institution: true` marks the link that names the person's institution, and `ownEntities: true` marks the links naming the entities they work for:

```yaml
- key: judet
  label: { ro: Județ, en: County }
  type: link
  model: judete
- key: entitati
  label: { ro: Entitățile proprii, en: Own entities }
  type: links
  model: entitati
  ownEntities: true
```

Rules and expressions read such a field as `user.fields.<key>`, which gives the record's id or the list of ids.

## When the file changes

The portal adds whatever the file adds: a new model gets its table, and a new field gets its column. It never takes anything away. If you remove a field or model from the file, its data is kept, and it comes back with that data if you put it back.

A field's type can never change. If a file tries to, it's refused on save and the portal keeps what was live. Add a new field with the new type instead.

## The API

Records are served from the portal's own address:

- `GET /_portal/api/data/<model>` lists records. It takes:
  - `filter.<field>=<value>` on a filterable field;
  - `q=` to search the searchable fields;
  - `sort=<field>` or `sort=-<field>`;
  - `limit` (at most 100);
  - `after`, to page on.
  The answer has `items`, plus `next` when there are more.
- `GET /_portal/api/data/<model>/<id>` reads one record.
- `POST /_portal/api/data/<model>` adds one.
- `PATCH /_portal/api/data/<model>/<id>` changes the fields given.
- `DELETE /_portal/api/data/<model>/<id>` deletes one.

Adding, changing and deleting need someone signed in, and an app's token needs the `data` access. A record someone isn't allowed to see behaves as if it didn't exist. A value that doesn't fit its field is refused, and the error names the field.

### History and archiving through the API

On a model that keeps its history:

- `DELETE /_portal/api/data/<model>/<id>` archives the record. `?reason=` gives the reason; a model that requires one refuses the call without it, naming `reason`. An archived record behaves as if it didn't exist, except for people who see archived records.
- `GET /_portal/api/data/<model>?archived=only` lists only the archived records. `includeArchived=true` adds them to the rest, and works on a single record too. Archived records have `archivedAt`, `archivedBy` and `archiveReason`. For anyone who isn't allowed to see them, `archived=only` returns an empty list and `includeArchived` changes nothing.
- `POST /_portal/api/data/<model>/<id>/restore` brings an archived record back.
- `GET /_portal/api/data/<model>/<id>/versions` lists the record's versions, oldest first: up to `limit` (200 by default, 500 at most) after the version `after`, with `truncated: true` when there are more. Each has `version`, `at`, `operation` (`create`, `update`, `transition`, `archive`, `restore`, `revert`, `auto`, `initial`, or `delete` for the last version of a record deleted for good), `detail`, `channel` (`form`, `listing`, `rest`, `graphql`, `job` or `endpoint`; `listing` only comes from a person's session), `author` (kind, name and email as they were then, and `status`: `active`, `disabled` or `deleted`), `onBehalf`, `changed`, `sealed`, `sealState` and `sealLabel`. `?sealed=true` lists only the sealed ones.
- `GET .../versions/<n>` returns one version with its `values` and `refs` (the title each link had).
- `GET .../versions/compare?from=<n>&to=<m>` returns the fields that differ, each with both values.
- `GET .../versions/verify` recalculates the sealed versions' fingerprints. It returns `{ ok: true, checked: N }`, or `{ ok: false, version: N }` for the first version that was changed.
- `POST .../versions/<n>/revert` writes version *n*'s values as a new version, saved by the caller, so the model's checks apply.
- `GET .../<id>/title` returns `{ id, title, archived }` for a record a link points at, even an archived one.
- Versions can never be changed. `PATCH`, `PUT` and `DELETE` on `.../versions` and `.../versions/<n>` answer 403 `version_immutable` and are recorded in the audit log.

A person sees a record's versions only if `permissions.history` names them and they may read the record. For anyone else, each of these calls answers as if the record didn't exist.

#### Reports and closed periods

`GET /_portal/api/data/<model>` and `GET .../<id>` can read the past:

- Both need the right to see the history. Anyone without it, visitors included, is answered as if the model kept none. A record that's archived now shows up in the past only for people who see archived records.
- `asOf=<date or date and time>` returns each record as it was at that moment: its last version made at or before it. A time without a zone is read as Romanian time and compared in UTC; `2026-11-15T00:00Z` or `+02:00` are taken as written. Records not yet created by then are missing, and so are records already archived by then.
- `version=accepted` returns each record's last version sealed in the model's `referenceState`, whatever state it's in now. Records never sealed in that state are missing, and so are records archived now. Combined with `asOf`, you get the last such version made by then.
- Both respect the caller's reach: a person who can read only their own records gets only those. Each item carries `_version`, the version it is.

A reporting tool that loads the versions itself reads them through the [data console](/portal/console/data-console/). `portal__versions` holds every version with `seq` and `tx` (the transaction that wrote it). `seq` is assigned when a version is written, not when its transaction completes, so a lower `seq` can appear after you've already read a higher one. That makes `seq` alone an unsafe watermark. Instead, read `portal__settled`, the versions that no open transaction on the server can still add to, with `where (tx, seq) > (<last tx>, <last seq>) order by tx, seq`. `portal__reference` gives each record's reference version.

### Records for a service

A program can read the records a person owns, for that person. This is how a website chat tells a signed-in visitor where their own request stands. It is one route, apart from the data API above:

```
GET /_portal/api/me/records?model=<model>[&id=<record>][&limit=1..50][&after=<cursor>]
```

The caller is one of two kinds:

- **A service.** An OAuth client whose scopes hold both `act-as` and `records`, which the console offers as **Act for a person** and **Read a person's own records**. It names the person in the `X-Portal-Acting-Person` header, and it gets a token from `/_portal/oauth/token` as [Service accounts](/portal/console/service-accounts/#oauth-clients) describes. A token missing either scope answers `403` with `insufficient_scope`.
- **A person.** Someone signed in with the `me` scope, who sends no header and reads their own records.

A person who sends the header gets `400` with `acting_person_not_allowed`.

The header names the person in one of three ways:

- their email;
- their portal user id;
- `oidc:<issuer> <sub>`, with one space between the issuer and the subject: the person who signed in through the OpenID Connect provider whose issuer is exactly `<issuer>`, and whose id there is `<sub>`. A provider with another issuer never matches.

The portal then reads as that person: the model must be one they may read, the records are the ones they own, and each carries only the fields they may see. A person who is unknown, ambiguous or not active, a model they may not read and a record that belongs to someone else all answer `200` with `{ "items": [] }`, so a service learns nothing about who exists.

```json
{
  "items": [
    {
      "id": "5d5c1c7e-0c64-4a70-9b0a-6c1f3f2f8d11",
      "model": "requests",
      "fields": { "case_number": "2026/41", "case_stage": "Review" },
      "createdAt": "2026-12-01T09:12:44Z",
      "updatedAt": "2026-12-16T14:03:09Z"
    }
  ],
  "next": "…"
}
```

`items` are newest change first. `next` is there only when there are more, and goes into `after`. With `id`, `items` holds that one record, or nothing when it isn't the person's.

Every read for a person is in the [audit log](/portal/console/audit/) as `records.read_on_behalf`, with the model, the ids returned and the client; the person is named on the entry. A person reading their own records adds no entry. A model that tells a person where their case stands carries `case_id`, `case_number`, `case_stage`, `case_resolution` and `case_changed_at`: see [A record that keeps its case's stage](/portal/developer/keel/#a-record-that-keeps-its-cases-stage).

## GraphQL

The same records are available over GraphQL at `POST /_portal/api/graphql`, with the same rules as the API above. Each person sees only the models they can reach:

- `get_<model>(id: "…")` reads one record, or returns null if there's none they can see.
- `list_<model>(first, after, q, sort, filter)` lists records, with `items` and `next` as above. `filter` takes the filterable fields.
- `create_<model>(values: {…})`, `update_<model>(id: "…", values: {…})` and `delete_<model>(id: "…")` change records. They're offered only to someone signed in: never to visitors, and never while an administrator is viewing the portal as someone else.

On a model that keeps its history, `get_<model>` and `list_<model>` also take `asOf`, `version: "accepted"` and `includeArchived` (`onlyArchived` for a list), and a record has `archivedAt`. `versions_<model>(id: "…")` lists the versions and `version_<model>(id: "…", number: 1)` opens one, each with `values`, for the people the model names. `restore_<model>(id: "…")` brings a record back and `revert_<model>(id: "…", version: 1)` writes an old version back. `delete_<model>` takes `reason`. Anything a person may not do is left out of their schema: `asOf` and `version` appear only for people who see the history, and `includeArchived` and `onlyArchived` only for people who see archived records. A link to an archived record shows its title and `archivedAt`.

A record has `id`, `ownerId`, `createdAt`, `updatedAt` and its fields. A link returns the linked record if the person may see it. A `file` field returns a list of `{ id name size type }` (`docs { id name size type }`) and is written as a list of `{ id }` naming uploads and files the record already holds, as described in [Files](#files). The bytes themselves are downloaded from the data API.

```graphql
{
  list_requests(first: 20, filter: { status: "new" }) {
    items { id subject applicant { name } }
    next
  }
}
```

```graphql
mutation {
  create_requests(values: { subject: "Fence repair" }) { id }
}
```

A request may nest 6 levels deep, ask for 10 things at its top level and name 500 fields in total. A request that would read more than 2000 records stops with a single `too_costly` error and no data. A refused value names its field in `extensions.field`. Every change gets its own entry in the [audit log](/portal/console/audit/).

## Links in depth

`unique`, `lookup` and models read from a data source (`source`) are covered in [Developer: Data sources](/portal/developer/data-sources/#entities).

## Reading records as a person may

If you need a read that the portal's own pages and APIs don't make (an export, say), ask for the person's rights once and use the answer. `RowAccess.readable(model)` tells you whether they may see any record, which ones (`scope`: their own, or a condition as SQL), the model minus the fields hidden from them, and the field ids. `RowAccess.list(model, query)` and `RowAccess.get(model, id)` are the data API's own list and get, with the rules and hidden fields applied. Don't read the table or `listRecords` directly, because nothing else enforces the rules.
