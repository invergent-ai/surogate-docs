---
title: Calendars
description: The calendar widget on a page, with who adds events, its time zone and what it opens on.
---

This is the configuration behind [Calendars](/portal/sites/calendar/). That page covers what people see, how they read and add events, and the calendar feed.

## A calendar on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: events
      app: portal
      widget: calendar
      preferences: { edit: editors, zone: Europe/Bucharest, view: month }
```

- `edit` says who can add events. With `editors` (the default), that's the site's editors and the people who [edit the page](/portal/sites/permissions/). With `members`, it's everyone signed in who can see the widget.
- `zone` is the time zone the calendar shows its times in, such as `Europe/Bucharest` (the default) or `UTC`.
- `view` is what the calendar opens on: `month` (the default), or `agenda`, a list of what's coming up.

The events belong to the widget itself. If you move it to another page or give it another `id`, its events stay behind. Put it back and they return.
