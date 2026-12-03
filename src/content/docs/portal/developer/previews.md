---
title: Preview a change
description: Show a change to a portal before it is saved, on a preview of its own, with fake people for each role and no real personal data.
---

A preview is a copy of the portal built from a version of its site files, or from a folder you haven't pushed yet. It has its own address and only fake people in it, so you, a reviewer or a coding agent can see a change the way an employee, a manager or a partner would. When its time is up, it expires on its own.

## What people see

A preview looks just like the portal, with the same sites, pages and console, at an address of its own. Because the people in it are fake, you can sign in as an employee, a manager or a partner and see exactly what each of them sees. To make a preview you need a token with the **Make preview environments** scope. An administrator picks that scope by name when making the token:

![The New token dialog: a Name, and the scopes to pick from, among them "Make preview environments, with fake people only".](../../../../assets/screenshots/portal-token-new.png)

The sections below walk you through making a preview from the command line, giving it people and signing in to it. A coding agent can do all of this through the portal's [MCP server](/portal/developer/agents/#connect-the-mcp-server).

## Make a preview

From a config folder on your machine:

```sh
portal preview create --dir ./portal-config --ttl 120
```

Or make one from a version of the site's files. Use `main` for the newest, or a version's id from the [Versions](/portal/console/versions/) page:

```sh
portal preview create main
```

The command tells you:
- where the preview is: its own address, such as `https://p-7kc12n68t8.preview.example.ro`, and each site's address;
- how long it lives: a day, unless you pass `--ttl` with a number of minutes, from 5 up to a week;
- who is in it;
- how its sync went.

If the files have problems, you still get the preview, problems and all. The command lists them and exits 1. Fix them, then [sync it](#sync-it-again).

The preview's first site, by name, lives at the preview's address, and every other site sits under its own name, such as `/docs`. A portal can have at most 10 live previews.

## Its people

Out of the box, a preview has three people:

| Person | Email | In |
| --- | --- | --- |
| Employee | `employee@preview.example` | |
| Manager | `manager@preview.example` | the group **Managers** |
| Partner | `partner@preview.example` | the organization **Partners** |

To use different people, add `previews.yaml` at the top of the config folder (see the [config example](#the-previews-people)):

- The preview makes every group and organization you name, including an organization's parents: `Acme/HR` makes `Acme` with `HR` inside it.
- `fields` are the portal's user fields.
- Every address must be on a domain reserved for examples: `example`, `example.com`, `example.net`, `example.org`, `test`, `invalid`, `localhost`, or a domain under one of them. Any other address could belong to a real person, so the preview makes nobody at all. [`portal check`](/portal/developer/check-a-site/) warns you before you try.
- Make up the names and other details too.

The people are made once, along with the preview. A later sync keeps them, and tells you if `previews.yaml` has changed. To use the new people, make a new preview.

## See it as one of its people

People in a preview have no password. To sign in as one, use the command line:

```sh
portal preview sign-in <id> manager@preview.example
```

This prints a session cookie for the preview's address, which you can use in a browser or a script. A coding agent takes screenshots instead, through the portal's [MCP server](/portal/developer/agents/#connect-the-mcp-server):

| Tool | What it does |
| --- | --- |
| `create_preview` | makes a preview from a version or from a folder inside the agent's project |
| `list_previews` | the live previews |
| `sync_preview` | syncs one again, from its version, another version or a folder |
| `delete_preview` | deletes one now |
| `screenshot` | with `preview` and `as`, a picture of a preview's page as one of its people, such as `manager@preview.example` |
| `read_logs` | with `preview`, the preview's own sync history and audit log |

## Sync it again

```sh
portal preview sync <id>                     # its version again
portal preview sync <id> main                # the newest version, from now on
portal preview sync <id> --dir ./portal-config
```

A sync updates the preview's pages and apps. Its people and its expiry stay as they are. For a preview made from a folder, give a version or a folder every time you sync.

## Its apps

A preview runs the apps its files name, with the approvals the real portal gave them. An app the portal never approved waits, just as it would in the portal. The preview can only reach apps at public addresses, or at the addresses of apps the portal has already approved.

A preview has its own issuer, and `create` gives you the address of its keys. Apps check the issuer of everything the portal sends them, so an app answers a preview only when it is set up with that preview's issuer, as an app under development would be. An app set up for the real portal refuses a preview's requests.

## When it ends

```sh
portal preview list
portal preview delete <id>
```

As soon as a preview expires, its address stops answering. Within ten minutes the preview is removed with everything in it: its people, sessions and logs.

## Who may make previews

Making previews needs a token with the **Make preview environments** [scope](/portal/console/tokens/#scopes). **Full access** doesn't include it, so an administrator has to give it by name. A typical case is a coding agent's [service account](/portal/console/service-accounts/), which gets it alongside **Read how the portal is built**.

A token with only this scope can't read anything about the portal's people and can't change anything in the portal. The portal's audit log records every preview made, synced, signed in to and deleted.

Previews are served at an address that your install's administrator sets. Until they set one, making a preview fails with `previews_off`.

## Config example

### The preview's people

In `previews.yaml`, at the top of the config folder:

```yaml
people:
  - { email: maria@example.com, name: Maria Ionescu, groups: [Managers], organizations: [Acme/HR], fields: { department: HR } }
  - { email: ion@example.com, name: Ion Popa }
groups: [Auditors]
```

- `people`: each person needs an `email` and a `name`, and can have `groups`, `organizations` and `fields`.
- `groups`: extra groups to make, besides the ones the people name.

