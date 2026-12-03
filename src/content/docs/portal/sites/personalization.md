---
title: Personalization
description: Group people into segments by who they are, the pages they visited or how they visit, and show some blocks of a page, or a group of them, only to a segment.
---

A page can show different blocks to different people. A town hall might show "Pay your taxes online" to signed-in residents, a short welcome to everyone else, and an "Install the app" banner to visitors on phones.

It takes two steps. First make **segments**, which are groups of people defined by rules. Then choose who each block is shown to.

## Segments

In the console, **Segments** lists the tenant's segments and how many people with an account are in each one right now. Press **New segment** to make one:

- **Name**, in each language, and an **Id** (blocks refer to the segment by it).
- **Holds people who meet** **All the rules** or **Any of the rules**.
- **Rules**, one per row. Each rule is one of these kinds:
  - **Signed in**: signed in, or not signed in.
  - **In the group**: one of the portal's groups, including groups kept by a directory or SCIM.
  - **Role**: administrators.
  - **In the organization**: an organization. This includes the people of every organization under it.
  - **A field of theirs**: one of the [user fields](/portal/console/users/) *is*, *is not*, *contains* (text), *is more than* or *is less than* (numbers and dates), *is filled in* or *is empty*. Text matches regardless of upper or lower case.
  - **Pages they visited**: a page of a site that remembers pages, or any page under it (the home page `/` counts on its own), visited at least a given number of times in the last given number of days (up to 395). See [Remembered pages](#remembered-pages).
  - **The page's language**.
  - **Their device**: a phone, a tablet or a computer. An iPad that asks for desktop sites counts as a computer.

The language and device rules also work for visitors who aren't signed in. Every other rule needs a signed-in person.

The count on **Segments** covers people with an account. It is exact, except when a segment depends on the language or device of the page being shown, or on the pages people visited. Then it reads "up to" or "at least".

You can't remove a segment while blocks are shown to it: change those blocks first.

## Show a block to a segment

In the page editor, open a block's row and pick an option under **Show to**:

- **Everyone who may see it**, by default;
- **Only these segments**: people in any of the segments ticked;
- **Everyone except these segments**.

A group of blocks works the same way, for all the blocks inside it. This is how you give a page variants: put each variant in a group shown to its segment, plus one more group shown to everyone except those segments. Someone in two segments sees both groups, so if only one variant should show, make segments that don't overlap.

**Show to chooses what people are shown, not what they may see.** The text of a block shown only to a segment still belongs to the page. For anything that must stay hidden, use **Who sees this block** (see [Who sees and who edits](/portal/console/pages/#who-sees-and-who-edits)). Search never finds the text of a block shown only to some segments.

## Remembered pages

A site remembers the pages signed-in people visit only if you turn it on. In **Sites**, open the site, and under **Personalization** tick **Remember the pages signed-in people visit**. From then on:

- Each page a signed-in person opens is counted once per view, per day, by the page's own path: the home page by its path, an entry by the display page that shows it. Visitors who aren't signed in are never remembered, and neither is an administrator viewing the portal as someone else.
- Days are calendar days in UTC, so "the last 1 day" means since midnight UTC.
- Visits are kept for 13 months, then removed. Turning the setting off removes what the site kept as soon as the change is live. If a segment's **Pages they visited** rule names a site's pages, that site can't stop remembering until the rule is changed or removed.
- A segment's **Pages they visited** rule can use what the site remembers.

**Tell your people.** Remembered pages are personal data, so mention them in your privacy notice. Each person can see the pages kept for the last 30 days on their account page (**My account**, **Pages you visited**). There they can clear them, or stop sites remembering their visits, which removes what was kept at once. A person's data export lists the pages kept, and erasing the person removes them.

An administrator can see a person's segments and the pages they visited on the person's page under **Users**: **Profile**, **Show the profile**. Every look is recorded in the audit log.

## Recommended pages

On a site that remembers pages, you can place **Recommended pages** with the page editor (it's among the portal's widgets). It shows a short list of the site's pages a person may want to read next. The list is titled **Recommended for you** unless you write another **Title**. Set how many pages it lists with **Pages shown**: up to 10, and 5 by default.

- For a signed-in person who lets sites remember their pages: first the pages visited by other people who visited the same pages, leaving out the ones this person already visited, then the site's most visited pages.
- For anyone else, including someone viewing the portal as a person: the site's most visited pages, the same for every visitor.
- It lists only pages the person may see. It never lists a personal dashboard, a page that shows entries, or the page they're on. Entries themselves aren't recommended.
- **Privacy.** The list everyone sees includes a page only if at least ten people visited it in the last 30 days. "People like you" are found only through pages at least ten others visited, there must be at least twenty such people, and each page suggested must have been visited by at least five of them. Otherwise the person gets the list everyone sees. A site recommends nothing until it remembers the pages of twenty people. A person's list changes at most every ten minutes. On a site where anyone can make an account, someone who makes many accounts could still learn a little about what others visit, so weigh that before placing the widget there.
- The list stays empty until there is enough to recommend.

## Pages and caches

Shared caches never keep pages for signed-in people. For visitors, a page is cached as usual, unless it shows a block to a segment with a device rule. Then it is built for each visitor and never cached. So a busy public page loses its place in the cache as soon as it has a block for a segment with a device rule.

## Limits

- Up to 100 segments, each with up to 20 rules. A block can be shown to up to 10 segments.
- You can show blocks to segments on pages and page templates. This doesn't apply to the blocks people add to their own dashboards. On a dashboard, a person can arrange a block shown to segments only if it is shown to them.
- The count on **Segments** counts up to 50,000 people. Past that, it says "at least".
