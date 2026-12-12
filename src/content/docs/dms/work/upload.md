---
title: Upload and import documents
sidebar:
  label: Upload and import
---

For staff who file documents: uploading one or more files into a folder, following uploads in the tray and on the Uploads page, and importing many documents at once with their metadata.

## Upload a document

1. Open the folder in the **Library** and press **Upload**. The button only appears in folders where you are allowed to file.
2. Under **File**, choose one file or several.
3. Give the document a **Title**. If you chose several files, each one takes its file name as its title.
4. Choose the **Document type**. The list shows the types you are allowed to file in this folder.
5. Fill in the type's required fields, and any others you like.
6. Press **Upload**.

If you may register documents and you chose one file, the dialog also has **Register after upload**. Tick it and the registration form opens with the document in it as soon as the upload is done ([Register from a document](/dms/work/registry/#register-from-a-document)). If you close the dialog first, the file still uploads but the form does not open.

![The Upload a document dialog: file, title, document type and the type's fields](../../../../assets/screenshots/dms-upload-dialog.png)

You can also drag files onto a folder in the Library to file them there.

For paper, a scanned stack, or a letter whose pages need splitting into several documents, send a capture instead: see [Capturing documents](/dms/work/capture/).

## Follow the uploads

Uploads run in the background. The **tray**, a card at the bottom right of every page, shows each file's progress, with **Pause** and **Cancel**.

![The tray with three files uploading](../../../../assets/screenshots/dms-upload-tray.png)

The **Uploads** page, under **Documents**, lists every file uploaded from this browser window and its status. **Remove the finished ones from the list** clears out the completed ones. If you closed the page in the middle of an upload, you have a day to resume it: choose the same file again and only the missing part is sent.

![The Uploads page with three finished uploads](../../../../assets/screenshots/dms-uploads-page.png)

## After the upload

The DMS then reads the file, and a chip next to the title shows its progress: **Waiting**, **Processing** with the current step (such as "reading the text"), or **Processing failed**. Hover over a failed chip to see why. If the reason says the server is missing a program, tell your administrator.

If a finished upload looks like a copy of another document, its page tells you: "The same content already exists in:" with a link, or "This folder already has a document with the same name". This is only a notice, and both documents are kept.

![A document page with the notice that the same content already exists in another document](../../../../assets/screenshots/dms-upload-duplicate.png)

## Import many documents at once

When you have a lot of files along with their metadata, use **Import** under **Documents**. It takes three steps.

1. **Put the files in the staging area.** Drop in the files or a whole folder, or choose them. They wait there for 30 days, visible only to you.
2. **Download the manifest template and fill it in.** Choose the **Type of the documents in the template**, tick **Fill the template with the staged files** and press **Download the template**. The spreadsheet has one row per file: fill in the dosar it goes to, its title, and the values of the type's fields.
3. **Check the manifest.** Choose the filled file and press **Check**.

![The Import page: four invoices staged and the type chosen for the template](../../../../assets/screenshots/dms-import-staging.png)

The check marks each row as **Correct**, with warnings or with errors, without changing anything. When everything looks right, press **Import {count} documents** and the DMS files them.

![The check of the manifest: four rows correct and Import 4 documents](../../../../assets/screenshots/dms-import-report.png)

The registry's continuity kit, filled in after an outage, is not imported from this page but from **Registry** › **Emergency register**. Its report opens on the same import page, with a row for each registration instead of each file ([Emergency register](/dms/work/emergency-register/)).

The documents of a migration from an earlier registry system are put in this staging area too, but they are checked and run from **Registry** › **Migration**, and their report opens on the same import page ([Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system)).
