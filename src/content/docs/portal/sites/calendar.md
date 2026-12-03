---
title: Calendars
description: Give a page a calendar of events its editors or members keep, which people add to their own calendar apps.
---

The calendar widget puts a calendar of events on a page. People can browse it a month at a time or as a list of what's coming, open each event's own page, and add the whole calendar to their own calendar app.

## What people see

The calendar opens on a month, shown as a grid of weeks with each event on its day:

![A calendar widget on a page: the links Month, Coming up, New event and Subscribe (iCal), then November 2026 as a grid with the council meeting on the 26th, the mayor's weekly meetings on Tuesdays and the winter market on 5 and 6 December.](../../../../assets/screenshots/portal-calendar-month.png)

- Each calendar widget is a separate calendar, and its events belong to the widget. If you move it to another page or rename it in the site's configuration, its events stay behind. They come back if the widget returns.
- A page with a calendar is built separately for each person and never cached.
- Calendars go on the site's pages only. You can't add one to a person's dashboard.
- To place one, go to [Pages](/portal/console/pages/#the-portals-widgets), add **Calendar** with **Add a widget…**, then adjust its settings in its row. **Time zone** is the zone it shows times in: Europe/Bucharest unless you choose another, such as UTC. **View** sets how the calendar opens: **Month**, or **Agenda**, the list of what's coming. Developers: see [Developer: Calendars](/portal/developer/calendar/#a-calendar-on-a-page).

## Read it

**Month** shows a month as a grid of weeks, starting on Monday, with **Previous month** and **Next month** to move around. An event that lasts several days appears on each of them. **Coming up** lists the next 50 events within a year, starting with any already under way. Times are in the calendar's time zone, which the calendar shows.

![The Coming up list: the council meeting on 26 November at 18:00 in the Council hall, the winter market on 5 December, and the winter concert on 12 December.](../../../../assets/screenshots/portal-calendar-agenda.png)

An event's page shows when it starts and ends, where it is, its description and how it repeats. For a repeating event, it also lists the next days it happens. An event keeps the time zone it was created in, so if the calendar's zone changes later, the event's page tells you which zone its times are in.

**Add to my calendar** downloads the event as a file that calendar apps can open. For a repeating event, the file holds each occurrence over the next two years as a separate entry.

![The page of an event that repeats every week: its first day, "Every week", where it is, the next five days it happens, Add to my calendar, and for an editor Edit, Delete the event and Skip a day.](../../../../assets/screenshots/portal-calendar-event.png)

## Add events

People who may add events see **New event**. By default that's the site's editors and those who [edit the page](/portal/sites/permissions/). You can instead let everyone signed in who may see the widget add events, which turns it into a calendar its members write together. Choose **Everyone who sees it** or **The page's editors** under **Who adds events** in the widget's row on [Pages](/portal/console/pages/#the-portals-widgets). Developers: see [Developer: Calendars](/portal/developer/calendar/#a-calendar-on-a-page).

![The New event form: Title, All day, the start and end day and time, Where, Description, and how the event repeats.](../../../../assets/screenshots/portal-calendar-new.png)

An event has a title of up to 200 characters, a place of up to 200 and a description of up to 5,000. It starts and ends on a given day and time, or lasts whole days if you tick **All day**. An event can last at most a year, and must fall between 1970 and 2100.

An event can repeat daily, weekly, monthly or yearly, every 1 to 99 days, weeks, months or years. It can repeat for ever, until a given day, or a set number of times, up to 1,000. It keeps its time of day when the clocks change. A monthly event on the 31st skips months that don't have one, and a yearly event on 29 February happens only in leap years.

To leave out one occurrence of a repeating event and keep the rest, its writer picks the day under **Skip a day**. Skipped days are listed under **Days skipped**, each with **Bring back**. Changing how often the event repeats brings all the skipped days back.

On a calendar its members write, each person can change and delete only the events they added, while editors can change any of them. Deleting an event deletes all its repeats, after the writer ticks a box to confirm.

If a save is refused, the calendar explains what was wrong and reopens the form with what you wrote, kept as your draft for a week. If two people change the same event, the second save is refused. The form then shows the event as currently saved next to your draft, so you can bring the two together. If the event was deleted in the meantime, your text waits as a new event. **Discard the draft** throws a draft away.

Each person can add up to 60 events an hour, and a calendar holds at most 5,000.

## Add it to a calendar app

**Subscribe (iCal)** links to the calendar's address for calendar apps. Copy the link's address, then add it as a subscription in Google Calendar, Outlook or Apple Calendar. The subscription shows the calendar's events for the next two years, plus up to a thousand from the past year. The portal asks apps to check for changes every hour, though some, such as Google Calendar, check less often. The address works for everyone who may see the page, which on a public page means anyone at all.

A calendar app can't sign in, so on a page only some people may see, editors use **Share by a private address** instead. The portal shows the address once, and it opens the calendar for anyone who has it, so treat it like a password.

**Make another private address** replaces the old one, and **Stop sharing** ends it without a replacement. Both ask the editor to tick a box confirming that the current address will stop working, because every app subscribed with it stops receiving the calendar.

## What happens to them later

When a person is erased from the portal, the events they added stay on the calendar without their name, and their drafts are deleted. If they ask for their data, they get the events they added, with their places and descriptions.
