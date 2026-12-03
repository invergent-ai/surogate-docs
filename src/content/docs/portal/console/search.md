---
title: Search settings
description: Tune how a site's search weighs titles and text, which words mean the same, which results come first, and what it leaves out.
---

**Search** in the console lets you tune a site's [search](/portal/sites/search/). It's for the tenant's administrators. If the tenant has several sites, choose the **Site** first.

## Weights

**Weight of the title** and **Weight of the text** each take a value from 1 to 10. Together they decide how much a word found in a page's or entry's title counts compared with the same word found in its text. The portal's defaults are 3 and 1, so titles win.

## Synonyms

There's one box per language. Each line is a group of words or phrases that mean the same thing, separated by commas:

```
primărie, consiliu local, municipalitate
taxe, impozite
```

A search for any of them also finds pages with the others. Diacritics and other forms of a word count too: `primăriei` finds what `consiliu local` finds. Use only letters, digits, spaces, hyphens and apostrophes. Changes take effect straight away.

## Pinned results

Write one per line: a search, then `=` and up to five addresses to show first, in that order:

```
taxe = /taxe, /plata-online
```

Those addresses come first on the first page of results for that search, as long as no filter narrows it. If someone isn't allowed to see a pinned address, or it no longer exists, it simply isn't shown.

## What search leaves out

- **Pages left out**: one address per line. `/intern/*` leaves out `/intern` and everything under it.
- **Content left out**: tick the content types search should never find, or **Files** to keep the tenant's files out of this site's results.

### Left out for a role

Further down, **Left out for a role** keeps pages, content types and folders out of the results for people with a given role, even though they can still view them. For example, you might keep the staff's internal pages from showing up for the public.

![The Search settings of a site: under Left out for a role, a rule for the Viewer user role leaves out the pages under /intern, the content type Memos and the folder Records.](../../../../assets/screenshots/portal-search-role-rule.png)

1. Press **Leave out for a role**.
2. Choose the **Role**.
3. Under **Pages left out**, write one address per line, as above. Tick the content types, **Files** and the file folders to leave out.
4. Press **Save**. **Remove rule** deletes a rule.

Here's the same search for "cerere", first by a person with only the Viewer user role, then by an administrator:

![The site's search page as a person with the Viewer user role: one result, the page Cerere de autorizație.](../../../../assets/screenshots/portal-search-viewer.png)

![The same search as an administrator: two results, the page Cerere de autorizație and the internal guide, which the Viewer user role does not find.](../../../../assets/screenshots/portal-search-administrator.png)

What a role doesn't find is left out everywhere: in the results, their count and the filters beside them. A pinned result pointing to such a page is left out too.

If someone has several roles, they find whatever any of their roles finds. A page is left out for them only when each of them leaves it out. The **User** role, which every account has, only counts when it's the only role someone holds, and visitors count as holding it. So a rule for **User** applies to visitors and to people with no other role.

## Typos and word starts

- **A word with a typo counts**: on by default, so `noembrie` finds `noiembrie`.
- **A word ending in * finds every word it starts**: off by default. When it's on, `noiem*` finds `noiembrie`. The start needs at least three letters.

**Save** keeps the settings as a new version of the site's files. **Use the portal's own** goes back to the defaults. If the portal can't accept a setting, it refuses the save and tells you what to change.

## What people search for

Below the settings, **What people search for** covers the last 7, 30 or 90 days and shows:
- how many searches people made in the site's search box;
- the most frequent searches, and how often each was made;
- the most frequent searches that found nothing. These are good candidates for new synonyms, new pages or pinned results.

Only searches people make in a page's search box count. Suggestions while typing and searches made by apps don't. A search made fewer than three times is left out, and a person repeating a search within the hour counts once. Who searched is never recorded, and email addresses and long numbers, such as a phone number or a personal identification number, are blanked before a search is saved. Searches are kept for 90 days.
