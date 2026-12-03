---
title: Activity
description: Show what happens on a site, with posts people write and answer, comments written on its pages and entries published.
---

The activity widget shows what's happening on a site, newest first. Signed-in people write short posts there and reply to each other.

Between the posts, the widget lists the [comments](/portal/sites/comments/) written on the site's pages and entries, and the entries published on it. Each person sees only what they're allowed to see.

## What people see

At the top is a form for writing a post. Below it is the site's activity, newest first:

![The activity widget on a page: a form to write a post, two posts with Delete and Reply, a line for a comment on "Repair works on Libertății Street", and lines for the news entries published.](../../../../assets/screenshots/portal-activity-widget.png)

- **Posts** are what people wrote here. Authors can **Delete** their own, and anyone signed in can **Reply**.
- **A comment line** shows who commented, on which page or entry, and how the comment starts.
- **An entry line** names a published entry and links to it.
- Under the form, the widget shows the writer's handle, such as `@ana.pop`. That's how other people mention them.

A page with the widget is built separately for each person and never cached.

To put the widget on a page, go to [Pages](/portal/console/pages/#the-portals-widgets), add **Activity** with **Add a widget…**, then adjust its settings in its row:

- **Items shown**: the newest 20 items by default, or any number from 1 to 50. Older items aren't shown.
- **What it shows**: **Posts written here**, **Comments on the site** and **Entries published on the site**. Untick the ones you don't want. If you tick none, the widget shows all three.
- **New posts**: see [Posts](#posts).

Developers: see [Developer: Activity](/portal/developer/activity/#the-widget-on-a-page).

## Posts

Visitors can read the posts and are asked to sign in to join in. Signed-in people who may see the widget can write posts of up to 1,000 characters, shown as plain text with their line breaks kept. They can answer a post with **Reply**, delete their own posts, and flag other people's, just as with [comments](/portal/sites/comments/#delete-and-flag). Mention someone with `@` and they're told, as [comments do](/portal/sites/comments/#name-someone).

Posts belong to the widget, so two activity widgets each have their own. Whoever may [see the widget](/portal/sites/permissions/) may read and write its posts. If the widget sits on a page that shows an entry, its posts still belong to the widget rather than the entry. A widget set not to show posts doesn't accept any.

By default a post appears as soon as it's written, and moderators can hide or delete it afterwards. The widget's **New posts** setting lets you choose between **Shown at once, moderated after** and **Wait for a moderator**. With the second, each post waits until a moderator approves it.

Posts waiting for a moderator and flagged posts are handled in the [moderation queue](/portal/console/moderation/), where they show as **Activity on** followed by the page's path. Posts have the same limits as comments: each person can write 10 a minute and 20 a day on one widget. There's no cap on how many posts a widget holds; it shows the newest.

## Comments and entries

A comment line shows who wrote the comment and on which page or entry, links to it and shows how it starts. You see a comment line only if you may see the page and a comments widget on it. Comments waiting for a moderator, or hidden by one, aren't listed, and neither are the replies to them.

An entry line names the published entry and links to it on the site page that [shows its type](/portal/sites/content-types/). The widget leaves out entries of a type that no page on the site shows, and entries on a page the viewer may not see. An entry appears again each time it's published, and the line doesn't say who published it.

## Who is told what

Posts and comments that mention someone follow the rules in [Name someone](/portal/sites/comments/#name-someone). When a person is erased from the portal, their posts are removed the same way their comments are.
