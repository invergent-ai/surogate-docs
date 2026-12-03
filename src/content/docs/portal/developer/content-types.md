---
title: Content types
description: The files that define content types, vocabularies, libraries and collections, and the page settings that show them.
---

This is the configuration behind [Content types](/portal/sites/content-types/). That page covers what a type holds, how an entry looks, and how entries are sorted, shared and shown.

## A content type's file

Each content type is a file in the portal's files, `content/types/<id>.yaml`, and all sites share it. Administrators can also build content types on the console's [Content types](/portal/console/content-types/) page.

Here's an example of `content/types/<id>.yaml`:

```yaml
name: { ro: Știri, en: News }
title: headline
fields:
  - { id: headline, type: text, label: { ro: Titlu, en: Headline }, required: true, maxLength: 200 }
  - { id: date, type: date, label: { ro: Data, en: Date } }
  - { id: body, type: richtext, label: { ro: Text, en: Text } }
  - { id: photo, type: image, label: { ro: Fotografie, en: Photo } }
  - id: kind
    type: select
    label: { ro: Fel, en: Kind }
    options:
      - { value: event, label: { ro: Eveniment, en: Event } }
      - { value: notice, label: { ro: Anunț, en: Notice } }
```

- `name`: the type's name, in Romanian and English.
- `title`: the text field that names an entry in lists.
- `fields`: each has an `id` (lower-case letters, digits and hyphens), a `type` from the [field types](#field-types), and a `label` in both languages. A field with `required: true` must be filled in, in every language, before the entry can be published. `maxLength` limits the length of a text.
- `options` of a `select`: each has a `value` and a `label`.
- `blog: true` turns the type into a [blog](/portal/sites/blogs/). Its entries become posts, each credited to the person who wrote it.
- A portal can have up to 100 content types, each with up to 50 fields.

## Field types

| Type | Holds | Per language |
|---|---|---|
| `text` | one line, 200 characters unless `maxLength` says otherwise | yes |
| `textarea` | lines of plain text, 10,000 characters unless `maxLength` says otherwise | yes |
| `richtext` | HTML, as an [HTML block](/portal/sites/layouts/#an-html-block) holds | yes |
| `number` | a number | no |
| `boolean` | yes or no | no |
| `date` | a day, shown in the visitor's language | no |
| `link` | an address and its text | yes |
| `image` | an image's address and what it shows | yes |
| `select` | one of the field's `options` | no |

Set `localized: false` to make a text, link or image field the same in every language.

## A template

In the same file, a `template` decides where the fields go:

```yaml
template: >-
  <div class="news">
    <h2><portal-field name="headline"></portal-field></h2>
    <p class="date"><portal-field name="date"></portal-field></p>
    <portal-field name="body"></portal-field>
  </div>
```

If the type has a display page, `<portal-entry-link>` turns whatever it wraps into a link to the entry's address:

```yaml
template: >-
  <portal-entry-link class="more"><h2><portal-field name="headline"></portal-field></h2></portal-entry-link>
```

- `<portal-field name="…">` marks where the field with that name goes.
- `<portal-entry-link>` links whatever it wraps to the entry. It accepts a `class` and can't contain another link.
- A `template` accepts the same markup as a site's [layouts](/portal/sites/layouts/).

## A vocabulary's file

A vocabulary lives in `content/vocabularies/<id>.yaml`:

```yaml
name: { ro: Teme, en: Topics }
types: [news, events]   # the content types it sorts; left out, all of them
multiple: true          # an entry may take several of its categories; false allows one
categories:
  - id: roads
    name: { ro: Drumuri, en: Roads }
    children:
      - { id: winter, name: { ro: Iarna, en: Winter } }
  - { id: "2024", name: { ro: "2024", en: "2024" } }
```

- `types`: the content types it sorts. Leave it out to sort all of them.
- `multiple`: `true` lets an entry take several of its categories. `false` allows only one.
- `categories`: each has an `id` and a `name` in both languages. Use `children` to nest them.
- A category's `id` uses lower-case letters, digits and hyphens, and must be unique within its vocabulary. Categories nest up to five levels deep, with up to 500 per vocabulary. A portal can have up to 20 vocabularies.
- You refer to a category by its vocabulary and its id: `topics/winter`.

## A library's file

Administrators can also make libraries on the console's [Libraries](/portal/console/libraries/) page. If you write comments in the file by hand, the console drops them when it saves.

A library lives in `content/libraries/<id>.yaml`:

```yaml
name: { ro: Comune, en: Shared }
sites: [main, turism]                    # left out, every site; [] none
permissions: { edit: [group:Comunicare] }
```

- `sites`: the sites the library serves. Leave it out for every site, or use `[]` for none.
- `permissions.edit`: who edits the library, besides the administrators.
- So the people who can edit a library are: the people and groups named in `edit`, anyone given the library on [Access](/portal/console/access/), and the administrators. A site's editors can't, unless they're named.
- A site the portal no longer has is dropped from the list. A library left with no sites serves none.
- Removing a library keeps its entries, out of reach. Save a library again with the same id and they come back, including the published ones.
- A portal can have up to 20 libraries.

## A collection's file

A collection lives in `content/collections/<id>.yaml`:

```yaml
name: { ro: Pe prima pagină, en: Front page }
type: news
site: main               # or library: shared
entries: [deszapezire, parc-nou]                      # hand-picked, in this order
# or: query: { category: topics/roads, tag: iarna, order: newest, limit: 10 }
public: true             # its address answers anyone; left out, only the shelf's editors
```

- `type`: the content type of its entries.
- `site` or `library`: where the entries come from.
- `entries`: hand-picked entries, shown in this order. Or use `query` to pick them by `category`, `tag`, `order` and `limit`, the same way a content list does.
- `public`: whether its address answers anyone. Leave it out and only the shelf's editors can read it.
- A hand-picked collection names up to 50 entries by their address, each one once. An entry that isn't published yet is left out until it is.
- A page shows the collection with `preferences: { collection: front }` and nothing else, on its own site or on a site its library serves.
- A portal can have up to 100 collections.

## Reading a collection

Apps and other consumers can read a collection's published entries at `/_portal/api/collections/<id>`, adding `?locale=ro` or `en`:

```json
{ "id": "front", "name": { "ro": "…", "en": "…" }, "type": "news",
  "items": [{ "id": "…", "slug": "deszapezire", "publishedAt": "2026-11-10T…", "values": { "headline": "…" } }] }
```

- Each field comes in the language you asked for, or in the site's main language. Categories and tags come as they are.
- A **public** collection answers anyone, unless visitors aren't allowed to view its site. Answers may be kept for up to a minute.
- The people who edit its site or library can always read it, either signed in or with a token that has the content scope. A collection that isn't public answers only them.
- Anyone else is told the collection doesn't exist.
- The address doesn't allow cross-origin access, so call it from a server or from a page on the same portal.
- `public` only controls who can read this address. Pages show a collection the same way they show any other content.

## A content widget on a page

The portal's `content` widget shows a site's published entries of one type. It can show a list of the newest, a single entry, a collection, or a library's entries.

You place it in a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
- id: latest-news
  app: portal
  widget: content
  preferences: { type: news, list: { limit: 5, order: newest } }
```

- **`list`**: the newest entries. `limit` runs from 1 to 50 (10 by default), and `order` is `newest`, `oldest` or `title`. `category: topics/roads` shows only entries in that category or one beneath it, and `tag: iarna` only those with the tag. Use both and you get entries that match both.
- **`entry`**: one entry, by its address: `preferences: { type: news, entry: program-de-iarna }`.
- **`collection`**: a [collection](/portal/sites/content-types/#collections), alone: `preferences: { collection: front }`.
- **`library`**: a library's entries instead of the site's own, on a site the library serves: `preferences: { type: news, library: shared, list: { limit: 5 } }`.

## A display page

With `display`, a page gives each published entry of a type its own address. In a page's file:

```yaml
path: /stire
title: { ro: Știre, en: News item }
layout: one-column
display: { type: news }          # add library: shared for a library's entries
regions:
  main:
    - { id: entry, app: portal, widget: content, preferences: { current: true } }
  aside:
    - { id: photo, app: portal, widget: content, preferences: { current: true, field: image } }
```

- `display`: the content type whose entries the page shows. Add `library` for a library's entries.
- `current: true`: shows the entry named in the address. Add `field` to show only that field. These placements work only on a display page or in a page template.

To set this up in the console, see [Display pages](/portal/console/pages/#display-pages).
