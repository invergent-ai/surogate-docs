---
title: KPIs
description: A model's kpis, the kpis widget on a page, and the page of figures a model makes.
---

This is the configuration behind [KPIs](/portal/sites/kpis/). That page covers what the figures show and who sees which ones.

## KPIs in a model's file

KPIs live in the model's file, `models/<id>.yaml`, next to the model's fields. A KPI counts records or works out a sum, an average, a minimum or a maximum. It can also keep only some records, split them by a field, or follow them over time.

```yaml
kpis:
  - id: total
    label: { ro: Cereri, en: Requests }
    measure: count
  - id: fees
    label: { ro: Taxe încasate, en: Fees collected }
    measure: sum
    field: fee
    where: { status: approved }
  - id: byStatus
    label: { ro: Pe stări, en: By status }
    measure: count
    by: status
  - id: monthly
    label: { ro: Pe luni, en: By month }
    measure: count
    period: month
```

- **`measure`:** `count`, `sum`, `avg`, `min` or `max`. Every measure except `count` also names a `field`, which must be a number or an amount.
- **`where`:** keeps only the records whose filterable fields have these values. You can list up to 5 fields.
- **`by`:** draws one bar for each value of a filterable text or yes-or-no field. The 10 largest bars are shown. Records with no value get a bar of their own, labelled `—`.
- **`period`:** draws bars for the last 12 days, weeks, months or years, up to and including the current one. Weeks start on Monday, and periods follow UTC. `on` names the date to count by: a date field, a date and time field, or `created_at` (the default).
- A model can have up to 12 KPIs, each with its own `id`.

## The kpis widget on a page

The portal's `kpis` widget shows a model's KPIs, either all of them or the ones you name. Add it to a region of a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
- id: figures
  app: portal
  widget: kpis
  preferences: { model: requests, kpis: [total, monthly] }
```

- `model`: the model whose KPIs it shows.
- `kpis`: which ones to show, by `id`. Leave it out to show them all.

## A page of figures from the model

A model can also have its own page of KPIs on a site, the same way it has [its own pages](/portal/developer/listings/#a-models-own-page). In the model's file:

```yaml
dashboards:
  - site: main
    path: /requests/figures
    title: { ro: Indicatori, en: Figures }
```

- `site` and `path`: where the page lives.
- `title`: the page's title, in both languages.
