---
title: Give a site its own layout
description: A site's own frame for its pages, and text a page holds itself as HTML blocks.
---

A layout is the frame around a page's content. Give your site its own, and every page gets your header, navigation and footer.

The portal comes with two layouts, `one-column` and `two-column`. A site can add its own, with marked places for what each page holds. A page can also hold its own text, written in HTML, without an app: that's an HTML block.

Administrators choose a page's layout and arrange its blocks in the console, under [Pages](/portal/console/pages/).

## What people see

Everyone who opens a page sees the layout around its content. In this example, the site's own layout gives every page the same top bar, menu, language links and footer, and puts the page's title in a band above the content. The page's own regions, `main` and `aside`, fill the places the layout marks:

![The home page of a site in full: a top bar with the opening hours, the menu and the language links, a title band, the page's main content with an aside of opening hours and contact, and a footer with three columns.](../../../../assets/screenshots/portal-layout-home.png)

A page's text, written as HTML blocks and fragments, shows as part of the page:

![An About page: two HTML blocks, "Who we are" and "How we work", in the main region, and the opening hours and contact fragments in the aside.](../../../../assets/screenshots/portal-layout-blocks.png)

## A layout of the site's own

A layout has one frame for all the site's languages, plus a separate frame for any language that needs its own words, and a stylesheet if you want one. Its name uses lower-case letters, digits and hyphens, and starts with a letter. `one-column` and `two-column` are taken.

A page picks its layout by name: in the console's [page editor](/portal/console/pages/#edit-a-page), **Layout** lists the site's own layouts alongside the portal's. A site can have up to 32 layouts.

The console's [design studio](/portal/console/studio/#use-a-design-in-a-site) can turn a design's frame into a layout for the site. Otherwise, the console doesn't write layouts yet, so you set them in the site's configuration: see [Developer: Give a site its own layout](/portal/developer/layouts/#a-layout-of-the-sites-own).

## The marked places

A layout marks the places where a page's content goes:

- **Regions:** the page's main content goes in a region called `main`, which every layout needs. A layout can add others, such as `aside`, each name used once. The page's content goes into them by name.
- **The title:** the page's title, as its heading, at most once. If the layout doesn't mark a place for it, the title opens the main region.
- **The languages:** links to the same page in each of the site's languages, at most once.
- **A menu:** one of the site's [menus](/portal/sites/menus/), by its id, such as the main menu (`principal`), each menu at most once. If a layout places a menu the site doesn't have, it's refused, and the error names the menu. The portal's own layouts show the main menu above the page.

A frame for one language has the same regions as the layout's frame for all languages. You set these in the site's configuration: see [Developer: Give a site its own layout](/portal/developer/layouts/#the-marked-places).

## What a frame may hold

The portal checks a layout's markup and refuses anything it doesn't accept, naming the element or attribute. Nothing is quietly dropped.

- A frame holds text and structure: headings, lists, links, images, figures, tables and sections. It has no main section and no top heading, because the page supplies both.
- Scripts, styles, frames, forms, buttons and drawings made in markup are refused. So are comments, styles written on single elements, and event handlers.
- Images need a description for people who can't see them. Leave it empty for decorative images. See [Accessibility](/portal/sites/accessibility/#what-you-do).
- Links can go to the site's pages (but not the portal's own addresses), other websites, email addresses and phone numbers. Images must come from secure addresses or be embedded in the frame.
- An address relative to the page, such as `logo.png`, is refused, because it would point somewhere different on each page.

A frame can be up to 256 KB. See [Developer: Give a site its own layout](/portal/developer/layouts/#what-a-frame-may-hold) for how to set it in the site's configuration.

### Images in each screen's size

If you give an image a width, the portal serves it at that width, and at twice that for sharp screens, in a lighter format, so phones download less. An image without a width, or with its own sizes, is shown as it is. If the portal can't resize an image, visitors get the original. See [Developer: Give a site its own layout](/portal/developer/layouts/#images-in-each-screens-size) for the configuration.

## Its stylesheet

A layout can have a stylesheet that styles its frame using the site's [design tokens](/portal/developer/design/), by their own names.

- It can't fetch anything from elsewhere. It accepts only addresses on the site, and images and fonts embedded in it.
- It styles only the frame's own elements and classes. It can't style the page as a whole or its content, because there the token names belong to the apps' widgets.
- It leaves the portal's own controls alone: the placement menus and the skip link.
- It can be up to 256 KB.

You set the stylesheet in the site's configuration: see [Developer: Give a site its own layout](/portal/developer/layouts/#its-stylesheet).

## An HTML block

An HTML block is text that a page holds itself, in each of the site's languages. It needs no app and no approval. To add one, use **Add text** in the console's [page editor](/portal/console/pages/#edit-a-page).

An HTML block holds text for each of the site's languages and no others. The text is checked like a frame (without the portal's marked places) and can be up to 64 KB per language. An HTML block can go in any layout's regions.

For the same settings as files in the site's configuration, see [Developer: Give a site its own layout](/portal/developer/layouts/#an-html-block-on-a-page).

## Fragments and page templates

A fragment is text you keep in one place and put on many pages. Change it once, and every page that holds it changes too. A fragment can hold anything an HTML block can, and a site can have up to 200. Administrators make fragments in the console, under [Pages](/portal/console/pages/#fragments). For the same settings as files, see [Developer: Give a site its own layout](/portal/developer/layouts/#a-fragment).

A page template is a starting point for new pages. Like a page, it holds a name in each language, a layout and the contents of its regions. Visitors never see it. Administrators start new pages from it in the console, under [Pages](/portal/console/pages/#page-templates). A site can have up to 50. For the same settings as files, see [Developer: Give a site its own layout](/portal/developer/layouts/#a-page-template).

## Check it

The portal reads the layouts and blocks along with the rest of the site, and names each problem it finds:
- a page that names a layout the site doesn't have, or a region its layout doesn't have;
- markup or a stylesheet the portal doesn't accept, with the reason;
- a frame without a main region, or with a region named twice;
- a frame for a language the site doesn't have.

Any problem stops the whole change from going live. In the console, the page editor lists the problems when [a save is refused](/portal/console/pages/#when-a-save-is-refused). If you write the site's files, you can check them before they go live and render the pages to see the layout: see [Developer: Check a site](/portal/developer/check-a-site/) and [Developer: Give a site its own layout](/portal/developer/layouts/#check-it).
