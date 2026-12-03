---
title: Blogs
description: A content type marked as a blog, the people who may blog, and the widgets that show posts.
---

This is the configuration behind [Blogs](/portal/sites/blogs/). That page covers what people see, how bloggers write, and what each widget shows.

## A blog type

To make a content type a blog, mark it with `blog: true` in the content type's file (`content/types/<id>.yaml`). The console's content type builder leaves `blog: true` as the file has it, so the file is where you set it.

```yaml
name: { ro: Jurnal, en: Journal }
title: title
blog: true
fields:
  - { id: title, type: text, label: { ro: Titlu, en: Title }, required: true }
  - { id: intro, type: textarea, label: { ro: Pe scurt, en: In short } }
  - { id: cover, type: image, label: { ro: Imagine, en: Image } }
  - { id: body, type: richtext, label: { ro: Text, en: Text } }
template: |
  <article>
    <h2><portal-field name="title"></portal-field></h2>
    <p><portal-field name="_author"></portal-field> · <portal-field name="_published"></portal-field></p>
    <portal-field name="body"></portal-field>
  </article>
```

- `blog: true` makes the type a blog.
- `template` lays out the fields, plus the two values that only a blog post has: `_author` and `_published`.

## The bloggers

A site or a [library](/portal/sites/content-types/#libraries) names its bloggers under `permissions.blog`, the same way it names its [editors](/portal/sites/permissions/#bloggers). Put it in `site.yaml`, or in a library's file (`content/libraries/<id>.yaml`):

```yaml
permissions:
  edit: [group:Redactori]
  blog: [group:Angajati]
```

- `edit` lists the site's editors, who can see and change every post.
- `blog` lists the bloggers, who write their own posts.

## A blog on a page

In a page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: blog
      app: portal
      widget: blog
      preferences: { type: journal, limit: 10, summary: intro }
```

- `type` is the blog type whose posts the widget shows.
- `library` names a library this site may show. Set it to show that library's posts instead of the site's own.
- `limit` is how many posts to show, newest first, from 1 to 50. Leave it out and you get 10.
- `summary` is a text or textarea field of the type, shown under each post.
- `image` is an image field of the type.

## Several blogs

In a region of a page's file:

```yaml
- id: all-blogs
  app: portal
  widget: blogs
  preferences: { from: [main, intranet, "@stiri"], limit: 20 }
```

- `from` lists where the posts come from: sites, and libraries this site may show (written as `@` and the library's id). You can name 20 at most. Leave it out and the widget reads this site only.
- `limit` is how many posts to show, from 1 to 50. Leave it out and you get 10.

## Who blogged lately

In a region of a page's file:

```yaml
- id: bloggers
  app: portal
  widget: bloggers
  preferences: { from: [main], days: 30, limit: 10, page: /blog }
```

- `from` and `limit` work as they do for `blogs`.
- `days` is how far back the widget looks, from 1 to 365 days. Leave it out and you get 30.
- `page` is a page of this site that holds a `blog` widget. Each name links to that page, showing the person's posts. Pick a blog of the same type and site as the posts being counted, or a name may lead to an empty list.
