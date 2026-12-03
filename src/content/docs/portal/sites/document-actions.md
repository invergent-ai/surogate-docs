---
title: Document actions
description: Make and read PDF, Word, Excel and CSV files and barcode images in the portal's folders, from forms, flows, endpoints and jobs.
---

Document actions make and read files in the portal's [folders](/portal/console/files/). A form can turn what was sent into a PDF certificate, fill in a Word template, export a list to Excel or read a spreadsheet someone uploaded. They come with the portal's **Documents** extension and, like every extension, are open to every tenant of the portal.

They are [actions](/portal/sites/actions/) like any other, so any action list can hold them: a form's, a flow's, an endpoint's or a job's. In the console, you find them under **Documents** in **Add an action**. Each one asks for its folders, its file names and its options. Developers: see [Developer: Document actions](/portal/developer/document-actions/).

## What people get

Document actions have no screen of their own. What they make is a file in a folder, and people open it wherever the folder allows: anyone can open a file in a public folder, and only the people the folder names can open one in a secure folder (see [Files](/portal/console/files/#folders)).

## Make a PDF from HTML

An action can make a PDF from HTML that an expression gives it.

- The HTML keeps its headings, paragraphs, tables, lists, links and styles, with their fonts, colours, borders, backgrounds and alignment.
- Images must be inside the HTML, as PNG, JPEG or GIF data, up to 2 MB each. Any other image, frame, stylesheet or CSS address is left out, because the portal never fetches anything from an address.
- The paper is A4 (the default) or Letter.
- The PDF is saved in a folder, under a name that ends in `.pdf`.

The same action can make a Word document (`.docx`) instead.

Another action makes a PDF from a Word, Excel, PowerPoint or OpenDocument file in a folder. A file protected by a password is never converted. Making a PDF or a Word document from HTML, and converting a file, both need the portal's document converter. If your portal does not have one, these actions fail with "This portal has no document converter.", so ask the portal's administrator.

## Work with PDFs

- Join 2 to 20 PDFs one after another.
- Draw the first page of another PDF over the pages (all of them, the first or the last), for example a letterhead or a stamp.
- Make a PDF of the pages you name, in that order. You name the pages as text, such as `1-3,5`.
- Read the text, page by page. Later actions get the whole text and the text of each page.

## Fill a Word template

Write a Word document with tags in braces, such as `{name}`, and put it in a folder. An action fills it with values and saves the filled document in a folder:

- `{tag}` takes the value with the same name. A value always goes into the document as text, never as formatting.
- `{#list}` … `{/list}` repeats what is between them for each item of a list, and the item's fields fill the tags inside.
- A tag with no value is left empty.
- A template with a broken tag fails with "The template has a broken tag", and says what is wrong.

Another action reads the text of a Word document and keeps it as text.

## Excel and CSV

An action can write a list of items with named values as one sheet: a header row, then a row for each item.

- You can pick the columns and their titles, in order. For a list of records, for instance, you can leave out each record's id, owner, and the times it was made and changed. Otherwise every name found in the items becomes a column, in the order it first appears (at most 100).
- The sheet is called `Sheet1` unless you name it.
- Numbers stay numbers. Text stays text, even when it starts with `=`, so a spreadsheet never runs it as a formula.

A CSV file takes the same list and columns, plus a separator: a comma (the default), a semicolon or a tab. The file is UTF-8, so Excel shows Romanian letters correctly. A text that starts with `=`, `+`, `-` or `@` gets a `'` in front.

Reading gives you a list of items with named values, with the first row naming the columns:

- An Excel file is read from one sheet, the first one unless you say otherwise. Another action gives you the sheets' names.
- A CSV is read from a file, or from text an expression gives, using the separator you name.

Empty rows are skipped. A column with no title becomes `column1`, `column2` and so on, and a repeated title gets `_2`. A formula cell gives its result, and a date gives its ISO date text. At most 1,000 rows are read, the same number an action looping over a list goes through.

## Barcodes and QR codes

An action can make an image of a value. The kinds of code are Code 128 (the default), EAN-13, EAN-8, UPC-A, Code 39, ITF-14, QR code, Data Matrix and PDF417. The image is a PNG. A value the format cannot hold, such as letters in an EAN-13, fails and the action says why.

## Save a map

**Save a map** makes a picture (PNG) or an A4 PDF of the map around a record's place, or around a place you give the action. It uses the base map and layers you name, and adds a scale, a north arrow, the coordinates, the sources, the date and the portal's name. It tells you where the file is and which layers could not be read. A layer or base map that does not answer is left out, and the map says so. See [Maps](/portal/sites/maps/#the-action-save-a-map).

## Who may do what

Document actions follow the folders' [permissions](/portal/sites/permissions/), just like the file actions. Someone who edits a folder can read its files and make or replace them. Anyone else, visitors included, can only make new files, and never in a public folder. Every folder is checked before any work starts.

An action that makes a file changes the portal, so a GET or public [endpoint](/portal/sites/endpoints/) cannot use it. An action that only reads can be used anywhere.

## Limits

- A file that is read or made can be at most 10 MB, and the files one action reads at most 50 MB together.
- A Word or Excel file can unpack to at most 50 MB.
- A PDF that is read, split or made can have at most 500 pages.
- At most 1,000 rows are written or read, and an Excel cell holds up to 32,767 characters.
- HTML and CSV text can be at most 2 MB.
- A run can use at most 20 document actions.
- What an action keeps for later actions can be at most 1 MB.
- Converting HTML takes about two seconds, and a form's run has ten. Make long documents in a [job](/portal/sites/jobs/), which has more time.
- A flow's tests make no documents: a document action fails the test.

## Put an image in a PDF

**Put an image in a PDF** (under **Documents**) draws a PNG or JPEG of at most 2 MB on the pages of a PDF. It could be a saved signature, a barcode from **Make a barcode** or a map. It takes:

- the **folder and name of the PDF**, and the **folder and name of the image**;
- **Pages:** `all`, `first`, `last`, or a list such as `1-3,5` (all pages if left out). A page the PDF does not have fails with "The PDF has N pages."
- **Measured from the corner** (top left, top right, bottom left or bottom right), and the position in millimetres, **Across** and **Down or up**;
- the **width** in millimetres (the height keeps the image's proportions), the **height**, or both;
- **Opacity**, 0 to 100;
- the **folder and name** to write the new PDF to.

An image of more than 25 million pixels (going by its header, however small its file) is refused before it is read. A 30,000 by 30,000 picture can be a few hundred bytes that take gigabytes to draw. Anything that goes past the edge of a page is simply cut off there. The usual limits and rules of document actions apply: the PDF can be at most 10 MB and 500 pages, a PDF with a password is refused, and the folders' permissions decide who may read and make files.
