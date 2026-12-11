---
title: Anonymizing documents
sidebar:
  label: Anonymizing documents
---

Make a second version of a document in which the names, identifiers and addresses are replaced, look at both files side by side, and confirm the result. The original stays as it is.

The anonymized version is the one a decision, a bulletin or a request from the public can be built on. This page explains who can start it, what is replaced, how you review the result, and what the review does and does not guarantee.

## Who can anonymize, and which files

You can anonymize a document when you may read it and your roles include **Anonymizes documents**. The **Anonymize** button is on the document page, for a document that is a draft, validated or approved and that nobody has checked out. A person who sees the document only as a card does not get it.

The file must be a Word (`.docx`) or a PDF file, and its text must have been read. Right after an upload the button says so, and works again when the reading is done. A file in quarantine cannot be anonymized until the incident is closed.

The DMS prepares the result in the background, which takes longer for a long scan, and the page the button opens shows it when it is ready. A document has one anonymization in work at a time: pressing **Anonymize** again opens that one.

## What is replaced

The DMS replaces these texts wherever they stand in the file:

- the names of the parties and the correspondents of the registrations that hold the document, in the forms people write: the whole name, the surname first, the surname alone, the first name alone, and the initial before or after the surname. For a company, the name and the name without its legal form (`SC`, `SRL`, `SA` and the like). On the review page each form is its own line;
- the identifiers, the e-mail address, the phones and the street that those registrations give;
- the value of every field that the document's type marks **Anonymize** ([Document types](/dms/admin/document-types/#fields));
- what the automatic detection finds in the text of the file: a CNP, an identity card, the zone of an identity document, an IBAN, an e-mail address, a phone number, an address. The administrator can add patterns of the institution's own, and can list values that are never personal data, such as the institution's own address, which are left alone ([Personal data](/dms/work/personal-data/#for-the-data-protection-officer-and-administrators));
- the texts you add in the review;
- when the institution has switched on the language model, the names of persons and organizations and the addresses that the model finds in the text. The model reads the text of the document in pieces, and the review page says how many characters it was sent. At most 20 pieces of 12,000 characters are sent, so the part of a longer text past that is not read by the model, and the page does not warn about it. If the model could not be asked for a piece, the page says so, and you look for names yourself.

What takes the place of a text depends on where it came from. An administrator sets it for each kind: a label such as `[CNP]` or `[Parte]`, or the initials of the words, so that "Ion Popescu" becomes "I.P.". A field's own rule is set on its type.

## The review page

**Anonymize** opens the page **Anonymization: the document's title**. While the result is prepared the page says so and keeps checking until it is ready. **Give up** is there while it is prepared and while you review it: it drops the anonymization and its file and takes you back to the document.

If the preparation fails, the page says why and leads you back to the document. The reasons are that the file is in quarantine, it is not a PDF or a Word file, its text was not read yet, the online editor that makes the PDF of a Word file is not available, the file could not be read, it is too large, a PDF is protected with a password, the preparation was interrupted (start it again), or a Word file has tracked changes or comments. Accept or remove them, save a new version and anonymize that one: what a reviewer deleted or wrote stays in the file otherwise.

When the result is ready the page shows two files side by side. On the left is the **Original**, as the document shows it. On the right is the **Anonymized file**, a PDF, with the same zoom, page box and full-screen button, and no download: the file is saved in the document only when you confirm.

Under them the list **What is replaced** has one line for each text, with:

- the text as you may see it: an identifier by its last four characters, and a field you are not shown as dots;
- what it is (the name of a party, of a correspondent, a pattern, a field, a text you added, a name the model found) and which form of a name it is;
- what takes its place;
- how many places it was replaced in, and on which pages of a PDF.

Each line has **Keep**, or **Replace** after you pressed it. **Keep** leaves that text as it is: use it for a word that is the name of a party but also a common word in this document, or for a name that is public on purpose. A text you kept is not counted as left behind, and the check before publishing does not count it either.

Below the list, **A text to replace as well** takes a text of 2 to 200 characters, at most 50 of them, and **Add a text** puts it on the list for the next run. This is how you cover a name that nothing in the records and no pattern knew.

**Run again** sends what you chose, the lines you kept and the texts you added. The DMS makes a new anonymization, replaces the old one and opens the new one. Until you run again, the buttons that confirm are off and the page says that you changed the list.

## Look at both files

The page tells you what the list is checked against: the text of the file only. Before you confirm, the DMS reads the text of the anonymized file again and counts the places where a text that was not kept is still there. That count is the line "N places of the anonymized file still hold a text that is not kept". While it is above zero you cannot confirm: add the text and run again.

A count of zero does not mean the file is clean. The check cannot see:

- pictures, scans of a page inside a Word file, and charts. A Word file is copied with its pictures, charts and the alternative text of pictures as they are, so a name in a picture stays in the picture;
- a name that the list does not know and no pattern finds, and a name the model missed;
- a name written in a way the forms above do not cover, such as a declined form, a name split by a hyphen at the end of a line, or a name the reading of the text got wrong.

On a PDF the pages with a replaced text are drawn again, with the words gone and not hidden under a box, and the new file has none of the original's properties, bookmarks, attachments, annotations or form fields. A page that is a picture, with no text of its own, is read by character recognition, so a word it misread is not found. A picture on a page that also has text is not read at all. Look at the pages: this is why the page asks you to look at both files, page by page, before you confirm, and why the button that confirms says what you did, **Anonymization verified**.

If the original was signed, its signatures do not go into the anonymized file, and the page says so.

## Confirm

**Anonymization verified** is on only when nothing is left to replace and you have no change that you did not send. It saves the anonymized file as a new version of the document with the origin **Anonymized**, makes it the current version and takes you back to the document. The original is a version like the others: **Versions** lists both, and you can open, compare and download either according to what your roles allow ([Versions and check-out](/dms/work/versions/)). The audit log records the start, the giving up and the confirmation, with the person and the document, and never a text.

A confirmation is refused when:

- the anonymization still has places to replace ("The anonymization still has places to replace: correct it or leave the value as it is."). Add the text or keep it, and run again;
- the document has a newer version in the meantime ("The document has a newer version in the meantime: start a new anonymization."). The result was made from an older version, so start again from the current one;
- someone else has the document checked out, or has it open in the online editor, at the moment you confirm. Wait until it is returned or closed, and confirm again;
- the document is no longer a draft, validated or approved ("The document cannot take this step in the state it is in. Reload the page to see what can be done now."). The anonymized file is added only to a document in one of those states.

Pressing **Anonymize** on a file that is not a Word or PDF file gives "Only PDF and DOCX files can be anonymized.", and on a file whose text is not read yet, "The file's text has not been read yet. Try again once the reading is done."

## Publishing afterwards

A document whose type is set to **Anonymize before publishing** can be published only when its current version is a confirmed anonymization and a last check finds nothing of what the records give, in the text or in the title ([The life of a document](/dms/work/lifecycle/#rules-for-every-step)). A new version saved after the confirmation asks for a new anonymization. The decisions that were anonymized and published in a period can be put in one bulletin ([Generating documents from templates](/dms/work/templates/)).
