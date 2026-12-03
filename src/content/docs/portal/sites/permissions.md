---
title: Who sees a page
description: "Choose in the console who sees and who edits a site, a page or a part of a page: everyone, people signed in, a group, an organization or a person."
---

You decide who sees each site, page and block of a page, such as an [app](/portal/sites/apps/) placed on it. For a site or a page, you also decide who may edit it.

You make these choices in the console. They're part of the site, so a change goes live like any other change to the site.

## What people see

If a visitor opens a page meant for signed-in people, they're sent to the sign-in page and brought back to the page afterwards:

![The sign-in page, "Portal administration: Sign in to manage the portal", with Email, Password and the Sign in button, which a visitor reaches from a page for people signed in.](../../../../assets/screenshots/portal-permission-sign-in.png)

Someone signed in who may not see the page reads **You do not have access to this page.** If they may not see part of a page, that part is simply left out and they get the rest.

Administrators can check who may see what, and why, on the console's [Access](/portal/console/access/) page:

![Check access for a person on the page main/intranet: Allowed, with the steps down to the group Funcționari.](../../../../assets/screenshots/portal-access-check.png)

## Choose who

Wherever the console asks who may see or edit something, you get the same picker. It lists your choices by name, such as **Staff**, **Primăria / Urbanism**, **Ana Pop (ana@a.ro)**, **Administrators** or **Anyone signed in**, each with a **Remove** button. When nothing is chosen, the list shows the default in grey.

Press **Add…** to choose more:

![The Who sees it picker open on a site's settings: the list says Everyone, and under Add… are the buttons Everyone, Anyone signed in and Only editors and administrators, then A group, An organization with those under it, and A person by name or email.](../../../../assets/screenshots/portal-principal-picker.png)

- **Everyone**, **Anyone signed in** and **Only editors and administrators** are buttons. **Everyone** is offered only for a site, because a page, a block or a form can only narrow who may see or send. **Only editors and administrators** is offered wherever you choose who sees.
- **A group**: choose one of the portal's [groups](/portal/console/groups/), then press **Add the group**.
- **An organization, with those under it**: choose one of the portal's [organizations](/portal/console/organizations/), then press **Add the organization**. This includes everyone in it and in every organization below it.
- **A person: name or email**: type to search, then press **Add** with their name and email, such as **Add Ana Pop (ana@primarie.ro)**.
- **A role**: choose one of the portal's [roles](/portal/console/roles/), then press **Add role**. This includes everyone who holds the role. The role is kept by its code, so it stays in place if it's renamed. The picker offers roles wherever it can name a group.

Like a group that's gone, a role that no longer exists lets nobody in. The console won't let you delete a role while a permission still names it.

You'll find the picker in seven places:

- A site's settings: **Who sees it**, **Who edits it**, **Who writes blog posts** and who adds, moves and removes pages. See [Sites](/portal/console/sites/#change-a-sites-settings).
- A menu item's **Who sees**. See [Menus](/portal/sites/menus/#who-sees-an-item).
- A page's **Settings** tab: **Who sees this page**, **Who edits this page** and who adds pages under it, moves it and removes it. See [Pages](/portal/console/pages/#who-sees-and-who-edits).
- A block's row in the page editor: **Who sees this block**.
- A form's **Who can use it** tab: **Who may send it** and **Who reads what was sent**. See [Forms](/portal/sites/forms/#who-sends-it-and-who-reads-what-was-sent).
- A library's settings: **Who edits it** and **Who writes blog posts**. See [Libraries](/portal/console/libraries/#settings).
- A folder's settings: **Who sees it** and **Who edits it**. See [Folders](/portal/console/folders/#settings).

### Several choices

Name several to let in anyone who matches any of them.

- **Everyone** replaces the list.
- Adding a narrower choice, such as a group, removes **Everyone** and **Anyone signed in**.
- Adding **Anyone signed in** replaces the groups and people already chosen, since it lets them in anyway.

### Nothing chosen, and the last one removed

With nothing chosen, the picker shows the default in grey, and the default applies. A site is for everyone, a page is for whoever sees its site, and a block is for whoever sees its page.

In a list of who sees, removing the last choice doesn't bring back the default. It leaves **Only editors and administrators**, so emptying a list never lets more people in. To go back to the default on purpose, press **Back to the default**, which tells you what the default is, such as **Back to the default: Everyone**.

### A group or organization that is gone

A group or organization that no longer exists shows as **(no such group)** or **(no such organization)** and matches nobody. Remove it and add the one you mean.

Groups and organizations are kept by the name they have in the console. If you rename one there, earlier choices stop matching: remove it from the picker and add it again under its new name. A name that matches nothing lets nobody in.

You choose a person by name, and the site's files keep them by email. Developers: see [Developer: Who sees a page](/portal/developer/permissions/#who-you-can-name).

## Restrict a page

You can limit a page to a group, such as **Funcționari**, so only its members see it. Everyone else:

- if they haven't signed in, is sent to the sign-in page and brought back afterwards;
- if they have signed in, sees **You do not have access to this page.**

To limit a page:

1. Open **Pages**, then **Edit** the page.
2. Open its **Settings** tab.
3. Under **Who sees this page**, press **Add…**, choose the group under **A group**, and press **Add the group**.
4. Press **Save**.

Developers: see [Developer: Who sees a page](/portal/developer/permissions/#a-page-for-a-group).

## Who you can name

A site, a page or a block can name:

- **Everyone**, signed in or not (a site alone);
- **Anyone signed in** to this portal;
- one person, by name or email;
- the members of a [group](/portal/console/groups/);
- the members of an [organization](/portal/console/organizations/) and of every organization below it;
- the portal's **Administrators**, when the site's files name them.

Name several to let in anyone who matches any of them.

## Sites, pages and parts of a page

- A **site**'s limits apply to all its pages. Set them in the site's settings, under **Who sees it**.
- A **page** can only narrow what its site allows. On a site for signed-in people, a page set to everyone is still only for signed-in people. Set it under **Who sees this page**.
- A **block** can only narrow what its page, or the group it's in, allows. People who may not see it get the page without it. Set it under **Who sees this block**, in the block's row.

With no limit set, everyone may see the site, a page is for whoever sees its site, and a block is for whoever sees its page. A list of who sees that names no one means **Only editors and administrators**.

For an **Assistant** widget, **Who sees this block** decides who may chat with the agent. See [Assistants](/portal/sites/assistants/#connect-your-agents).

Developers: see [Developer: Who sees a page](/portal/developer/permissions/#sites-pages-and-parts-of-a-page).

## Editors

A site or a page names who may edit it. Editors and administrators always see what they edit. You can't make everyone, or anyone signed in, an editor.

- **Who edits it**, in the site's settings. By default **Administrators only**. It says: "In addition to administrators and people added on Access."
- **Who edits this page**, on the page's **Settings** tab. By default **The site's editors**. It says: "In addition to the site's editors."

Administrators can also add editors on the console's [Access](/portal/console/access/) page, where they can check who may see what, and why. Developers: see [Developer: Who sees a page](/portal/developer/permissions/#editors-and-bloggers).

## Bloggers

A site or a library names who may write [blog posts](/portal/sites/blogs/), each blogger writing only their own. Bloggers write posts of blog types only, and never change anyone else's posts or any other content. Editors and administrators can blog too. You can't make everyone, or anyone signed in, a blogger.

Choose a site's bloggers under **Who writes blog posts** in the site's settings. By default this is **The site's editors**. The console's Access page adds editors only, never bloggers.

Choose a library's bloggers under **Who writes blog posts** on [Libraries](/portal/console/libraries/#who-writes-blog-posts). By default these are **The library's editors**. Developers: see [Developer: Who sees a page](/portal/developer/permissions/#editors-and-bloggers).
