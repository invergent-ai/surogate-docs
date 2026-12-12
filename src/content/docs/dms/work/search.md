---
title: Search
sidebar:
  label: Search
---

For staff looking for documents: the search box and what you can type in it, the filters, the advanced builder, and saved searches in the sidebar. Search looks inside the files as well as in titles and metadata.

## Search

Choose **Search**, type in the box and press Enter. As you type, a list of [suggestions](#suggestions-as-you-type) opens under the box. You only see documents you are allowed to read. Open **How to search** under the box for a reminder of what you can type.

![Search results for a phrase, with the filters on the left](../../../../assets/screenshots/dms-search-results.png)

### Suggestions as you type

When you stop typing in the box, a list opens under it with up to 8 documents whose title has words that begin with what you typed, and up to 5 labels that begin with it. Type `contr` and you see "Contract de închiriere"; type `sedinta` and you see "Ședința consiliului local" (capitals and accents do not matter). Each line says whether it is a **Document** or a **Label**. The list opens only after 2 characters, only while the cursor is in the box, and not for text that is already the search you ran. A search in the query language (a field name such as `titlu:`, a phrase in quotes, `OR`, `NOT`, a word that ends in `*`) shows no list: press Enter as before.

- Choose a document, with the mouse or with the arrow keys and Enter, and it opens. Nothing is searched, so no search is recorded in the audit log; the opening is recorded as any opening of a document is.
- Choose a label and the search runs for it.
- Press Enter with no line chosen and the text in the box is searched, as it always was. Escape closes the list.

The list shows only documents you may read, and the title is the one the document has now. A document someone moved out of your reach a moment ago is not offered, and a label is offered only if a document you may read has it.

**Did you mean:** after you search for one to ten plain words, a line can appear under the box with the text you may have meant, the corrected words marked. For example `contarct de închiriere` gives "contract de închiriere". Press it to search that text. It is shown only for words that are not in any document you may read, only on the first page of the results, and never for a query in the query language or in a virtual folder. The correction always finds a document you may read, and the words you typed correctly keep your spelling.

Under the box, **Allow typos in suggestions** is a switch that belongs to you. It lets the list offer a document title even when you mistype it, such as `cpntract` for "Contract de închiriere". It is off until you turn it on, stays on your account whichever browser you use, and never changes the results of a search you run. Labels are always offered from their first letters, without typos.

### What to type

The **Search tips** card on the page lists what the box understands. Use the field names exactly as the card prints them.

| Type | To find |
|---|---|
| `a b` | both words |
| `a OR b` | either word |
| `-plata` | without the word |
| `"plata se face"` | the exact phrase |
| `"contract plata"~5` | the two words at most 5 words apart, in either order |
| `cyb*` | every word that starts with `cyb`; it works with a field too (`titlu:rap*`) |
| `(a OR b) c` | parentheses group |
| `titlu:raport` | the word in the title |
| `tip=Contract` | documents of a type |
| `creat>=01.10.2026` | documents by date |
| `semnat:da` | signed versions |
| `respins:da` | documents marked as rejected at approval (`respins:nu` for the ones that are not) |
| `semnatar:"Ana Pop"` | what a person signed |
| `pastrare=permanent` | documents kept permanently |
| `pastrare_pana<=2030` | documents whose term ends by 2030 |
| `indicativ=II-1` | documents in dosare with that indicativ |
| `sursa:api` | documents filed through the API |
| `preluare:neconform` | documents filed not conforming at capture |
| `referinta="1234/2026"` | documents filed by another system with that reference |

Your search text is kept in the audit log for 12 months. When the month is archived, the text is dropped.

## Filters

The **Filters** card narrows the results by **State**, **Retention**, **Type**, the dates **Created from** and **Created until**, **Kept until the year**, **Indicativ** and **Compartment**. Each filter you set adds its part to the search box, so you can see and edit it.

**Approval** has a single button, **Rejected**. Press it to add `respins:da` to the search, and press it again to take it out. It finds documents that a Keel reviewer rejected or that a signer refused to sign, until a new version is saved or the document is approved; see [The Rejected mark](/dms/work/workflows/#the-rejected-mark).

**Capture** has a single button, **Not conforming at capture**. It lists documents filed from a capture whose data failed a check and that nobody has marked as checked yet; see [Checking the data read from forms](/dms/work/capture-validate/#the-document-afterwards).

**Personal data** has a button, **Detected automatically**. It adds `date_personale:detectat` to the search and lists the documents the automatic detection marked, whether or not a person has confirmed them. Type `date_personale:neconfirmat` to list only those still waiting for a person. A person who sees a document only as a card finds nothing with either filter. See [Detected automatically](/dms/work/personal-data/#detected-automatically).

**Latest version only** and **All versions** switch between searching each document's current version and searching every version.

## Advanced search

**Advanced search** builds the query for you. For each condition, choose a field, an operator and a value. Add more conditions or groups, and choose whether all of them or any of them must match. The builder writes the search text and puts it in the box.

![The Advanced search dialog: Type is Contract and Value in lei is greater than 100000](../../../../assets/screenshots/dms-search-advanced.png)

## The results

The results table shows each document's title, type, state, folder and date. **Columns** picks the columns and their order, and **Group** groups the rows. **Export** saves the results. **Download the files** bundles the files into a download that you collect from **My downloads**; documents you see only as a card are left out.

Under each title, the passages that matched are shown with the matched words marked. They come from the title, the metadata, the comments and the content of the file. Inflections and diacritics do not matter, so `situatie` marks "situație". A document you see only as a card shows no passages from its content.

The best match comes first. Among equal matches, the documents that were opened or downloaded recently, and the newer ones, come first. An empty box lists everything by last change.

**Columns** lists the shown columns from left to right. Beside each is an arrow to **Move {name} up** or **Move {name} down**, and the title is always first. The order is kept in your browser and in a saved search.

When you open a result, the viewer highlights the matches. A result marked **Card only** opens the card instead: you find such a document by its title and metadata, never by words of its content, its labels, its signatures or its reception. The bar above it shows your place, such as "1 of 10 matches", and steps through them.

![The viewer with the matches of the search marked](../../../../assets/screenshots/dms-viewer-matches.png)

## Save a search

**Save the search** stores the query under a name, with the order of the columns. When you move a column on a saved search, **Update the saved search** appears. Tick **Show in the sidebar as a virtual folder** to have it appear under **Virtual folders** in the sidebar. **Saved searches** lists all the searches you have saved.

![The Save the search dialog with the name and the virtual folder option](../../../../assets/screenshots/dms-search-save.png)

![A virtual folder in the sidebar and its results](../../../../assets/screenshots/dms-virtual-folder.png)
