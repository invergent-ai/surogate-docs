---
title: Generating documents from templates
sidebar:
  label: Generate from templates
---

For everyone who writes letters and forms: fill a template's fields and the DMS files the finished Word, Excel or PDF document as a new draft. You do not retype the letter.

A **document template** is a Word or Excel file with places left to fill: a name, a date, an amount, a paragraph. The DMS fills the places with what you type, or with what it already knows (who you are, today's date, a registration's number). The people who make templates read [Document templates](/dms/admin/templates/). Do not confuse them with [Capture templates](/dms/admin/capture-templates/), which are forms the DMS reads, not files it writes.

## Generate a document

You may generate from a template you may read and that has been published. Start from where you are:

- **On a document:** in the actions of its page choose **Generate from a template**. The document is the context, so its title and fields can fill the template's fields. You see the button only when you can read at least one published template.
- **On a registration:** the same button on its page. The registration's number, date and correspondent fill the fields.
- **In a folder:** the same item on the **Folder actions** menu.

Then:

1. **Choose the template.** Search by name and choose one. To make one document from several, see [Several templates in one document](#several-templates-in-one-document).
2. **Fill in the template's fields** (**Fill in the template's fields.**). A required field is marked **required**. A field the DMS can fill already shows its value, and you may change it. Each kind of field takes what you would expect:
   - Text and long text are written as typed; a line break stays a line break.
   - A number may use a dot or a comma for the decimals (`1234.5` and `1234,5` are the same). It is printed with a dot between thousands and a comma before the decimals, `1.234,50`.
   - A date comes from the date picker. It is printed `09.12.2026`, or `9 December 2026` in long form when the template says so.
   - Yes or no is printed as the words the template uses.
   - A choice comes from the list.
   - A **formula** field has no box: the DMS works it out from the other fields, for instance a deadline from a date and a number of days. A **picture** and a **signature place** have no box either.
3. **Choose the formats** (**Formats of the documents**): the template's own, Word or Excel, and **PDF**. PDF is offered only when the online editor of your installation is set up. One document is made for each format, the template's own first and then the PDF.
4. **Folder of the documents** starts as the folder the template names, or the folder you were in. Change it if you must; you need the right to create documents there.
5. Choose **Generate**. A message says how many documents were made. A Word or Excel document opens in the [online editor](/dms/work/document-page/); a PDF cannot be edited.

The result is an ordinary **draft** that you made. Read it, change it, [send it for approval or sign it](/dms/work/signing/) like any other draft. Deleting it is [deleting a draft](/dms/work/document-page/#deleting-a-draft). A template whose type is empty leaves the result untyped; the person who made the document may always edit an untyped document.

If the page offers **Link the documents to case …**, tick it and the documents are attached to that [Keel case](/dms/work/workflows/).

If you leave a required field empty, the dialog says **Fill in the field “…”.** before anything is sent. If the DMS refuses a value, the reason shows beside the field and nothing is made. If the PDF cannot be made now, the dialog says so and no format is made at all; try again, or leave PDF out.

## Change only this document, or keep a copy

When you need a letter that differs from the template, choose **Use as a base** on the template. Two choices follow:

- **Change only this document** (**Generate and edit the document**): fill in the template, and the document made opens in the editor. The template does not change.
- **Save as a derived template** (**Save the derived template**): your unit gets its own published copy of the template, in the folder you choose, to edit as it likes. The template it came from stays as it is.

## Several templates in one document

Tick two to ten **Word** templates and choose **Combine the n templates**. The dialog joins their fields; a field that two templates share is asked once. One Word document is made, with each template's text after the last and a page break between them. The styles of the first template apply to the whole document. Excel templates cannot be combined.

## Templates of the shipped set

An administrator may install ready-made templates: letters and addresses to authorities and courts, decisions, a correction, a document for sending a dosar, a periodic bulletin of decisions, and three postal templates (a letter to a party, a covering letter and a confirmation of receipt). You use them like any other template. The administrator adjusts their texts.

The **bulletin of decisions** takes the decisions of a period as one text, a decision on each line. Paste the text of the decisions that were anonymized and published in that period, or let a Keel step fetch it from the DMS. How a decision is anonymized is in [Anonymizing documents](/dms/work/anonymization/).

## Letters to the parties of a registration

An outgoing registration may name several parties and make a letter for each one. See [The registry](/dms/work/registry/#parties-and-postal-documents).

## When something is refused

| You see | It means |
| --- | --- |
| The values do not fit the template's fields. | A field is empty and required, has the wrong kind of value, fails a check, or the template cannot be made in the format you asked. The field is named. |
| The template does not exist or is not published. | The template was not published, or was taken out. Ask the person who keeps it. |
| You do not have the permission needed for this operation. | You may not read the template, or may not create documents in the folder. |
| The template's file cannot be read or filled. | The file is damaged or protected, or uses a picture that was deleted. Tell the person who keeps the template. |
| The PDF cannot be made now. Try again. | The converter did not answer in time. Try again, or make the Word file. |
| The templates cannot be combined: choose between 2 and 10 different Word templates without embedded objects. | A combination takes Word templates only, two to ten, none with an embedded object. |
