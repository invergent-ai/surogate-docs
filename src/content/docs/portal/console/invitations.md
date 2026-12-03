---
title: Invitations
description: Invite people by email to a site; they accept by its link, signing in or making their account.
---

**Invitations** sends people an email inviting them to one of the portal's sites. Each person follows the link in the email to accept. They either sign in with the account they already have or make a new one right there. Once they accept, they join the groups the invitation names.

Administrators can invite people to any site and into any [group](/portal/console/groups/). A site's [editors](/portal/sites/permissions/) can invite only when the site allows it (see below), and only into the groups the site names. Nobody can invite while seeing the portal as someone else.

## Invite people

The form is at the top of **Invitations**:

![The Invite people form: a note that this portal sends no mail, the Site, Emails one a line, Message optional, Days the link works, and the Send invitations button.](../../../../assets/screenshots/portal-invitations-form.png)

1. Choose the **Site**.
2. Write the **Emails, one a line**, up to 20 at a time.
3. Tick the **Groups they join**, if any.
4. Add a **Message (optional)** of up to 1,000 characters. It appears in the email and on the invitation's page.
5. Set the **Days the link works**, from 1 to 30. It's 7 if you leave it alone.
6. Press **Send invitations**.

The email is written in the site's language, with times in Romania's time zone. Its link opens on the site's own address and works once, until the invitation expires.

If an email is already invited to the same site and the invitation is still waiting, it isn't invited twice. Inviting it again resends the waiting invitation with the new details and a new link, at most once an hour. A site's editor can't take over someone else's waiting invitation, but an administrator can.

There are limits on how many you can send. An administrator can send up to 100 invitations an hour and a site's editor 20, counting resends. Each can have at most 200 waiting at once. The portal also stays within the number of emails it may send in an hour.

If the portal can't send email, administrators can still invite. After **Send invitations** or **Send again**, the page shows each person's link, and only at that moment. Copy each one and pass it on yourself, privately. A site's editors can't invite on a portal like this.

Anyone who has the link can accept the invitation, so make sure it reaches only the person you invited. An account made by accepting belongs to the whole portal, not just the site. It sees what any signed-in person sees, and the groups give it the rest.

## What the person sees

The link opens the invitation's page. It shows who is inviting them, to which site, the message, and how long the invitation stays open. The page is in the site's language. Here, someone without an account is asked to make one:

![An invitation's page, in the site's language, Romanian: "Invitație la Primăria Demo", who invites, the message, until when it is open, and a form with Email, Name and Password and a button to make the account and accept.](../../../../assets/screenshots/portal-invitation-accept.png)

- **Signed in as the person invited:** they press **Accept the invitation**. The page then confirms they've joined the site and links to it.
- **With an account, not signed in:** they press **Sign in to accept** and sign in, by password or with one of the portal's sign-in providers. They then return to the page and accept.
- **Without an account:** they write their name and a password (it must follow the [password rules](/portal/console/sign-in-policy/#password-rules)) and press **Make my account and accept**. They're signed in straight away and the page confirms they've joined. If the portal asks for a second sign-in step, they're sent to sign in instead, and that page tells them their account is ready.
- **On a portal that sends no mail,** the link was passed on by hand, so nothing proves the address is really theirs. Their account is made **Unconfirmed**. They join the site, but can't sign in until an administrator sends them an activation link, once the portal can send email. See [Users](/portal/console/users/#an-account-waiting-to-be-activated).
- **Signed in as someone else:** the page says so, without revealing who the invitation is for, and offers **Sign out**.

An invitation that has been accepted, withdrawn or has expired says so and opens nothing. A link replaced by a resend stops working, and its page asks the person to use the latest email.

Some invitations can't be used at all: one for a disabled account, or one whose sender can no longer invite. That covers a sender who is disabled, is no longer an editor of the site, or is on a site that has stopped letting its editors invite. If an editor named groups, the person joins only those the site still lets its editors give.

When someone accepts, the person who sent the invitation gets a notification. Invitations sent, resent, withdrawn and accepted are recorded in the [audit log](/portal/console/audit/), and so are accounts made by accepting and their first sign-in.

## Follow your invitations

Below the form, **Sent** lists your invitations as **Waiting**, **Accepted**, **Withdrawn** or **Expired**, with their site, groups, and how long they stay open. Administrators see every invitation. A site's editors see their own.

- **Send again** resends a waiting or expired invitation with a new link and a new expiry date, and ends the old link. It becomes available an hour after the last send. Until then, the list tells you when.
- **Withdraw** ends a waiting invitation's link immediately, once you confirm.

## Let a site's editors invite

Each site decides whether its editors can invite people, into which groups (up to 10, by name, and any names the portal doesn't have are ignored), and for which email domains. If the site lists domains, editors can invite only addresses in those domains, matched exactly: primarie.ro doesn't cover mail.primarie.ro. If the site says nothing, only administrators can invite. Once it's allowed, the site's editors see **Invitations** in the console.

You set this in the site's settings, on [Sites](/portal/console/sites/#change-a-sites-settings), under **Invitations**. If you're a developer, see [Developer: Invitations](/portal/developer/invitations/).

## What happens to them later

Invitations that ended more than 90 days ago are forgotten. When a person is erased from the portal, the invitations to their email are deleted, and the ones they sent stay without their name. Both are included when someone asks for their data.

If a directory or SCIM later provides the same person, it may take over the account they made by accepting.
