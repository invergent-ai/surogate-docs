---
title: Content
description: Write a site's news, announcements and other entries, save drafts, and publish them when they are ready.
---

**Content** is where you write a site's news, announcements and other entries. Each entry follows a content type, such as News or Announcement, and the content type decides which fields the entry has. Administrators build content types on [Content types](/portal/console/content-types/). Visitors only see an entry once you publish it.

**Content** appears in the menu for the people who edit a site: its administrators, plus the editors named for the site or given the site on [Access](/portal/console/access/). If you're an administrator viewing the portal as someone else, you won't see it.

People a site names as its [bloggers](/portal/sites/blogs/#name-the-bloggers) get **Content** too, with a narrower view. For them, **Content type** offers only the site's blog types, and the list shows only their own posts, under "Your own posts". They can write, publish and delete those posts, and nothing else.

Alongside your sites, **Site** also lists the [libraries](/portal/sites/content-types/#libraries) you edit, shown as **Library:** followed by the library's name. You write a library's entries once, and every site the library serves shows them.

## Overview

The Content page opens with a summary of where things stand, for each site and library you edit:
- for each content type, how many entries are **Drafts**, how many are **Published**, and how many are published **With changes** that aren't published yet;
- **Recently changed**: the ten most recently changed entries, each of which opens in the editor;
- **Tags in use**: the tags on published entries, with a count of entries for each.

## Find an entry

Choose the **Site** and the **Content type**. The list shows each entry's title, its address and when it last changed. Use **Search** to find entries by title, text or address.

Each entry also shows its state:
- **Draft**: visitors can't see it yet.
- **Published**: visitors see it exactly as it is.
- **Published, with changes**: visitors see the published entry, and the draft holds changes they can't see yet.

## Write an entry

Press **New entry** to start an empty one, or **Edit** to open one from the list.

- **Address**: lower-case letters, digits and hyphens, such as `program-de-iarna`. It must be unique among the site's entries of that type. Once an entry is published, its address is fixed.
- **The fields** come from the content type. A field written per language gets one box for each of the site's languages, such as **Headline (ro)** and **Headline (en)**. A field marked `*` must be filled in, in every language, before you can publish.
- **Rich text** has a toolbar, just like a page's [text](/portal/console/pages/#write-text): headings, lists, quotes and links. **Edit as HTML** shows you the HTML behind it.
- **A link** has an address and the text people see. **An image** has an address and a description of what it shows.

## Categories and tags

If the portal has [vocabularies](/portal/console/vocabularies/) that sort this content type, the editor lists their categories below the fields, each indented under its parent. Tick the ones the entry belongs to. For a vocabulary that allows only one category, pick it, or pick **None**.

**Tags** are your own words, separated by commas, such as `iarna, drumuri`. The portal keeps them in lower case, drops duplicates, and allows at most 20.

If the portal later removes a category that an entry has, the entry simply loses it the next time you save or publish it.

**Suggest tags** asks the portal's [tagger agent](/portal/sites/assistants/#suggest-tags-for-content) for ideas, if the portal has one. The agent reads the entry as it stands in the editor, saved or not, in the site's main language. Its tags are added to the ones you typed. Remove any you don't want, then save. Each person can ask for one suggestion at a time, up to 10 times a minute. Suggestions never push an entry past 20 tags, and when there's nothing new to add, the editor tells you.

**Save draft** keeps your changes without showing them to visitors. Save as often as you like.

## Publish

**Publish** saves your changes and shows the entry to visitors. If something is missing, nothing is published and the editor lists what to fix, such as **Headline (en): fill it in to publish**.

**Unpublish** takes the entry off the site. Its draft stays, so you can publish it again later.

**Delete** removes the entry, its draft and every published version. It asks you to confirm first.

The portal keeps the hundred newest publications of each entry.

## History

A published entry lists its publications under **History**: each version's number, when it was published and who published it. **Bring back version** turns that version into the current draft, and you publish it to show it to visitors. Save or undo your own changes before you do this.

## When someone else is editing

If someone else saved the same entry after you opened it, the portal refuses your save so it doesn't overwrite their work. Open the entry again to see their changes, then make yours.

## Show content on a page

In the [page editor](/portal/console/pages/), **Add content…** places a content type in a part of the page. It can show either:
- **The newest entries**: you choose how many and in what order (newest first, oldest first, or by title). **Category** and **Tag** narrow it to entries in that category (or one beneath it) and with that tag;
- **One entry**: picked by its address.

**From** sets where the entries come from: **This site**, or a library that serves the site.

**Add a collection…** places a [collection](/portal/sites/content-types/#collections), a set of entries chosen once and shown on several pages. **Collection** switches to a different one.

A page always shows the published entries. If a visitor reads in a language an entry doesn't have, they see it in the site's main language.
