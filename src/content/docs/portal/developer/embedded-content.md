---
title: "Developer: Embedded content"
description: The site's list of embeddable addresses and the embed block in the site's files.
---

This page shows how embedded content is written in the site's files. For what people do in the console, see [Embedded content](/portal/sites/embedded-content/).

## The site's list

In `sites/<site>/site.yaml`:

```yaml
embeds:
  - name: Reporting dashboards
    prefix: https://answers.example.ro/dashboard/
  - name: Public reports
    prefix: https://answers.example.ro/public/
    public: true
```

- `name`: what the console calls the entry, 1 to 100 characters.
- `prefix`: an https address with no login, query or fragment, whose path is `/` or ends with `/`. You can list up to 50 entries, with no duplicates.
- `public`: set it to true to let pages that anyone can see use this prefix. The default is false.

## The block

In a page's file:

```yaml
regions:
  main:
    - id: report
      app: portal
      widget: embed
      permissions:
        view: ["group:Case workers"]
      preferences:
        url: https://answers.example.ro/dashboard/12
        title: { ro: Tablou de bord, en: Dashboard }
        height: 900
        newWindow: true
```

- `url`: required. An https address under one of the listed prefixes. It can carry your own query and fragment, and the portal adds nothing to it. An address with a login, a backslash or an encoded slash (`%2f`, `%5c`) is refused.
- `title`: required. `{ ro, en }` with at least one language, each at most 200 characters.
- `height`: 200 to 4,000. The default is 800.
- `newWindow`: whether to show the link that opens the address in its own window. The default is true.

A page is public when its site, the page and the block all let everyone view. On a public page, the address must fall under a prefix with `public: true`. Otherwise the file check refuses the block with the problem `embed_preference` (reason `public`). An address that falls under no prefix gives the reason `not_allowed`.

## Taking an address away

If you save a site's settings without a prefix that a page's block still uses, the save is refused and the pages are named. To clean up in the same version, send the settings request with `removeEmbeds: true`. It removes every `embed` block on the site's pages that no longer falls under a listed prefix, wherever it sits in the page's regions, and changes nothing else on those pages. The console offers this as "Also take the Embedded content blocks off those pages when I save".

## The portal's own hosts

The frame runs scripts with its own origin (`allow-scripts allow-same-origin`). That is no sandbox at all for one of the portal's own pages, which would share the portal's cookies and scripts. So the portal never frames an address on one of its own hosts: a host a site is served on, or the host the page was requested on. Saving a site's settings with such a prefix is refused (`400`, `embedOwnHost`). A block that points at such an address isn't rendered for visitors, and editors see "The address is no longer allowed on this site."

## What the page sends

The frame is `<iframe loading="lazy" referrerpolicy="strict-origin-when-cross-origin" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads" allow="fullscreen">`, and its `src` is the address as the browser reads it.

The response's content security policy carries `frame-src 'self' <origin> …`. It lists one origin for each frame the page shows to that person, then the origin of each module of the approved apps the page loads, so a frame that an app opens on its own origin keeps working. The page allows no other `frame-src`. A page with no embedded content sends no `frame-src` at all.
