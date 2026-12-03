---
title: Notifications
description: Tell people of the portal something from a form or a job; they find it on the site, in the console, by email and in their browsers when they choose.
---

A notification tells one person something: a title, a few words, and a page of the portal it leads to. Forms and jobs send them, for example to tell the clerks that someone wrote to the city hall.

Notifications are kept for 90 days, and each person keeps their newest 500.

## Where people find them

**On the site.** A page can show a person their notifications. The heading counts the unread ones, and opening one marks it read and takes the person to its page. The widget shows the newest 5, or any number from 1 to 20 that you set in **Notifications shown**.

![The notifications widget on a site page: "Notifications 2", with two messages, each with its title, its words and when it came.](../../../../assets/screenshots/portal-notifications-widget.png)

Only signed-in people see their notifications. Visitors see nothing, and neither does an administrator who is viewing the portal as someone else. A page with this widget is built for each person and never cached.

To add it, go to [Pages](/portal/console/pages/#the-portals-widgets), add **Notifications** with **Add a widget…**, then set **Notifications shown** in its row. Developers: see [Developer: Notifications](/portal/developer/notifications/#the-widget-on-a-page).

**In the console.** The bell at the bottom of the menu shows how many are unread. Press it to read them, open one, or choose **Mark all read**.

![The console with the notifications panel open: two new messages and the Mark all read button. The bell at the bottom of the menu shows 2.](../../../../assets/screenshots/portal-notifications-bell.png)

**By email and in the browser.** On [My account](/portal/console/account/#notifications), each person chooses whether their notifications also arrive by email, and can turn them on in the browser they use.

![The Notifications section of My account: the switch for email and the notifications in this browser.](../../../../assets/screenshots/portal-account-notifications.png)

- **By email.** This stays off until the person turns it on. The email's subject is the notification's title, and the body has its words and link. Emails go out only when your install sends email, and only within the portal's hourly email allowance. When the install sends no email, the switch is off and says why, as in the screenshot above.
- **[In the browser](/portal/console/account/#notifications-in-this-browser).** Each notification also pops up on that device as a normal browser notification, with its title and words. Clicking it opens the notification's page and marks it read. This works only when your install sends notifications to browsers, through the browsers' own push services.

## Send one

A [form](/portal/sites/forms/) or a [job](/portal/sites/jobs/) sends notifications. Each one has:

- who it goes to;
- a title of up to 200 characters;
- a page of the portal to open, such as a request's page;
- optionally, some words, up to 2,000 characters.

The link must point to a page of the portal. A link to another site is refused when the site is checked, and dropped if the notification is put together while the run is going. Like an email a form sends, a notification goes out only once the run ends well. If the run fails, no one is told.

In the console, add a **Send a notification** step to a form's [**Steps**](/portal/console/forms/#steps) or to a [job](/portal/sites/jobs/). Developers: see [Developer: Notifications](/portal/developer/notifications/#a-forms-message-to-the-clerks).

You can send to people of the portal, by their id or their email, and to groups. Anyone who isn't a person of this portal (people of another portal, service accounts, disabled people, unknown emails) is skipped without a word. A notification reaches at most 100 people, and anyone past that is left out.

How many go out is capped:

- A run sends at most 5 notifications. A run for a visitor, such as a public form sent by someone not signed in, sends at most 2.
- Visitors' runs share an allowance of 200 notifications an hour.
- One form or job sends at most 1,000 an hour, and a portal at most 5,000.
- An endpoint sends no notifications.

A job can also ask an [agent](/portal/sites/actions/#ask-an-agent) a question and send the answer to the people concerned.
