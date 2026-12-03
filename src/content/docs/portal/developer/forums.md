---
title: Forums and Q&A
description: The forum widget on a page, with its kind, moderation and list length.
---

This is the configuration behind [Forums and Q&A](/portal/sites/forums/). That page covers what people see, topics and answers, questions and answers, moderation and limits.

## A forum on a page

You add a forum in a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: forum
      app: portal
      widget: forum
      preferences: { kind: questions, moderation: after, limit: 20 }
```

- `kind`: `discussion` (the default) for topics people talk about, or `questions` for questions and their answers. If you change it later, only topics started afterwards use the new kind. Each topic keeps the kind it started with.
- `moderation`: `after` (the default) publishes a topic or answer as soon as it's written. `before` holds it until a moderator approves it.
- `limit`: how many topics each page of the list shows, from 1 to 50. The default is 20.

Topics belong to the widget they were started in. If you move the widget to another page or give it a different `id`, its topics stay behind. They come back if the widget returns.
