---
title: Wikis and knowledge bases
description: The wiki widget on a page, with its kind, who writes and the article it opens on.
---

This page is the configuration behind [Wikis and knowledge bases](/portal/sites/wiki/). Go there for what people see, how they read and write, how to look after a wiki, and knowledge bases.

## A wiki on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: wiki
      app: portal
      widget: wiki
      preferences: { kind: wiki, edit: members, home: home }
```

- `kind`: `wiki` (the default), or `knowledge` for a knowledge base.
- `edit`: who can write in a wiki. `members` (the default) means everyone signed in who may [see the widget](/portal/sites/permissions/); `editors` means only the site's editors. A knowledge base is always written by the site's editors.
- `home`: the address of the article the wiki opens on (`home` by default).

The articles belong to the widget. If you move it to another page or change its `id`, the articles stay behind, and they come back if the widget returns.
