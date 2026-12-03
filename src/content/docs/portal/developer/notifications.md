---
title: Notifications
description: The sendNotification action of a form or a job, and the notifications widget on a page, key by key.
---

This is the configuration behind [Notifications](/portal/sites/notifications/). That page covers where people find their notifications, who receives them and the limits.

## The action

The `sendNotification` action sends a notification from a [form](/portal/sites/forms/)'s actions or from a [job](/portal/sites/jobs/). You give it the recipients, a title, a message and a page to open: see [A form's message, to the clerks](/portal/developer/notifications/#a-forms-message-to-the-clerks). Like `email`, it's only sent once the run finishes successfully. If the run fails, nobody is notified, and that includes the run's `onError` list.

## A form's message, to the clerks

In a form's actions (`forms/<id>.yaml`, under `actions`), or in a job's:

```yaml
- type: sendNotification
  to: "['group:7c1e9a52-3b4d-4e5f-8a6b-1c2d3e4f5a6b', 'clerk@primaria.ro']"
  title: "'New request from ' + form.name"
  body: "'Request ' + form.subject + ' waits for a review.'"
  link: "'/cereri'"
```

Each value is an [expression](/portal/sites/actions/). The outer quotes belong to the file, the inner `'…'` are text, and `form.name` is whatever the person typed in the form's `name` field.

- `to`: who receives it, as a single recipient or a list. Each one is a person's id, their email, or `group:` followed by a group's id.
- `title`: the title, up to 200 characters.
- `body`: the message, up to 2,000 characters. Optional.
- `link`: a page of the portal, as a path such as `/cereri/42` or `/_portal/admin/proposals`. Optional. A link to another site is refused when the portal checks the files; if the link is only worked out during the run, it's left out instead.

## An agent's answer, as a notification

In a job (`jobs/<id>.yaml`):

```yaml
actions:
  - type: askAgent
    agent: helper
    task: summary
    prompt: '"Request: " + string(trigger.after.description)'
    into: summary
  - type: sendNotification
    to: "trigger.after.owner"
    title: "'Summary of your request'"
    body: "vars.summary.text"
    link: "'/cereri/' + string(trigger.id)"
```

## The widget on a page

Add it to a page's file (`sites/<site>/pages/<page>.yaml`), or to a layout region that every page has:

```yaml
regions:
  aside:
    - id: notifications
      app: portal
      widget: notifications
      preferences: { limit: 5 }
```

- `limit`: how many of the newest notifications it shows, from 1 to 20. Defaults to 5.

A page with this widget is built for each person and is never cached.
