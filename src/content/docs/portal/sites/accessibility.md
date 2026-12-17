---
title: Accessibility
description: What the portal's pages give people who use a screen reader or the keyboard, and what you still do yourself.
---

The portal builds every page of a site with the structure that screen readers and the keyboard rely on. You don't turn any of it on. This page lists what people get, and what is left to you as the person who writes the pages.

## What people get

- **A link to skip to the content.** The first thing the Tab key reaches on a page is **Skip to content** (**Salt la conținut** on a Romanian page). It stays out of sight until it has the focus, and then it jumps past the menus to the page's content.

  ![The top of a site's page right after the first press of Tab: the Skip to content link at the top left, with a ring around it, above the site's top bar and menu.](../../../../assets/screenshots/portal-skip-link-focus.png)
- **The page's language.** Each page says which language it is in, so a screen reader speaks it in the right voice. In a site's own layout, each link in the list of languages also says which language it leads to. Nothing in the page stops a person from zooming in.
- **Landmarks to move between.** Every page has one main part and one top heading, which is the page's title. In a two-column [layout](/portal/sites/layouts/), the second column is its own region, named **More information** (**Informații suplimentare**). Every [menu](/portal/sites/menus/) is a navigation landmark named after the menu, so a screen reader can list them and tell them apart.
- **A focus mark that can be seen.** Whatever has the keyboard focus gets a ring around it. The ring is the site's `--focus-ring` [design token](/portal/developer/design/#the-tokens). Links are underlined, so they don't depend on their colour.
- **The page you are on, marked.** In a menu, the current page is announced as the current page, and it is also bold with a line under it. It doesn't rely on a colour alone.
- **Tables that read well.** In a [listing](/portal/sites/listings/), each column heading is marked as a column heading, and a sorted column says whether it is sorted up or down. The month grid of a [calendar](/portal/sites/calendar/) has the month's name as its caption, and the days of the week are headings that a screen reader reads out in full.
- **Results that are announced.** When someone searches, the number of results is read out as a status message. The links that [narrow the results](/portal/sites/search/#narrow-the-results) are a navigation landmark named **Narrow down** (**Restrângeți**).
- **Notices that are announced.** The band that says a page isn't published yet, and the note that a part of a page is waiting for approval or isn't available, are read out as status messages.

## Figures read as text

A [KPI](/portal/sites/kpis/) is never only a picture. Each figure is a part of the page named after the figure. A single number is text. A figure shown as bars is a list, with one item for each bar. Each item holds the name of the bar and its number as text, and the coloured bar between them is only decoration, so a screen reader skips it.

![A page titled Request figures: two tiles with a number each, then lists of bars for the requests by status and by month, each with its name on the left and its number on the right.](../../../../assets/screenshots/portal-kpis-dashboard.png)

## What you do

The portal can't know what your images show or what your headings say, so some of it is yours:

- **Describe every image.** An image in an HTML block, a fragment or a layout needs a description, and the portal refuses to save it without one. Leave the description empty for an image that is only decoration. See [What a frame may hold](/portal/sites/layouts/#what-a-frame-may-hold).
- **Use headings in order.** The page's title is its top heading, so the portal refuses a top heading or a main part in your own markup, and a role that would make one. Start a block's headings at the second level and go down in order.
- **Keep a main part in your own layout.** A layout has to place the `main` region, because that is where the skip link goes and where the page's content sits.
- **Name things for people who can't see them.** A menu has a name in each language. A pop-up window has a title, and [embedded content](/portal/sites/embedded-content/) has one too. A screen reader reads them out. A field in a form can have [instructions](/portal/sites/form-field-types/#label-position-and-instructions) that are read out when the person reaches it.
- **Choose colours that contrast.** The portal can't make a low-contrast design readable. [Check a design](/portal/developer/design/#check-it) before you publish it, and keep the focus ring clear against the background.
- **Write links that make sense alone.** A screen reader can list a page's links. "Read the notice about the new fees" says more than "Read more".

Developers can [check a site](/portal/developer/check-a-site/#render-every-page) before it goes live. The check opens every page and tests it against WCAG 2.1 AA, and a serious problem fails the check.

## Other parts that work from the keyboard

Tabs, menus, maps, pop-up windows and form fields such as the slider and the list with choices can all be used without a mouse. Each page that describes one says which keys it takes: see [Menus](/portal/sites/menus/#what-people-see), [Maps](/portal/sites/maps/), [Pop-up windows](/portal/console/pages/#pop-up-windows) and [Form field types](/portal/sites/form-field-types/).
