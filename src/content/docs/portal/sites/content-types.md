---
title: Content types
description: Define the kinds of content a portal's sites hold, their fields, and how each entry looks on a page.
---

A content type describes what one kind of entry holds, such as a news item's headline, date and text. Your site's editors write entries on the console's [Content](/portal/console/content/) page, and pages show them with the content widget.

## What people see

**People who edit a site** find its entries under **Content** in the console, filtered by site and content type:

![The Content page filtered to the News type: six published entries, each with its address and Edit, and the tags in use.](../../../../assets/screenshots/portal-content-types-entries.png)

An entry's form is built from the type's fields: the headline and summary once for each language, a day for the date, a choice for the kind, and so on. You must fill in the fields marked with a star before you can publish.

![A news entry open in the console: the address, the headline in Romanian and in English, the date, the kind and the summary, with its history on the right.](../../../../assets/screenshots/portal-content-types-editor.png)

**Visitors** see the published entries on the site's pages. A list shows each entry the way the type's template says, and each entry has its own page:

![The news page of a site: a list of entries, each with its date, its kind, its headline as a link and its summary.](../../../../assets/screenshots/portal-news-list.png)

![One news entry on its own page: its date, its summary and its text, with a link to all news.](../../../../assets/screenshots/portal-news-entry.png)

Administrators can also build the types in the console, on [Content types](/portal/console/content-types/).

## A content type

All the portal's sites share its content types. Administrators build them in the console, on [Content types](/portal/console/content-types/).

- A content type has a name, and each of its fields has a label, in Romanian and English.
- Its **Title** is the text field that names an entry in lists.
- A field's id uses lower-case letters, digits and hyphens. A field marked **Must be filled in to publish** has to be filled in, in every language, before the entry can be published.
- A portal has at most 100 content types, each with at most 50 fields.
- A content type can be a [blog](/portal/sites/blogs/), whose entries are posts, each by the person who wrote it. Tick **A blog** in the console's builder. Developers: see [Developer: Content types](/portal/developer/content-types/#a-content-types-file).

## Field types

| Type | Holds | Written in each language |
|---|---|---|
| Text | one line, 200 characters unless the field's most characters says otherwise | yes |
| Longer text | lines of plain text, 10,000 characters unless the field's most characters says otherwise | yes |
| Rich text (HTML) | HTML, as an [HTML block](/portal/sites/layouts/#an-html-block) holds | yes |
| Number | a number | no |
| Yes or no | yes or no | no |
| Date | a day, shown in the visitor's language | no |
| Link | an address and its text | yes |
| Image | an image's address and what it shows | yes |
| Choice from a list | one of the field's options | no |

To make a text, link or image field the same in every language, untick **Written in each language** in the builder.

## How an entry looks

Without a template, an entry shows its title as a heading, followed by each of its other fields.

A **template** places the fields in your own markup, which you write under **Template** in the builder. It accepts what a site's [layouts](/portal/sites/layouts/) accept, plus `<portal-field name="…"></portal-field>` wherever a field's value goes.

A rich text field holds paragraphs and other blocks, so put it directly in a block such as a `div` or a `section`, never inside a paragraph or a heading.

When the site has a [display page](#display-pages) for the type, `<portal-entry-link>` turns whatever it holds into a link to the entry's address. It takes a `class` and can't hold another link. Without a display page, it shows its contents unlinked. Without a template, the entry's title is the link.

Each entry is an `article` with the class `portal-content`, and a list of entries is a `div` with the class `portal-content-list`. Style them in the site's layout stylesheet.

## Vocabularies

A vocabulary sorts entries into categories, such as Topics or Area. It applies to the content types it names, or to all of them, and lets an entry take one or several of its categories. Create and change vocabularies on [Vocabularies](/portal/console/vocabularies/). Developers: see [Developer: Content types](/portal/developer/content-types/#a-vocabularys-file).

- Categories nest up to five levels deep, with up to 500 per vocabulary. A portal can have up to 20 vocabularies.
- A category is identified by its vocabulary and its id.
- Editors choose an entry's categories and type its tags in the [content editor](/portal/console/content/#categories-and-tags).
- Categories and tags sort and filter entries. Pages don't display them yet.

## Libraries

A library holds content that several sites share, such as announcements that every one of a city hall's sites shows. The library's own editors write its entries, and the pages of the sites it serves show them. A library serves the sites it names, or every site. Create and change libraries on [Libraries](/portal/console/libraries/). Developers: see [Developer: Content types](/portal/developer/content-types/#a-librarys-file).

- A library is edited by the people and groups it names as editors, those given access on [Access](/portal/console/access/), and administrators. A site's editors can't edit it unless they're named.
- A library's entries are written in the portal's languages, Romanian and English. A site shows them in its own languages, falling back to its main language.
- If the portal no longer has a site, the library forgets it. A library left with no sites serves none.
- Removing a library puts its entries out of reach. Creating a library again with the same id brings them back, published ones included.
- A portal can have up to 20 libraries.

## Collections

A collection is a named set of entries that pages and apps can reuse: either a hand-picked list or a saved query. You make them in the console under **Site → Collections**, with **New collection**, or **Edit** on an existing one.

![The Collections page: the collection Recent news, marked public, of the type stiri on the site primaria, by a query, with Edit and New collection.](../../../../assets/screenshots/portal-collections-console.png)

![The collection editor: the collection stiri-recente, its name in each language, the content type News, the shelf Demo City Hall, and the latest entries by a query: any category, newest first, 5 of them.](../../../../assets/screenshots/portal-collection-edit.png)

- **Content type** and **Shelf**: the type of its entries, and the site or library they're on.
- **Entries**: **The latest, by a query**, or **Hand-picked**. If you switch, the other choice is kept in case you switch back, but only the one selected is saved.
- **Public**: anyone may read it through the read address below.
- If a page or a named value still needs a collection, you can't remove it or change its shelf. The console lists what needs it.

Developers: see [Developer: Content types](/portal/developer/content-types/#a-collections-file).

- A hand-picked collection names up to 50 entries by their address, each once, in the order you pick them. Find entries by a word from their title or address; only published entries are offered. An entry that's unpublished or no longer on the shelf is marked as such and left out until it's back.
- A query works like a content list's: a category (including the categories under it), a tag, the order (newest first by default) and how many (10 by default, up to 50).
- To show a collection on a page, use **Add a collection…** in the [page editor](/portal/console/content/#show-content-on-a-page), on the collection's own site or a site its library serves. You only choose the collection; there's nothing else to set.
- A portal can have up to 100 collections.

### Reading a collection

Apps and other consumers can read a collection's published entries from an address on the portal, in the language they ask for or the site's main language. Categories and tags come as they are.

- A **public** collection answers anyone, unless visitors may not view its site. Answers may be kept for a minute.
- The people who edit its site or library can always read it, either signed in or with a token that has the content scope. A collection that isn't public answers only them.
- Anyone else is told there's no such collection.
- The address doesn't allow cross-origin access, so call it from a server or from a page on the same portal.
- Being public only decides who may read this address. Pages show a collection the same way they show any content.

Developers: see [Developer: Content types](/portal/developer/content-types/#reading-a-collection).

## Show it on a page

In the [page editor](/portal/console/pages/), **Add content…** shows a site's published entries of one type: a list of the newest, a single entry, or a library's entries. **Add a collection…** shows a [collection](#collections). For all the options, see [Show content on a page](/portal/console/content/#show-content-on-a-page).

- A list shows 1 to 50 entries (10 by default), newest first, oldest first or by title. With a category, it shows only entries in that category or one below it. With a tag, only entries with that tag. With both, only entries that have both.
- An entry is chosen by its address.
- With **From**, a library's entries replace the site's own, on a site the library serves.

If the type changes and a value no longer fits its field, the value is left out so the page doesn't break.

## Display pages

A display page gives each published entry of a type its own address. Administrators make one in the console's page editor, under **One entry at a time**.

- An entry's address is the page's address followed by the entry's own: `/stire/program-de-iarna`, `/en/stire/program-de-iarna`. The page's own address on its own shows nothing.
- **The entry shown here** shows the entry the address names, and **Part of the entry** shows just one of its fields. These placements only work on a display page or in a page template.
- The page takes the entry's title. In the portal's own look, the entry then leaves out its title, since the page heading already shows it.
- The home page and dashboards can't be display pages. A site has one display page per type and library. The sitemap lists the address of every published entry on a display page that visitors may see.

See [Display pages](/portal/console/pages/#display-pages) in the console.
