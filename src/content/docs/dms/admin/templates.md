---
title: Document templates
sidebar:
  label: Document templates
---

This page is for administrators who make and keep document templates: Word and Excel files that the DMS fills and files as new documents. People who generate from them read [Generating documents from templates](/dms/work/templates/).

These are not [Capture templates](/dms/admin/capture-templates/). A capture template describes a form the DMS reads from a scan. A document template is a file the DMS writes.

## What a template is

A template is a document of the seeded type «Șablon» whose current file is a `.docx` or a `.xlsx`, kept in a library folder like any other document. It has no store and no permission of its own, because the folder's rights decide who uses and who edits it:

- Whoever may read the document may use the template once it has a **published version**.
- Whoever may edit the document may change the template's definition and publish it.
- A template in an archived document, or whose type is no longer «Șablon», is not offered.

The definition is a **draft** that an editor saves any number of times, plus **published versions** (1, 2, and so on). Each published version pins the version of the file it was published from. Replacing the file later changes nothing that is generated until the template is published again. Publishing is the one step that checks everything.

Open **Administration › Document templates**. The page lists the templates you may edit, and a template's page is also reached from **Template settings** on its document. The list and the editor are open to everyone who may edit a document. The visual identity card is for a person who may manage document types.

## Areas in the file

An **area** is a place in the file that the DMS fills. In a Word file it is one of two things:

- a **content control** (the Developer tab, a rich text or plain text control) whose *Tag* is the area's key;
- a **marker** `{{key}}` typed in the text, with or without spaces inside the braces, in any case, even when Word split it over several runs.

Both work in the body, in tables, in tables inside tables, and in every section's headers and footers. The same key may appear any number of times, and every place gets the same value.

In an Excel file an area is a **defined name** over exactly one cell, or a text cell that holds `{{key}}`. A name may belong to a sheet or to the whole workbook. A whole-cell area keeps the cell's type: a number stays a number, a date stays a date in the form `dd.mm.yyyy`. A marker inside other text is replaced by the printed form.

A key is made of lower-case letters, digits and `_`, starts with a letter, and has 1 to 63 characters. The editor refuses what does not fit, place by place, and publishing refuses while any refusal is left:

| The editor says | Meaning | What to do |
| --- | --- | --- |
| The tag “X” cannot be a key: small letters, digits and _, starting with a letter. | The control's tag cannot be a key. | Rename the tag in Word. |
| A tagged control holds another tagged control. | The outer one is not an area; the inner one is. | Keep one of them tagged. |
| A defined name covers more than one cell. | An Excel name must point at one cell. | Name one cell, or use a marker. |

One notice is not a refusal. An Excel file with drawings shows that filling may lose shapes and text boxes. Pictures and charts survive; shapes, text boxes and form controls may not. Check the result of a first generation.

A file over the largest size, one that is not a real `.docx` or `.xlsx`, and one that unpacks to a very large size are refused before they are opened. A template, a picture or an identity file that was put in quarantine by the integrity check stops generation until it is repaired.

## Fields

The editor shows one **field** for each area. Binding is strict: every area has a field and every field has an area. The one exception is the **formula**, which has no area. A file whose areas have no definition yet gets one optional short-text field per area, labelled with its key.

A field has a key (the area's), a label, a kind, whether it is required, a description, and optionally a source and checks. The kinds:

| Kind | Value | Notes |
| --- | --- | --- |
| Short text, long text | Text | Line breaks in a long text become line breaks in the file. |
| Number | A number, with `.` or `,` as the decimal point | The printed form has 0 to 6 decimals. |
| Date | `YYYY-MM-DD` | `09.12.2026` is refused as input. |
| Yes or no | `true` or `false` | Printed with the words you set (**The word for yes**, **The word for no**). |
| Choice from a list | One of the choices, one on each line | Printed as written. |
| Formula | Computed | Has no area. |
| Picture | A picture from the library | Word only. |
| Signature place | The mark of an approver | Word only. |

The checks are the ones of the capture designer: required, pattern, length, range, in a list and equal to. The checksum check is not offered. A required field left empty, a value of the wrong kind, or a value that fails a check refuses the generation and names the field.

### Where a value comes from

For each field the DMS takes, in this order: the value the person typed (or the caller sent), when there is one; else the field's **Default value from**; else nothing. A source is one of these:

| Source | The value |
| --- | --- |
| `case.<key>` | What Keel sends for the case. The DMS fills nothing from it: the source names the Keel field. |
| `user.name`, `user.email`, `user.id` | The person generating. |
| `user.role` | The title of the person's post in their home unit: the head post first, else the earliest assignment. |
| `user.unit`, `user.unit_name` | The home unit's id and name. |
| `document.title`, `document.type_name`, `document.created_on`, `document.meta.<key>` | The document the person started from. |
| `registration.number`, `.date`, `.description`, `.correspondent`, `.correspondent_address`, `.sender_reference`, `.sender_date`, `.postal_reference` | The registration the person started from; a document's live registration when no other is named. |
| `party.name`, `party.address`, `party.role`, `party.postal_reference` | The party of a registration; see [The registry](/dms/work/registry/#parties-and-postal-documents). |
| `system.today` | Today. |
| `system.institution` | The institution's name, as set for the installation. |

A document or registration the person may not read answers as not found, as it does everywhere else.

### The printed form

The printed form is fixed and never depends on a person's language: dates as `dd.mm.yyyy` (or `9 decembrie 2026` in long form), numbers with `.` between thousands and `,` before the decimals (`1.234,50`), yes or no as «Da» and «Nu». Text with `<`, `&` or quotation marks is written as text, and a value of any length stays valid in the file.

### Formulas

A formula holds an expression of at most 500 characters and a result, a number or a date. It may use `+`, `-`, `*`, `/`, parentheses, numbers, the keys of the template's other fields and `today`. A number with a number gives a number, rounded to the field's decimals. A date plus or minus a number of days gives a date. A date minus a date gives the days between. Anything else, an unknown key, a cycle or a wrong kind is a problem shown at publishing. A division by zero or an empty input during generation refuses the call and names the formula's key. A formula has no area; to print its result, name an area with the same key.

### Pictures and signature places

A **picture** field is a PNG or a JPEG of at most 2 MiB from the library, pinned at publishing: the template keeps that version of the picture. It works in Word only. If the picture's document is deleted later, generation fails until the template is published again with another picture.

A **signature place** (Word only, in the body only; a place in a header or footer is refused) holds the mark of an approver. Choose **Signature** or **Stamp** for **Mark of the place**. When the DMS generates, it writes a hidden marker into the place, so an unfilled place prints nothing. The [approval mark of a Keel step](/dms/admin/signatures/) finds the place and puts the picture there. The PDF is made from a copy of the Word file without the marker, and the Word file filed beside it keeps the marker for the approval.

## The document made

The template's **output** says what a generation files:

- **Folder of the document made** is required at publishing, so that a Keel call, which names no folder, always has one. A person may choose another folder if they may create documents there.
- **Type of the document made** is optional. A field of the type whose key equals a template field's key takes that value, and the type's other fields must be valid.
- **Title of the document made** is text with `{{key}}` markers; by default the template's title. The filled title is one line of at most 255 characters, and the file name is made from it, so a long text in a title never refuses the call.
- **Add the institution's visual identity** is on by default.

A generated document is an ordinary draft, owned and deletable like any other. The audit log records the generation, with the template, its version and the documents made.

## Publish and the versions

**Save draft** keeps the definition. **Publish** saves any unsaved change first, checks the areas, fields, formulas, pictures and output, and makes a new version, or refuses and shows every problem where it is. If somebody else changed the template since you opened it, the DMS says so and you open it again. The side of the page lists the published versions, with who published each and when. When the file changed after the last publication, the page says so: publish again so that new documents use the new file.

## The visual identity

The institution's letterhead and logo live in **one** Word document chosen as the identity. A person who may manage document types sets it in the **Visual identity** card on **Administration › Document templates** (**Choose the document**, **Change the document**), or clears it (**Stop using an identity**). When a Word document is generated from a template that has the identity on, the identity's header and footer, with their pictures, replace those of every section of the filled file. A new version of the identity document changes every later generation; documents already made stay as they were.

## Deriving a template

A unit that wants its own copy of a template chooses **Use as a base**. There are two ways out:

- **Save as a derived template**: a new «Șablon» document in a folder where the person may create documents, with the source's published file and definition, published at once as version 1. The source does not change. The derived template remembers where it came from.
- **Change only this document**: generate, then edit the result online.

## Combining templates

On the generate dialog, a person may choose 2 to 10 Word templates and make one document. Each template's filled body follows the last with a page break between them, with the styles, numbering and page settings of the first. Pictures carry over, and the output settings and the identity are the first template's. Fields are joined by key; a key that two templates declare with two different kinds is refused. Excel templates are not combined.

## The shipped set

An administrator installs 19 ready-made templates with **Install the shipped templates** on a folder's **Folder actions** menu. The item shows where the person may create and edit documents in the folder. The dialog asks for the **folder of the documents made from them**, and a message gives the count. Each template is filed in the folder as a «Șablon» document, published as version 1. A template that is already installed is skipped, so the action is safe to repeat. The texts are plain Romanian of two to five short paragraphs, to be adjusted in the online editor and published again. Nothing in them cites a law.

The case fields follow one vocabulary, which the Keel case types should match. Every field is required except the signature place, which closes every template but the bulletin. Every template fills the institution, today's date and the person's name and post by itself.

| Template | Fields Keel sends for the case |
| --- | --- |
| Adresă de solicitare a documentelor | `numar`, `autoritate`, `autoritate_adresa`, `documente_solicitate` (long text), `termen_raspuns` (date) |
| Adresă privind suspendarea procedurii | `numar`, `autoritate`, `autoritate_adresa`, `obiect` |
| Adresă privind excepțiile invocate | `numar`, `autoritate`, `contestator`, `exceptii` (long text), `termen_raspuns` (date) |
| Adresă pentru studiul dosarului | `numar`, `contestator`, `data_studiu` (date), `ora_studiu` |
| Adresă de transmitere către instanță | `numar`, `instanta`, `instanta_adresa`, `numar_dosar_instanta`, `numar_file` (number) |
| Răspuns către instanță | `numar`, `instanta`, `numar_dosar_instanta`, `raspuns` (long text) |
| Încheiere de suspendare | `numar`, `complet`, `presedinte_complet`, `contestator`, `autoritate`, `motiv` (long text), `data_sedinta` (date) |
| Încheiere de conexare | The fields of the suspension, and `dosar_conexat` |
| Încheiere de disjungere | The fields of the suspension, and `capat_disjuns` |
| Încheiere de repunere pe rol | The fields of the suspension, and `termen` (date) |
| Adresă de restituire a cauțiunii | `numar`, `contestator`, `contestator_adresa`, `cautiune_suma` (number, 2 decimals), `cautiune_iban`, `decizie_numar` |
| Încheiere de restituire a cauțiunii | The fields of the guarantee address, and `complet`, `presedinte_complet` |
| Încheiere de recuzare sau abținere | `numar`, `complet`, `presedinte_complet`, `tip_cerere` (choice: Recuzare, Abținere), `membru_complet`, `motiv` (long text) |
| Document de corecție | `numar`, `document_corectat`, `text_gresit` (long text), `text_corect` (long text) |
| Document de transmitere a dosarului | `numar`, `destinatar`, `numar_file` (number), `data_transmitere` (date) |
| Buletin periodic al deciziilor | `numar_buletin`, `perioada`, `decizii` (long text, one decision per paragraph) |
| Adresă către parte | None: it takes the party's name, address and role, and the registration's number, date and description |
| Adresă de înaintare | None: the party's name and address, and the registration's number, date and description |
| Confirmare de primire | None: the party's name and address, the registration's number and date, and the party's registered-mail number |

The last three are for [postal documents](/dms/work/registry/#parties-and-postal-documents), made with a party. If Keel's field names differ from these, change the field's source in the editor and publish again; nothing else changes.

## Settings

Your IT team sets three things for the installation:

| Setting | Default | Meaning |
| --- | --- | --- |
| The largest template file | 20 MiB (1 to 100 MiB) | Also the largest filled file. |
| How long a PDF may take | 20 seconds (1 to 25) | How long a request waits for the online editor to make a PDF. |
| The institution's name | empty | The text of `system.institution`, also printed on the postal docket. |

### The PDF and the time Keel waits

A PDF is made while the request waits, because Keel needs the document's id in the answer. The filled file is stored briefly for the converter and deleted at the end; a background job deletes any leftover temporary file older than an hour, every 10 minutes. With the online editor off, **PDF** is not offered and a request for it is refused.

Keel waits at most 30 seconds for one call, so the DMS gives the converter 20 seconds by default and never more than 25. After that the request answers that the editor is unavailable, nothing is filed, and a Keel step retries with the same idempotency key. A converter that needs more than 25 seconds for a file fails every time: the cure is a faster converter, not a longer wait. When the converter refuses the file itself (a damaged or protected file), the DMS answers that the template cannot be read, and a retry will not cure it. Ask whoever runs Keel to set its timeout for the DMS to 30 seconds when its steps ask for PDFs (the Keel setting is `KEEL_DMS_TIMEOUT_SECONDS`; its default is 5).

## Who may do what

| Action | Needs |
| --- | --- |
| See a template and generate from it | The right to read the template document, and a published version |
| Change the draft, publish | The right to edit the template document |
| Derive a template | The right to read the source, and to create documents in the target folder |
| Install the shipped set | The rights to create and edit documents in the folder |
| Set the visual identity | The permission to manage document types, for the whole institution |
| Generate into a folder | The right to create documents there |

## What is recorded

The [audit log](/dms/admin/audit-log/#templates-and-postal-documents) records **Template definition changed**, **Template published**, **Visual identity changed** and **Shipped templates installed** as administration entries, and **Document generated from a template** and **Template derived** as change entries. The generation entry names the template, the version, the formats, the documents made, how many fields were filled and how many documents were linked to a Keel case. Each document made also has its own entry for its creation.

## Before real use

1. Set the institution's name. Decide how long a PDF may take; when Keel steps ask for PDFs, ask for Keel's timeout to be 30 seconds.
2. Choose the identity document and set it.
3. Install the shipped templates into a folder, open one, check its fields against the Keel case type, and publish again after any change.
4. Generate each template once as a person, open the result and read it. Then generate once through Keel with a synthetic case.
5. Give the template authors the right to edit the templates' folder, and nothing more.
