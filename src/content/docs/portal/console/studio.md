---
title: Design studio
description: Each portal can have a design studio of its own, where its administrators design the portal's sites with the portal's own AI.
---

The design studio is an AI design tool for the portal's sites. Describe a page, a layout or a whole brand, and it designs it with the portal's own AI model, showing you the result as it works. Each portal has its own studio with its own projects, and no other portal can see them. **Design studio** is for administrators.

The studio only appears on installs where your implementation team has turned design studios on. Otherwise the page says **This portal has no design studio**.

## Turn it on

1. Open **Design studio**.
2. Press **Turn on**. The studio shows **Starting** while it gets ready. The first time, that takes a minute or two, and the page updates on its own.
3. When it shows **Ready**, press **Open studio**.

If it shows **Not running**, the reason appears underneath, and **Start again** gives it another try. If it stays stuck, tell your implementation team.

![The Design studio page: the studio is Ready, with Open studio, New tokens, Turn off and Erase.](../../../../assets/screenshots/portal-studio.png)

The studio opens at its own address, already signed in as you. Only the portal's administrators can open it. Anyone else who finds its address is sent to sign in to the console.

## Design in the studio

The studio is the place to explore designs: describe what you want, look at what it makes, and ask for changes. It uses the portal's own model, so you don't need an account or key of your own, and it can't be switched to a different model.

Nothing you make in the studio reaches visitors on its own. A page you like only becomes part of a site when you [use it in a site](#use-a-design-in-a-site). The site's colours and fonts still come from its [design package](/portal/developer/design/).

If you want a page to go into a site whole, ask for a **Portal page**. The studio then marks where the page's content goes and leaves out anything a site can't hold.

## Use a design in a site

When the studio is **Ready** and the portal keeps your sites' files, the page lists the studio's pages under **Use a design in a site**, newest first.

1. Press **Use in a site** beside a page.
2. Choose the **Site**, then fill in the **Layout name** and the **Page address**. Both start out based on the page's names. Add a **Page title** if you want something other than the design's own heading.
3. Press **Preview**. It shows:
   - **New files**: the site's layout, its stylesheet and the page;
   - **Replaced** and **Removed**: site files the change overwrites or takes out, such as an earlier version of the same layout;
   - **Left out**: things in the design that a site can't hold, such as scripts, forms, buttons or styles set on single elements, and how many of each;
   - **Problems**, if the result can't be used as it is.
4. Press **Save as a version**. The change becomes a new [version](/portal/console/versions/) named "From the design studio: …" and goes live like any other. To take it back, undo that version.

The design's frame (its header, navigation and footer) becomes the site's [layout](/portal/sites/layouts/). Its content becomes the page's text, identical in each of the site's languages until you translate it. **Back** returns you to the form. Nothing is saved until you press **Save as a version**.

## Turn it off

**Turn off** stops the studio. Its projects and files are kept, and **Turn on** brings it back exactly as it was.

## New tokens

The studio talks to the portal with its own tokens, which nobody needs to see. **New tokens** replaces them, for example after a security review. The studio restarts with the new ones, so anyone working in it is interrupted for a moment.

## Erase

**Erase** deletes the studio along with every project, design and file in it, whether it's on or off. Type `erase` to confirm. You can't undo this. While it's being deleted, the studio shows **Being erased**; if that drags on, press **Erase** again. Afterwards you can turn on a new, empty studio.

The [audit log](/portal/console/audit/) records each time the studio is turned on or off, opened, given new tokens or erased, and each version saved from it.
