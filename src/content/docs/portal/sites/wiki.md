---
title: Wikis and knowledge bases
description: Give a site a wiki its people write together, or a knowledge base its editors keep, with each article's history and a search.
---

A wiki gives your site articles that link to one another by name, each with its own history. Set it up as a knowledge base instead, and the site's editors keep the articles in a tree while readers say whether each one helped.

## What people see

The wiki opens on its first article. Above every article you'll find the ways around the wiki: **Front page**, **All articles**, **Recent changes**, **New article** and a search box. Below the text you see who changed it last, its **History** and, if you can write, **Edit**:

![A wiki's front page: Front page, All articles, Recent changes, New article and Search the wiki above the article "Welcome to the town wiki", with links to two articles, the articles below it, and who last changed it, with History and Edit.](../../../../assets/screenshots/portal-wiki-front.png)

An article that sits under another links to its parent article. Its text is written in the wiki's small markup:

![The article "Rubbish collection": two headings, a numbered list, a link to another article, who changed it last, and the buttons Protect and Delete the article for the site's editors.](../../../../assets/screenshots/portal-wiki-article.png)

**All articles** shows the articles as a tree:

![All articles: "Welcome to the town wiki" with the articles "Parking permits" and "Rubbish collection" under it.](../../../../assets/screenshots/portal-wiki-index.png)

Writers edit an article in a form, with a guide to the markup under the text:

![The form Edit: Rubbish collection: its Title, the article it sits under, the Text in the markup, a note for what changed, and the Save button.](../../../../assets/screenshots/portal-wiki-edit.png)

## Place a wiki

A wiki is a widget you place on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Wiki** with **Add a widget…**, then adjust its settings in its row:

- **Kind**: **Wiki** (the default) or **Knowledge base**.
- **Who writes**: **Everyone who sees it**, meaning everyone signed in who may [see the widget](/portal/sites/permissions/), or **The site's editors**. A knowledge base is always written by the site's editors, so this setting doesn't appear for one.
- **Home article**: the address of the article the wiki opens on. It's `home` unless you name another.

Developers: see [Developer: Wikis and knowledge bases](/portal/developer/wiki/#a-wiki-on-a-page).

Each wiki widget is a separate wiki, and its articles belong to the widget. If you move it to another page or rename it in the site's configuration, its articles stay behind. They come back if the widget returns. A page with a wiki is built separately for each person and never cached.

## Read and find

The wiki opens on its first article. Above every article are **Front page**, **All articles** (the articles as a tree, each under the one it belongs to), **Recent changes** (the latest 50 saves) and **Search the wiki**. Search finds articles by the words in their titles and texts, with or without accents.

An article shows its text, the articles below it, who changed it last and when, and its **History**, where you can read every version kept.

## Write

Writers see **Edit** on an article and **New article** above the wiki. If you follow a link to an article that doesn't exist yet, you're offered **Write this article**.

An article has a title of up to 200 characters and a text of up to 50,000. It can sit under another article, up to ten levels deep. Its address is the name it was linked by, in lower case, with hyphens for spaces and no accents: `[[Întrebări frecvente]]` becomes the article `intrebari-frecvente`. An article started from **New article** takes the address you type, or one made from its title. You can't change an article's address later.

The text is written in a small markup:

| Write | To get |
| --- | --- |
| `# Heading`, `## Smaller`, `### Smallest` | headings, under the article's title |
| a blank line | a new paragraph |
| `- item` | a list |
| `1. item` | a numbered list |
| `**bold**`, `*italic*`, `` `code` `` | bold, italic and code |
| `[text](https://example.ro)` | a link to a web page, an e-mail (`mailto:`) or a page of the site (`/…`) |
| `[[Another article]]`, `[[another-article\|text]]` | a link to another article; one that does not exist yet is marked |

Nothing else counts as markup, so HTML shows as plain text.

If two people edit the same article, the second save is refused. Their text is kept as a draft, and the form reopens with both their draft and the text now saved, so they can bring the two together. Any refused save keeps your text the same way, for a week.

Your draft opens whenever you edit the article again, marked as your unsaved draft. Saving it over a version newer than the one you started from is refused again. **Discard the draft** throws it away.

You can bring back a version from the history, and it's saved as a new version. If the article it sat under is gone, it comes back where the article is now.

Each person can save up to 30 times an hour. A wiki holds at most 2,000 articles, and each article keeps its newest 50 versions.

## Look after a wiki

On a wiki its members write, saved changes go live at once, with no review first. The site's editors keep an eye on **Recent changes** and can:

- **Protect** an article, so only the site's editors can change it;
- bring back an earlier version, or **Remove this version's text** from the history (its title goes too) when a version must not stay readable;
- **Delete the article** with its history, after ticking a box to confirm. The articles under it move up a level.

## Knowledge bases

A knowledge base is a wiki written by the site's editors, with its articles arranged in a tree. Under each article, signed-in readers can answer **Did this article help you?** with yes or no. Only each reader's latest answer counts, and editors see the totals.

## What happens to them later

When a person is erased from the portal, the articles and versions they saved stay as part of the wiki's shared text, without their name or the notes they wrote. Their answers to "Did this article help you?" are removed. If they ask for their data, they get the versions they saved.
