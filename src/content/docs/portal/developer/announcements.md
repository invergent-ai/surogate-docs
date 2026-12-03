---
title: Announcements
description: The announcements widget on a page, with how many it shows and the time zone of its days and times.
---

This page is the configuration behind [Announcements](/portal/sites/announcements/). That page covers what people see, how they read and dismiss announcements, and how editors write them and tell people with a notification.

## The widget on a page

Add the widget to a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: notices
      app: portal
      widget: announcements
      preferences: { limit: 3, zone: Europe/Bucharest }
```

- `limit`: how many announcements the widget shows at once, from 1 to 10. The default is 3.
- `zone`: the time zone for the days and times editors enter, such as `Europe/Bucharest`. If you leave it out, the widget uses `Europe/Bucharest`.

Announcements belong to the site. Every `announcements` widget on the site shows the same ones, so you can place the widget on the home page and on as many other pages as you like.
