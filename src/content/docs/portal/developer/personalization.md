---
title: Personalization
description: Segments in segments/<id>.yaml, sites that remember pages, and a placement's audience, as the site's configuration writes them.
---

This page shows how the site's configuration writes segments, page history and audiences. For what each one does, read [Personalization](/portal/sites/personalization/).

## A segment's file

```yaml
# segments/residents.yaml
name: { ro: Rezidenți, en: Residents }
match: any
rules:
  - group: Cetățeni
  - field: { key: city, is: equals, value: Cluj }
```

- `match` is `all` (the default) or `any`. `rules` holds 1 to 20 rules, each with one key:
  - `signedIn: true | false`
  - `group: <name>`, `role: administrator`, `organization: <A/B>` (members of A/B and of every unit under it)
  - `field: { key, is, value }`: `is` is `equals`, `not`, `contains` (for text, email and phone), `above`, `below` (for number and date), `set` or `unset` (these take no `value`). `value` has the field's type, with `YYYY-MM-DD` for dates.
  - `visited: { site, path, views, days }`: the person visited the page `path` of `site`, or any page under it, at least `views` times (1 to 1000, default 1) in the last `days` days (1 to 395, default 30).
  - `language: ro | en`
  - `device: mobile | tablet | desktop`
- You can have at most 100 segments. A field rule names a field from `users/fields.yaml`.

## A site that remembers pages

```yaml
# sites/main/site.yaml
personalization: { history: true }
```

A `visited` rule must name a site with `history: true`, and the path of one of that site's pages.

## Recommended pages

```yaml
- id: next
  app: portal
  widget: recommendations
  preferences:
    limit: 5                                   # 1 to 10, 5 when left out
    title: { ro: Pentru tine, en: For you }    # Recommended for you when left out
```

The widget works only on a site with `personalization: { history: true }`. Anywhere else, loading fails with `recommendations_preference` and the reason `history_off`. The other reasons are `unknown_key`, `limit` and `title`.

## A placement's audience

```yaml
regions:
  main:
    - id: taxes
      app: portal
      widget: group
      audience: { segments: [residents] }
      blocks: [...]
    - id: welcome
      app: portal
      widget: group
      audience: { segments: [residents], except: true }
      blocks: [...]
```

- `segments`: 1 to 10 segment ids. With `except: true`, the placement shows only to viewers who are in none of them.
- Audiences work on pages and page templates only. When a group has an audience and its blocks have their own, both apply.

## Load checks

- A problem in a segment is reported as `segment` with a reason: `name`, `match`, `rules`, `rule`, `unknown_field`, `visited_site` (no such site), `visited_history_off` (the site doesn't remember pages) or `visited_page` (no such page on that site).
- A placement that names a segment that doesn't exist gives `unknown_segment`. More than 100 segments gives `too_many_segments`.
