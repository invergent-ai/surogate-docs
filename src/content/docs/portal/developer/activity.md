---
title: Activity
description: The activity widget on a page, with its moderation, limit and what it shows.
---

This page is the configuration behind [Activity](/portal/sites/activity/). Go there for what people see, how posts work, which comments and entries the widget lists, and who gets told what.

## The widget on a page

Add the widget to a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: activity
      app: portal
      widget: activity
      preferences: { moderation: after, limit: 20, show: [posts, comments, entries] }
```

- `moderation`: with `after`, the default, the portal publishes a post as soon as someone writes it, and moderators can hide or delete it later. With `before`, a post waits until a moderator approves it.
- `limit`: how many items the widget shows, newest first. Use 1 to 50; the default is 20. Anything older drops off.
- `show`: which kinds of item to show. Name each kind once; leave it out to show all three:
  - `posts`: what people write on this widget, along with a form for writing one;
  - `comments`: comments written on the site;
  - `entries`: entries published on the site.

If `show` leaves out `posts`, the widget has no form and nobody can post on it.
