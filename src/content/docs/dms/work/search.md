---
title: Search
sidebar:
  label: Search
---

For staff looking for documents: the search box and what you can type in it, the filters, the advanced builder, and saved searches in the sidebar. Search looks inside the files as well as in titles and metadata.

## Search

Choose **Search**, type in the box and press Enter. You only see documents you are allowed to read. Open **How to search** under the box for a reminder of what you can type.

![Search results for a phrase, with the filters on the left](../../../../assets/screenshots/dms-search-results.png)

### What to type

The **Search tips** card on the page lists what the box understands. Use the field names exactly as the card prints them.

| Type | To find |
|---|---|
| `a b` | both words |
| `a OR b` | either word |
| `-plata` | without the word |
| `"plata se face"` | the exact phrase |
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

**Latest version only** and **All versions** switch between searching each document's current version and searching every version.

## Advanced search

**Advanced search** builds the query for you. For each condition, choose a field, an operator and a value. Add more conditions or groups, and choose whether all of them or any of them must match. The builder writes the search text and puts it in the box.

![The Advanced search dialog: Type is Contract and Value in lei is greater than 100000](../../../../assets/screenshots/dms-search-advanced.png)

## The results

The results table shows each document's title, type, state, folder and date. **Columns** picks the columns and **Group** groups the rows. **Export** saves the results. **Download the files** bundles the files into a download that you collect from **My downloads**.

When you open a result, the viewer highlights the matches. The bar above it shows your place, such as "1 of 10 matches", and steps through them.

![The viewer with the matches of the search marked](../../../../assets/screenshots/dms-viewer-matches.png)

## Save a search

**Save the search** stores the query under a name. Tick **Show in the sidebar as a virtual folder** to have it appear under **Virtual folders** in the sidebar. **Saved searches** lists all the searches you have saved.

![The Save the search dialog with the name and the virtual folder option](../../../../assets/screenshots/dms-search-save.png)

![A virtual folder in the sidebar and its results](../../../../assets/screenshots/dms-virtual-folder.png)
