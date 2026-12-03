---
title: Polls
description: Ask a page's readers one question at a time, and show the results as the poll says.
---

A poll asks your readers one question with two to ten answers. Each signed-in person votes once, and you decide when they see the results.

## What people see

A signed-in person who can see the page picks an answer and presses **Vote**. While the poll is open, they can press **Change my vote** to pick another answer. The results show how many votes each answer has and its share of the total:

![A poll on a page for a person signed in: the question "What should the city hall do first?", four answers with the first chosen, the Change my vote button, and under it each answer's votes and share, with "your vote" next to the first.](../../../../assets/screenshots/portal-poll-admin.png)

A visitor who isn't signed in sees the question and a link to sign in. This poll always shows its results, so the visitor sees them too:

![The same poll for a visitor: the question, the four answers, "Sign in to vote." and the results.](../../../../assets/screenshots/portal-poll-visitor.png)

People who [edit the page](/portal/sites/permissions/) also see **New poll** and **Past polls**.

## Place a poll

A poll is a widget you place on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Poll** with **Add a widget…**, then set **Time zone** in its row. The poll reads its closing time in this zone. It is Europe/Bucharest unless you choose another. Developers: see [Developer: Polls](/portal/developer/polls/).

Each poll widget keeps its own polls, and they stay with the widget. If you move the widget to another page, or rename it in the site's configuration, its polls stay behind. A page with a poll is built fresh for each reader and is never cached.

## Open a poll

People who [edit the page](/portal/sites/permissions/) see **New poll**:

![The New poll form: Question, Answers one a line, when the results are shown, when the poll closes, and the button Open the poll.](../../../../assets/screenshots/portal-poll-new.png)

Fill in:

- the question, up to 300 characters;
- 2 to 10 answers, each on its own line and each up to 200 characters. Each answer must be different, and answers that differ only in capital letters count as the same;
- when the results are shown: **Always**, **Once a person votes**, or **Once the poll closes**;
- when the poll closes, as a day and a time in the widget's time zone. It must be in the future and within a year. A day with no time means 00:00. Leave it empty and the poll stays open until an editor closes it.

Only one poll is open at a time. If you open a new poll while another is open, you tick a box to confirm that the open one will close, and it moves to **Past polls**. You can't change a poll once it's open: close it and open a new one. You can **Close the poll** at any time. You can also **Delete the poll** along with its votes, after you tick a box to confirm. A widget keeps up to 200 polls, so delete old ones from **Past polls** to make room for more.

If the poll can't be opened, the widget tells you what was wrong and reopens the form with what you wrote. It keeps what you wrote for a week.

## Vote

Signed-in people who can see the page pick an answer and press **Vote**. While the poll is open, **Change my vote** replaces their answer. Visitors see the question and a link to sign in. Once the poll closes, it takes no more votes.

When no poll is open, the widget shows the latest one with its results. Before the first poll, it says that no poll is open.

## Results

Results show each answer's votes and share. Until the poll's setting allows it, the results aren't in the page at all. A poll set to **Once a person votes** shows each person the results after they vote. A poll set to **Once the poll closes** shows them after it closes. Closed polls show their results to everyone, and editors always see them. Nobody can see who voted for what.

**Past polls** lists the closed polls with their results, 20 to a page. Everyone who can see the widget can open it.

## What happens to them later

When a person is erased from the portal, their votes still count but are no longer linked to them, and their drafts are deleted. If a person asks for their data, it includes the answers they gave.
