---
title: Newsletters with Mailchimp and Constant Contact
description: The mailchimp and constantcontact connectors and the mailchimpMember and constantContactContact actions, as the site's configuration writes them.
---

This page shows how the site's configuration writes these connectors and actions. For what they do and their limits, see [Newsletters with Mailchimp and Constant Contact](/portal/sites/marketing/).

## A Mailchimp connector

In `connectors/news.yaml`:

```yaml
name: { ro: Știri, en: News }
kind: mailchimp
```

Its credential is `apiKey`, which you set in the console.

## A Constant Contact connector

```yaml
name: { ro: Știri, en: News }
kind: constantcontact
clientId: 0f3c2a1b-5d6e-4f70-8a9b-0c1d2e3f4a5b
```

- `clientId`: the app's API key. You connect the account from the console, through `/_portal/connect/<connector>`, so nobody ever types its credentials, `clientSecret` and `refreshToken`. If you change `clientId`, the account is disconnected.

## A Mailchimp member

```yaml
- type: mailchimpMember
  connector: news
  op: save
  list: '"a1b2c3d4e5"'
  email: form.email
  status: pending
  fields:
    FNAME: form.firstName
  tags: '["site"]'
  permissions:
    Email: form.agreeEmail
  into: member
```

- `op`: `save`, `get`, `archive` or `erase`. `list` and `email` are expressions.
- `save` takes `status`, `fields`, `tags`, `removeTags`, `permissions` and `language`. `status` is `subscribed`, `pending`, `unsubscribed` or `transactional`. If you leave it out, someone new is added as `pending` and an existing member keeps their status. `permissions` maps each permission's words or id to a true or false expression.
- `into` keeps `{id, email, status, fields, tags, permissions}` for `save` and `get` (`null` when there's no member), and `{done}` for the others. When a visitor runs `save`, it keeps only `{done: true}`.

## A Constant Contact contact

```yaml
- type: constantContactContact
  connector: news
  op: save
  email: form.email
  lists: '["3f1b2c4d-0000-4000-8000-000000000001"]'
  firstName: form.firstName
  into: contact
```

- `op`: `save`, `get`, `unsubscribe` or `delete`. `save` takes `lists` (1 to 50 list ids), `firstName`, `lastName`, and `resubscribe: true` to sign someone up again after they unsubscribed. `unsubscribe` takes `by: contact` when the person asked to leave; the default is `account`.
- `into` keeps `{id, email, lists, created}` for `save` (with `skipped: true` if the contact stayed unsubscribed), `{id, email, permission, firstName, lastName, lists}` or `null` for `get`, and `{done}` for the others.

A form with `public: true` can only use `op: save`, with Mailchimp's `status` set to `pending` or left out, and no `resubscribe`. Anything else is refused with `marketing_public`.
