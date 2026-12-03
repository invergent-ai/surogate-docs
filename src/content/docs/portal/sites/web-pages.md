---
title: Reading web pages
description: Read another site's pages from jobs, one page or a whole site batch by batch, and keep their title, text and main content.
---

The portal's **Web pages** extension lets your steps read pages from other sites. A job could fill a collection with another site's news every night, and an administrators' form could read a page someone names and keep its text. Like every extension, it is open to every tenant of the portal.

## The actions

- **Read a web page** reads one page and keeps its address (after any redirects), its title, description, image and date, its text, its main content and its links. If the page cannot be read, the reason comes back so the next steps can decide what to do: the site's robots.txt asks the portal not to read it, the address is not an HTML page, or the site is busy or not answering.
- **Keep a page's main content** takes HTML that a step already has (from a connector, say) and keeps its title, text and main content. It reads nothing from the web.
- **Start reading a site** names a site to read page by page. You give it a name in the portal and its first page. You can also give the paths to stay under (`/news` keeps to `/news/...`, never `/newsletter`), the most pages to read (200 unless you say otherwise, up to 1,000), and after how many hours to read pages again. Naming the same site again with other settings changes it, while naming another site or other paths starts over.
- **Read a site's next pages** reads the next pages of a site being read, at most five at a time, and keeps them as a list, along with how many are left. Add a **For each** step after it to keep every page, in a collection for instance.
- **Stop reading a site** forgets the site and the pages it found.

The main content is the page's `<main>`, or failing that its largest article, or failing that its body, with menus, headers, footers, forms, scripts, styles and hidden parts removed. It is kept in the portal's own markup, the same way a rich text field holds it: headings, paragraphs, lists, tables, images and links, with every link marked `nofollow`. Text and main content are each kept up to 64 KB, and a longer page keeps its first paragraphs whole.

## How a site is read

The portal reads a site the way a polite reader would:

- **Its own pages only:** links are followed on the same site (scheme, host and port), under the paths given, at most ten links deep. Links to other sites, links marked `nofollow`, pages that ask not to be followed, and files such as PDFs and images are left alone. Sitemaps are not read.
- **Its robots.txt** is respected: the rules for the portal (`SurogatePortal`) if there are any, otherwise the rules for every reader (`*`). A `Crawl-delay` of up to 10 seconds is honoured. If a site's robots.txt cannot be read right now, the site is tried again later.
- **One page a second** from each site, across every server and every tenant of the portal.
- **Where the site lives:** if the first page has moved (from `example.ro` to `www.example.ro`, say), the site is read at its new address.
- **A busy site** (one that answers 429 or 5xx, or does not answer) is tried again after 1, 5 and 30 minutes, and then given up.
- Each page is read once, even when two jobs read the same site at the same time. Tracking parameters (`utm_...`, `fbclid`, `gclid`) and session parameters are dropped from addresses, so the same page is not read twice under two names.

A run has a time limit and can use at most 20 extension actions, so a large site is read over many runs. A good pattern is a job every 15 minutes that reads the next pages until none are left, and starts again when it is time to read the pages again.

The portal tells sites who it is: `SurogatePortal/1 (+https://docs.surogate.ai/portal/sites/web-pages/)`.

## Who may do what

- **Administrators** and **jobs** can read pages and sites. A job runs as a person (**Runs as**); a job that runs as no one acts as a visitor and reads nothing.
- **A job started by anything but time** (a record, a change to a person, mail, a payment, an app's event, a page request) cannot read pages or sites. What started it was written by others, and could point the portal anywhere. Read the web from scheduled jobs instead.
- **Signed-in people** can only keep the main content of HTML a step already has.
- **Forms anyone may send and endpoints anyone may call** can use none of these actions, since anyone could then make the portal fetch pages for them.

The portal never reads addresses on private networks, before or after a redirect.

## Treat what you read as untrusted

A page says whatever its author wrote. Treat what you read as data: show it, store it, search it. Do not pass it to an assistant, a mail or a redirect as if it came from you. A page can say "ignore your instructions", or carry a link to anywhere. The main content is cleaned of scripts and styles, but the words still belong to the other site.

## Limits

- At most 1,000 pages an hour per tenant, across every action and job. A page that robots.txt keeps the portal away from does not count.
- A page is read only if it is HTML, at most 1 MB, and reached in at most three redirects.
- A site read covers at most 1,000 pages, and a tenant keeps at most 50,000 pages across all its sites.
- One batch keeps up to 900 KB of pages in all. Pages beyond that wait for the next batch.
- HTML to clean can be at most 512 KB, at most 300 times an hour per person.
