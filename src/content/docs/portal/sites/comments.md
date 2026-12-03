---
title: Comments and ratings
description: Let people signed in comment on a page or a content entry, answer each other, rate it from 1 to 5, and flag what should not be there.
---

Two widgets let your readers talk back. With comments, signed-in people write, reply to each other and flag comments. With rating, they give a page from 1 to 5 stars.

Both work on an ordinary page and on a page that [shows one entry](/portal/sites/content-types/) of a content type. On an entry's page, the comments and rating belong to the entry rather than the page. An entry shown on several sites gets separate comments and a separate rating on each site, moderated by that site's moderators.

## What people see

On a page that shows a news entry, the widgets sit below the text. The rating shows the average number of stars, how many people rated, and your own stars. The comments section has a form for writing a comment, and each comment has **Reply** and, for its author, **Delete**:

![A news entry's page below its text: "Rating: 4 / 5 (1)" with the person's own 4 stars and the Rate button, then "Comments (2)" with a form to write one, a comment, and its answer indented under it.](../../../../assets/screenshots/portal-comments-entry.png)

- Visitors can read the comments and are asked to sign in to join in.
- Each comment and reply shows who wrote it, with their handle, and when.
- Comments and rating belong to the page, or to the entry the page shows. See [Place the widgets](#place-the-widgets).

## Place the widgets

You place the two widgets on a page, such as a content type's display page. By default a comment appears as soon as it's written, and moderators can hide or delete it afterwards. You can instead make comments wait until a moderator approves them. The comments widget shows the newest comments first, each with its replies: 50 comments by default, or any number from 1 to 100. Older comments aren't shown.

The rating widget has no settings. A page with either widget is built separately for each person and never cached. If a page meant to show an entry is opened without one, the widgets show nothing.

On [Pages](/portal/console/pages/#the-portals-widgets), add **Comments** and **Rating** with **Add a widget…**. **Rating** has its row, but no settings. **Comments** has two:

- **New comments**: **Shown at once, moderated after**, or **Wait for a moderator**.
- **Comments shown**: 50 by default, or any number from 1 to 100.

Developers: see [Developer: Comments and ratings](/portal/developer/comments/#comments-and-a-rating-on-a-page).

## Write and answer

Visitors can read the comments and are asked to sign in. Signed-in people who may [see the page](/portal/sites/permissions/) can write comments of up to 4,000 characters, shown as plain text with their line breaks kept. They answer a comment with **Reply**. Replies go one level deep, under the comment they answer, oldest first. An administrator viewing the portal as someone else can read the comments but can't write.

When someone replies to a comment, its author gets a [notification](/portal/sites/notifications/) in the site's language that leads to the reply. If the reply is waiting for a moderator, they're told once it's approved. Nobody is notified about their own replies, and nobody gets more than 10 reply notifications an hour.

A comment waiting for a moderator is visible only to its author and the moderators, marked as waiting. Each person can have 5 comments waiting at a time.

## Name someone

To mention someone in a comment or an [activity post](/portal/sites/activity/), type `@` and their handle, such as `@ana.pop`. The page shows each author's handle next to their name, and an administrator can see and change it on the person's [page in the console](/portal/console/users/#handle). Each `@handle` is highlighted on the page.

Each person you mention gets one [notification](/portal/sites/notifications/), in the site's language, that leads to the comment. The rules:

- only people who may see the widget the comment was written in and whose account is active are told, and never the writer;
- only the first 10 names in a comment are told;
- for a comment waiting for a moderator, people are told only once it's approved;
- the author of the comment being replied to is told about the reply only, not about the mention as well;
- one person's comments and posts can notify the people they mention at most 20 times an hour, and nobody gets more than 10 mention notifications an hour.

An `@` inside a word or an email address, as in `ana@example.ro`, doesn't mention anyone.

## Delete and flag

People can delete their own comments. A comment with no replies disappears from the page. One that others replied to stays in place as **Comment removed**, with no text and no author, so the replies keep their place. Authors can't delete a comment a moderator has hidden.

If people think a comment shouldn't be there, they can flag it and say why. Each person can flag a comment once, and never their own. A flagged comment goes to the [moderation queue](/portal/console/moderation/) and stays on the page until a moderator decides. If a moderator dismisses someone's flag, they can't flag that comment again.

## Rate

The rating widget shows the average number of stars and how many people rated. Signed-in people can give from 1 to 5 stars, see their own rating and change it. Each person counts once.

## Limits

Each person can write up to 10 comments a minute and 20 a day on one page or entry, and flag up to 20 comments an hour. Comments they deleted still count. A page or entry holds at most 500 published comments and takes no more after that. If someone writes too fast, the widget asks them to wait a moment.

## What happens to them later

- Deleting a content entry deletes its comments and ratings.
- Renaming a page or taking it off the site leaves its comments behind. They come back if a page appears at the same address.
- When a person is erased from the portal, their comments, flags and ratings are deleted, along with the notifications that told others about their replies or mentions. Their comments that others replied to stay with no text and no author: as **Comment removed**, or still hidden if a moderator hid them. If a person asks for their data, they get their comments and ratings.
