---
title: Forums and Q&A
description: Give a site a forum where people start topics and answer each other, or a Q&A where answers are voted on and the best is accepted.
---

A forum gives your site a board where signed-in people start topics and answer each other. On a Q&A forum, people vote answers up, and whoever asked accepts the answer that solved it.

## What people see

The forum lists its topics, with a form for starting a new one. On a Q&A forum, a question with an accepted answer is marked **Answered**:

![A Q&A forum on a page: the form "Ask a question" with Title and Your message, and two questions, one marked Answered with 2 answers and one with none.](../../../../assets/screenshots/portal-forum-list.png)

A topic opens on the same page, showing its message, then its answers, then a form for answering. On a Q&A forum, each answer shows its votes, and the answer that solved the question is marked **Accepted answer**. Moderators also see **Pin**, **Lock** and **Delete the topic**:

![An open question: its message, the buttons Pin, Lock and Delete the topic for a moderator, the accepted answer marked Accepted answer, a second answer with Accept this answer, and a form to answer.](../../../../assets/screenshots/portal-forum-topic.png)

## Place a forum

A forum is a widget you place on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Forum** with **Add a widget…**, then adjust its settings in its row:

- **Kind**: **Discussions**, for topics people talk about, or **Questions and answers**, for questions and their answers. The default is Discussions. If you change it later, only topics started afterwards are affected; each topic keeps the kind it started with.
- **New topics and replies**: **Shown at once, moderated after** shows a topic or answer as soon as it's written. **Wait for a moderator** holds it until a moderator approves it.
- **Topics per page**: 20 topics a page by default, or any number from 1 to 50.

Developers: see [Developer: Forums and Q&A](/portal/developer/forums/#a-forum-on-a-page).

Each forum widget is a separate board, so two forums keep their topics apart, whether they're on one page or two. A page with a forum is built separately for each person and never cached.

Topics belong to the widget where they were started. If you move the widget to another page or rename it in the site's configuration, its topics stay behind. They come back if the widget returns.

## Topics and answers

The forum lists pinned topics first, then the most recently answered. Each shows its author, its number of answers and when it was last answered. Press a topic to open it on the same page: its message first, then its answers, 50 to a page. **All topics** takes you back to the list.

Visitors can read the topics and are asked to sign in. Signed-in people who may [see the widget](/portal/sites/permissions/) can start topics (a title of up to 200 characters and a message of up to 10,000) and answer them, in plain text with line breaks kept. They can mention others with `@` and their handle, as in [comments](/portal/sites/comments/#name-someone).

When someone answers a topic, the person who started it gets a [notification](/portal/sites/notifications/) that takes them to the answer.

People can delete their own topics and answers and flag other people's, just as with [comments](/portal/sites/comments/#delete-and-flag). A topic with no answers disappears when its author deletes it. One that others answered stays so their answers aren't lost, shown as **Topic removed** with no title, text or author, and it takes no new answers.

## Questions and answers

On a Q&A forum:

- Each answer shows its votes. Signed-in people can vote an answer up once (never their own) and take their vote back.
- The person who asked, or a moderator, can accept an answer. It then shows first, marked **Accepted answer**, and its author is told. The other answers follow, most votes first.
- A question whose accepted answer people can see is marked **Answered** in the list.

## Moderate a forum

The site's [moderators](/portal/console/moderation/#who-moderates) see a topic's **Pin**, **Lock** and **Delete the topic**:

- **Pin** keeps a topic at the top of the list.
- **Lock** closes a topic. It keeps its answers but takes no new answers, votes or acceptance, and shows that it's locked.
- **Delete the topic** deletes it with all its answers.

Topics and answers that are waiting, flagged or hidden appear in the [moderation queue](/portal/console/moderation/) as **Forum on** followed by the page and the topic's title. Hiding a topic's first message hides the whole topic, and deleting it deletes the topic. A topic waiting for a moderator is visible only to its author, marked as waiting.

## Limits

Each person can start up to 5 topics an hour and write up to 50 messages a day in one topic. The [comments](/portal/sites/comments/#limits) limits on how fast someone writes apply too. A topic takes at most 1,000 answers. Each person can vote, or take a vote back, up to 10 times a minute.

When a person is erased from the portal, their topics with no answers are deleted. Topics that others answered stay for those answers, with no title, text or author. Their votes are taken back.
