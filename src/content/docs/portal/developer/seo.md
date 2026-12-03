---
title: Search engines and link previews
description: A page's and a site's seo in their files, which search engines and link previews read.
---

This page is the configuration behind [Search engines and link previews](/portal/sites/seo/). Go there for what each page tells search engines and link previews, and what crawlers are told.

## A page's `seo`

A page's `seo` lives in the page's file (`sites/<site>/pages/<page>.yaml`). Administrators can set the same values in the console, under **Search and sharing** in the [page editor](/portal/console/pages/).

```yaml
seo:
  description: { ro: Programul și serviciile primăriei., en: The city hall's hours and services. }
  keywords: { ro: [program, servicii], en: [hours, services] }
  image: https://img.example.ro/share.png
  noindex: false
```

- `description`: up to 300 characters. If you give it in one language, give it in all of the site's languages.
- `keywords`: up to 20 words per language, each 1 to 50 characters long, with no `<`, `>` or `"`. If you give them in one language, give them in all of the site's languages, or the load fails with `seo_keywords`. The page's head carries them as `<meta name="keywords">`, trimmed, with duplicates removed. A site's `seo.keywords` are the default for pages that have none of their own in that language.
- `image`: an `https:` address, shown when the page is shared.
- `noindex: true` asks search engines not to list the page.

## A site's `seo`

A site's `site.yaml` can set the same values for all its pages, and say who is behind the site. A page's own description and image take priority over the site's. In `site.yaml`:

```yaml
seo:
  description: { ro: Site-ul Primăriei Exemplu., en: Example City Hall's site. }
  image: https://img.example.ro/share.png
  organization:
    name: Primăria Exemplu
    url: https://example.ro
    logo: https://img.example.ro/logo.png
  index: true
```

- `description`, `keywords` and `image`: the defaults for all the site's pages. A page's own values win.
- `organization`: who is behind the site, with its `name`, `url` and `logo`.
- `index: false` asks search engines to leave the whole site out.

## A site's `analytics`

This decides whether the install's analytics service counts the site's page views. In `site.yaml`:

```yaml
analytics:
  on: true
  consent: true
  userId: true
```

- `on`: count the site's page views. The site's place in the analytics service is created from the console, never here: either by saving the site's settings or with **Start counting this site's page views** on its report.
- `consent: true` asks visitors' consent before recognising them on later visits.
- `userId: true` recognises signed-in people who consented, by a code of their account. It needs `consent: true`; without it, the load fails with `analytics_user_id`.

See [Analytics](/portal/sites/analytics/).

