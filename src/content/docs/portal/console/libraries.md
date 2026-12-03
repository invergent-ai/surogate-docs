---
title: Libraries
description: Make the libraries that share content between sites, choose where each is offered, and say who edits it, in the console.
---

A [library](/portal/sites/content-types/#libraries) holds content that several sites share, such as announcements that every site of a city hall shows. You make and change libraries on **Libraries**. Every save is a [version](/portal/console/versions/), so you can always undo it.

**Libraries** is for administrators, on a portal that keeps its own site files. You'll find it in the menu after **Vocabularies**. If you're a developer, see [Developer: Content types](/portal/developer/content-types/#a-librarys-file).

![The Libraries page: each library with its name, its id, and whether it is offered on every site or only on some sites, and the New library button.](../../../../assets/screenshots/portal-libraries-list.png)

## The list

Each library shows its name, its id, and where it's offered: **Offered on every site**, or **Offered on** followed by the ids of its sites.

- Press **Edit** to open a library.
- If a library was written in a way the console can't edit, it's marked **Cannot be read**, and the only thing you can do with it is **Remove library**.
- A portal can have up to 20 libraries. Once you reach 20, **New library** is turned off and the page says: "The portal has its 20 libraries, the most it keeps."

## Make a library

1. Press **New library**.
2. Type its **Name (ro)** and **Name (en)**, in Romanian and in English. You need both.
3. The **Id** is made from the English name. You can change it before the first save, but after that it's fixed. An id uses lower-case letters, digits and hyphens, starts with a letter, and must be unique among your libraries.
4. Under **Where it is offered**, choose the sites that show it.
5. Set **Who edits it** and **Who writes blog posts**, or leave them as they are.
6. Press **Save**.

## Settings

![A library's settings: its names in Romanian and English, its id, where it is offered, who edits it and who writes blog posts, with Save and Remove library.](../../../../assets/screenshots/portal-library-edit.png)

### Where it is offered

- **Offered on every site**: every site in the portal shows it, including sites you make later. This is the default.
- **Offered only on these sites**: tick the sites that should show it. If no site is ticked, **Save** is turned off and the page says "Fill in: a site." A site the portal no longer has shows as missing and is dropped when you save.

Pages on the sites a library is offered on can show its entries. See [Content types](/portal/sites/content-types/#libraries).

### Who edits it

**Who edits it** is the picker described in [Choose who](/portal/sites/permissions/#choose-who). It starts at **Administrators only**. Add the groups, organizations and people who should also be able to write the library's entries. **Everyone** and **Anyone signed in** aren't offered.

The picker notes: "People given access on Access are kept apart, and not shown here." So anyone you gave the library to on [Access](/portal/console/access/) doesn't appear in the picker, and saving the library doesn't remove them.

People who edit a library find its entries under **Content**, listed as **Library:** and its name. A site's editors can't edit a library unless they're named here or on **Access**.

### Who writes blog posts

**Who writes blog posts** uses the same picker and starts at **The library's editors**. Add the groups, organizations and people who may write their own [blog posts](/portal/sites/blogs/) in the library, and nothing more. See [Name the bloggers](/portal/sites/blogs/#name-the-bloggers).

## Removing

**Remove library** takes the library away. Before it does, it asks you to confirm: "Pages and collections that show it must be changed first. Its entries stay in the portal, out of reach, and come back if a library with the same id is made again."

- If a page shows the library's entries, or a collection names it, change that first. The console lists them and removes nothing until you do.
- The library's entries are kept, out of reach. If you make a library again with the same id, its entries come back, including the published ones.

## When a save is refused

The portal checks a library before saving it. If something is wrong, you'll see the problem described in words, and nothing is saved until you fix it.

If someone else saved a change while you were editing, the console shows you the newest version of the library, and your changes are lost. Make them again. For a new library, just save it again.

If someone wrote comments in the library's file by hand, they're dropped when the console saves it.
