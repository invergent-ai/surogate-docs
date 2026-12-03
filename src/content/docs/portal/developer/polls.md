---
title: Polls
description: The poll widget in a page's file, and its time zone.
---

This page is the configuration behind [Polls](/portal/sites/polls/). For what people see, and how you open, vote on and close a poll, read that page.

## A poll on a page

Add the widget to a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  aside:
    - id: question
      app: portal
      widget: poll
      preferences: { zone: Europe/Bucharest }
```

- `zone`: the time zone for reading a poll's closing time, such as `Europe/Bucharest`. If you leave it out, the widget uses `Europe/Bucharest`.
