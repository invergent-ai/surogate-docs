---
title: Search
description: The search widget in a page's file, the DMS section, search.yaml, and the call from an app.
---

This page is the configuration behind [Search](/portal/sites/search/). That page covers what a site's search finds, how words match, and who finds what.

## A search box on a page

To put a search box on a page, add the portal's `search` widget to the page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
- id: search
  app: portal
  widget: search
  preferences: { limit: 10 }
```

- `limit`: how many results each page of results shows, from 1 to 50. The default is 10.

## Documents of the DMS in the search box

Give the widget `documents` and the search box also shows matching documents from the [DMS](/portal/sites/documents/), next to the site's own results. In a region of a page's file:

```yaml
regions:
  main:
    - id: search
      app: portal
      widget: search
      preferences:
        limit: 10
        documents: { limit: 5 }
```

- `documents.limit`: how many DMS documents the section shows, from 1 to 10. The default is 5.

## Tune search in `search.yaml`

Administrators can set all of this on the console's [Search](/portal/console/search/) page. In the site's files, it lives in `sites/<site>/search.yaml`:

```yaml
weights: { title: 3, body: 1 }
synonyms:
  ro: ["primărie, consiliu local"]
pinned:
  - { query: taxe, paths: [/taxe, /plata-online] }
exclude: { paths: [/intern/*], types: [memo], roles: [{ role: user_viz, paths: [/ghid], types: [files], folders: [acte] }] }
fuzzy: true
wildcard: false
```

- `weights`: how much a word found in a title counts compared with one found in the text, each from 1 to 10. The portal's defaults are 3 and 1.
- `synonyms`: for each language, groups of words or phrases that mean the same thing, separated by commas.
- `pinned`: for a given search (`query`), up to five addresses (`paths`) that show first, in the order you list them.
- `exclude`: what search never finds. `paths` lists addresses to leave out, where `/intern/*` leaves out `/intern` and everything under it. `types` lists content types to leave out. `roles` hides more from the people of one role (named by its code): extra pages, `types` (`files` means all files) and `folders` of files. A person with several roles finds what any of them finds. The role `user` applies to visitors and to people with no other role.
- `fuzzy`: a word with a typo still matches. On by default.
- `wildcard`: a word ending in `*` finds every word that starts with it, as long as it has at least three letters. Off by default.

## From an app

An app's backend can search a site through the SDK. It finds what a visitor would find:

```ts
const found = await portal.search({ q: "taxe locale", site: "main", locale: "ro" });
```

Each result has a `title`, a `url` on the portal's address, a `kind` and, for content, its `type`. The `snippet` is escaped HTML, with the matched words wrapped in `<mark>`. Searches from apps don't count towards [what people search for](/portal/console/search/#what-people-search-for).
