---
title: Experiments
description: Try versions of a page's blocks on the people who agreed to it, count who then reaches a page or sends a form, and keep the version that does best.
---

Show people different versions of some blocks, count which version leads more of them to a goal, and keep the winner.

The goal is a page they open or a form they send. Say a town hall has two versions of its "Pay your taxes online" banner. It shows each to half of its visitors and keeps the one after which more people open the payment page.

## Make an experiment

In the console, **Experiments** lists the tenant's experiments and whether each one is running. **New experiment** makes one. You give it:

- a **Name** in each language, and an **Id** (blocks refer to the experiment by it).
- **Versions**: 2 to 5. The first is the control, what people see today. Each version's **Weight** is its share of people: 1 each splits them equally, while 3 and 1 shows the second version to a quarter of them.
- a **Goal**: **Opening a page** or **Sending a form**. The goal page cannot show the experiment itself.

An experiment runs on one site, because people agree to be counted site by site. All its blocks are on that site, and its goal page is a page of that site. A form only counts when it is sent from that site.

Next, in the page editor, open each block or group that makes up a version, and under **Experiment** choose the experiment and its **Version**. A version can be a group of blocks, or nothing at all: a version with no blocks tests what happens when you show nothing. While blocks belong to a version, it keeps its id and can't be removed until you change them.

## Who is in it

**Only people who accepted the analytics question** on a site that asks it take part and are counted, whether they're signed in or not. Turn on [analytics](/portal/sites/analytics/) with **Ask visitors' consent** on each site where people should take part. Everyone else, and staff, see the first version and aren't counted.

A person sees the same version on every visit and every page. They're recognised by the cookie their consent allows, so signing in halfway through changes nothing. The page where they say yes still shows the first version; from the next page on, they see their own. The cookie lasts a day and each page renews it. Saying no, or reopening the question, removes it at once.

For each person, the portal keeps a code made with the install's key from who they are, the version they saw, and when they reached the goal. It never keeps their name, address or account. The code is part of a signed-in person's data export and is erased with them. All of it goes 13 months after they saw the experiment, and 30 days after the experiment is removed.

## Run it

- **Start the experiment**, then **Save**. From then on, each person taking part sees their version. The portal records when it started. Versions and weights can't change while it runs.
- **End the experiment**, choose the **Version to keep** (or none, to show the first), then **Save**. Everyone now sees that version, and nobody is counted any more.
- **Start again** counts from scratch, including the same people.

A page that shows a running experiment, or is its goal page, is built for each visitor and never kept in shared caches. On a busy public page, that costs some speed while the experiment runs.

## Results

The experiment's page shows, for each version, how many people saw it, how many reached the goal, and the rate.

Each version is compared with the first once both have at least 100 people, with at least 5 who reached the goal and 5 who didn't. You see how much higher or lower its rate is, and how sure the portal is that the difference is real. With more versions, a difference has to be surer to count. **Likely better so far** marks a version whose rate is higher with 95% certainty or more, and only after the experiment has run for a week. Let it run through whole weeks of visitors before you decide.

## Limits

- At most 20 experiments, each with 2 to 5 versions.
- Search only finds the text of an experiment's blocks after it has ended, and only the version everyone sees.
- Previews show the first version.
