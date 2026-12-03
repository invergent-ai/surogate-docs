---
title: Extension fields
description: The keys of the barcode, barcode scanner, IBAN and signature fields.
---

This page is the configuration behind [Extension fields](/portal/sites/form-fields/). Go there for what each of the four fields does in a form and in the console.

## The fields

In a form's `components` (`forms/<id>.yaml`):

```yaml
- { type: textfield, key: receipt, label: Receipt number, input: true }
- { type: barcode, key: receiptCode, label: Receipt code, from: receipt, format: qrcode }
- { type: barcodeScanner, key: envelope, label: Code on the envelope, input: true, formats: [ean13, code128, qrcode] }
- { type: iban, key: account, label: Account to receive the money, input: true, countries: [RO], validate: { required: true } }
- { type: signature, key: signature, label: Signature, input: true, footer: Sign here, validate: { required: true } }
- { type: location, key: place, label: Place, shape: point, input: true }
```

- `barcode`:
  - Give either `text` (a fixed text) or `from` (the key of the field it follows), never both.
  - `format`: one of `qrcode`, `datamatrix`, `pdf417`, `code128`, `code39`, `ean13`, `ean8`, `upca` or `itf14`. Optional; the default is `qrcode`.
  - It needs no `input` and sends nothing.
- `barcodeScanner`:
  - `formats`: a list drawn from `qrcode`, `code128`, `ean13`, `ean8`, `upca`, `code39`, `itf`, `datamatrix` and `pdf417`. Optional; leave it out to accept them all.
  - It takes `autocomplete` and the usual text checks under `validate`.
- `iban`:
  - `countries`: a list of two-letter country codes in capitals, such as `[RO]`. Optional; leave it out to accept any country that uses IBANs.
  - It takes `autocomplete`.
- `signature`:
  - `footer`: the text under the signing pad. Translate it under `i18n`, just like a label.
  - `width` and `height`: values such as `100%` or `150px`, up to 2,000 by 1,000 pixels.
  - `penColor` and `backgroundColor`: colours such as `#1a2b3c`, `black` or `rgb(245, 245, 235)`.
- `location`:
  - `shape`: `point`, `polygon` or `any`. Optional; the default is `any`.
  - It sends a GeoJSON point or polygon, which the server checks again. See [Maps](/portal/developer/maps/#a-location-field).

## A signature saved as a file

A form's actions can save the signature as a PNG in one of the portal's [folders](/portal/console/files/), using `writeFile` with `encoding: dataUrl`. A [document action](/portal/sites/document-actions/) can also put it in a PDF, as an `<img>` whose `src` is the signature.

In the same form's actions:

```yaml
actions:
  submitted:
    - type: writeFile
      folder: requests
      name: '"signature-" + submission.id + ".png"'
      content: form.signature
      encoding: dataUrl
```

- `encoding: dataUrl`: the content is the signature image exactly as the form sent it, and the file you get is that image.
- Only `writeFile` accepts this encoding. `readFile` reads `text` or `base64`.

## Whole number

For whole numbers, use the portal's `integer` type in a form's `components` (`forms/<id>.yaml`):

```yaml
- { type: integer, key: places, label: Number of places, input: true, description: From 1 to 20., validate: { required: true, min: 1, max: 20 } }
```

- `validate.min` and `validate.max`: whole numbers, no larger than 9,007,199,254,740,991 in either direction, written as numbers (which is what the console writes). A bound that isn't a whole number is refused with `integer_bounds`.
- It takes the common keys: `label`, `placeholder`, `description`, `validate.required` and a condition.
- The form sends a JSON number. The portal refuses text, a number with decimals, or a number that isn't exact, and answers the submission with 400 `invalid` and `errors: [{ path: "places", message: "integer" }]`. A number below `min` or above `max` gets the error `min` or `max`. An empty value is kept as `null`, and `-0` as `0`.
- A "Fields from JSON" description can use the type `integer`, with `min` and `max`.

## Files

In a form's `components`:

```yaml
- type: files
  key: documents
  label: Supporting documents
  input: true
  multiple: true
  maxFiles: 3
  extensions: [pdf, jpg, png]
  maxSizeKb: 5120
  duplicates: rename
  validate: { required: true }
```

- `multiple`: whether the field takes more than one file. With it off, `maxFiles` is 1.
- `maxFiles`: 1 to 20. With `multiple` on and `maxFiles` left out, it's 5.
- `extensions`: at least one, chosen from `pdf`, `doc`, `docx`, `xls`, `xlsx`, `odt`, `ods`, `csv`, `txt`, `jpg`, `jpeg`, `png` and `zip`, with no repeats. Extensions for files that run code, or can carry code that runs (such as `exe`, `js`, `html`, `svg`, `docm` or `xlsm`), are refused with `files_active`.
- `maxSizeKb`: 1 to 25,600. The default is 10,240.
- `duplicates`: `rename` (the default), `overwrite` or `refuse`.
- A form with a `files` field can't be `offline` (`offline_files`).

The other reasons the console gives are `files_extensions`, `files_max_files`, `files_max_size`, `files_duplicates` and `files_multiple`.

**Uploading.** Each file is uploaded before the form is sent, one file per request:

```
POST /_portal/api/forms/<form>/files?field=<key>&name=<name>&site=<site>
content-type: application/octet-stream
x-portal-csrf: <token>
```

- The body is the file's bytes. Anyone who may send the form may upload to it, under the same host, site, CSRF and visitor rules.
- It answers 201 `{ id, name, size }`, or 400, 413 or 429 with `{ error, message, setting? }`. `error` is one of:
  - `file_extension`, `file_content`, `file_size`, `file_empty` or `file_name`;
  - `too_many`: a visitor sent more than 30 in a minute from one address, or a signed-in person more than 60;
  - `too_many_files`: 100 uploads are already waiting for one person on this form, or 100 for the visitors of one network;
  - `uploads_full`: the waiting files already take 512 MB for the sender, 2 GB for all of the tenant's visitors, or 4 GB for the whole tenant.

  Waiting uploads are counted and saved in one step per tenant, so uploads that arrive at the same moment can't slip past the limit together.
- The name's last extension, in lower case, must be in the field's list. The start of the file must match that extension: a PDF header at byte 0, a JPEG or PNG signature, a compound file for `doc` and `xls`, the parts of an Office Open XML or OpenDocument ZIP with no macro, a ZIP, or UTF-8 text with no NUL for `csv` and `txt`. A file that starts like a program (ELF, Mach-O, or a Windows program's `MZ` header) is `file_content` whatever its extension. An Office Open XML or OpenDocument file must start with the ZIP signature.
- The portal strips the name's path, control characters and leading and trailing spaces, but keeps its diacritics. The name can be up to 200 characters, extension included.
- The bytes go to the portal's files, filed under the form and never under the person's name.

**Sending.** The field's value is a list of `{ id, name, size }`.

- Each entry must point to an upload this sender (a person or a visitor) made to this field, which no submission holds yet. The portal keeps the upload's own name and size.
- The count is checked again (`file_count`). Names that differ only in capitals are handled as `duplicates` says: renamed to `report (1).pdf`, the newest kept, or refused with 400 `file_duplicate` and the name. A reference to a file that wasn't uploaded this way gets 400 `file_unknown`.
- A required field with no file gets `required`.

**Waiting.** An upload that no submission holds is deleted after 24 hours, unless the person's draft of the form refers to it. A draft keeps references only to the person's own waiting uploads. A visitor's upload is saved with the network it came from (`form_uploads.network`), and that's what the visitor limit counts. Erasing a person (GDPR) deletes the uploads they left waiting, both rows and bytes. An upload whose submission is gone can't be sent again.

**Reading.** `GET /_portal/api/forms/<form>/submissions/<id>/files/<file>` is for the form's reviewers. Anyone else gets 404, and the check runs on every download. It returns the bytes with `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff` and a sandboxing `Content-Security-Policy`. The console lists the files as links, while the CSV and the notification email carry only their names. When a submission is deleted, or purged by its retention, its files go with it.

In an action, the field is a list: `form.documents` holds `{ id, name, size }` for each file.

## Fields from JSON

In a form's `components`:

```yaml
- type: jsonFields
  key: load
  label: Load details
  input: true
  source: value
  valueName: loadFields
```

`source` is one of four kinds, and each takes its own keys:

| `source` | Takes | Where the JSON is |
|---|---|---|
| `text` | `jsonText` | Written into the form itself: up to 256 KB, a list of fields the console checks before saving |
| `file` | `folder`, `file` | A `.json` file in one of the portal's folders |
| `value` | `valueName` | The result of a [named value](/portal/developer/values/) |
| `web` | `connector`, `path`, `query`, `dependsOn` | The body of a GET through a web [connector](/portal/developer/connectors/) |

- `listPath`, for every source: where the list of fields sits in the JSON, as names and list positions joined by dots, such as `data.fields`. Leave it empty or out when the JSON is the list itself.
- `path`: added to the connector's address, with no `?`, `#`, `\` or `..`. `query` is a list of `name = expression` lines, each expression CEL of up to 500 characters. From the form it can read only `form.<key>` for the keys in `dependsOn`. It can also read `user`, `site`, `locale`, `now` and `values`.
- `dependsOn`: the keys of other fields in the form. When one of them changes, the page asks for the fields again after 300 ms. It can't name the container itself.
- `validate.required`: the form is refused if the fields couldn't be loaded.
- The other reasons the console gives are `json_fields_source`, `json_fields_text`, `json_fields_file`, `json_fields_value`, `json_fields_connector`, `json_fields_path`, `json_fields_query`, `json_fields_list_path`, `json_fields_depends`, and, when it names what the portal lacks, `json_fields_no_folder`, `json_fields_no_value` and `json_fields_no_connector`.

**The description.** The JSON is a list of 1 to 50 objects, up to 256 KB:

```json
[
  { "key": "cantitate", "type": "integer", "label": { "ro": "Cantitate (kg)", "en": "Quantity (kg)" }, "required": true, "min": 0 },
  { "key": "ambalaj", "type": "select", "label": "Packaging", "options": [{ "value": "bag", "label": "Bag" }, { "value": "pallet", "label": "Pallet" }] }
]
```

- `key`: a letter, then letters, digits and underscores, up to 64 characters. A key can't match one of the form's own fields, and can't appear twice.
- `type`: `text`, `textarea`, `number`, `integer`, `email`, `date`, `datetime`, `select`, `multiselect`, `radio`, `checkboxes`, `checkbox`, `slider` or `static`. `slider` is a number box for now. `date` and `datetime` use the browser's own boxes, holding `YYYY-MM-DD` and `YYYY-MM-DDTHH:MM`. `static` shows its label and description as plain text, with no markup.
- `label` and `description`: a text, or `{ ro, en }`. A label can be up to 300 characters, a description up to 1,000.
- `required`: true or false. `default` must fit the type.
- `options`: for `select`, `multiselect`, `radio` and `checkboxes`, 1 to 200 entries of `{ value, label }`, with no value repeated.
- `min`, `max` and `step`: numbers for `number`, `integer` and `slider` (whole numbers for `integer`), whole lengths for `text` and `textarea`, and the first and last date for `date` and `datetime`, written as the type writes them.

If anything is wrong, the whole description is refused. The reasons, as the page and the API give them, are `not_list`, `empty`, `too_large`, `too_many`, `bad_field`, `unknown_type`, `bad_key`, `duplicate_key`, `key_overlap`, `bad_label`, `bad_options`, `bad_default`, `bad_limits` and `not_json`.

**Asking for the fields.** The page asks for them when the form opens, and again whenever a field in `dependsOn` changes:

```
POST /_portal/api/forms/<form>/fields/<key>
{ "locale": "en", "values": { "waste_code": "18 01 03" }, "site": "main", "replaces": "<token>" }
```

- It answers with one of:
  - 200 `{ token, fields, components }`;
  - 502 `fields_unavailable` when the source can't be read (an error, no answer within 5 seconds, or a status other than 2xx);
  - 422 `fields_refused`, with `reason` (and `field`), when the JSON was read but refused;
  - 429 `too_many` past 60 requests a minute from one place;
  - 429 `fields_full` when the person (or, for a visitor, the place) already holds 100 descriptions and `replaces` names none of them.
- A `value` or `web` source is read by the same engine that runs actions, so its connectors, credentials, guarded calls and time limit are the same as for every form action. A visitor's call is made as a visitor.
- The portal keeps what it served for 24 hours under `token`. Asking again for the same description (same form, container, source answer, asker and `dependsOn` values) returns the same `token` and restarts its 24 hours, without adding a row.
- `replaces` is the token the page currently holds. When the page asks again with other values, the portal drops the row that token names, as long as it's the asker's own. If it belongs to someone else, or the portal doesn't have it, nothing is replaced.
- The token belongs to the asker, whether that's the signed-in person or a visitor. It's saved with the `dependsOn` values it was asked for.

**Sending.** The form is sent with the values under the container's key, along with the tokens:

```json
{ "locale": "en", "data": { "code": "LV-2041", "load": { "cantitate": 120 } }, "fieldTokens": { "load": "<token>" } }
```

- The values are checked like the form's own fields, against the fields served under the token, not against whatever the source says now. A name that isn't among the fields is `unknown_field`, and errors use paths such as `load.cantitate`.
- A container that served nothing and was sent nothing is left out of the submission, unless it's required (`fields_unavailable`).
- Values sent with a token the portal doesn't know get `fields_expired`. So do values sent with a token served to someone else (a visitor's token sent by a signed-in person, or the reverse), or one asked for with different `dependsOn` values from the ones the form holds when it's sent. In each case the page asks for the fields again.

**In actions.** In the form's [actions](/portal/developer/actions/), the values are `form.<key>.<field>`, such as `form.load.cantitate`. The Forms page, the CSV export and the notification email show them as `cantitate: 120`.

## Currency

This is the configuration behind [Currency](/portal/sites/form-field-types/#currency). In a form's `components`:

```yaml
- type: currency
  key: cost
  label: Disposal cost
  input: true
  currency: RON
  display: symbol
  position: after_space
  decimalSeparator: ','
  thousandsSeparator: '.'
  decimals: 2
  validate: { required: true, min: 0, max: 1000000 }
```

- `currency`: an ISO 4217 code, such as `RON`, `EUR` or `JPY`. The default is `RON`.
- `display`: `symbol` (the default) or `code`.
- `position`: `before`, `before_space`, `after` or `after_space` (the default).
- `decimalSeparator`: `','` (the default) or `'.'`.
- `thousandsSeparator`: `none`, `'.'`, `','`, `space` or `narrow` (a narrow no-break space). The default is `'.'` when the decimal separator is a comma, and `','` when it's a point.
- `decimals`: 0 to 4. The default is the currency's own, which is always 0 for a currency such as `JPY`.
- `validate.min` and `validate.max`: numbers, or texts holding a number, compared as decimals.
- A form saved with form.io's own `decimalLimit` and `delimiter` still loads. When the portal loads it, or the console cleans it, `decimalLimit` becomes `decimals`, and `delimiter: true` becomes a `thousandsSeparator`: `','`, or `'.'` when the field's `decimalSeparator` is a comma. `delimiter: false` becomes `none`. The old field wrote decimals with a point, so `decimalSeparator` is `'.'` when the field doesn't name one. New keys win over old ones, and the old keys are never written back: the console shows and saves the new ones.

The console refuses the form when:
- the two separators are the same (`currency_separators`);
- the decimals aren't 0 to 4 (`currency_decimals`);
- the currency isn't on the list (`currency_code`);
- a position, display or separator isn't one of the choices (`currency_options`);
- a bound isn't an amount, or has more decimals than the field (`currency_bounds`);
- `min` is above `max` (`limits`).

**The value** is a JSON number, such as `1234567.5`. A bad value gets the submission refused with `400`:

```json
{ "error": "invalid", "message": "The form is not filled in right.", "errors": [{ "path": "cost", "message": "currency_decimals" }] }
```

- `currency_decimals`: more decimals than the field keeps. The portal counts the digits in the number's shortest text as sent (`10.555` has three, and `0.1 + 0.2` as a float has seventeen). It never rounds, so a floating-point sum is refused.
- `currency`: not a number, not finite, or too large to hold exactly down to the last of the field's decimals.
- `min` and `max`: outside the bounds, compared exactly.
- `required`: nothing sent, as for any field.

The value is kept exactly as sent, except that `-0` becomes `0`. The CSV export writes the number's own text.

## Phone number

This is the configuration behind [Phone number](/portal/sites/form-field-types/#phone-number). In a form's `components`:

```yaml
- type: phone
  key: contact_phone
  label: Contact person's phone
  input: true
  defaultCountry: RO
  countries: [RO, FR, DE]
  validate: { required: true }
```

- `defaultCountry`: a two-letter country code in capitals. The default is `RO`. If you set `countries`, it must be one of them.
- `countries`: the countries a number may come from, each one the numbering library knows. Leave it out to allow every country.
- form.io's `phoneNumber` is the older field. It still works as before, but the builder no longer offers it.

The console refuses the form when a country isn't one the numbering library knows or is listed twice (`phone_countries`), or when the default country isn't a country or isn't among those allowed (`phone_default`).

**The value** is a text, which the page keeps in E.164 form: `+40723456789`. If you send a value yourself (through the forms API), write it in international form. The portal takes out spaces, points, dashes, brackets and a `(0)`, then checks that the number is valid for the country its code and digits point to. It uses [libphonenumber-js](https://gitlab.com/catamphetamine/libphonenumber-js)'s `min` metadata, the same the page uses, and keeps the E.164 text. A bad value gets the submission refused with `400` and an `errors` entry:

- `phone`: not a valid number, or not in international form. A national number such as `0723456789` is refused, because the API has no country to read it in.
- `phone_country`: a valid number from a country that isn't in `countries`.

The page loads the numbering library from `/_portal/assets/libphonenumber/<version>/libphonenumber-min.js`, but only on a page whose form has a phone field. `<version>` is the version of `libphonenumber-js` the portal is installed with. The portal serves it as one fixed, `immutable` file, so a new version gets a new address.

## Date and time

This is the configuration behind [Date and time](/portal/sites/form-field-types/#date-and-time). In a form's `components`:

```yaml
- type: dateTime
  key: period
  label: Reporting period
  input: true
  kind: month
  latest: { mode: today, offset: -1, unit: months }
- type: dateTime
  key: disposed
  label: Disposed of on
  input: true
  earliest: { mode: field, field: generated }
  limitMessage: The disposal date cannot be before the date the waste was generated.
- type: dateTime
  key: end
  label: End
  input: true
  earliest: { mode: expression, expression: 'timestamp(form.start) + duration("720h")' }
```

- `kind`: `date` (the default), `dateTime` or `month`. The type is `dateTime`; form.io's own `datetime` isn't accepted.
- `earliest` and `latest`: each is a limit, or nothing. A limit has a `mode`, plus whatever that mode takes:
  - `none`: no limit.
  - `date`: a `date`, which is a day (`2026-11-16`), a month (`2026-11`, month fields only), or a day and time on Romania's clocks (`2026-11-16 10:00`, date and time fields only; seconds allowed).
  - `today`: an `offset`, a whole number of days or months (0 by default, up to 36,500 days or 1,200 months either way), and a `unit`, `days` (the default) or `months`. Shifting by months keeps the day of the month, or uses the last day of a shorter month.
  - `field`: a `field`, the key of another field in the form. The limit doesn't apply while that field is empty.
  - `expression`: an `expression` in [CEL](/portal/sites/actions/#expressions), up to 2,000 characters.
- `limitMessage`: the text shown at the field when a date is out of range. Translate it under `i18n`, like a label.

**Limits.** Each end of the range becomes a bound:

- Values are compared at the field's own level: a date field by the day, a month field by the month (a day inside a month counts as that month), and a date and time field by the moment. For a date and time field, a day (fixed, today, or another field's) covers the whole day on Romania's clocks: its first moment as the earliest, its last (`23:59:59.999`) as the latest.
- `today` is the day on `Europe/Bucharest` clocks, both on the server and in the page.
- Another field's value can be a day, a month or a moment; it's converted to this field's kind.
- In an expression, `form.<key>` is the value sent for a field (a date field's value as a timestamp). `user` is the person (`id`, `name`, `email`, `roles`, `fields`, and each of their fields as `user.<name>`), and is empty for a visitor. `now()` is the current moment, and `date("2026-01-31")` makes a timestamp from a day. `timestamp(form.start)` of a timestamp is the timestamp itself. The expression must give a timestamp, or a text written as a day, a month or an RFC 3339 moment. An expression that reads `form.<key>` for an empty field isn't applied.

The console refuses the form when `kind` isn't one of the three, a limit is malformed (`date_limit`), a fixed earliest comes after a fixed latest (`date_order`), an expression doesn't check (`date_expression`), or a limit reads a key the form doesn't have (`date_field`).

**The value** is a text: `2026-11-16`, `2026-11` or, for a date and time, an RFC 3339 moment with its zone (`Z` or `+02:00`). The portal keeps a moment in UTC to the second: `2026-11-16T08:00:00Z`. A bad value gets the submission refused with `400` and an `errors` entry:

- `date`: not a date, a month or a moment, as the kind requires.
- `date_limit`: outside the limits as worked out when the form is sent.
- `date_limit_error`: a limit couldn't be worked out, for example because an expression failed.

The server works the limits out again, whatever the page showed. A value that matches what the record held before (`previous`, in the options `checkSubmission` takes for a form that changes a record) isn't judged again, so an old date that's now in the past doesn't block a change to another field. A form that a listing opens for Edit (`editForm`) sends the record's id as `record`. The portal reads that record with the sender's own rights, and treats a record the sender can't read, or that doesn't exist, as no record at all.

**The limits of an expression, for the page.** While the person fills in the form, the page asks for the limits, and asks again whenever a field the expression reads changes:

```
POST /_portal/api/forms/<form>/dates/<key>
{ "site": "primaria", "locale": "en", "values": { "start": "2026-11-01" } }
```

`values` holds only the fields the limits name (`form.<key>`, or the field a limit points to), as plain values. The page never sends a password, and the portal ignores any other field.

The answer looks like `{ "earliest": "2026-12-01", "latest": null }`. Each end an expression gives comes back as a day, a month or a UTC moment, and an end that isn't an expression's, or isn't applied, is `null`. A session sends its CSRF token. Each caller is limited to 60 requests a minute per form and address. A limit that can't be worked out gets `422 limit_unavailable`.

**Fields from JSON.** In a [description of fields](/portal/developer/forms/), a field of type `date` or `datetime` becomes this field, with `kind` `date` or `dateTime` and its `min` and `max` as fixed limits. A `datetime` default, written as Romania's clocks show it, is kept as the matching UTC moment. A model's `date` and `datetime` fields also use this field in the model's own form.

## Label position and instructions

Set these on the form and on any component, in `forms/<id>.yaml`:

```yaml
labelPosition: left # the form's default for every field: top (default), left or right
components:
  - type: number
    key: amount
    label: Amount generated (kg)
    input: true
    labelPosition: top # this field's own; it wins over the form's
    instructions: Enter the monthly amount, with a decimal point.
    instructionsAs: icon # below (default) or icon
```

- `labelPosition`: `top`, `left` or `right`. A field's own setting wins, then the form's, then `top`. `left` puts the label before the field on the same row, and `right` after it, in a column 30% wide. On screens under 600 px wide, every label sits above its field. A lone checkbox keeps its label after the box unless its own `labelPosition` is `top` or `left`. Any other value is refused with `label_position`, at `/components/<n>/labelPosition`.
- `instructions`: plain text, up to 500 characters. Longer text is refused as `instructions`, and markup as `text`.
- `instructionsAs`: `below` or `icon`. Anything else is `instructions_as`.
- The form's `i18n` must translate instructions, just like labels. A translation over 500 characters is refused as `translation_long`, at `/i18n/<locale>/<text>`.
- The page gives each component's instructions an `id` of `<component id>-<key>-instructions` and points the control's `aria-describedby` at it. The icon is a `button` named "Instructions for <label>" that shows them on hover, focus and tap.

## Select with search and with checkboxes

A `select` takes four extra properties:

```yaml
- type: select
  key: codes
  label: Waste codes treated
  input: true
  dataSrc: values # or app
  data: { values: [{ label: Paper, value: c1 }, { label: Glass, value: c2 }] }
  autocomplete: true # search, yes or no
  minChars: 2 # 0 to 3, characters typed before suggestions (default 0)
  multiple: true # a list of checkboxes
  minValues: 1 # whole numbers from 1 up
  maxValues: 6
```

- `autocomplete` is `true` or `false`, and `minChars` is a whole number from 0 to 3. Other values are refused with `select_autocomplete` or `select_min_chars`.
- `minValues` and `maxValues` only count with `multiple: true`. They're whole numbers from 1 up, with the minimum no greater than the maximum. When the options are written in the form, they can't exceed the number of options. Otherwise you get `select_values`.
- A select with search, with `multiple`, or with over 200 options uses the portal's own control. Any other select uses the browser's. Options from an app are fetched before the form is drawn, as before.
- Matching ignores accents and capitals, and matches the start of each word.

When a form is sent (`POST /_portal/api/forms/:form/submissions`), a `multiple` select's value is a list of option values. A wrong value gets a 400 with the field's `path` and a `message`:

```json
{ "errors": [{ "path": "codes", "message": "max_values" }] }
```

- `max_values` and `min_values`: more or fewer values than the field takes. The minimum only applies once at least one value is sent. If nothing is sent, that's for `required` to catch.
- A value that isn't one of the options is refused as before, and so is a value sent twice (`type`).

## Slider

```yaml
- type: slider
  key: level
  label: Treatment level
  input: true
  min: 0
  max: 100
  step: 5 # default 1
  start: 0 # where the handle starts; default the least
  showValue: true # default true
  unit: "%" # at most 20 characters; a translatable text
  validate: { required: true }
```

- `min` and `max` are numbers, with `min` below `max`. `step` is above 0 and must fit the range a whole number of times. Decimals are exact: `0` to `1` by `0.1` fits, `0` to `1` by `0.3` doesn't. Use at most six decimal places.
- `start` must be in the range and on a step. It's only where the handle starts, never a value, so a slider nobody touches sends nothing. Don't write `defaultValue`: form.io would fill it in as the answer, so the loader refuses it.
- The loader's reasons are `slider_bounds` (at `/min` or `/max`), `slider_step`, `slider_start`, `slider_unit` and `slider_show`.
- A value sent must be a number in the range and on a step, or the field is refused with `slider_range`. It's kept as a number, and as a whole number when `min`, `max` and `step` are all whole.

```json
{ "errors": [{ "path": "level", "message": "slider_range" }] }
```

The page shows this as "The value must be between {min} and {max}, in steps of {step}." In fields read from JSON, a field of type `slider` is drawn as this field, with its `min`, `max` and `step` (0, 100 and 1 where it doesn't give them). A `slider` whose range or default can't work gets the whole description refused (`bad_limits`, `bad_default`).

## The password field

These are the keys behind the **Password** field in [Form fields](/portal/sites/form-field-types/#password). In a form's `components`:

```yaml
- type: password
  key: secret
  label: Password
  input: true
  confirm: true      # default true: two boxes
  minLength: 14      # 8 to 128, default 12
  applyPolicy: true  # default false: also hold it to the portal's password policy
  validate: { required: true }
```

- `applyPolicy`: a boolean. With `true`, the password must also meet the tenant's sign-in policy (`passwordMinLength` and the `password` rules for upper case, lower case, digit and symbol) as it stands when the form is sent. Anything other than a boolean is refused with the reason `password_apply_policy`.
- `confirm`: a boolean. The builder writes `confirm: false` when you clear the box, and the console's cleaning keeps it.
- `minLength`: a whole number from 8 to 128, counted in characters. It goes on the field itself, not under `validate`.
- `validate` takes only `required`. Any other key is refused with the reason `password_validate`, and a `defaultValue` with `password_default`.
- The loader's reasons, all under the problem code `form_component`, are `password_confirm`, `password_apply_policy`, `password_min_length`, `password_default` and `password_validate`. A form with `offline: true` that holds the field gets the problem `form` with the reason `offline_password`.

### What is sent

With confirmation on, the page sends `{ "value": "…", "confirm": "…" }`. Without it, the page sends plain text. The server accepts exactly those two shapes: an object with any other key, or with a value that isn't text, gets `type`. The server runs the checks again:

| Error `message` | When |
|---|---|
| `required` | Nothing was typed and the field is required. If nothing was typed and it isn't required, no value is kept. |
| `type` | The value is not one of the two shapes. |
| `password_mismatch` | The two texts differ. |
| `password_min_length` | Shorter than `minLength`. |
| `password_max_length` | Longer than 1,024 characters. |
| `password_policy` | The field has `applyPolicy` and the password breaks the portal's rules. The error carries `rules`: the ids of the broken rules, in the order they're shown (`length`, `upper`, `lower`, `digit`, `symbol`). |

The answer is 400 `invalid` with `errors: [{ path, message }]`, plus `rules` for `password_policy`. It never includes either text.

### The rules, for the page

`GET /_portal/api/forms/:form/password-policy?site=&locale=` answers `{ minLength, rules: [{ id, text }] }`: the policy rules that apply to a field, each worded in the page's language. It only answers for a form that holds a password field with `applyPolicy`, and only to people who may send the form. Anyone else gets 404. The page lists the rules under the box and ticks them off as the password is typed. The rules about the person (their email, their name) and the password history don't apply to a form field, because the password may be for an account that isn't the sender's.

### What is kept

`checkSubmission` checks the two texts and the length, and holds the password where nothing that writes values out can reach it. Once the submission has passed every check, the portal hashes the password with Argon2id and its own salt (`Bun.password.hash(text, { algorithm: "argon2id" })`). This runs off the event loop, so other requests aren't held up. The submission keeps only the hash, and that's what the form's actions read as `form.secret`. There's no other copy of the text and no way to read it back. The field can never be a barcode source.

The hash isn't shown anywhere either:

- **Reading submissions:** `GET /_portal/api/forms/:form/submissions` and `/:id` leave the field out. So do the form's `inputs` in `GET /_portal/api/forms`, `export.csv` (which has no column for it) and the reviewers' email.
- **Drafts:** `PUT …/draft` drops the key, and the page never sends it. `GET` returns nothing for it.
- **A person's export:** the data export of a person's submissions and drafts leaves out any value that is a password hash.
- **Action runs:** any text in a run's log, outcome or error that holds the hash is replaced with `[hidden]` before it's saved or returned.
- **Keys the form no longer has:** a value that is a password hash is left out wherever it's read, so a removed or retyped field shows nothing.

Without `applyPolicy`, the portal's sign-in password rules don't apply to the field. Its own `minLength` is the only rule.

A signed-in person can send a form that holds a password 20 times a minute per form. Beyond that they get `429 too_many`, before anything is hashed. A field hidden by a condition keeps nothing, even with `clearOnHide: false`.

## The formatted text field

These are the keys behind the **Formatted text** field. In a form's `components`:

```yaml
- type: richText
  key: notes
  label: Notes
  input: true
  buttons: [bold, italic, superscript, numberedList, alignment]   # default: all ten
  maxLength: 5000                                                 # 1 to 100000, default 10000
  validate: { required: true }
```

- `buttons`: a list drawn from `bold`, `italic`, `underline`, `superscript`, `subscript`, `size`, `bulletList`, `numberedList`, `spacing` and `alignment`. It needs at least one, with no repeats and nothing outside the list, or you get `rich_text_buttons`. Leave it out to offer all of them.
- `maxLength`: a whole number from 1 to 100,000, counted in characters of visible text. Otherwise you get `rich_text_max_length`. It goes on the field itself, not under `validate`.
- `validate` takes only `required` (any other key gets `rich_text_validate`), and `defaultValue` is refused (`rich_text_default`).

### The markup it keeps

The value is a piece of markup. The server trims it down with `sanitize-html` and keeps the result:

| Button | Markup |
|---|---|
| `bold`, `italic`, `underline` | `strong`, `em`, `u` (`b` and `i` become `strong` and `em`) |
| `superscript`, `subscript` | `sup`, `sub` |
| `size` | `span` with one class: `portal-rt-size-small`, `-normal`, `-large` or `-xlarge` |
| `bulletList`, `numberedList` | `ul`, `ol` and `li` |
| `spacing` | a class on `p`, `ul`, `ol` and `li`: `portal-rt-spacing-1`, `-115`, `-15` or `-2` |
| `alignment` | a class on the same tags: `portal-rt-align-left`, `-center` or `-right` |

`p` and `br` are always kept. `class` is the only attribute allowed, and only with these classes. Scripts, styles, event attributes, links, images, frames, tables and every other tag are removed, but their text stays (except the text inside `script` and `style`, which goes too). A `span` without a size and an `li` outside a list are removed as well. Markup for a button the field doesn't offer is removed the same way, whoever sent it.

Every scan is a single pass. More than 262,144 characters of markup is refused as `max_length`, and tags nested more than 128 levels deep are refused as `type`.

### The check

| Error `message` | When |
|---|---|
| `type` | The value isn't text. |
| `required` | Nothing visible is left once the markup is trimmed (counting ordinary, non-breaking and zero-width spaces as nothing), and the field is required. If it isn't required, the value kept is `""`. |
| `max_length` | The visible text, without markup and breaks, is longer than `maxLength` characters. |

The portal keeps the trimmed markup. Here's an example, as the API takes it:

```
sent:  <p onclick="x()">a<script>alert(1)</script><img src=x></p>
kept:  <p>a</p>
```

### Where it is read

- `GET …/submissions/:id` returns the trimmed markup.
- `GET …/submissions` returns the plain text on one line, up to 200 characters, ending in `…` when it's cut short.
- `export.csv` carries the plain text with one line per paragraph. The reviewers' email carries it too, on a single line.
- The console builds only the elements listed above and never inserts the markup as is, so nothing in a submission can run.

The field can never be a barcode source.
