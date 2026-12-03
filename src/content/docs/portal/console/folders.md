---
title: Folders
description: Make the folders that keep the portal's files, say who may download and edit them, and choose where their files are kept, in the console.
---

A [folder](/portal/console/files/#folders) holds the documents and images that your pages, forms and content link to. You make and change folders on **Folders**, and you manage what's inside them on **Files**. Every save is a [version](/portal/console/versions/), so you can always undo it.

**Folders** is for administrators, on a portal that keeps its own site files. You'll find it in the menu after **Libraries**. If you're a developer, see [Developer: Files](/portal/developer/files/).

![The Folders page: each folder with its name, its id, whether anyone downloads its files, where they are kept, and the New folder button.](../../../../assets/screenshots/portal-folders-list.png)

## The list

Each folder shows its name and id, plus two things worth knowing at a glance:

- who can download its files: **Anyone downloads**, or **Only those it lets see**
- where its files are kept: **Kept by the portal**, or **In the bucket** followed by the connector's name

Press **Edit** to open a folder. If a folder was written in a way the console can't edit, it's marked **Cannot be read**, and the only thing you can do with it is **Remove folder**.

A portal can have up to 50 folders. Once you reach 50, **New folder** is turned off and the page says: "The portal has its 50 folders, the most it keeps."

On [Files](/portal/console/files/), administrators also see **Folder settings** next to the folder selector. It brings you here, to the folder you had chosen.

## Make a folder

1. Press **New folder**.
2. Type its **Name (ro)** and **Name (en)**, in Romanian and in English. You need both.
3. The **Id** is made from the English name. You can change it before the first save, but after that it's fixed. An id uses lower-case letters, digits and hyphens, starts with a letter, and must be unique among your folders. You can't use the id `folders`.
4. Choose who can download its files and who edits it, as described in the next section.
5. Choose where its files are kept, or leave them with the portal.
6. Press **Save**.

## Settings

![A folder's settings: its names in Romanian and English, its id, whether anyone may download its files, who sees it and who edits it.](../../../../assets/screenshots/portal-folder-edit.png)

### Who may download

- **Anyone may download its files**: tick this for a public folder. Anyone can then download its files, signed in or not.
- **Who sees it**: the picker described in [Choose who](/portal/sites/permissions/#choose-who). It starts at **Its editors only** and reminds you: "People must be signed in to see it." To let people open the files of a secure folder, add **Anyone signed in**, groups, organizations or individual people, or choose **Only editors and administrators**. **Everyone** isn't offered here, because that's what a public folder is for.

While **Anyone may download its files** is ticked, **Who sees it** is turned off and says: "Anyone downloads a public folder's files: who sees it is kept for when it is not public." Your choice isn't lost. It applies again as soon as the folder stops being public.

### Who edits it

**Who edits it** uses the same picker and starts at **Administrators only**. Add the groups, organizations and people who should also manage the folder's files. They'll find **Files** in their menu.

The picker notes: "People given access on Access are kept apart, and not shown here." So anyone you gave the folder to on [Access](/portal/console/access/) doesn't appear in the picker, and saving the folder doesn't remove them.

## Where its files are kept

Under **Where its files are kept**, choose one of:

- **Kept by the portal**: the portal keeps the files itself. This is the default.
- **In a bucket**: the files live in a bucket on an S3-compatible storage service. You need a [bucket connector](/portal/sites/connectors/#buckets) for this. If the portal doesn't have one, the option is turned off and reads "In a bucket: the portal has no bucket connector yet".

**In a bucket** asks for two things:

- **Bucket connector**: pick one of the portal's bucket connectors. If its keys aren't set yet, the page warns you: "This connector is not connected yet: the folder cannot be read until it is." Set the keys on [Connectors](/portal/console/connectors/).
- **Prefix in the bucket**: where in the bucket the folder's files go. It's optional. Leave it empty and the folder's id plus a slash is used, such as `archive/`. A prefix uses lower-case letters, digits, hyphens, underscores and slashes, and ends in a slash. Two folders can never share the same place in the same bucket.

Files already in a folder stay where they are, and the page reminds you: "A folder that holds files keeps them where they are: empty it before keeping it elsewhere." If you try to move a folder that holds files to another place or prefix, the portal refuses with "The folder holds files, which would stay where they are kept now: move or remove them first." Move the files to another folder, or remove them, on [Files](/portal/console/files/#move-or-copy-a-file) first. One exception: if a folder's storage can't be read, you can change or remove the folder anyway, since nothing in it can be seen.

[Files](/portal/console/files/#where-files-are-kept) explains how a folder kept in a bucket works.

## Removing

**Remove folder** takes the folder away. Before it does, it asks you to confirm: "Only an empty folder is removed. Forms and actions that name it must be changed first, and people given access to it on Access lose it."

- A folder that still holds files isn't removed. The page says: "The folder holds files: move or remove them first."
- If a form or an action names the folder, change it first. The console lists them and removes nothing until you do.
- Anyone who was given the folder on **Access** loses that access.

These rules hold however a change reaches the site: saving files, undoing or restoring a [version](/portal/console/versions/), or approving a [proposal](/portal/console/proposals/). A folder that holds files is never removed and never moved elsewhere.

## When a save is refused

The portal checks a folder before saving it. If something is wrong, such as another folder keeping its files in the same place in the bucket, you'll see the problem described in words, and nothing is saved until you fix it.

If someone else saved a change while you were editing, the console shows you the newest version of the folder, and your changes are lost. Make them again. For a new folder, just save it again.

If someone wrote comments in the folder's file by hand, they're dropped when the console saves it.
