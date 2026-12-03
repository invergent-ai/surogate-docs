---
title: Blogs
description: Let the people a site names write their own posts, and show them as a blog, an aggregator of several blogs, and a list of who blogged lately.
---

A blog lets the people you choose write their own posts and publish them on your site.

Under the hood, a blog is a [content type](/portal/sites/content-types/) whose entries are posts. Each post has one author, and its date is the day it was first published. The people a site names as its bloggers write their posts in the console, and three widgets show them on pages.

## What people see

A blog page lists the newest posts. Each one shows its title (linked to the post's own page), its author, its date and a short text underneath. Alongside, the recent bloggers show who has published posts lately and how many each.

![A blog page: the posts "How to file the request online" and "What we learned from the autumn fair", each with its author, its date and a short text, and in the side column the recent blogger with 2 posts.](../../../../assets/screenshots/portal-blog-journal.png)

A post has a page of its own, with its author, its date and its text:

![A post's own page: its title as the heading, the author and the date above the text, and a link back to all posts.](../../../../assets/screenshots/portal-blog-post.png)

## Name the bloggers

A site, or a [library](/portal/sites/content-types/#libraries), names its bloggers the same way it names its [editors](/portal/sites/permissions/#bloggers). To choose a site's bloggers, open **Sites** in the console, then **Settings** on the site, and under **Who writes blog posts** press **Add…**. By default this is **The site's editors**. Note that the console's [Access](/portal/console/access/) page adds editors only, never bloggers.

To choose a library's bloggers, open **Libraries** in the console, then **Edit** on the library, and under **Who writes blog posts** press **Add…**. By default this is **The library's editors**. See [Libraries](/portal/console/libraries/#who-writes-blog-posts). Developers: see [Developer: Blogs](/portal/developer/blogs/#the-bloggers).

In the console, bloggers find **Content**, showing only the site's blog types:

![The console's Content page filtered to the Journal type: two published posts, each with Edit.](../../../../assets/screenshots/portal-blog-console.png)

There they write, publish, unpublish and delete their own posts, and can bring back an earlier version. They never see or change anyone else's posts or any other content. The site's editors can see and change every post.

A post goes live as soon as its blogger publishes it, with no review first. So choose as bloggers the people you trust to speak for the site.

If someone stops being a blogger, or a type stops being a blog, the posts stay where they are. They remain published under their author, and the site's editors look after them.

## Make a blog type

To make a blog, mark a content type as one: tick **A blog: its entries are posts** in the console's [content type builder](/portal/console/content-types/). If the type already has entries, the builder warns you before you save that whoever created them becomes their author. Developers: see [Developer: Blogs](/portal/developer/blogs/#a-blog-type).

A blog type's template, written under **Template** in the [content type builder](/portal/console/content-types/), can use two values a post has besides its fields: `_author`, the author's name, and `_published`, the day it was first published.

Give the type a [display page](/portal/sites/content-types/#display-pages) on each site that shows its posts, so every post gets its own address. The console's [page editor](/portal/console/pages/#display-pages) makes one for you.

A post's author is the person who created it. When you mark an existing type as a blog, whoever created its entries becomes their author, administrators included. A post whose author was erased from the portal has no author.

## Show a blog

The blog widget shows the posts of one blog type, newest first: either the site's own posts or those of a library the site may show. On [Pages](/portal/console/pages/#the-portals-widgets), add **Blog** with **Add a widget…**, then adjust its settings in its row:

- **Content type**: the blog type to show. It's required, and lists only blog types.
- **Library**: the library whose posts it shows. Leave it empty to show the site's own.
- **Posts shown**: 10 posts by default, or any number from 1 to 50.
- **Summary field**: a text or text area field of the type, shown as a summary under each post.
- **Image field**: an image field of the type, shown under each post.

Developers: see [Developer: Blogs](/portal/developer/blogs/#a-blog-on-a-page).

Each post shows its title (linked to its own page), its author with their [handle](/portal/console/users/#handle), and its date. The summary and image appear in the page's language when the field has a version in it. A post that's published again keeps its first date and its place.

A blog lists a post only if its site has a display page for its type that the viewer may see. Without one, the blog shows nothing.

To show one author's posts, add `?author=` and their handle to the page's address, such as `/blog?author=ana.pop`. Every blog on that page then shows only that author's posts, with a link back to all posts. A handle nobody has shows no posts.

## Show several blogs

The blog aggregator shows the newest posts from several sites and libraries in one list. On [Pages](/portal/console/pages/#the-portals-widgets), add **Blogs** with **Add a widget…**, then adjust its settings in its row:

- **Blogs of**: the sites and libraries to show, up to 20 of them. If you tick none, it shows this site only.
- **Posts shown**: 10 posts by default, or any number from 1 to 50.

Developers: see [Developer: Blogs](/portal/developer/blogs/#several-blogs).

A post appears only if its site has a display page for its type that the viewer may see. It links to that page on its own site's address and says which site it's from. Posts the viewer may not see from here are left out, and so are posts from a site with no address of its own.

## Recent bloggers

The recent bloggers widget lists who has published posts lately, latest first, with how many posts each. On [Pages](/portal/console/pages/#the-portals-widgets), add **Bloggers** with **Add a widget…**, then adjust its settings in its row:

- **Bloggers of**: the sites and libraries whose posts it counts, as in the blog aggregator. If you tick none, it counts this site's posts.
- **Days looked back**: 30 days by default, or any number from 1 to 365.
- **Bloggers shown**: 10 people by default, or any number from 1 to 50.
- **Blog page**: the page each name leads to.

Developers: see [Developer: Blogs](/portal/developer/blogs/#who-blogged-lately).

Each name leads to the page you chose under **Blog page**, filtered to that person's posts. The setting lists this site's pages that hold a blog. Pick one whose blog has the same type and site as the posts being counted, or a name may lead to an empty list.

The widget counts only posts the viewer may see, and lists only people whose account is active.

## Who sees what

A blog shows the same posts to everyone who may see its page, so it can be cached like any other page. Publishing, unpublishing or deleting a post still shows up straight away. The blog aggregator and the recent bloggers widget depend on who's looking, so a page with either one is built for each person.

Comments, ratings and the [activity](/portal/sites/activity/) work on posts just as on any entry, and the activity names the post's author.
