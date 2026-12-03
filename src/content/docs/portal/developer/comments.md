---
title: Comments and ratings
description: The comments and rating widgets on a page, and their moderation and limit.
---

This page is the configuration behind [Comments and ratings](/portal/sites/comments/). Go there for what people see, how to write and answer, naming someone, flags, limits and what happens to comments later.

## Comments and a rating on a page

Add the widgets to a page's file (`sites/<site>/pages/<page>.yaml`). A content type's display page is a common place for them:

```yaml
regions:
  main:
    - id: rating
      app: portal
      widget: rating
    - id: comments
      app: portal
      widget: comments
      preferences: { moderation: before, limit: 20 }
```

- `moderation`: with `after`, the default, the portal publishes a comment as soon as someone writes it, and moderators can hide or delete it later. With `before`, a comment waits until a moderator approves it.
- `limit`: how many comments the widget shows, newest first, each with its answers. Use 1 to 100; the default is 50. Older comments drop off.
- The `rating` widget has no preferences.
