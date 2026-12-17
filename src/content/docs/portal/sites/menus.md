---
title: Menus
description: Build a site's menus in the console, with submenus ordered by dragging, show them on the pages, and choose who sees each item.
---

Menus are the lists of links people use to find their way around your site. You build them in the console by dragging, and they appear on the site's pages straight away.

A menu can hold the site's pages, groups that open into submenus, and links to other websites. Each person sees only the items meant for them.

## What people see

The portal's own layouts show the site's **main menu** above the page. If your site has its own layout, it can place the main menu and other menus wherever it likes.

![A site's page with its main menu above it: Reports, with its submenu open and holding "Form 1: waste" and "Reporting history", then Report validation, Completion guide, DSP dashboard and National portal.](../../../../assets/screenshots/portal-menus-site.png)

- Each menu is a navigation landmark labelled with the menu's name. A submenu is a list inside a list. See [Accessibility](/portal/sites/accessibility/) for what else every page gives screen reader users.
- The page you're on is marked as the current page, and so are the items that hold it.
- A submenu opens with the mouse, a tap or the keyboard: press **Enter** or **Space** on its name to open it, and **Escape** to close it.
- On a narrow screen the whole menu sits under one **Menu** button.
- If a menu has nothing left in it for a person, it isn't shown at all, so nobody sees an empty navigation bar.

The server trims the menu for each person. Items they may not see are left out of the page entirely; they aren't just hidden with styles. Two people with different rights get different menus from the same address.

![The same site opened by a visitor who has not signed in: only Completion guide and National portal, the items for public pages.](../../../../assets/screenshots/portal-menus-site-visitor.png)

## Make a menu

You'll find menus on **Pages**, under the **Menus** tab. Every site starts with a **main** menu, which can't be removed. A site can have up to 10 menus. Create the others with **New menu**; they're used by layouts that place them.

![The Menus tab of Pages: the site's Main menu with 9 items.](../../../../assets/screenshots/portal-menus-list.png)

A menu has:

- an **id**, made of lower-case letters, digits and hyphens, which can't change once saved. Layouts use it to place the menu;
- a **name** in each language of the site. Screen readers announce the navigation by this name;
- its **items**, up to 200, nested three levels deep.

## The items

![The menu editor: the main menu's name in two languages, and its items as a tree: the group Reports holding two pages, then pages and a link, each with its text, who sees it, and buttons to move it.](../../../../assets/screenshots/portal-menus-editor.png)

Each item is one of three kinds:

- **Page**: a page of the site. It shows the page's title in each language. To show different text, type **Own text** in each language; leave both empty to keep the title. A data model's [pages](/portal/sites/data-models/) are in the list too.
- **Group**: text in each language, with no link. It holds other items, which is how you make a submenu. A page item can hold items too: the page stays a link, and its items open under it.
- **Link**: text in each language and an `https:` address, with **Open in a new tab** if you want it.

Each text can be up to 60 characters, in every language of the site. The same page can appear in a menu more than once, and in several menus.

**Add pages** lists the site's pages. Tick several and they're added together, at the end of the level you chose, in list order. **Add a group** and **Add a link** add those kinds. Each item has the same buttons for adding items inside it.

### Order by dragging

Drag an item by its handle onto another item to put it before that one. Drop it on **Drop here to put it under …** to put it inside a group, or on **Drop here to put it last**. An item brings the items under it along.

The buttons do the same if you're not using a mouse:

- **Up** and **Down** move an item among its neighbours.
- **Under the one above** puts it inside the item above it, last.
- **Out one level** moves it out of the item that holds it, to just after that item.

A menu goes at most three levels deep: items, the items in a group, and the items in a group within a group. If a move would go deeper, the editor refuses it and tells you why.

## Who sees an item

Each item has **Who sees**, with the same choice of people as everywhere else in the portal (see [Choose who](/portal/sites/permissions/#choose-who)). It can only narrow who sees an item. An item that points to a page is shown to a person only when both of these are true:

1. the person may see the page, which depends on the page's rights, the site's rights and, for a page published on a schedule, whether it's published yet;
2. the person is among those the item names.

When nothing is chosen:

- a page item is for **anyone who sees the page**;
- a group is for **anyone who sees at least one item under it**;
- a link is for **anyone who sees the site**.

A few more rules keep it predictable:

- If a person may not see an item, they don't see the items under it either, even ones they could otherwise see.
- A group is hidden from a person who may not see any of its items.
- Someone who isn't signed in sees only the items for public pages.
- A person with two roles sees what each of them allows.
- A page a person may not see never appears in their menu. If they're allowed to see a page, it opens at its address whether or not it's in the menu.
- An administrator viewing the portal as someone else sees that person's menus.

**Back to the default** resets the choice to the default for the item's kind.

## Changes are live

Saving a menu creates a [version](/portal/console/versions/), like any other change on **Pages**, and it goes live at once on every server, with no restart. People see the new menu the next time they load a page, without signing in again. **Undo** on **Versions** brings the old menu back, also live at once.

**Preview** shows the site's home page with the menu as it is in the editor, saved or not. If the portal refuses a save, for example because a text is missing in one language, nothing live changes and you get a list of what to fix.

## Show a page in the menu

You can put a page in the main menu from its own settings, without opening the menu editor. In the page editor, **Settings** has a **Menu** section:

![A page's Settings: Who sees, Who edits, who adds, moves and removes pages, Publication, and Menu with "Show in the main menu" ticked and "It is in the main menu once."](../../../../assets/screenshots/portal-menus-page-settings.png)

- **Show in the main menu**: tick it and the page is added at the end of the level you chose. Untick it and every item for the page leaves the main menu.
- **Under**: **First level**, or one of the main menu's groups or pages.
- **Text in the menu**: the page's title, unless you write your own in each language.

The box always reflects the real menu: it's ticked when the page is in the main menu at least once. You still arrange the menu in the menu editor. The box never touches other menus.

- A **new page** has the box ticked, on the first level. Untick it for a page people should reach only from a form, for example. Its address still works; it just isn't in the menu.
- If the page is in the menu several times, unticking asks you first and says how many items it will remove.
- A ticked page that a person may not see, or that isn't published yet, stays out of that person's menu. The box never overrides anyone's rights.

### A data model's pages

A data model makes its own pages: a list of its records and dashboards of its figures. On the model's **Pages** tab, each page has the same **Show in the main menu** box (ticked for a new page) and **Under**. When you save the model, its pages are added to or removed from the main menu, in a version of their own.

![The Pages tab of a data model with one page: its site, its path /registry, its titles, "Show in the main menu" ticked, and Under: First level.](../../../../assets/screenshots/portal-menus-model-pages.png)

If the model stops making a page, the page leaves the menu too. If you change a page's path, it keeps its item: the item follows the page in the same version as the model, with its place, its text and who sees it.

## When a page moves or goes

Menu items point at the page itself, so they keep up when its address changes.

- When you give a page a new address in the page editor, the items pointing at it follow in the same save. The page editor tells you which menus are updated.
- When you remove a page, the confirmation names the menus it's in. Its items leave those menus in the same version, and the items under them move up a level. They're shown to no more people than before: if only some people could see the removed item, the same limit carries over to the items that move up. **Undo** on **Versions** brings back the page and its items together.

## In a layout the site wrote itself

A site's own layout places a menu with a `<portal-menu name="...">` element, once for each menu. If the site has no menu by that name, the layout is refused, and the error names the element. The main menu always exists, so `<portal-menu name="principal">` always works. See [Give a site its own layout](/portal/sites/layouts/#the-marked-places) and [Developer: Give a site its own layout](/portal/developer/layouts/#the-marked-places).
