---
title: Who sees a page
description: "The permissions of a site, a page and a placement in their files: view, edit and blog."
---

This is the configuration behind [Who sees a page](/portal/sites/permissions/). That page covers what visitors and signed-in people see, and how administrators check who may see what.

## A page for a group

To keep a page for one group, add `permissions` to the page's file. In this example, only members of the group **Funcționari** see the page. Everyone else:

- if they haven't signed in, goes to the sign-in page, then back to the page afterwards;
- if they have signed in, sees **You do not have access to this page.**

In the page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
path: /intranet
title: { ro: Intranet, en: Intranet }
layout: one-column
permissions:
  view: [group:Funcționari]
regions:
  main:
    - { id: news, app: content }
```

- `permissions.view`: who may see the page. See [Who you can name](#who-you-can-name).

## Who you can name

| Write | Means |
|---|---|
| `everyone` | anyone, signed in or not |
| `signed-in` | anyone who has signed in to this portal |
| `user:ana@example.ro` | one person, by email |
| `group:Funcționari` | the members of a [group](/portal/console/groups/) |
| `organization:Primăria/Direcția IT` | the members of an [organization](/portal/console/organizations/) and of every organization below it, named from the top, joined by `/` |
| `role:administrator` | the portal's administrators |
| `role:user_furnizor` | everyone who holds the [role](/portal/console/roles/) with this code, such as one you made in the console |

List several to let in anyone who matches one of them: `view: [group:Funcționari, organization:Primăria/Direcția IT]`.

Name a group or organization exactly as the console does. If you rename it there, update the files too, because a name that matches nothing lets nobody in.

## Sites, pages and parts of a page

- A **site**'s `permissions` apply to all its pages. Write them in `site.yaml`.
- A **page** can only narrow what its site allows. On a site for signed-in people, a page with `view: [everyone]` is still only for signed-in people.
- A **placement** can only narrow what its page allows. People who may not see it get the page without it (see [A part of a page](#a-part-of-a-page)).

Without `permissions`, everyone may see the site, page or placement. `view: []` lets in only editors and administrators.

## A part of a page

To hide one part of a page, add `permissions` to that placement in the same file:

```yaml
regions:
  main:
    - { id: list, app: content }
    - id: internal-notes
      app: content
      permissions:
        view: [group:Funcționari]
```

- The placement `internal-notes` shows only to members of the group. Everyone else gets the page without it.

## Editors and bloggers

`edit` names who may edit a site or a page. Editors and administrators can always see what they edit. `everyone` and `signed-in` can't be editors. Administrators can also add editors on the console's [Access](/portal/console/access/) page, which also shows who may see what, and why.

`blog` names who may write their own [blog posts](/portal/sites/blogs/) on a site or a library. Bloggers can only write posts of the blog types, and never change anyone else's posts or any other content. Editors and administrators may blog too. `everyone` and `signed-in` can't be bloggers. You name bloggers only in the files: the Access page adds editors, not bloggers.

In `site.yaml`, in a page's file, or in a library's file:

```yaml
permissions:
  view: [signed-in]
  edit: [group:Redactori]
  blog: [group:Angajati]
```

- `view`: who may see it.
- `edit`: who may edit it.
- `blog`: who may write their own blog posts on a site or a library.

## Who may add, move and remove pages

Three more lists decide who may change the structure of the pages. They name people, never `everyone` or `signed-in`, and administrators are always allowed. In a page's file:

```yaml
permissions:
  edit: [group:DSP]
  add: [group:DSP]
  move: [group:DSP]
  delete: [group:DSP]
```

- `add`: who may add pages under this page, meaning pages whose address starts with this page's address and a `/`.
- `move`: who may change this page's address.
- `delete`: who may remove it.

In `site.yaml` the same three are called `addPages`, `movePages` and `deletePages`. They set the defaults for all the site's pages, and `addPages` also covers the top level. For any place in the tree, the nearest page above it that names a list decides; if none does, the site's list applies. An empty list, `[]`, means administrators only. Moving a page needs `move` on the page and `add` where it's going. Only administrators can move or remove the home page. In the console, you'll find these in the page's and the site's settings: see [Pages](/portal/console/pages/#who-may-add-move-and-remove-pages).

Page rights are checked when someone saves a page from the console. Files pushed with the command line belong to the administrators, and aren't checked this way.
