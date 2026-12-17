---
title: Pages
description: Build a site's pages in the console, with its page tree and an editor for each page's title, address, layout and content.
---

**Pages** is where you build the portal's sites in the console. It shows each site's pages as a tree. For each page, you set its title, address and layout, and arrange what goes in each part of the layout. Every save is a [version](/portal/console/versions/), so you can always undo it.

**Pages** appears in the menu for administrators, and for anyone who holds a right over at least one page, on a portal that keeps its own site files. See [Who may add, move and remove pages](#who-may-add-move-and-remove-pages). To make a new site, or change a site's name, languages and home page, go to [Sites](/portal/console/sites/).

The **Menus** tab builds the site's [menus](/portal/sites/menus/). The **Fragments** and **Page templates** tabs hold the things pages share.

## The page tree

Each site lists its pages by address, with each page nested under the one above it: `/servicii/taxe` sits under `/servicii`. The home page is marked **Home page**. If the portal can't read a page's file, the page is marked **Cannot be read**. Fix or remove it wherever the site's files are edited.

- **Edit** opens a page in the editor.
- **New page** opens the editor for a new page on that site. Press it on a page's row to make a page under that one, with the start of its address already filled in.
- A page published on a schedule shows its status: **Scheduled** with the time, **Published until** with the time, **Published** or **Expired**. A page with no schedule shows nothing.

![The page tree of a site: the home page, a page scheduled for 01.12.2026 08:00, a page with pages under it, and a page marked Expired.](../../../../assets/screenshots/portal-pages-tree.png)

## Edit a page

- **Address**: where the page lives, such as `/despre`. The site's home page keeps its address. For any other page, changing the address asks you to confirm first, because links to the old address will stop working and any settings made on the page itself start over. If the page holds a widget people write in, the question also warns you that what they wrote stays at the old address and the page won't show it anymore.
- **Title**: one for each of the site's languages.
- **Layout**: the portal's `one-column` or `two-column`, or one of the site's own [layouts](/portal/sites/layouts/).

**Search and sharing** controls how [search engines and link previews](/portal/sites/seo/) show the page: a description in each language, [keywords](#keywords), a share image, and **Hide from search engines**.

The page's **Settings** also cover [who sees, edits, adds, moves and removes](#who-sees-and-who-edits), when the page is [published](#publish-on-a-schedule), and whether it appears in the site's [main menu](/portal/sites/menus/#show-a-page-in-the-menu).

Below the settings, each part of the layout lists what it holds, in order:

- **Add text** adds a text block, with one text for each of the site's languages. See [Write text](#write-text).
- **Add content…** shows the site's [content](/portal/console/content/#show-content-on-a-page) of one type: either its newest entries or a single entry.
- **Add a widget…** adds one of [the portal's own widgets](#the-portals-widgets) or one of the apps' widgets. A portal widget keeps its settings in its row. If an app's widget needs a setting to work, the editor asks you for it. The app's other settings are on the page itself, in the widget's menu.
- **Add tabs** adds [tabs](#tabs).
- **Remove** takes a block or widget off the page.

**Save** stays off until you've changed something and filled in every title, every text and every required setting.

## Who sees and who edits

You choose who sees and edits a page, and who sees each block, with the picker described in [Choose who](/portal/sites/permissions/#choose-who). **Add…** opens the choices, and **Remove** takes one away.

- **Who sees this page**, on the page's **Settings** tab. It starts at **Whoever sees the site** and notes: "It only narrows who sees the site." There's no **Everyone** option, because a page can't reach more people than its site.
- **Who edits this page**, on the same tab. It starts at **The site's editors** and notes: "In addition to the site's editors."
- **Who sees this block**, in each block's row. It starts at **Whoever sees the page** and notes: "It only narrows who sees the page, or the group the block is in." People who can't see a block get the page without it.

If you remove the last choice under **Who sees this page** or **Who sees this block**, you're left with **Only editors and administrators**, never with more people. To go back to the default deliberately, press **Back to the default**.

**Show to**, in each block's row, shows the block only to certain [segments](/portal/sites/personalization/), or to everyone except them. This decides what people are shown. It doesn't decide what they're allowed to see.

**Experiment**, in each block's row, turns the block (or group) into one version of an [experiment](/portal/sites/experiments/). Choose the experiment, then its **Version**. Only the people who get that version see the block. Experiments whose goal is this page aren't offered.

## Publish on a schedule

You can publish a page from a certain time, until a certain time, or both. On the page's **Settings**, **Publication** has **Published from** and **Published until**. Both are optional and precise to the minute. You type them in Bucharest time, whatever your computer's time zone, and the portal keeps them in UTC.

![The Publication part of a page's settings: Published from 12/01/2026, 08:00 AM, and Published until left empty.](../../../../assets/screenshots/portal-pages-publication.png)

Outside its publication window, the page simply doesn't exist for anyone who doesn't edit it:

- Its address answers **page not found**, not "no access".
- It's left out of every [menu](/portal/sites/menus/), the `sitemap.xml`, the site's search, and any list that links to its entries.
- The people who edit the page, and administrators, can still see it, with a band telling them when it will be published or that it has expired.

The switch happens on its own, within a minute of the time you set. You don't need to save anything or set up a job. Any cache that keeps pages for visitors is told not to keep them past the next change.

A few rules keep this safe:

- **The home page cannot be scheduled**, since the site would be left without one. The save is refused with the reason, and so is making a scheduled page the site's home page on [Sites](/portal/console/sites/).
- **Published until** must be later than **Published from**. You can set **Published until** to a time that has already passed: the page expires as soon as you save, and the editor warns you before you do.
- A time that doesn't exist, such as 03:30 on the night the clocks go forward, is refused right at the field.
- Pages under a page don't inherit its schedule. Each page has its own. When a page expires, its menu item and the items under it leave the menu.
- A form placed on an expired page still opens at its own address.
- **Preview** shows the page regardless of its schedule.

## Keywords

**Search and sharing** has **Keywords** for each of the site's languages. Type a word and press **Enter** or a comma. Each word gets a button to remove it.

![The Search and sharing tab of a page: description in each language, Keywords in each language as tags (medical waste, reporting, guide; deșeuri medicale, raportare, ghid), and the share image.](../../../../assets/screenshots/portal-pages-keywords.png)

- You can have up to 20 words per language, each 1 to 50 characters long, without `<`, `>` or `"`. If you type the same word twice, with or without capitals, it's kept once.
- Once you add keywords in one language, you need some in each of the site's languages, just like the description.
- The page's head carries them in the visitor's language: `<meta name="keywords" content="medical waste, reporting, guide">`. A page without keywords of its own uses the site's, set on [Sites](/portal/console/sites/) under **Search engines**.
- A page hidden from search engines keeps its keywords, but tells search engines not to list it.

## Tabs

**Add tabs** adds a set of tabs to a part of the page, or to a group. It starts with two tabs.

![The page editor with a Tabs container: three tabs, each with its label in two languages, who sees it, and its own blocks; the third tab is for the platform's administrators only.](../../../../assets/screenshots/portal-pages-tabs-editor.png)

- Each tab has a **label** in each language, up to 40 characters, and its own blocks: text, content, a widget, a form, a listing or a group, just like anywhere else on the page. You move blocks into a tab the same way you move them between parts of the page.
- A set holds from 2 to 12 tabs. Use **Add tab**, **Move the tab up**, **Move the tab down** and **Remove** to change them.
- **Who sees the tab** uses the usual people picker, and the set as a whole has its own **Who sees this block**. If nobody may see a tab, it's left out of the page entirely, label and all.
- Tabs can't go inside tabs. The editor doesn't offer it, and a file that tries is refused. Tabs can sit in a group, and a tab can hold a group, as long as you stay within the four levels groups can nest.
- A page people arrange for themselves can't hold tabs.

Visitors get tabs they can also use from the keyboard:

![A page with tabs as a signed-in supplier sees it: two tabs, Reports to validate and County situation; the third, for administrators, is not there.](../../../../assets/screenshots/portal-pages-tabs-site.png)

- The arrow keys move between tabs, and **Enter** or **Space** opens the one in focus. The first tab a person may see starts open.
- The open tab is part of the address (`#tab-…`), so a link or a refresh opens the same tab. If the address names a tab the person can't see, or one that doesn't exist, the first tab opens.
- A tab that isn't open is hidden, not removed. A form in it keeps whatever was typed, and a list in it works as soon as the tab opens.
- If a person can see only one tab, its content shows without a tab bar. If they can see none, the set of tabs isn't shown at all.
- Without scripts, the tabs become sections one after another, each with its label as a heading.
- On a narrow screen, the tabs scroll sideways.

## Who may add, move and remove pages

Seeing and editing aren't the only rights over a page. You set three more with the same [people picker](/portal/sites/permissions/#choose-who), on the page's **Settings**:

![A page's Settings: Who sees this page, Who edits this page, Who adds pages under this page, Who moves this page and Who removes this page, each with "Only administrators, unless the site says otherwise."](../../../../assets/screenshots/portal-pages-rights.png)

- **Who adds pages under this page**: these people can make pages whose address starts with this page's address, such as `/dsp/instructions` under `/dsp`. The right also covers the pages further down that don't name anyone of their own.
- **Who moves this page**: these people can change its address, which places it under another page.
- **Who removes this page**: these people can remove it. The pages under it stay where they are.
- **Who edits this page** now covers the page's content and its properties: titles, layout, search and sharing, publication, keywords, tabs and its place in the menu.

A site has the same three choices for all its pages, on [Sites](/portal/console/sites/#who-may-add-move-and-remove-pages), where the first one also covers the top level. Left alone, they are **Only administrators**. A page can grant more than the site does for the pages beneath it, for example "the DSP staff add pages under `/dsp`". The closest page above that names anybody decides. If none does, the site decides.

Here's how the rights work together:

- **Moving** a page takes the right to move it, plus the right to add pages where it's going (under another page, or at the top level).
- Only administrators can move or remove the home page.
- A save is checked as a whole, against the rights of the person saving. If any change goes beyond those rights, the whole save is refused, naming the page and the missing right: "You may not move the page /dsp/b". Nothing is ever half done.
- **Only administrators** can change who sees, edits, adds, moves and removes a page, and who sees a block or tab on it. Other people can see these choices but can't change them, so nobody can grant themselves a right. A save that would show something to more people is refused, such as moving a block out of a restricted tab or lifting a tab's restriction. A block added to a restricted tab is as restricted as the tab. **Versions** and undoing a version are also for administrators only.
- The page editor offers each person only the forms they may send and the data models they may read. If they add a form or data model they can't use, the page refuses it by name. Ones the page already uses stay as they are.
- A chat block (an assistant or a website chat) gives the agent to everyone who sees the page. So a person can only add an agent they can already reach through a page they see. Any other agent is refused by name. The same goes for a website chat's agent for people who signed in, and its sign-in provider: a person can only name a provider that some page already names.
- Someone who can only move or remove a page sees its address and title in the page editor, and nothing else: no blocks, no rights and no preview. Moving it changes its address and nothing more.

**Pages** shows in the menu for everyone who holds at least one of these rights over at least one page. They see the pages they hold a right on, plus the pages above them, greyed out and without actions. **Edit**, **New page** (under a page), **Remove page** and the address field appear only where the person holds that right.

![The Pages screen of a person who is not an administrator: the DSP dashboard with its two pages under it, Edit and New page only where they hold the right, and no Menus, Fragments or Page templates.](../../../../assets/screenshots/portal-pages-editor-view.png)

## Write text

You write in a text block just as you would in a word processor. Select some text, then use the toolbar above it:

- **Bold**, **Italic**, **Underline**, **Strikethrough** and **Code**.
- **Heading 2**, **Heading 3** and **Heading 4**, and **Paragraph** for ordinary text. The page's title is its only top-level heading.
- **Bulleted list**, **Numbered list**, **Quote**, **Code block** and **Horizontal line**.
- **Link** adds a link to the selected text. Type its **Address**, which can be:
  - a page on the site, such as `/despre`
  - a web address (if you leave out `https://`, it's added for you)
  - an email address or a phone number, which opens an email or a call
  
  Tick **Open in a new tab** if you want that. Addresses the portal won't accept, such as the console's own, are refused with the reason.
- **Remove link**, **Undo** and **Redo**.

![A text block open in the page editor: the toolbar above its text, "Cine suntem" as a heading and two paragraphs; beside it, the page as visitors see it.](../../../../assets/screenshots/portal-rich-text.png)

If you'd rather work with the markup, **Edit as HTML** shows the text's HTML. It accepts whatever an [HTML block](/portal/sites/layouts/#an-html-block) accepts.

If a text uses markup the editor can't keep, such as a class, a table or a picture, it opens as HTML with a note, and it stays HTML. That way, nothing someone wrote by hand is ever rewritten. The same editor is used for [fragments](#fragments) and for content's [rich text](/portal/console/content/#write-an-entry).

## The portal's widgets

The portal comes with its own widgets, such as a listing, a poll or a calendar. You place each one in the page editor and set it up in a form, without writing any file by hand.

### Add one

1. In the part of the page where it should go, press **Add…**, then **Add a widget…**.
2. Under **The portal's**, choose the widget. It's added to that part of the page, or to that group. The apps' widgets are listed separately.
3. Open its row to see its settings.
4. Set what you need, then press **Save**.

If the widget can't work without a setting, such as the **Data model** of a **Listing**, you have to fill it in before you can save.

![The page editor with a Poll opened: its Time zone, Europe/Bucharest, and its Classes; beside it, the page as visitors see it.](../../../../assets/screenshots/portal-widget-poll-set.png)

### When one cannot be added

If the portal can't serve a widget, it's still listed, but you can't choose it. The list tells you why:

- **needs Keel**: the portal isn't connected to [Keel](/portal/sites/keel/#connect-keel). This applies to **My work** and **Work overview**.
- **needs a DMS**: the portal isn't connected to a [DMS](/portal/sites/documents/#connect-the-dms). This applies to **Documents** and **Document**.
- **needs an agent**: no suitable agent is set up yet. See [Assistants](/portal/sites/assistants/#connect-your-agents) to name agents. This applies to **Assistant** and **Website chat**.
- **one per page**: the page already has a **Website chat**. A page can hold only one, in any part or group.

### The widgets

Each widget has its own page in the guide, covering what people see and what each setting does.

- **Listing** shows a data model's records as a table. See [Listings](/portal/sites/listings/#place-a-listing).
- **Figures** shows a model's figures as tiles and bars. See [KPIs](/portal/sites/kpis/#show-them).
- **My work** shows each person the work Keel holds for them. See [Keel](/portal/sites/keel/#my-work).
- **Work overview** shows the headline figures of a Keel project. See [Keel](/portal/sites/keel/#the-overview).
- **Embedded content** shows another tool's page, such as a report, in a frame, from the addresses the site allows. See [Embedded content](/portal/sites/embedded-content/).
- **Notifications** shows each person's notifications. See [Notifications](/portal/sites/notifications/#where-people-find-them).
- **Comments** and **Rating** let signed-in people comment and give stars. See [Comments and ratings](/portal/sites/comments/#place-the-widgets).
- **Activity** shows posts, comments and published entries. See [Activity](/portal/sites/activity/#what-people-see).
- **Blog** shows the posts of one blog type. See [Show a blog](/portal/sites/blogs/#show-a-blog).
- **Blogs** shows the newest posts of several sites and libraries. See [Show several blogs](/portal/sites/blogs/#show-several-blogs).
- **Bloggers** lists who has blogged recently. See [Recent bloggers](/portal/sites/blogs/#recent-bloggers).
- **Forum** is a board of topics, or of questions and answers. See [Forums and Q&A](/portal/sites/forums/#place-a-forum).
- **Wiki** is a wiki, or a knowledge base. See [Wikis and knowledge bases](/portal/sites/wiki/#place-a-wiki).
- **Calendar** is a calendar of events. See [Calendars](/portal/sites/calendar/#what-people-see).
- **Announcements** shows what a site's editors want people to know. See [Announcements](/portal/sites/announcements/#what-people-see).
- **Poll** asks readers one question at a time. See [Place a poll](/portal/sites/polls/#place-a-poll).
- **Documents** shows the documents of a DMS folder. See [Show a folder](/portal/sites/documents/#show-a-folder).
- **Document** shows one DMS document and its versions. See [Show one document](/portal/sites/documents/#show-one-document).
- **Assistant** is a chat with one of your agents, for signed-in people. See [Assistants](/portal/sites/assistants/#connect-your-agents).
- **Website chat** is a chat with an agent for any visitor, and can give the people who signed in an agent of their own. See [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors) and [A chat for visitors who sign in](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in).

### Settings

![A Calendar opened in the page editor: Who adds events, The page's editors, with the note that they always may; Time zone; View, Month.](../../../../assets/screenshots/portal-widget-calendar-set.png)

- A setting left at its default isn't saved with the page, so the widget follows the portal's default.
- A setting that names something, such as a data model or an agent, gives you a list of what the portal has. A setting that takes several things, such as **Columns**, uses its default if you tick none. The row tells you what that default is.
- **Assistant** warns you that **Who sees this block** decides who can chat with the agent and use what it can do. Set it with that in mind.
- If the console has no settings for a portal widget, it says **Set in the site's files**, and the editor leaves the widget exactly as written.

### Remove one

For widgets people write in (**Comments**, **Rating**, **Activity**, **Forum**, **Wiki**, **Calendar** or **Poll**), **Remove** asks you to confirm first. What people wrote stays in the portal, but no page shows it anymore.

- A **Poll**, **Calendar**, **Wiki**, **Forum** or **Activity** widget keeps what people wrote in it to itself. A new one starts empty and never shows what was written in one you removed.
- **Comments** and **Rating** belong to the page, or to the entry the page shows, not to the widget. Put them back on the page and what people wrote shows up again.

### When a widget's setting is refused

If a save is refused because of a widget's setting, the problem is listed above the page. Press it to open the widget, where the problem also shows next to the setting. Nothing is saved until every problem is fixed.

## Move what a page holds

Drag a block or widget by its handle onto another one to put it in front of that one, or onto **Drop here** to put it at the end of a part. From the keyboard, use **Move up**, **Move down**, or **Move to** to send it to the end of another part.

If you switch to a layout that's missing one of the page's parts, whatever that part held moves to `main`, and the editor tells you.

## Fragments

A fragment is a piece of text you keep in one place and show on many pages, such as opening hours or a contact box. Change it once and every page that holds it changes too.

Each site lists its fragments below its pages. **New fragment** asks for:

- an id, such as `program`, in lower-case letters, digits and hyphens. It can't change once saved.
- a name and the text in each of the site's languages, written like a page's [text](#write-text).

**Edit** changes a fragment. In the page editor, **Add a fragment…** places one in a part of the page. It shows as **Fragment:** and its name, with nothing to fill in.

**Remove** takes a fragment off the site. If pages or templates still hold it, the confirmation names them, and the fragment can't be removed until you take it off them.

## Page templates

A page template is a starting point for new pages: a layout, plus what its parts hold.

- **Save as template**, in the page editor, saves the page's layout and blocks as a template. It asks for an id and a name in each language. The page's address and titles aren't included.
- When you make a **New page**, **Start from** offers the site's templates.
- **Remove** takes a template off the site. Pages made from it keep what they hold.

## Search

**Add a search box** puts the site's search in a part of the page: a box, with the results below it. See [Search](/portal/sites/search/) for what it finds, and for whom.

## Forms

**Add a form** puts one of the portal's forms in a part of the page. It offers the forms the site offers, up to five per page. People who aren't allowed to send the form don't see it. See [Forms](/portal/sites/forms/) to write a form and choose who can send it.

## Pop-up windows

A pop-up window opens over the page from a button or a link, and holds other blocks, usually a form. People stay on the page. The page behind is dimmed and can't be used until the window closes.

### A pop-up window block

1. In the part of the page where it should go, press **Add…**, then **Pop-up window**.
2. Open its row and write the **Window title**, once for each of the site's languages. It appears at the top of the window and is read out by screen readers.
3. Write the **Button text**, once for each language, to put a button on the page that opens the window. Without button text, the window opens only from a link to `#popup-` followed by the block's id, such as `#popup-feedback`. The row shows you the link to use.
4. Fill the window: press **Add…** inside its row, or drag a block into it. From the keyboard, **Move into pop-up window** moves a block in.

![The page editor with a pop-up window opened: its Window title in Romanian and in English, its Button text, and the link it opens from, #popup-feedback; beside it, the page as visitors see it.](../../../../assets/screenshots/portal-popups-block-editor.png)

- The editor asks for the title in every language. Once you write the button text in one language, it asks for it in every language too.
- A pop-up window can't hold another pop-up window. Put the second one next to the first.
- A window only shows if something in it shows to the person. If they can't send the form inside, the window disappears with it.
- A page shows up to five [forms](#forms), and forms in pop-up windows count toward that.

### A form that opens in a pop-up window

A form doesn't need a window block to open in a pop-up. Press **Add a form…**, open the form's row and tick **Open in a pop-up window**. The page then shows a button, and the form opens in a window over the page. **Button text** is set in each language. If you leave it empty, the button shows the form's name.

![The page editor with a form opened: Open in a pop-up window is ticked, and the Button text is "Ask us to call you" in Romanian and in English; beside it, the page as visitors see it.](../../../../assets/screenshots/portal-popups-form-editor.png)

### A listing's Add and Edit

A [listing](/portal/sites/listings/) normally opens its own small form for **Add** and **Edit**. To use one of the site's forms instead, choose it in the listing's row under **Add opens this form in a pop-up window**, **Edit opens this form in a pop-up window**, or both. **Add** or **Edit** then opens that form in a pop-up window. **Edit** fills in the record's values, in the fields whose **Key** matches the model's field name. If you leave a choice empty, that button keeps the listing's own window.

![The page editor with a Listing opened: the data model Requests, People may add records with Add opens this form in a pop-up window set to Add a request, and People may change records with Edit opens this form in a pop-up window set to Change a request.](../../../../assets/screenshots/portal-popups-listing-editor.png)

People who can't send the form don't get its button. The form's [steps](/portal/sites/actions/#close-a-pop-up-window) save the record and close the window.

### What people see

![A help page with two buttons, Ask us to call you and Leave feedback.](../../../../assets/screenshots/portal-popups-page.png)

The button opens the window over the page, with its title and a button to close it. Inside is whatever the page put there, here the feedback form.

![The Leave feedback window open over the dimmed page: its title, a close button and the form, filled in.](../../../../assets/screenshots/portal-popups-open-feedback.png)

- **Esc** or the close button, **Close the window**, closes it. **Tab** stays inside the window, and when it closes, focus returns to the button that opened it.
- If someone has typed into the form, closing the window asks "Discard your changes?". A window never closes while its form is being sent, and once the form is sent, it closes without asking.
- The form starts fresh each time the window opens.
- The form's thanks appear in the window, which stays open until the person closes it. The form's [steps](/portal/sites/actions/#close-a-pop-up-window) can close the window once the form is sent.

![A booking form's window after it was sent: the title Book a visit and the thanks, Thank you! Your visit is booked.](../../../../assets/screenshots/portal-popups-thanks.png)

On a listing set up this way, **Add** and **Edit** open the forms the page chose:

![The Requests listing as an administrator sees it: a search box, Add, and the requests with Open and Edit beside each.](../../../../assets/screenshots/portal-popups-listing-page.png)

![The Requests listing with an Edit window open: "Change a request" holds Andrei Popescu and the note Wants a second copy of the deed.](../../../../assets/screenshots/portal-popups-open-edit.png)

If you're a developer, see [Developer: Page layouts](/portal/developer/layouts/#a-pop-up-window).

## Display pages

A display page shows one entry at a time. Each published entry of a content type gets its own address: the page's address followed by the entry's. So a display page at `/stire` shows the entry `program-de-iarna` at `/stire/program-de-iarna`.

1. Make a page, such as `/stire`, and under **One entry at a time**, choose a type in **Shows one entry of**. To show a library's entries, choose a type *from* that library.
2. In a part of the page, under **Add content…**, choose **The entry shown here** to show the whole entry. To show a single field, such as its image in a wide part, choose it under **Part of the entry**.
3. Add anything else the page needs, such as a list of the newest entries alongside.

Here's what visitors get:

- The page takes the entry's title, in their language or else in the site's main language. Search engines and link previews see the entry's address, title and first image.
- The page's own address shows nothing. Only the entries' addresses do. In the page tree, it shows as `/stire/…`.
- A draft, or an address that matches no entry, shows the site's "page not found".
- Lists of that type on the site link each entry's title to its address.
- If another page on the site has the same address as an entry, visitors see that page.

The home page and personal dashboards can't be display pages, and a site can have one display page per type and library. Choosing **No entries** removes the parts that showed the entry. Choosing another type makes those parts show the whole entry. **Save as template** leaves them out, since a template isn't tied to a type of entry. **Preview** shows a display page with the newest published entry.

Apps on a display page are told the page's address, but not which entry it's showing.

## Personal dashboards

A page can be a personal dashboard that each signed-in person arranges for themselves. Under **Personal dashboard** in the editor, tick **People arrange this page for themselves**, then tick what they can add: the apps' widgets that need no settings, and the site's fragments.

Dashboards are only for signed-in people. If the page was open to everyone, ticking the box limits it to signed-in people.

On the page, people see **Customize this page**. There they can:

- move a section up or down, or to another part of the page
- remove a section
- add one of the sections the page offers
- go back to the page as you designed it

Each person's changes are theirs alone. If you add a section to the page later, it shows up for everyone, where you put it. If you take a section off the page, it disappears from everyone's dashboard. Each person can have up to 30 sections.

Sections on a dashboard don't have a menu on the page itself, so you set them up here, in the editor. An administrator viewing the portal as someone else sees that person's dashboard but can't change it.

## Preview before saving

**Preview** shows the page as you're editing it, before anything is saved, the way visitors would see it. Choose **Phone**, **Tablet** or **Desktop** to see it at that width, and pick the language. After more changes, press **Preview** again.

Only the portal's administrators can open a preview, and it lasts a quarter of an hour. A preview shows only what anyone may see, and search engines never see it. An app that isn't live yet shows as waiting.

If the page can't be shown as it stands, the editor lists what's wrong, just as it does when a save is refused.

## When a save is refused

- **Problems**: the save would break the site, so nothing is saved. The editor lists what's wrong. If a problem is in a [widget's setting](#when-a-widgets-setting-is-refused), pressing it opens the widget.
- **Someone saved this site meanwhile**: another administrator saved first. **Load the newest** shows the page as it is now. Your changes to it will be lost, so the editor asks you first.

**Remove page** takes the page off the site, after asking you to confirm. You can't remove the home page. To bring a removed page back, undo its version on [Versions](/portal/console/versions/).
