---
title: Document actions
description: The keys of the actions that make and read PDF, Word, Excel and CSV files and barcode images.
---

This is the configuration behind [Document actions](/portal/sites/document-actions/). That page explains what each action does for people, who may use it, and its limits.

These actions go in an action list: a form's `actions` (`forms/<id>.yaml`), a flow, an endpoint or a job. For the keys every action has, see [Developer: Actions](/portal/developer/actions/#an-action-list).

## A PDF from HTML, and a conversion

`htmlToPdf` turns HTML into a PDF. It takes these keys:

- `html` is an expression that gives the HTML. The PDF keeps headings, paragraphs, tables, lists, links, `<style>` and `style`, with their fonts, colours, borders, backgrounds and alignment.
- Images have to be inside the HTML as `data:image/png`, `jpeg` or `gif`, up to 2 MB each. Any other image, frame, stylesheet or CSS `url()` is left out, because the portal never fetches anything from an address.
- `paper` is `a4` (the default) or `letter`.
- `toFolder` and `toName` say where the PDF is kept, in a folder of the portal's files. The name must end in `.pdf`.

`htmlToWord` takes the same keys and makes a Word document (`.docx`) instead.

```yaml
- type: htmlToPdf
  html: |
    "<h1>Adeverință nr. " + vars.number + "</h1><p>" + form.name + " a depus cererea.</p>"
  toFolder: certificates
  toName: '"adeverinta-" + vars.number + ".pdf"'
```

`convertToPdf` makes a PDF from a Word, Excel, PowerPoint or OpenDocument file in a folder:

```yaml
- type: convertToPdf
  folder: requests
  name: '"cerere-" + submission.id + ".docx"'
  toFolder: requests
  toName: '"cerere-" + submission.id + ".pdf"'
```

- `folder` and `name` point to the file to convert.
- `toFolder` and `toName` say where the PDF is kept.

## Work with PDFs

| Type | What it does | Takes |
|---|---|---|
| `mergePdfs` | Puts 2 to 20 PDFs one after another | `folder`, `names` (a list), `toFolder`, `toName` |
| `overlayPdf` | Draws the first page of another PDF over the pages, such as a letterhead or a stamp | `folder`, `name`, `overlay`, `pages` (`all`, `first` or `last`), `toFolder`, `toName` |
| `splitPdf` | Makes a PDF of the pages named, in that order | `folder`, `name`, `pages`, `toFolder`, `toName` |
| `readPdf` | Reads the text, its pages apart | `folder`, `name`, `into` |

In `splitPdf`, `pages` is an expression, so write the pages as quoted text: `pages: "'1-3,5'"`. Without the quotes, `1-3` is read as a subtraction. `readPdf` puts `{ text, pages }` in `vars.<into>`.

## A filled Word template

Write a Word document with tags between braces, and put it in a folder:

```
Dear {name},

Your request {number} was approved. The fees:
{#fees}
- {title}: {amount} lei
{/fees}
```

Then fill it with `fillWordTemplate`. Here's how the tags work:

- `{tag}` takes the value with the same name. A value always lands in the document as plain text, never as formatting.
- `{#list}` … `{/list}` repeats whatever is between them once for each item of a list, and the item's fields fill the tags inside.
- A tag with no value is left empty.
- A template with a broken tag fails with "The template has a broken tag", which names what is wrong.

```yaml
- type: fillWordTemplate
  folder: templates
  name: '"approval.docx"'
  values:
    name: user.name
    number: vars.number
    fees: "[{'title': 'Certificate', 'amount': 25}, {'title': 'Urgent', 'amount': 50}]"
  toFolder: approvals
  toName: '"approval-" + vars.number + ".docx"'
```

- `folder` and `name` point to the template.
- `values` holds what fills the tags, each one an expression. A list fills a `{#list}` block.
- `toFolder` and `toName` say where the filled document is kept.

`readWord` reads a Word document's text into `vars.<into>` as `{ text }`.

## An Excel file

`writeExcel` writes a list of maps as one sheet: a header row, then a row for each map.

```yaml
- type: findRecords
  model: requests
  where: { status: '"approved"' }
  into: approved
- type: writeExcel
  rows: vars.approved
  columns:
    - { key: number, title: Number }
    - { key: name, title: Name }
  sheet: Approved
  toFolder: exports
  toName: '"approved.xlsx"'
```

- `rows` is a list of maps, here the records `findRecords` found.
- `columns` picks the columns and their titles, in order. In the example it leaves out the records' `id`, `ownerId`, `createdAt` and `updatedAt`. Without it, every key of the maps becomes a column, in the order the keys first appear (at most 100).
- `sheet` is the sheet's name. Leave it out and you get `Sheet1`.

`writeCsv` takes the same `rows` and `columns`, plus `separator`: `","` (the default), `";"` or `tab`.

Reading a file gives you a list of maps, with the first row naming the columns:

| Type | Takes |
|---|---|
| `readExcel` | `folder`, `name`, `sheet` (an expression; the first sheet when left out), `into` |
| `excelSheets` | `folder`, `name`, `into`: the sheets' names |
| `readCsv` | `folder` and `name`, or `text` (an expression holding CSV); `separator`; `into` |

## A map

`mapSnapshot` makes a PNG or a PDF of a place on the portal's own base maps and layers: see [Maps](/portal/developer/maps/#the-action).

## A barcode

`barcode` makes a PNG image of a value. `format` is `code128` (the default), `ean13`, `ean8`, `upca`, `code39`, `itf14`, `qrcode`, `datamatrix` or `pdf417`.

```yaml
- type: barcode
  value: '"https://primaria.ro/verifica/" + vars.number'
  format: qrcode
  toFolder: certificates
  toName: '"qr-" + vars.number + ".png"'
```

- `value` is an expression that gives what the code holds.
- `format` is the kind of code, here a QR code.
- `toFolder` and `toName` say where the PNG is kept.

## An image in a PDF

`pdfImage` places an image on the pages of a PDF, such as a QR code in a corner:

```yaml
- type: pdfImage   # an image of more than 25 million pixels is refused before it is decoded
  folder: fise
  name: "'fisa-usp-123.pdf'"
  imageFolder: fise
  image: "'qr-123.png'"
  pages: "'first'"          # all | first | last | 1-3,5
  corner: top-right         # top-left | top-right | bottom-left | bottom-right
  x: "10"                   # millimetres from the corner
  y: "10"
  width: "25"               # or height, or both
  opacity: "100"            # 0 to 100
  toFolder: fise
  toName: "'fisa-usp-123-qr.pdf'"
```
