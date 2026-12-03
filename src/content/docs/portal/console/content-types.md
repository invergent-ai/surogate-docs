---
title: Content types
description: Build the kinds of content the portal's sites hold, their fields and how an entry looks, in the console.
---

On **Content types** you decide what each kind of entry holds, such as a news item's headline, date and text. The people who edit a site then write entries on the [Content](/portal/console/content/) page.

**Content types** is for administrators, on a portal that keeps its own site files. Every save is a [version](/portal/console/versions/), so you can always undo it.

The categories that entries are sorted by are made on [Vocabularies](/portal/console/vocabularies/).

## The list

Each content type shows its name, its id and how many fields it has. Press **Edit** to open one, or **New content type** to start a new one. If a content type's file can't be read, it's marked **Cannot be read**, and **Remove** is the only option.

## Build a content type

- **Id**: lower-case letters, digits and hyphens, such as `stiri`. Once you save, it can't change.
- **Name**: one in Romanian and one in English.
- **Fields**: each has an id, a type, and a label in each language.
  - **Must be filled in to publish**: an entry can't be published until this field is filled in, in every language.
  - **Written in each language**: available for text, longer text, rich text, links and images. Untick it for a field that's the same in every language, such as a code.
  - **Most characters**: for text and longer text.
  - **Options**: for a choice from a list. Each option has a value (lower-case letters, digits and hyphens) and a label in each language.
  - Use **Move up**, **Move down** and **Remove** to arrange fields, and **Add field** to add one.
- **Title**: the text field that names an entry in lists.
- **Template**: optional HTML that places each field with `<portal-field name="field id"></portal-field>`. If you leave it empty, an entry shows its title and then each field in turn. See [Content types](/portal/sites/content-types/#how-an-entry-looks) for what a template can hold.

**Save** stays off until you've changed something and filled in everything that's needed. The editor tells you what's missing.

## Change a content type

Once a field is saved, its id, its type and whether it's written in each language are fixed, so existing entries keep their values. You can still change its labels, whether it must be filled in, its most characters and its options. To change a field's type, remove the field and add a new one. A removed field's values are dropped the next time each entry is saved.

While you're building a new field, switching its type clears anything the new type doesn't use, such as a list's options.

## Remove a content type

**Remove** asks you to confirm first. If a page still shows the content type, the confirmation names those pages. Take it off them in the [page editor](/portal/console/pages/) first.

The content type's entries aren't deleted. They no longer show anywhere, and the Content page lists them under the type's id so you can delete them. If you save a new content type with the same id, they come back.
