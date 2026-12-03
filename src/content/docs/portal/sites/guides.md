---
title: User guides
description: In-app walkthroughs that show people around a page, step by step.
---

A user guide walks people through a page, one step at a time. It's a friendly way to show newcomers where things are.

Each step has a title and a text, and can point at a part of the page, which gets outlined and scrolled into view. People move through it with **Next** and **Previous**, and end with **Finish** or **Close**.

## What people see

In this example, a guide starts on someone's first visit to the home page. Its first step points at the main menu:

![The home page of a site with a guide's first step open under the main menu, which is outlined: "Main menu", its text, "1 / 5", and the Next and Close buttons.](../../../../assets/screenshots/portal-guide-step.png)

- Each step's box sits next to the part of the page it describes. A step that points at nothing shows on its own.
- **Escape** closes the guide when it has the focus.
- A guide's text is part of its pages, so anyone who may see a page can read the guides on it.

## Write a guide

On [Guides](/portal/console/guides/), press **New guide** to make a guide, or **Edit** to change one. A portal can have up to 50 guides.

![The guide editor: the guide bun-venit, its name in each language, Only these sites with Demo City Hall ticked, and Only these pages with the home page ticked among the site's pages.](../../../../assets/screenshots/portal-guide-edit.png)

- **Id:** lower-case letters, digits and `-`. It becomes part of the guide's address, so you can't change it once the guide is saved.
- **Name**, in every language.
- **Sites** and **Pages:** choose **Every site** or **Only these sites**, and **Every page** or **Only these pages**. The "only these" options give you a box to tick for each site or page, and you're offered only the pages of the sites you ticked. If you pick **Only these** and tick nothing, the guide shows nowhere, and the editor tells you so. A site or page that no longer exists still appears in the list, ticked and marked as gone: untick it before saving.
- **Starts:** either when asked for, or by itself the first time someone opens one of its pages. For a guide that starts when asked for, the editor shows what to add to a page's address: `?guide=<id>`.
- **Steps:** up to 30. Each has a title (up to 120 characters) and a text (up to 1,000) in every language, as plain text without `<`. Use **Move up**, **Move down** and **Remove step** to arrange them. A guide always keeps at least one step.

**Points at** chooses what a step highlights:

- **Nothing:** the step shows on its own, without a highlight.
- **A block** on the guide's pages, picked by its id, its widget and its pages. Blocks inside a group work too.
- **A part of the page**, such as its main region.
- **Something else, by a CSS selector:** for parts of the site's layout, such as its menu, for example `.site-menu` or `nav`. The editor checks the selector the same way the browser reads it. The characters `< > { } ; ' \` are not allowed.

![A guide's second step in the editor: its title and text in each language, and Points at set to the search block of the home page.](../../../../assets/screenshots/portal-guide-edit-steps.png)

If a step points at something that isn't on the page, or that this visitor can't see (such as a block only editors see), the step shows on its own.

Developers can also write a guide as a file: see [Developer: User guides](/portal/developer/guides/#a-guides-file).

## Start a guide

A guide can start in three ways:

- from its page's address with `?guide=<id>` added, for example in a link from a help page;
- from a form, with the action that starts a guide ([UI actions](/portal/sites/actions/#ui-actions)). This works on a page that shows the form and that the guide applies to. A form opened at its own address starts no guide;
- by itself on a first visit, if the guide is set to.

Each browser remembers which guides started there by themselves and which ones were finished. A first-visit guide won't start again in that browser, even if the person left the page without closing it. When a page has several first-visit guides, the first one by id starts. A browser that keeps nothing never starts a guide by itself.

To start a guide from a form, add **Start a guide** on the form's **Steps** tab and pick the guide: see [Forms](/portal/sites/forms/). You can't remove a guide while a form or a flow still starts it. The console lists which ones do.

## In the console

As an administrator, you'll find all of the portal's guides on [Guides](/portal/console/guides/). For each guide you see its name and id, how it starts, how many steps it has, and the sites and pages it applies to, with **Edit** next to it.

![The console's Guides page, with New guide: the guide "Welcome to the site", marked "On the first visit", with 5 steps, on the site primaria at /, and Edit.](../../../../assets/screenshots/portal-guides-console.png)
