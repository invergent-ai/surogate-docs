---
title: Search engines and link previews
description: How a site's pages are described to search engines and when they are shared, and what crawlers are told.
---

Every page tells search engines and link previews what it is about. The portal writes this for you, so a page with just a title can already be found. You can add more when you want to.

## What people see

None of this shows on the page itself. It is written for search engines and link previews. The one part anyone can open is the list of what crawlers are told, at `/robots.txt` on the site's address:

![The robots.txt of a site in a browser: crawlers may read the portal's assets and images, are kept out of the portal's other paths, and are told where the sitemap is.](../../../../assets/screenshots/portal-seo-robots.png)

## What each page says

- **Its description**: the page's own, or the site's if the page has none.
- **Its address**: one address per language. The home page's address is the site's root, such as `https://example.ro/` and `https://example.ro/en`.
- **The same page in the site's other languages**, so search engines can show each visitor the version in their language.
- **How it looks when shared**: its title, the site's name, its description and its image.
- **Structured data** about the site and the page, plus the organization behind the site when the site names one.

## Describe a page

As an administrator, you set how a page appears to search engines and link previews in the [page editor](/portal/console/pages/), under **Search and sharing**:

- **Description**: up to 300 characters, in each of the site's languages. Once you write it in one language, write it in all of them.
- **Keywords**: words added as tags, per language. You can add up to 20 per language, each 1 to 50 characters long. Once one language has keywords, every language needs some. Search engines get the keywords in the visitor's language. See [Keywords](/portal/console/pages/#keywords).
- **Share image**: an `https:` address. This image shows when someone shares the page.
- **Hide from search engines**: asks search engines not to list the page.

Developers can set the same things in the site's configuration files: see [Developer: Search engines and link previews](/portal/developer/seo/#a-pages-seo).

## Describe a site

You can describe the whole site once, for all its pages, and say who is behind it: the organization, with its name, address and logo. When a page has its own description, image or keywords, those win over the site's. You can also ask search engines to leave the whole site out.

Set all of this in the site's settings, on [Sites](/portal/console/sites/#change-a-sites-settings), under **Search engines**. Developers: see [Developer: Search engines and link previews](/portal/developer/seo/#a-sites-seo).

## What crawlers are told

Every address the portal serves has two files for crawlers:

- **`/robots.txt`** keeps crawlers out of the portal's own paths, while still letting them read what pages need to display. It also names the sitemap.
- **`/sitemap.xml`** lists every page anyone may see, in each language, with the addresses of its other languages. It leaves out:
  - pages only signed-in people may see;
  - pages hidden from search engines;
  - the pages of a site that asks search engines to leave it out.

Previews never show up in search: their robots.txt keeps every crawler out.
