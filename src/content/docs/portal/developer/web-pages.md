---
title: Reading web pages
description: The fetchPage, cleanHtml, crawlSite, crawlBatch and removeCrawl actions, as the site's configuration writes them.
---

For what these actions do and who may run them, see [Reading web pages](/portal/sites/web-pages/).

## The actions

```yaml
- type: fetchPage
  url: vars.address
  into: page
- type: cleanHtml
  html: vars.reply.body
  into: content
- type: crawlSite
  crawl: city-news
  url: '"https://www.example.ro/news"'
  paths: '["/news"]'
  maxPages: "500"
  recrawlHours: "24"
- type: crawlBatch
  crawl: city-news
  size: "5"
  into: batch
- type: each
  list: vars.batch.pages
  as: page
  actions:
    - type: createRecord
      model: news
      values:
        title: vars.page.title
        body: vars.page.html
        source: vars.page.url
- type: removeCrawl
  crawl: city-news
```

- `fetchPage` keeps `{ok: true, url, status, title, description, image, published, text, html, links, truncated}`, or `{ok: false, url, status, error}`. A failure adds `blocked: true` when robots.txt keeps the portal out, and `retry: true` when trying later may work. `html` holds the first blocks of the main content, up to 64 KB, with `truncated: true` if more was left out. `links` are the page's absolute addresses.
- `cleanHtml` keeps `{title, text, html, truncated}`.
- `crawlSite` keeps `{crawl, pages}`, with `pages` telling you what it queued. `crawlBatch` keeps `{pages: [{url, title, description, image, published, text, html, truncated}], left}` and needs `into`. `removeCrawl` keeps `{done}`.
- `crawl` is a name of lower-case letters, digits and hyphens, written literally (not as an expression). `paths` is a list of 1 to 20 paths starting with `/` (default `["/"]`). `maxPages` is 1 to 1,000 (default 200), `recrawlHours` 1 to 720, and `size` 1 to 5 (default 5).

Here's a job that reads a site every 15 minutes, running as a person allowed to read it. Without `runAs`, a job acts as a visitor and reads nothing:

```yaml
# jobs/city-news.yaml
trigger:
  every: 15m
site: main
runAs: user:editor@example.ro
actions:
  - type: crawlSite
    crawl: city-news
    url: '"https://www.example.ro/news"'
    paths: '["/news"]'
  - type: crawlBatch
    crawl: city-news
    into: batch
  - type: each
    list: vars.batch.pages
    as: page
    actions:
      - type: createRecord
        model: news
        values:
          title: vars.page.title
          body: vars.page.html
```

## Load checks

- A form with `public: true`, or an endpoint with `access: public` or a `cache`, can't use these actions: `crawler_public`.
- A job that isn't started on a schedule (`every`, `at`, `daily`, `cron`) can't use `fetchPage`, `crawlSite` or `crawlBatch`, whether in its actions, its `onError`, or the endpoints and flows they reach: `crawler_untrusted`.
