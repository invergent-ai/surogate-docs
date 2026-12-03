---
title: Documents
description: Connect the portal to Surogate DMS, show a DMS folder's documents or one document's versions in a page, and file new ones from it.
---

Surogate DMS keeps your institution's documents. Once you connect it, a portal page can show the documents in a DMS folder to whoever is signed in, as the DMS lets them see them, with a link to each document in the DMS and a download.

## What people see

A person who is signed in sees, on a portal page, the documents in a DMS folder, or one document with its versions, exactly as the DMS lets them see it. Each title opens the document in the DMS, and **Download** gets the file from the DMS. Where the DMS allows it, they can also file a new document or a new version right from the page. Visitors are asked to sign in. The sections below explain what each widget shows, and what happens when the DMS does not answer.

## Connect the DMS

The portal's configuration names your DMS. It gives:

- The DMS's API address. Inside the same cluster, its service address works too.
- The DMS's web app, where a document's link and its downloads point.
- How long the portal waits for the DMS, from 1,000 to 10,000 ms (3,000 by default).
- The largest file a person can file from a page, from 1 to 5,120 megabytes (100 by default). See [File documents from a page](#file-documents-from-a-page).
- The name the portal uses for the DMS when people sign in. Only set this if the DMS's administrator chose a different one.
- The connector that holds the DMS's key for its events; see [When something happens in the DMS](#when-something-happens-in-the-dms).

You set these under **Integrations → Documents (DMS)** in the console: see [Integrations](/portal/console/integrations/#documents-dms). Developers: see [Developer: Documents](/portal/developer/documents/#connect-the-dms-in-dmsyaml).

The DMS also has to trust the portal. Its administrator adds the portal's **issuer** and the address of its keys to the DMS's trusted portals; you find both on the Documents (DMS) page under **What it needs from the portal**. The DMS then matches each person to its own people by email, so the email someone has in the portal must be the same one they have in the DMS.

## Show a folder

The portal's documents widget goes on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Documents** with **Add a widget…**. Until the portal is connected to a DMS, the widget is listed as **needs a DMS** and cannot be added. Developers: see [Developer: Documents](/portal/developer/documents/#a-folder-on-a-page).

Set these in its row:

- **DMS folder id**: the DMS folder, by its id. This is required. Open the folder in the DMS and copy the id from its address.
- **Documents shown**: how many documents to show, from 1 to 50 (10 if you leave it empty).
- **Order**: how they are sorted: **By title** (the default) or **Newest first**, which puts the most recently changed first.

A person who is signed in sees the documents in the folder that they may see in the DMS, each with its state, version, file name, size and date. Each title opens the document in the DMS. Below the list, a link opens the folder in the DMS and says how many more documents it holds.

- **Visitors** are asked to sign in.
- **Someone the DMS does not know**, or has deactivated, is told they have no access to the DMS.
- **A folder they cannot read** shows no documents. A folder that does not exist says so.
- **When the DMS does not answer**, the rest of the page shows as usual, and the widget says the documents cannot be read right now.
- **An administrator seeing the portal as someone else** does not see that person's documents.

The contents of a document, its fields and their values, are never shown in the portal. A page with the widget is never cached and shown to someone else. If you place the widget on a portal that names no DMS, the site's configuration is refused when you publish it.

## File documents from a page

A documents widget can also let people file a new document into its folder, straight from the page. Developers: see [Developer: Documents](/portal/developer/documents/#a-folder-with-filing-from-the-page).

- **People may file documents here**: the widget shows a form under the list, with a title and a file. When this is not ticked, the widget only shows the folder.
- **Document type id**: the DMS document type that new documents are filed under, by its id. The row only asks for it when **People may file documents here** is ticked. If you leave it empty, documents are filed with no type, if the folder allows that. If the type has a folder of its own in the DMS, documents are filed there instead of in the widget's folder, so they will not appear in this list.

The form only shows to people the DMS lets file into that folder, under that type. Everyone else sees the list as before. The file goes to the DMS on the person's behalf, and the DMS decides whether to accept it. The portal keeps no copy. If the title is left blank, the file's name is used.

After the upload, the page shows what happened:

- **Filed in the DMS:** the document is filed as a draft.
- **Larger than this page takes:** the file is over the largest size the portal's configuration allows for a page, or over the largest file the DMS accepts.
- **The DMS did not take the file:** the DMS refused it. For example, the type needs fields the form does not ask for, or the folder is closed. File it from the DMS, where you can see the reason.
- **You may not file documents here:** the DMS does not let the person file into that folder.
- **The folder is not in the DMS:** the widget's folder was deleted or never existed.
- **The DMS is busy:** try again in a few minutes.
- **Not filed now:** the DMS did not answer. Try again later.
- **The DMS has not said whether it filed the document:** the DMS received the whole file but did not answer in time. Check the folder before filing it again.

An administrator seeing the portal as someone else cannot file on their behalf. Each filing is recorded in the portal's audit log and in the DMS's.

## Show one document

The portal's document widget shows one DMS document and its versions. On [Pages](/portal/console/pages/#the-portals-widgets), add **Document** with **Add a widget…**. Like **Documents**, it needs a DMS. Developers: see [Developer: Documents](/portal/developer/documents/#one-document-on-a-page).

Set these in its row:

- **DMS document id**: the DMS document, by its id. This is required. Open the document in the DMS and copy the id from its address.
- **Versions shown**: how many of the newest versions to list, from 1 to 50 (10 if you leave it empty). A link below the list says how many older versions the DMS holds.
- **People may add a version**: whether people can add a version from the page. When this is not ticked, the widget only shows the document.

A person who is signed in sees the document's title and state, with **Open in the DMS** to view it there. Below are its versions, newest first, each with its number, date, file, size and comment, and a **Download**. The current version is marked. A file that the DMS has set aside after a failed check has no Download.

- **Someone the document is closed to** is told they may not see it.
- **A document with personal data** asks the person to open it in the DMS and say why they need it.
- **A document that was deleted**, or never existed, says it is not in the DMS.
- **When the versions cannot be read** but the document can, the document still shows.

Each time a person reads the document through the page, the DMS records it, just as it does in its own app.

### Add a version

When the widget allows new versions, the people the DMS lets edit the document see a form with a comment and a file. The DMS lets someone edit a document while it is a draft or validated, and not checked out by someone else. A new version of a validated document sends it back to draft, and the form tells you so. The file goes to the DMS on the person's behalf, and the page then says what happened. Most outcomes read the same as for [filing a document](#file-documents-from-a-page). These ones differ:

- **The new version is in the DMS:** it is now the current version.
- **You may not add versions to this document:** the DMS does not let the person edit it.
- **The document is not in the DMS:** it was deleted.
- **The DMS has not said whether it added the version:** check the document before trying again.
- **Say in the DMS why you need the document:** the document holds personal data. Open it in the DMS, give your reason, and try again.

The DMS can also turn a file down when it cannot accept it right now, for example while the document is open in the DMS's editor. The page then says the DMS did not take it.

## Search the DMS from the portal

A search box can include the DMS's documents too, as far as the person may read them there: see [Search](/portal/sites/search/#documents-in-the-dms). The DMS records each search and names the portal.

## Downloads

**Download** asks the DMS, on the person's behalf, for a link to the file that works for one minute, and opens it. The file always comes straight from the DMS and never passes through the portal.

- When the DMS asks why the person is opening a document (as it does for documents with personal data), or has set the file aside after a failed check, Download opens the document in the DMS instead. There the person can give their reason or see what happened.
- A visitor is asked to sign in first.

## When something happens in the DMS

A [job](/portal/sites/jobs/) can run each time a document is created, gets a new version, moves to another state or folder, is changed, or is deleted in the DMS. The portal reads the DMS's events with a key of its own. Ask the DMS's administrator for a service key, then under **Integrations → Documents (DMS)** choose **New key**, save, and **Set the key**. Now a job can wait for documents to be approved: build it on the [Jobs](/portal/sites/jobs/) page, with **When** set to a DMS event. Developers: see [Developer: Documents](/portal/developer/documents/#the-service-key-and-a-job).

| Event | When | What the run also reads |
|---|---|---|
| A document created | A document is made | its folder, type and source |
| A new version | A new version becomes the current one | the version's number and id |
| A state changed | Its state changes | the state it left and the state it entered |
| A document moved | It moves to another folder | the folder it left and the folder it entered |
| A document changed | Its title, type or a field changes | the names of what changed |
| A document deleted | It is deleted after a selection | the selection |

The names the configuration uses for these events are in [Developer: Documents](/portal/developer/documents/#the-dmss-events-in-a-job).

- **What the run reads:** the event, the document's id, and when it happened. Events never include a title, a file name or what a document says.
- **What the key sees:** the DMS only shows the key's account events for documents that account may read. Ask the DMS's administrator to give the account the right to read the documents your jobs should hear about, the right to read the archive (for deletions), and, for documents holding personal data, clearance for their level. Without these, the portal hears about nothing, and no error tells you so.
- **Once each:** each event runs each job that listens for it once, a few seconds after it happens, in the order the DMS recorded the events. When the portal cannot reach the DMS, it tries again and loses nothing. **Jobs** in the console shows when the DMS's events were last read. If the DMS has deleted old events before the portal read them, the portal carries on from that point and **Jobs** shows when it happened: those events are lost.
- **Also as events:** each one is also sent to [apps and webhooks](/portal/sites/apps/) as a portal event.
