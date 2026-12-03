---
title: Users
---

**Users** lists everyone who can sign in to this portal. To use it you need the **Administrator** role (on the main portal, **Install administrator**), or a [role](/portal/console/roles/) that opens **Users**. If you'd rather let people make their own accounts, [invite them](/portal/console/invitations/).

## Find a user

Type part of a name or an email in **Search by name or email**, and the list narrows as you type. When nothing matches, the page says **No user matches.** Press **Clear the search** to see everyone again.

![The Users page: the search field and the list of users, each with their email.](../../../../assets/screenshots/portal-users.png)

**People** and **Deleted people** switch the list between the people who can sign in and the ones an automation job deleted. A deleted person keeps their records and their name in history, but can't sign in. To bring the account back, open it and press **Restore**.

![The Users page with Deleted people chosen: Fost Angajat, marked Deleted.](../../../../assets/screenshots/portal-users-deleted.png)

To see only the people who hold a particular role, choose it under **Role**. **Any role** shows everyone again.

The list shows 50 users at a time. Use **Previous** and **Next** to move between pages. Labels tell you about each account's state:

- **Disabled**: the account has been switched off.
- **Unconfirmed**: the account is waiting for its owner to open the activation link.
- **Locked until** a time: the account is locked out after too many wrong tries.

Tick **Unconfirmed** or **Locked now** to list only those accounts.

![The Users page with the Locked now and Unconfirmed filters, and the labels on the people they find.](../../../../assets/screenshots/portal-auth-users-filters.png)

## Add a user

1. Press **New user**.
2. Type their **Email** and **Name**. They sign in with this email.
3. Choose **How they sign in**:
   - **A local account** (the first choice): the portal emails them an activation link, and they choose their own password on that page. You never type or see it.
   - **An account at a sign-in provider**, **an account in a directory** or **a client certificate**: choose the source and type the person's id there (for a certificate, its issuer and serial number). The other side vouches for the address, so the account is active straight away and no email is sent.
4. Under **Roles**, tick at least one. **User** is ticked to start with. The person gets the rights of every role you tick.
5. Fill in the portal's own fields, if it has any (a badge number, a department, a county, the entities they work for). Fields marked **Required** must be filled in, and a tick box you leave alone counts as unticked. See [User fields](/portal/console/user-fields/).
6. Press **Create user**.

![The New user dialog: email, name, how they sign in, then the Roles to tick, with User ticked, and the portal's own fields County, Institution, Own entities and Network.](../../../../assets/screenshots/portal-users-new.png)

A local account starts out **Unconfirmed**. Until its owner opens the link and so proves the address is theirs, it has no password, can't sign in, and its tokens don't work. The link works once, for the number of days set in the [sign-in policy](/portal/console/sign-in-policy/#passwords-and-sessions) (3 to begin with). Its page asks for a password that follows the [password rules](/portal/console/sign-in-policy/#password-rules).

![The page of the activation link: Choose a password for the address, the rules ticked as the password is typed, and Activate account.](../../../../assets/screenshots/portal-auth-activate.png)

If the portal doesn't send email, there's no way to verify a local account, so the console refuses to make one: **The portal does not send email, so a local account cannot be verified. Link the account to a directory or a sign-in provider.** You can still make linked accounts.

If you untick every role, the console says **Choose at least one role.**

If the email is already in use, the console says **A user with this email already exists.**

An [app](/portal/console/apps/) can check, or tidy up, each person created or changed here. If it refuses, its message appears under the field it names, such as the name. Fix it and press **Create user** again. If an app's check can't run, the console tells you, and an administrator can revoke the app's approval if it keeps happening.

## A user's page

Press a user in the list to open their page. At the top you see their name, email, the date they were added, and whether they are **Active** or **Disabled**.

![A user's page: Details with the name, Roles with Administrator and Install administrator, and Password.](../../../../assets/screenshots/portal-user.png)

### Details

Change the **Name** or the portal's own fields and press **Save**. For a field that points at records, such as a county or the entities a person works for, you search the records and pick them: see [User fields](/portal/console/user-fields/). Changes apply from the person's next request, and they don't need to sign in again.

These fields decide what a person can reach, so only an administrator can change their own. Someone whose role opens **Users** can change other people's fields and names, and their own name, but not their own fields (**You cannot change your own fields.**). They also can't act on anyone who holds more than they do: see [Who may give which role](/portal/console/roles/#who-may-give-which-role).

### Handle

Each person has a **Handle**, the name others use to [mention them](/portal/sites/comments/#name-someone) with `@` in comments and posts. The portal makes it from their name when they are added, using the Latin letters without accents and joining the words with dots. So Ștefan Țepeș becomes `stefan.tepes` and Łukasz Ørsted becomes `lukasz.orsted`. If someone already has that handle, a number is added: `ana.pop2` up to `ana.pop9`, then a longer number. A name with no Latin letters gives `person`, `person2` and so on.

To change it, type a new **Handle** under **Details** and press **Save**. A handle is in lower case, starts with a letter, continues with letters and digits joined by single dots or hyphens, and has 40 characters at most. No two people in a tenant can share one. You can change the handle even for someone a directory or SCIM keeps, because the handle belongs to the portal. Service accounts have no handle.

Mentions that were already written keep their words, so after a handle changes, those old mentions no longer point to the person. Once someone is erased, their handle can be given to someone else.

### Roles

Tick every role the person should hold and press **Save roles**. A person can hold several roles and gets the rights of each. On the main portal there is also **Install administrator**. See [Roles](/portal/console/roles/) and [the roles of a portal](/portal/reference/roles/).

![A user's Roles card: Developer, Manager and the roles of the demo, with DSP/DMS user and Viewer user ticked.](../../../../assets/screenshots/portal-user-roles.png)

If you aren't an administrator, you can't give or take the **Administrator** role, or any role with a section you don't have yourself, and you can't change your own roles.

A portal always keeps at least one active administrator. If you try to remove the role from the last one, the console says **This is the portal's last active administrator. Give the role to someone else first.**

### Password

Type a **New password** and press **Set password**. It must follow the [password rules](/portal/console/sign-in-policy/#password-rules), and the list under the field ticks off each rule as the password meets it.

Setting a password ends the person's other sessions, so they sign in again with the new one. Their tokens keep working. A new password also lets back in someone the console locked out after too many wrong passwords, restarts the password's term, and joins the list of passwords they can't reuse. If you signed in a while ago, you'll be asked to [confirm it is you](/portal/console/sign-in-policy/#confirming-it-is-you-again) first.

When you set your own password here, you stay signed in on this browser.

### Email address

The **Email address** card is for local accounts. Type a **New address** and press **Send the confirmation link**. The link goes to the new address. Until its owner opens it, the old address stays in force and the person keeps signing in with it. While a change is waiting, the card says **New email waiting for confirmation**, and a newer request replaces it. The audit log records the change both when it is requested and when it is confirmed.

### An account waiting to be activated

An **Unconfirmed** person has **Resend the activation link** at the top of their page. The new link cancels the earlier one, and you can send one at most once an hour. A link only works while the account is **Unconfirmed**: once the account is switched off or activated, an old link does nothing. If the person says they never got the link, check the address you typed. An unconfirmed account never counts as an active administrator, so the portal always keeps at least one real one.

![An unconfirmed person's page: the Unconfirmed label, Resend the activation link, and the Email address card.](../../../../assets/screenshots/portal-auth-user-unconfirmed.png)

If an account was disabled before its owner ever opened the link, enabling it puts it back to waiting for the link. Neither **Enable** nor making the person an administrator activates an unconfirmed account on the owner's behalf. Only the link does.

To correct the address of an **Unconfirmed** account, type the right one in **New address**. It changes straight away (nobody had proved the old one), the old link stops working, and a new link goes to the new address.

### Locked out

A person locked out by too many wrong passwords shows **Locked until** a time. The lock ends by itself at that time, but you can press **Unlock** at the top of their page to let them in now. See [Wrong tries](/portal/console/sign-in-policy/#wrong-tries).

### Disable and enable

Press **Disable** at the top, then **Disable** again in the question **Disable** *name***?** A disabled person can no longer sign in, and their tokens stop working. Press **Enable** to let them back in.

You can't disable the last active administrator.

### Impersonate

Sometimes you need to see the portal exactly as a person sees it, for example to check what a page shows them. Press **Impersonate** at the top of their page and confirm. The console takes you to the portal's home page, signed in as them.

![Impersonate Ion Pop?, with what impersonating does.](../../../../assets/screenshots/portal-impersonate.png)

- It lasts an hour at most. The console shows "You are acting as" *name* at the top. Press **Stop** to return to your own account.
- While you're impersonating someone, the console's administration pages, their password and their tokens are closed to you.
- Everything you do in the meantime goes into the [audit log](/portal/console/audit/) as you acting as them.
- You can impersonate any active person who isn't an administrator, but not yourself.

![The console while impersonating: You are acting as Ion Pop, with the Stop button.](../../../../assets/screenshots/portal-impersonation-banner.png)

### Sessions

The **Sessions** card lists where the person is signed in right now, with the browser, the address and when each session was last used. **End** signs out one session. **End all sessions** signs them out everywhere.

### Two-step sign-in

If the person lost their phone, press **Reset two-step sign-in** and confirm. This removes their authenticator app, passkeys and recovery codes. They then sign in with their password and have 7 days to set up two-step sign-in again.

### Profile

**Show the profile** lists the segments the person is in (or may be in, when a segment depends on the page or the device) and the pages they visited in the last 30 days, on sites that remember them. Each time you look, the audit log records it. See [Personalization](/portal/sites/personalization/#remembered-pages).

## People from a directory or an identity system

A user who comes from a [directory](/portal/console/directories/) or from [SCIM](/portal/console/scim/) has that source's name next to them in the list. On their page:

- **Details** says **Managed by** the directory or system. Their name and fields come from there, so change them there.
- A directory user has no **Password** card, because they use their directory password.
- **Roles** shows the roles given by hand as tick boxes. Below them, it lists each role that a directory or provider gives through [group mappings](/portal/console/group-mappings/), with that source's name.

![A user from the Corp AD directory: managed details, roles, and the linked account.](../../../../assets/screenshots/portal-user-managed.png)

## Linked accounts

The **Linked accounts** card lists the directories and providers a person signs in through. Administrators are never linked automatically by email, so you link them here:

1. Press **Link an account**.
2. Choose the **Sign-in source** and type **Their ID at the source**: the NameID or subject the provider sends, or the ID of their directory entry.
3. Press **Link**.

To link a **certificate**, choose **Certificate** as the source and type the **Certificate issuer** and the **Subject serial number** exactly as the certificate shows them. The issuer's parts can be in any order. The person can then [sign in with it](/portal/console/sign-in/#with-a-certificate).

## Personal data

**Personal data**, on a person's page, is where an administrator answers a data protection (GDPR) request.

- **Export data** saves everything the portal holds on the person as one file: their details, roles, groups, organizations, linked accounts, tokens, sessions, audit events, how they arranged their personal dashboards, which content entries they wrote or published, and what each of the portal's apps holds about them. If an app doesn't answer, the console tells you the file is incomplete.
- **Erase person** removes them everywhere. Type their email to confirm and press **Erase**.

![Erase Dan Ion?, with the email typed to confirm and the Erase button.](../../../../assets/screenshots/portal-erase.png)

Where data models [keep their history](/portal/sites/data-models/#history-and-archiving), the person's name and email stay in the versions they made, so that what was reported can always be traced back. Before you confirm, the dialog tells you how many versions keep them, and in which models. The history then shows such an author as "(account deleted)".

![Erase Maria Furnizor?, with the note that their name and email stay in the history of 2 versions of the model fise, and the email to type to confirm.](../../../../assets/screenshots/portal-history-erase.png)

Erasing asks every app to erase the person first. If an app can't, the console names it, and the person stays disabled until you try again. If an app hasn't been set up to erase people, nothing is done and the console names that app. Once every app has erased them, the person is removed from the portal, and their name and email are removed from the audit log.

You can't erase yourself, or the last active administrator. Someone who comes from a directory or from SCIM can reappear on the next sync, so remove them there as well. If the site's files name the person, the console tells you, so you can remove them from the files too.
