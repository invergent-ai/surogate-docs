---
title: Announcements
description: Tell everyone, people signed in, or chosen people and groups something for a while, wherever a site shows its announcements.
---

Announcements tell your site's readers something they should know for a while, such as a closed office or new opening hours. Each reader sees the ones meant for them, most important first.

## What people see

A visitor sees the announcements meant for everyone. An important one is marked and shown first:

![The announcements widget for a visitor: "Important: The city hall is closed on 1 December" with a red bar, then "New hours at the civil registry".](../../../../assets/screenshots/portal-announcements-visitor.png)

- To place the widget, go to [Pages](/portal/console/pages/#the-portals-widgets), add **Announcements** with **Add a widget…**, then adjust its settings in its row. **Announcements shown** sets how many appear at once: up to 3 by default, or any number from 1 to 10. The days and times editors enter are read in the widget's **Time zone**, which is Europe/Bucharest unless you choose another. Developers: see [Developer: Announcements](/portal/developer/announcements/#the-widget-on-a-page).
- Announcements belong to the site, so every announcements widget on the site shows the same ones. You can place the widget on the home page and on any other page too.
- A page with the widget is built separately for each reader and never cached, even for visitors.

## Read and dismiss

Readers see the current announcements meant for them, up to the widget's limit. Signed-in people can **Dismiss** an announcement to hide it for themselves; others still see it. Visitors can't dismiss announcements. If an editor changes an announcement later, it stays hidden for people who dismissed it.

## Write an announcement

The site's editors see **New announcement** and **Manage announcements** in the widget. **New announcement** opens this form:

![The New announcement form: Title, Text, how important it is, who it is for, when it starts and ends, and the box "Tell them by a notification".](../../../../assets/screenshots/portal-announcements-new.png)

An announcement has:

- a title of up to 200 characters, and a text of up to 2,000, with its line breaks kept;
- how important it is: **For information**, or **Important**, which is marked and shown first;
- who it's for: **Everyone**, visitors included; **People signed in**; or **Those chosen below**, one a line, up to 20. Write them the way [permissions](/portal/sites/permissions/) do: `user:<email>`, `group:<name>`, `organization:<name>/<name>` or `role:administrator`. A group or organization the portal doesn't have is refused;
- when it starts and, if it should stop on its own, when it ends. Give a day and a time in the widget's **Time zone** (Europe/Bucharest unless you choose another); a day without a time means 00:00 that day. If you leave these empty, it starts straight away and stays until an editor deletes it. An end must be in the future and no more than a year after the start.

**Manage announcements** lists all the site's announcements, 50 to a page, each with its state: **Scheduled**, **Shown now** or **Ended**. It's the only place where editors see announcements meant for other people.

![Manage announcements: three announcements, each with its state "Shown now", when it started, and Edit and Delete.](../../../../assets/screenshots/portal-announcements-manage.png)

From there, editors can change or delete an announcement. Before deleting, they tick a box to confirm it will be gone. A site can hold at most 500 announcements that haven't ended. If you give an ended announcement a new end, it counts towards that limit again.

If a save is refused, the widget explains what was wrong and reopens the form with what you wrote, kept as your draft for a week. If two editors change the same announcement, the second save is refused and kept as a draft the same way. If the announcement was deleted in the meantime, your text waits as a new announcement.

## Tell them

If a new announcement starts straight away, you can also send it as a notification: tick **Tell them by a notification**. The notification goes to the people named with `user:` and to members of the groups named with `group:`, as long as they may see the page, and it links to the widget's page. Everyone else sees the announcement only in the widget. If no one was notified, the widget tells you.

If those names add up to more than 100 people, the save is refused: name fewer people, or untick the box. If the portal has already sent as many notifications as it may this hour, the announcement is still saved and the widget tells you no one was notified.

## What happens to them later

When a person is erased from the portal, the announcements they wrote stay but lose their name, and the portal forgets what they dismissed. Their address is removed from every audience, and an announcement meant only for them is deleted. If they ask for their data, they get the announcements they wrote and the titles of the ones they dismissed.
