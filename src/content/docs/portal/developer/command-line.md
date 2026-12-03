---
title: The command line
description: The portal command, for the console's work from a terminal or a script.
---

The `portal` command lets you do the console's work from a terminal, and move a site's files in and out. It acts with a [token](/portal/console/tokens/), so it can do only what the token's scopes allow.

Give it the portal's address with `--url`. Run `portal --help` to list every command and see which variable it reads the token from. Every command takes `--json`, which is handy in scripts.

## The site's files

```
portal config pull <dir>
portal config push <dir> -m "<message>" [--onto-latest]
portal config sync <tenant>
```

- `pull` and `push` move the site's files between a folder and the portal. See [Pull and push](/portal/developer/#pull-and-push).
- `sync` rereads a tenant's kept files and makes the newest version live, just like **Make the newest version live** on [Tenants](/portal/console/tenants/#kept-by-the-portal). Only install administrators use it.

`portal check`, `portal dev` and `portal preview` work on a folder of your own. See [Check a site](/portal/developer/check-a-site/), [Develop locally](/portal/developer/develop-locally/) and [Preview a change](/portal/developer/previews/).

## Tokens

```
portal tokens create <name> --scope tenant:read
```

Without `--scope`, the token gets only **Your own account**. [My tokens](/portal/console/tokens/#scopes) lists the scopes you can give it.

## Tenants

You need an install administrator's token:

```
portal tenants add-admin <tenant> <email> --name "<name>"
```

See [Give a tenant an administrator](/portal/console/tenants/#give-a-tenant-an-administrator).

## Service accounts

You need an administrator's token:

```
portal service-accounts create <slug> --name "<name>" [--role administrator]
portal service-accounts token <slug> <token name> --scope <scope>
portal service-accounts client <slug> --scope <scope> [--audience <app>]
```

See [Service accounts](/portal/console/service-accounts/).
