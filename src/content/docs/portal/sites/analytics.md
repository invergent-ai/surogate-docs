---
title: Analytics
description: Count a site's visits and page views, see where visitors come from, and ask their consent before recognising them again.
---

Switch on **analytics** and the console shows you which pages people read, where their visits start, where they come from and what devices they use.

The portal counts a site's visits and page views and sends them to the install's own analytics service, [Matomo](https://matomo.org), which keeps everything on the install's servers. Analytics works once the install's operator has set it up. Until then, the site's settings tell you it isn't available.

## Turn it on

In the console, open **Sites**, then **Settings** on a site. Under **Analytics** you'll find three switches:

- **Count this site's page views** turns analytics on. The first save creates the site's place in the analytics service, and from then on its pages are counted.
- **Ask visitors' consent to recognise them on later visits** shows visitors a short question, with **Yes** and **No** given equal weight. Only people who answer yes are recognised when they come back.
- **Recognise signed-in people who consent, by a code of their account** counts a signed-in person who said yes as the same visitor on every device. The service gets a code made from their account, never their name, email or id. This one only works when you also ask for consent.

## What is counted, and what never is

- **No cookie** is set without consent. With consent, and only while an [experiment](/portal/sites/experiments/) runs, the portal sets one cookie for the site. It holds the same random code, so the visitor keeps seeing the same version of the experiment. The cookie lasts a day, each page renews it, and it goes as soon as the visitor says no.
- **Without consent**, visits are counted but nobody is recognised again. The same person on two days counts as two visitors.
- **With consent**, the browser keeps a random code for the site, and the visitor is recognised on later visits. Consent is per site: the site's other settings, and other sites on the same address, ask on their own.
- A browser that asks not to be tracked (Global Privacy Control, Do Not Track) is never asked and never recognised.
- Page addresses are counted without anything after `?` or `#`, because that is where search terms or someone's email could sit. The portal's own pages (signing in, resetting a password, the console) are never counted. Neither are previews, robots, or the console's own views of a page.
- When a visitor arrives from another site, the portal keeps that site's address without its query.

**Let visitors change their mind.** Put a link to `#portal-consent` on the site, such as **Privacy choices** in its footer. It asks the question again and forgets the earlier answer.

## The report

On **Sites**, a site with analytics turned on has an **Analytics** button. Pick a day, a week, a month or a year (today, unless you choose a date), and you'll see:

- **Visits**, **Visitors**, **Page views**, how many **left after one page**, and the average **time on site**;
- the visits for each of the last 30 days;
- **Pages**, with their visits and views; **Where visits start**; **Where visitors come from** (search engines, other websites, typed in, campaigns); **Websites linking here**; **Search engines**; **Devices**.

The numbers are at most a minute old. If page views couldn't reach the analytics service recently, or some were dropped while it couldn't take them, the report tells you.

## Limits

- Only administrators see the report.
- Visitors' countries aren't counted yet.
- Turning analytics off stops the counting. What was already counted stays in the analytics service, and turning it back on carries on from there. Removing a site leaves its counts behind, and a new site with the same name starts from zero.
