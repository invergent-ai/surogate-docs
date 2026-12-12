---
title: Notification settings
sidebar:
  label: Notification settings
---

For administrators: choose which notifications the DMS writes, who is told besides the usual people, and what the e-mail says. The page needs the permission **Manages notifications**, which the Archive administrator holds.

Open **Notification settings** in the Administration section. A change holds from the next event, for everyone, and is recorded in the [audit log](/dms/admin/audit-log/). If your institution has no mail server set up, the page says "E-mail is not set up on this installation, so notifications are only in the app. The settings below hold once it is." Set it up first on the [E-mail](/dms/admin/email/) page.

## The kinds

The page lists every kind of notification, in three groups: **Work of the person** (a mention, signatures asked, signed, refused, completed, cancelled or due soon, a registration assigned, paper handed over to a person, a loan that is overdue, a signed scan that differs), **Signatures** and **System** (integrity incidents and checks, the audit log, alerts of unusual activity, and a report that ended). **Details** opens a kind's row and **Hide details** closes it.

The kinds about a person's own work go to the people the event names, and nobody can be added. **Paper is handed over to a person** goes to the receiving person, to the head of a receiving unit (or everyone holding a post in it when it has no head) and, for the archive, to the people who manage the physical archive; never to the person who handed the paper over. **A loan is overdue** goes to the person who lent the dosar and the person who holds it, once, the morning after the return date, and waits while the kind is switched off. The system kinds go to the people who hold the permission for the whole institution.

## The two switches of a kind

- **Written.** A kind that is off is not written at all: no line in the app, no e-mail, for anybody. Switch off only what your institution does not want to hear about.
- **Sent by e-mail.** Whether the notification also goes to the person's mailbox. The line in the app is written either way.

Each person can also switch a kind off for themselves, under **By e-mail** on their Notifications page ([Comments and notifications](/dms/work/comments/#notifications-in-your-mailbox)). Their choice never turns on a kind you switched off.

## Who is told

Under **Recipients**, the system kinds have two more choices:

- **Tell the usual recipients.** Off leaves only the extra recipients.
- **Extra recipients.** **Add a recipient** names a person who is told besides the usual ones, for example a security officer who is not an administrator. An extra recipient must hold a permission of this kind for the whole institution; one who loses it is no longer told, and the page still lists them so you can take them off. An alert about a person never reaches that person.

A scheduled report goes to the people the saved report names, so nobody can be added there.

## The text of the e-mail

Each kind has a default subject and message, in Romanian and in English, and the mail goes in the language of the person it is sent to. Under **E-mail text**, choose **Romanian** or **English** and write your own **Subject** and **Body**. It replaces the default for that language only; **Use the default** brings the default back, and the page says which one is in force: "This is the default text." or "This is your text; the default is not used." **Save the text** keeps it.

You can use these fields between braces, and nothing else between braces: the person's name, the document's title, the number of a registration, an alert or an incident, the day a signature is due, the link that opens the notification, and one more sentence that says what happened. The page lists them under "You can use:". A field that has no value in an event stays empty. A text with another word between braces, a control character, or a subject over several lines is refused.

## Reminders

Under **Timing of the reminders**, set **Days before the due date of the first reminder** and **Days between two reminders**, then **Save the timing**. A signature request with a due date is reminded to the people who have not answered, from that many days before the day, again at the interval, on the day and after it, until they sign or refuse or the request ends. The hour of the day at which reminders go is set by your IT team.

## When no mail is sent

A notification becomes a mail only when your institution has a mail server, **Sent by e-mail** is on, the person has an address and has not switched the kind off, and the person's account is active. Otherwise the line stays in the app. Each mail that is sent or fails is in the audit log, with the address and the kind and never the text.
