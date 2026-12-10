---
title: People
sidebar:
  label: People
---

This page is for administrators who manage people: adding them, seeing who has signed in and deactivating accounts. People sign in with your institution's sign-in service, so the DMS keeps no passwords.

## Add a person

**Administration** › **People** lists everyone with their **Email**, their **Account** (**Signed in** or **Pending**) and their **Status** (**Active** or **Deactivated**). Use **Search by name or email** to find someone.

Press **Add a person**, type the **Email address** and the **Display name**, and press **Create**. The person shows as "Pending" until they first sign in with that address. You can give them roles in advance, and those roles work from their first sign-in.

![The Add a person dialog](../../../../assets/screenshots/dms-people-add.png)

![The People list: eight people signed in, one pending](../../../../assets/screenshots/dms-people-list.png)

## Change a person

- **The person's page** opens from the person's name in the list; see [A person's page](#a-persons-page). It also sets the **Date of entry** and the **Read only** switch.
- **Rename** changes the display name of someone who has not signed in yet. Once a person has signed in, their name comes from their account and has to be changed there.
- **Deactivate** stops the person from signing in, starting with their next request. Their documents and history stay, but their scanned signature is removed. **Reactivate** lets them sign in again; they upload the signature again.

## Roles

People get their roles through grants, on the **Roles and permissions** page. See [Roles and permissions](/dms/admin/roles/). The groups a person is in are on the person's page.

## A person's page

Choose a person's name in the list on **People** to open their page. Its title is the person's name, with their e-mail address under it. You need the permission to manage people. It shows:

- **User name in the directory**: the user name your identity directory gave at their last sign-in.
- **Directory groups**: the groups the directory sent, as the directory wrote them. A directory group that the DMS has a [group](/dms/admin/roles/#groups) for is a link to the Groups page, for a person who also manages access.
- **Groups**: the groups the person is in, those they were added to and those from the directory whose name matches.
- **Date of entry**: a date field that is saved when you leave it. Clear it to save no date.
- **Last sign-in**: when, and from which address. A person who came in through the Surogate Portal shows no sign-in here until they sign in the ordinary way.
- **Departments and positions**: the positions the person holds, with their units.
- **Read only**: a switch. When it is on, the person keeps only the permissions that read, from their next request: they can still read what they could read, but the DMS no longer lets them edit, register, comment or sign with what they hold. Their roles are still listed. It does not stop them from answering a request to sign, or from changing their own language or search settings. Switching the last person who can manage access to read only is refused, as deactivating them is.

Names of groups and units are shown as written, not translated. A field that is empty shows a dash. Changing the date of entry or the switch is recorded in the audit log, with the old and the new value.

## Active connections

The tab **Active connections** of the People page lists who was active lately. Under the title, choose **15 minutes**, **60 minutes** or **24 hours** as the time window. The columns are **Name** (it opens the person's page), **Last request** (how long ago, with the exact time when you rest the pointer on it), **Address** and **Client**. When nobody made a request in the window, the tab says so. The tab only shows: no button ends a session, because a session is ended in your identity service.

The list is what the DMS noted of each person's own requests. A connected system's key writes nothing, so a machine never shows as a person who is connected, and a deactivated person is not listed.

## Service accounts

The **Service accounts** tab is for your IT team. It holds the accounts of connected systems.
