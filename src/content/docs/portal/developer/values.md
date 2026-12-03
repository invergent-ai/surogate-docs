---
title: Named values
description: The file of a named value, its kinds, and the settings that say for whom it is kept and for how long.
---

This is the configuration behind [Named values](/portal/sites/values/). That page explains what a named value is, how long it's kept and what happens when it fails.

## A value

Each value lives in its own file, `values/<name>.yaml`, and the file name is the value's name. Use letters, digits and `_`, and start with a lower-case letter. See [A value's file](#a-values-file).

A value is one of these kinds:
- `value`: an expression;
- `flow`: a flow's outputs, with `flow: { id, inputs }`. You read one output as `values.<name>.<output>`.
- `http`: a service's answer, with `http: { connector, path, query }`.
  - The portal sends a GET through a web [connector](/portal/sites/connectors/).
  - The value is the body of the answer.
  - Any answer other than 2xx makes the value fail.
  - A value kept for the whole portal or for a site can't use a connector that each person connects with their own account.
- `collection`: the published entries of a content collection, with `collection: <id>`.
  - Each entry has `id`, `slug` and `values`.
  - It's read before the action list runs, and is only as fresh as the value's `ttl`.
  - Only a public collection that visitors may read can be a value, because a value may reach anyone. Each entry's values come in the run's language.

A value never reaches the portal's files. A value kept for other people must not hold anything that only some people may read.

## A value's file

In `values/<name>.yaml`, here `values/vatRate.yaml`:

```yaml
name:
  ro: Cota TVA
  en: VAT rate
cache: install
ttl: 3600
value: "1.19"
```

- `name`: what the console calls the value, in both languages.
- `cache`: who the value is kept for: `install`, `site`, `user` or `none`. See [How long it is kept](#how-long-it-is-kept).
- `ttl`: how many seconds it's kept, from 1 to 86,400. Defaults to 300.
- `value`: an expression. Use `flow`, `http` or `collection` instead for the other kinds listed under [A value](#a-value).

## How long it is kept

`cache` sets who a value is kept for, and `ttl` sets for how many seconds (1 to 86,400, with 300 as the default):

| `cache` | Kept for | Its expression may read |
|---|---|---|
| `install` | The whole portal | `locale`, `now`, other `install` values |
| `site` | Each site | as above, and `site` and `site` values |
| `user` | Each signed-in person | as above, and `user` and `user` values |
| `none` | Nobody: worked out every time | everything above |

Values are also kept separately for each language. A value kept for a site or the whole portal never sees who's asking, even inside a flow it calls, because what it keeps is the same for everyone. A value can't read another value that is kept for fewer people than itself, and values can't read each other in a loop. The portal refuses either one when you save the file. A `user` value is never kept for visitors.

All kept values start fresh whenever the portal's files change.

## When a value fails

Before an action list runs, the portal works out every value the list can reach, each one after the values it reads. A value that fails is left out, and the run's log says why. Any action that then reads it gets an error, which the action's `onError` can catch.

Read values as `values.<name>`. Any other form, such as `values["name"]`, is refused when you save the file.
