---
title: Files
description: Keep documents and images in the portal's folders, public or secure, and link to them from pages and content.
---

**Files** holds the portal's documents and images in folders: forms to download, reports, photos for the news. Pages, HTML blocks and content entries link to them.

You'll find **Files** in the menu if you edit a folder: that means the editors the folder names, people given access on [Access](/portal/console/access/), and administrators.

## What people see

Visitors and signed-in people come across files as links on the site's pages and entries. Here, a page lists the documents in a public folder, and each title links to a file anyone can download:

![A page of public documents: a note that the files are in the public folder documente, and a table of four documents, each with its title as a link, a description and its format, CSV or TXT.](../../../../assets/screenshots/portal-files-page.png)

Editors and administrators manage the files under **Files** in the console, as described below.

## Folders

Every folder is one of two kinds:
- **Public**: anyone can download its files, signed in or not.
- **Secure**: only the people the folder names, and its editors, can open its files. A secure folder that names no one is for its editors only.

A folder has a name in Romanian and English. It's secure unless you make it public. A secure folder names who may open its files and who, besides the administrators, may edit it. Administrators create and change folders on [Folders](/portal/console/folders/), which you can open with **Folder settings** next to the folder selector. Developers: see [Developer: Files](/portal/developer/files/).

## Where files are kept

The portal can keep a folder's files itself, or put them in a bucket on an S3-compatible storage service (Amazon S3, Cloudflare R2, MinIO, Garage) that you name with a [bucket connector](/portal/sites/connectors/#buckets). Administrators choose under **Where its files are kept** in the folder's settings, picking the connector and, optionally, a prefix in the bucket for the folder's files. See [Folders](/portal/console/folders/#where-its-files-are-kept), and for developers, [Developer: Files](/portal/developer/files/#a-folder-kept-in-a-bucket). Next to the folder's name, **Files** shows where it lives: **In the portal**, or **In** followed by the connector's name.

![The Files page with the folder Archive chosen: "Only the people it lets view", "In Cloud archive", and the message that the folder's storage is not connected, with Try again.](../../../../assets/screenshots/portal-files-bucket.png)

A folder kept in a bucket works like any other. You can upload, link, remove and search, and forms and jobs can use the [file actions](/portal/sites/actions/#files) on it. The differences are:

- **No earlier versions.** The bucket keeps whatever its own settings keep.
- **Its own place.** The folder's files sit under its prefix in the bucket, which is the folder's id and a slash unless you set another. Two folders never share the same place in one bucket. Files elsewhere in the bucket, in sub-prefixes, or with names the portal doesn't serve aren't listed.
- **New files at once.** If two people upload a new file with the same name at the same moment, both may be written, and the last one wins.
- **When the bucket cannot be reached.** Until the connector's keys are set, **Files** says the folder's storage is not connected. If the bucket refuses or doesn't answer, it says the bucket could not be read. Search keeps finding the folder's files as they were.

## Upload a file

Choose the **Folder**, then **Upload** a file. The portal accepts:
- images (PNG, JPEG, GIF, WebP, AVIF) and text, which browsers display;
- PDFs, Word, Excel and PowerPoint documents, OpenDocument files, CSV, JSON and ZIP archives, which browsers download.

Files can be up to 10 MB. The name is turned to lower case, and other characters become hyphens, so `Cerere Înscriere.PDF` becomes `cerere-inscriere.pdf`. If you upload a file with a name that's already there, the console asks first and then replaces it. Existing links then open the new file.

## Images at a width

Under **Files**, each image shows as a small preview beside its name. A page can ask for an image at the width it actually displays it, so a phone never downloads a photo meant for print. Add `?w=` and a width to the image's address, such as `/_portal/files/news/stadion.jpg?w=512`.

- The widths are 64, 128, 256, 384, 512, 768, 1024, 1536 and 2048 pixels. Any other width returns not found.
- JPEG, PNG, WebP, AVIF and still GIF images are served as WebP at that width, never wider than the original, and turned the right way up. Anything else, such as an SVG drawing, an animated GIF or PNG, or a very large image, is served unchanged.
- An image in a secure folder follows the folder's permissions at every width.

## Link to a file

**Copy link** copies the file's address, such as `/_portal/files/forms/cerere-inscriere.pdf`. Use it in a page's text, an [HTML block](/portal/sites/layouts/#an-html-block), or a content entry's link or image field.

A visitor who opens a file from a secure folder is asked to sign in. Someone the folder doesn't allow is told there is no such file.

## Move or copy a file

**Move** opens a dialog with these fields:
- **Folder**: where the file goes, out of the folders you edit. Choose its current folder to rename it.
- **Name**: its name in the new place. If the portal accepts the name as typed, it stays exactly as you write it. Otherwise it's cleaned up the same way an upload's name is, and the file keeps its extension.
- **Keep the original here (copy)**: the file stays where it is, and a copy goes to the folder.

A file already in that place with that name is never replaced. The console tells you, and nothing changes. Links to a moved or renamed file stop working, so update them to the new address. Forms and jobs move, copy and pack files with the [file management actions](/portal/sites/file-management/).

## Remove a file

**Remove** deletes a file after asking you to confirm. Links to it stop working. Earlier versions of a file, whether replaced or removed, are kept for a month and then deleted.

You can't remove a folder that still holds files: [Folders](/portal/console/folders/#removing) asks you to move or remove them first. Earlier versions only exist for files the portal keeps itself; a folder kept in a bucket has none.
