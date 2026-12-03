---
title: User guides
description: A guide's file, its steps and targets, and the form action that starts a guide.
---

This is the configuration behind [User guides](/portal/sites/guides/). That page covers what people see, how a guide starts, and where the console lists your guides.

## A guide's file

Each guide lives in its own file, `guides/<id>.yaml`. The one below is `guides/welcome.yaml`, so its id is `welcome`:

```yaml
name:
  ro: Bun venit
  en: Welcome
sites: [main]
pages: [/, /servicii]
start: first-visit
steps:
  - title:
      ro: Căutați aici
      en: Search here
    text:
      ro: Scrieți ce căutați și apăsați Enter.
      en: Type what you look for and press Enter.
    target: "[data-placement=search]"
  - title:
      ro: Gata
      en: That's all
    text:
      ro: Puteți reporni ghidul oricând.
      en: You can start the guide again any time.
```

- `name`: the guide's name, in every language.
- `sites` and `pages`: where the guide applies. Leave either out and the guide applies on every site or every page. Each page you list must belong to one of the guide's sites.
- `start`: `manual` (the default) or `first-visit`. With `first-visit`, the guide starts on its own the first time someone opens one of its pages.
- `steps`: up to 30. Each has a `title` and a `text` in every language, as plain text.
- `target`: a CSS selector for the part of the page the step points at, such as `#main` or `[data-placement=intro]`. Everything placed on a page carries its id as `data-placement`, so you can target it that way. If a step's target matches nothing, the step shows on its own.

You can also write a guide in JSON. The portal reads it the same way. To bring in a guide made somewhere else, save its JSON as `guides/<id>.yaml`.

## Start a guide

Add `?guide=<id>` to the address of one of the guide's pages and the guide starts there. This works well in a link from a help page.

A form can start a guide with the `startGuide` action ([UI actions](/portal/sites/actions/#ui-actions)), passing the guide's id as `guide`. The form must be shown on a page, and the guide must apply to that page. A form opened at its own address doesn't start a guide.

A guide with `start: first-visit` starts by itself on someone's first visit.
