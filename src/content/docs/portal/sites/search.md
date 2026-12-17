---
title: Search
description: How visitors and people signed in search a site, what they find, and how to put a search box on a page.
---

A site's search box finds the site's pages and published content in the visitor's language. Each person finds only what they're allowed to view.

## What people see

A search box sits on a page of its own or in the site's layout. People type what they're looking for, and the results appear below the box, with links to narrow them down. When search isn't available, the box says so, as in this example, and the rest of the page shows as usual:

![A search page: the text "Search pages, news and public documents", the box "Search the site" with its Search button, and under it "Search is not available right now."](../../../../assets/screenshots/portal-search-page.png)

## What search finds

- **Pages:** each page's title, its description for search engines, and the text of its text blocks. Text in a part of a page that only some people may see is left out. So are fragments, since they repeat on many pages. Display pages and personal dashboards don't show up as results themselves.
- **Content:** each published entry that has its own address through a [display page](/portal/sites/content-types/#display-pages), by its title and text. An entry from a library is found on every site whose display page shows it.
- **Files:** the files in the tenant's [folders](/portal/console/files/), by the words in their names and by their text. That covers PDF, Word, Excel and PowerPoint documents, OpenDocument files, text, CSV and JSON. Images and ZIP archives are found by their names only. A file is found only by people who may download it: anyone, for a public folder, or the people the folder names (and its editors), for a secure one. Clicking a result opens the file.

Search keeps up with the site. When you save a page, publish, unpublish or delete an entry, or upload or remove a file, the results reflect it within moments.

## How words match

- Words without diacritics find words with them: `sedinta` finds `Ședința`.
- Forms of a word find each other, in Romanian and in English: `ședințele` finds `ședința`.
- A small typo still finds the word.
- Every word must appear, in the title or the text. Quotes, stars and other symbols are read as plain words.

## Narrow the results

Under the box, rows of links narrow the results. Each link shows how many results it holds, such as **Pages (12)**:

- **Kind:** **Pages**, **Content** or **Files**. It shows when the results are of more than one kind.
- **Content type:** one of the site's [content types](/portal/sites/content-types/), such as news or notices. It shows when the results are of more than one type, for the 20 types with the most results.
- **Category:** one of the categories of a [vocabulary](/portal/console/vocabularies/), written as the vocabulary's name and the category's. It shows when some results have categories, for the 30 with the most results.
- **Tag:** one of the tags of the content. It shows when some results have tags, for the 30 with the most results.

Pick a link to keep only those results. **All** at the start of its row removes that choice. The numbers don't change when you pick a link, so people can still see what else they could pick. Picking one always goes back to the first page of results. The links are ordinary links, so they work without scripts, and a screen reader finds them as a navigation landmark named **Narrow down**.

Each result shows a short passage of its text around the words that matched, and those words are highlighted. A result that matched only by its title or its name has no passage. The passage is shown as plain text, so markup in a page never runs in it.

![A search for "online": the number of results, three rows of links to narrow them (the kinds with their counts, the news categories, the tags), and the results, each with a passage where the word is highlighted.](../../../../assets/screenshots/portal-search-results.png)

## Suggestions while typing

Once someone has typed two letters, the search box suggests up to five titles below it. They can pick one with the arrow keys and press Enter to open it, or press Enter straight away to search for what they typed. Escape closes the list. With scripts turned off, the box simply searches as usual.

## Who finds what

People find a page or an entry only if they may view it. Visitors find what visitors may view. Signed-in people also find what their groups and organizations may view, and what they edit. The counts next to the results include only what the person may see.

A site can also leave pages, content types and folders out of the results for some roles, even though people in those roles may view them: see [Search settings](/portal/console/search/#left-out-for-a-role).

## Put a search box on a page

In the [page editor](/portal/console/pages/#search), choose **Add a search box** in a part of the page. A page of its own, such as `/cautare`, works well, with a link to it in the site's layout.

The box shows its results below it, with links to [narrow them](#narrow-the-results) and to move to the next page of results. It works without scripts. A page of results shows 10 results by default. You can set anything from 1 to 50 with **Results on a page** in the box's block in the page editor. Developers: see [Developer: Search](/portal/developer/search/#a-search-box-on-a-page).

When search isn't available, the box says so, and the rest of the page shows as usual.

## Documents in the DMS

A search box can also show matching documents from the [DMS](/portal/sites/documents/), next to the site's own results. With a DMS connected, open the search box's block in the page editor, turn on **Also find the DMS's documents**, and choose how many to show: 1 to 10, or 5 if you leave it empty. Developers: see [Developer: Search](/portal/developer/search/#documents-of-the-dms-in-the-search-box).

- **What shows:** after the site's results, a section "In the DMS" lists up to five documents (a box can be set to show 1 to 10). Each comes with its folder, state, version and up to two passages where the words match. A link leads to all the results in the DMS.
- **Who sees what:** the DMS searches as the signed-in person, so they find only the documents they may read there. The DMS records each search and notes that it came from the portal. Visitors see no DMS section.
- **What the DMS gets:** only the words of the search. It never gets the site's results or anything else about the person's visit. A document's fields and values never show in the portal.
- **When the DMS doesn't answer**, the site's results show as usual, and the section says the documents can't be searched right now.
- The section shows on the first page of results, when no filter is chosen.

## Tune search

Each site can weigh titles against text, list words that mean the same thing, pin results to a search, leave pages and content types out, and turn matching of typos and word starts on or off. Administrators do this on the console's [Search](/portal/console/search/) page. Developers can set the same things in the site's configuration files: see [Developer: Search](/portal/developer/search/#tune-search-in-searchyaml).

## From an app

An app's backend can search a site through the SDK, and it finds what a visitor would find. Each result has a title, an address on the portal, its kind (and, for content, its type), and a snippet with the matching words marked. An app's searches aren't counted in [what people search for](/portal/console/search/#what-people-search-for). To see how an app makes the call, read [Developer: Search](/portal/developer/search/#from-an-app).
