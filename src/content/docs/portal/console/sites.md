---
title: Sites
description: Make a site in the console, and change its name, languages, home page, who sees it, what search engines show and who may be invited.
---

**Sites** lists the portal's sites. Here you can make a new site and change each site's settings: its name, its languages, its home page, who sees it, what search engines show, and who may be invited. Every save becomes a [version](/portal/console/versions/) you can undo.

**Sites** is for administrators, and only appears on a portal where the portal keeps the site files itself.

![The Sites page: a New site button and one site, Demo City Hall at localhost/, with its Settings button.](../../../../assets/screenshots/portal-sites-list.png)

## The list

Each site shows its name and its addresses.

- **Settings** opens the site's settings.
- A site marked **Not set up** has an address but no settings yet, because the installation's administrator created it. **Set up** gives it settings and a home page, then opens them.
- A site marked **Cannot be read** has settings written in a way the console can't edit. Ask whoever changed its files to fix them.

A portal can have up to 50 sites. Once it has 50, **New site** is turned off and the page tells you why.

## Make a site

1. Press **New site**.
2. Type the site's **Name**. Underneath, the console shows the site's id, made from the name: "Știri locale" becomes `stiri-locale`. If another site already has that id, the new one gets `-2`, `-3` and so on. You can't change the id once the site exists.
3. Choose its **Address** from the portal's own addresses.
4. Type its **Path**, or leave it empty:
   - **Empty**: the site lives at the address itself, such as `www.example.ro/`. This only works if no site is there yet.
   - **A word**, such as `stiri`: the site lives at `www.example.ro/stiri`. The word can hold lower-case letters, digits and hyphens. The console tidies it as you type and shows the address the site will have. It can't be a language code (`ro`, `en`), and it can't be a path where the site already at that address has pages, because the new site would hide them.
5. Tick its **Languages**. The first one you tick becomes the site's default language.
6. Choose **Who sees it**: **Everyone**, or **People signed in**.
7. Press **Create**.

![The New site dialog: the name Știri locale with the id stiri-locale, the address localhost, the path stiri, Romanian and English ticked, and Who sees it set to Everyone.](../../../../assets/screenshots/portal-site-new.png)

If the address already has a site, the dialog tells you. Once two sites share an address, links to forms and to search include the name of the site they belong to.

A new site starts with its name in each of its languages and a one-column home page at `/`, titled with the site's name. The console then opens its settings. Build its pages on [Pages](/portal/console/pages/).

If the portal has no address you're allowed to use, the page asks you to contact the installation's administrator, who adds addresses on [Tenants](/portal/console/tenants/#sites-and-addresses).

## Change a site's settings

Open **Settings** on a site. The settings come in four parts, and **Save** saves them all together.

**General**

- **Name**: one per language of the site.
- **Languages**: the languages the site is in. A language you add starts out with the default language's name, so change it to the name in the new language. Removing a language removes the site's name and description in that language.
- **Default language**: the language people see first.
- **Home page**: one of the site's pages.
- **Who sees it**: **Everyone** by default. You can choose **Anyone signed in**, a group, an organization or a person instead, or **Only editors and administrators**.
- **Who edits it**: **Administrators only** by default. Its note reads: "In addition to administrators and people added on Access." Choose the groups, organizations and people who may also edit the site. You can add them on [Access](/portal/console/access/#add-editors) too.
- **Who writes blog posts**: **The site's editors** by default. Choose the groups, organizations and people who may write their own [blog posts](/portal/sites/blogs/#name-the-bloggers) on the site.

Each of these is a picker: **Add…** opens the choices and **Remove** takes one away. [Choose who](/portal/sites/permissions/#choose-who) explains how the pickers work and what the defaults mean.

![A site's settings: General, with its name in Romanian and English, its languages, its default language, its home page and who sees it.](../../../../assets/screenshots/portal-site-settings.png)

**Search engines**

This part controls what search engines and link previews show for the whole site. A page's own description and image take priority over the site's. See [Search engines and link previews](/portal/sites/seo/).

- **Description**: one per language of the site.
- **Keywords**: for each language, words used by pages that have none of their own. Type a word, then press **Enter** or type a comma. See [Keywords](/portal/console/pages/#keywords).
- **Image for link previews**: the address of an image shown when someone shares a link to the site.
- **Organization**, **Organization's address** and **Organization's logo**: who's behind the site. The address and logo are only kept if you also give the organization's name.
- **Search engines may list the site**: untick it to ask search engines to leave the whole site out.

![A site's settings: Search engines, with a description in Romanian and English, the image for link previews, and the organization's name and address.](../../../../assets/screenshots/portal-site-settings-seo.png)

**Invitations**

This part decides who may invite people to the site. See [Invitations](/portal/console/invitations/#let-a-sites-editors-invite).

- **The site's editors may invite people**: if it's unticked, only administrators can invite.
- **Groups people are invited into**: up to 10.
- **Email domains people may be invited from**: one per line, such as `primarie.ro`. Editors can then invite only addresses at those exact domains. If you list none, they can invite any address.

**Analytics**

This part decides whether and how the site's visits and page views are counted. See [Analytics](/portal/sites/analytics/).

- **Count this site's page views**: the first save sets up the site's place in the install's analytics service.
- **Ask visitors' consent to recognise them on later visits**.
- **Recognise signed-in people who consent, by a code of their account**: only available when consent is asked.

You'll only see this part if the install has an analytics service. Once analytics is on, the site gets an **Analytics** report on **Sites**.

## Who may add, move and remove pages

A site's settings have three more pickers. They decide who may change the structure of pages across the whole site, for any page that doesn't set its own:

- **Who adds pages**: at the top level, and under every page that doesn't name anyone itself.
- **Who moves pages**.
- **Who removes pages**.

Each one defaults to **Only administrators**. A page can grant more for the pages under it, in its own settings. See [Pages](/portal/console/pages/#who-may-add-move-and-remove-pages).

## When a save is refused

The portal checks the settings before it saves them.

- A problem with a setting shows up under that setting.
- A problem in another of the site's files shows up under the settings, with that file's name. For example, if you add a language that the site's pages don't have titles in yet, give each page a title in that language on [Pages](/portal/console/pages/) first.
- If someone else saved a change in the meantime, the page tells you. Press **Load the newest version**, then **Save** again. What you typed is kept.

## A site's addresses

On **Sites**, **Addresses** beside a site lists where it answers: one of the portal's addresses and, if you need one, a path such as `/stiri`. **Add an address** adds another, up to 10. **Remove** beside an address takes it away, and **Save addresses** saves them all at once.

- An address that another site already answers at is refused.
- A path is a word of lower-case letters, digits and hyphens, and never a language code such as `/en`. A path is also refused if another site at the same address has pages there, because the new site would hide them.
- The console has to keep working where you're using it. Any change that would leave no site at the address you're on is refused, so make that change from another of the portal's addresses.
- If an address is left with none of the portal's sites, the installation's main site answers there until one of yours does again. The dialog warns you before you save. The address still belongs to the portal, so you can give it to a site later.

## Remove a site

On **Sites**, press **Remove** beside a site, type the site's id and press **Remove**. You can't remove a portal's only site.

- The site's pages and settings are deleted, along with everything its people left on it: content entries, comments, forum topics, events, announcements, polls, wiki pages, ratings and invitations. This can't be undone.
- Form submissions stay, and so do the [audit log](/portal/console/audit/) and the files in the portal's [folders](/portal/console/files/).
- If a form, a job, a collection, a guide, a data model's pages or a blog widget still names the site, the removal is refused and those files are listed. Change them first.
- As with addresses, the removal is refused if it would leave no site at the address you're using the console from.
- Only an administrator signed in to the console can do this. An API token never can.
- What people left on the site is erased once the removal goes live. If the portal couldn't make it live, the site's pages are gone but the rest is still waiting. Make the newest version live on [Versions](/portal/console/versions/), then remove the site again.

## What the console does not do yet

The installation's administrator adds new domain names, on [Tenants](/portal/console/tenants/#sites-and-addresses). The console can't change a site's id yet.

The settings are saved in the site's files, which developers can also change: see [For developers](/portal/developer/).

## Embedded content

A site's settings also hold the addresses its pages may show in a frame, under **Embedded content**. Each one has a name, an address prefix, and whether pages that anyone can see may use it. Only administrators can change the list. See [Embedded content](/portal/sites/embedded-content/).
