---
title: The library
sidebar:
  label: Library
---

For everyone who files or reads documents: the folder tree, a folder's page and the folders you make yourself. The Library shows only the folders you are allowed to read.

![The library before a folder is chosen: the folders of a staff member](../../../../assets/screenshots/dms-library.png)

## Find a folder

The folder tree is on the left. Press the arrow beside a folder to open it, or type in **Search for a folder** to find one by name.

## A folder's page

![A dosar's page: its facts, the documents in several states and a user folder](../../../../assets/screenshots/dms-library-folder.png)

A dosar's page starts with its key facts: the **Nomenclator** entry, the **Year**, the **Retention** and whether it is open or closed. Below them is the table of documents, with the columns **Title**, **Type**, **State**, **Version**, **Size** and **Modified**. **Columns** picks which columns to show, and the box on the left sorts the table. Any user folders inside the dosar are listed above the table.

Archivists, auditors who read the archive and the people who manage the folders of the dosar's unit also see the card **Physical dosar**: the dosar's **Location**, whether it is **In the archive**, a loan with its return date (marked **Overdue** when it is past) and its **Movements**. See [Physical archive](/dms/archive/physical-archive/).

Each row has a button to download the document, plus **Move into a user folder** and **More actions**. A document you may see only as a card is marked **Card only** and has no download: you read its title, type, state and fields, not its content ([The document page](/dms/work/document-page/#when-you-see-only-the-card)). A document marked as rejected shows the red **Rejected** pill beside its title ([The Rejected mark](/dms/work/workflows/#the-rejected-mark)).

![The More actions menu of a row: Open, Download, Move into a user folder, Add to favorites and Copy link](../../../../assets/screenshots/dms-library-row-menu.png)

**Copy link** copies the address of the document's page and says "Link copied.". The address is permanent: it keeps working as the document moves between folders and gains versions. Whoever you send it to must sign in, and sees the document only if their rights allow it; anyone else is told the document does not exist.

The **Folder actions** menu at the top right lists what you can do with the folder: **New folder** and **Export the dosar**. People who manage dosare also see **Hold the dosar**, **Close the dosar** and **Choose the nomenclator entry**.

**Generate from a template** is there too, for a folder where you may create documents: it makes a new document from a published template and files it here ([Generating documents from templates](/dms/work/templates/)). An administrator who may create and edit documents in the folder also sees **Install the shipped templates**, which files the ready-made templates in the folder and publishes them ([Document templates](/dms/admin/templates/#the-shipped-set)).

![The Folder actions menu with New folder and Export the dosar](../../../../assets/screenshots/dms-library-folder-menu.png)

## User folders

If you can add documents to a library folder, you can also create a **New folder** inside it to organise your files, and nest folders as deep as you like. User folders are shared: everyone who can open the library folder sees them and their documents, with the same access.

## Closed dosare

A closed dosar accepts no new documents and lets none go. Its page says "The dosar has been closed since" followed by the date. You can still read everything in it. For closing and reopening, see [Folders and dosare](/dms/admin/folders/).

![A closed dosar: its closed notice and its two archived documents](../../../../assets/screenshots/dms-library-closed.png)

## Deleting a draft

A draft is the one state a person can delete a document from, with **Delete** on its page or in its row in the library, when they hold "Deletes drafts". The deletion is final and leaves no record in the archive, so the DMS refuses a draft that was ever used (registered, signed, asked to sign, in a Keel flow) and one that is held, checked out or being read. The reasons are in [The document page](/dms/work/document-page/#deleting-a-draft). A document in any other state leaves the DMS only through a [selection](/dms/archive/selection/).

## Moving documents

**Move into a user folder** on a row moves a document within its library folder; you need the right to edit documents there. **Move** on a document's page moves it to a different folder; you need the right to move documents. Archived documents cannot be moved.
