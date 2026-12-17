---
title: Sign-in policy
---

**Sign-in policy** is where administrators decide how the portal's people sign in: second steps, passwords, sessions, wrong tries, the anti-robot check and certificates. For how the portal keeps sessions and passwords safe, see [Security](/portal/console/security/).

![The Sign-in policy page: two-step sign-in, passwords and sessions, and certificate sign-in.](../../../../assets/screenshots/portal-sign-in-policy.png)

## Two-step sign-in

**Who needs it** sets who must take a second step after their password:

| Choice | What it does |
|---|---|
| **Nobody (turned off)** | No second step, and nobody can set one up. |
| **Whoever sets it up** | People who set up an app or a passkey on [My account](/portal/console/account/#two-step-sign-in) are asked for it. |
| **Administrators** | Everyone with a role must have one; others as above. |
| **Everyone** | Everyone must have one. |

When a second step becomes required for someone who doesn't have one, they set it up at their next sign-in, within 14 days. Switching from **Administrators** to **Everyone** restarts the 14 days. After that, an administrator has to [reset](/portal/console/users/#two-step-sign-in) them before they can set it up. During those 14 days, anyone who knows only the password could set it up in the person's place, so tell people to do it as soon as you turn it on.

People who sign in through a sign-in provider, or with a certificate, aren't asked, because the provider and the card do their own checks.

## Passwords and sessions

- **Shortest password**: from 8 to 128 characters. New passwords must be at least this long.
- **A session ends after this many idle minutes**, and **after this many days at most**. Shorter times apply straight away, including to people already signed in. Longer ones apply from each person's next sign-in. A role can ask for less: see [Rules for each role](#rules-for-each-role).
- **Activation link works this many days** (1 to 7, 3 by default): how long the link emailed to someone with a new account stays valid. See [Users](/portal/console/users/#add-a-user).
- **A confirmation of who you are stays valid this many minutes** (1 to 60, 10 by default): see [Confirming it is you again](#confirming-it-is-you-again).

## Password rules

![The Password rules card: the characters a password needs, the term, the warning and the memory.](../../../../assets/screenshots/portal-auth-policy-passwords.png)

**Password rules** adds more requirements for new passwords. They apply wherever someone chooses a portal password: [My account](/portal/console/account/#password), the link to set a new password, signing up, accepting an invitation, activating an account, and **New user** and **Set password** on [Users](/portal/console/users/). They don't apply to people whose password is kept by a directory, a sign-in provider or a certificate.

- **Characters a password must have**: tick any of an upper-case letter, a lower-case letter, a digit and a symbol (anything that isn't a letter or a digit; a space counts). Nothing is ticked by default.
- **May not contain a part of the person's name**: on by default. The portal compares parts of three letters or more, ignoring capitals and accents, so it finds Ștefan in `stefan`. A password that contains the person's whole email is always refused, whatever you tick.
- **Password expires after this many days**: 30 to 365, or 0 for never (the default). Once a password expires, the person's next sign-in takes them to a single page where they choose a new one. Every other page of the console and your sites sends them back there, and the API answers `password_expired`. Their other sessions end at that sign-in. Their API tokens keep working.
- **Warn this many days before**: 1 to 30, 14 by default. From that point, a banner in the console counts down the days left and links to [My account](/portal/console/account/#password).
- **May not reuse the last passwords**: 0 to 24, 0 by default. The portal keeps only hashes of earlier passwords, never the passwords themselves. The person's current password always counts as one of them.

On the pages people open from an emailed link (creating an account, the new-password link, an invitation, an activation link), the rules appear as a list under the password field. A small script, served by the portal itself, ticks them off as the person types. Without the script, the list shows unticked. Either way, the portal checks the rules again when the password is sent.

A password an administrator sets starts a fresh term, like any other. Making the rules stricter doesn't force anything straight away. Instead, at each person's next sign-in, if the password they type doesn't meet the rules, they have to choose a new one, just as when a password expires. Only passwords set before you last saved the policy are checked this way.

## Wrong tries

![The Wrong tries card: tries allowed for an account, the window, the lock, and tries allowed from one network address.](../../../../assets/screenshots/portal-auth-policy-tries.png)

**Wrong tries** slows down people who guess passwords. It counts wrong tries at sign-in and when confirming who you are again, together, for the same login.

Second-step codes have a separate count, fixed at 10 in 15 minutes with a 15-minute lock, whatever the policy says. That way, wrong passwords from someone who doesn't have the password never lock out the person who does, and a short window can't let a guesser through.

If someone signs in with a directory username, their count is kept under that username, and **Locked now** and **Unlock** follow it. A login that doesn't exist is counted like any other, and the page gives the same answer, **The login or the password is not right.**, so nobody can learn which logins exist.

- **Wrong tries allowed for one account**: 3 to 20, 10 by default.
- **In a window of this many minutes**: 5 to 60, 15 by default.
- **Locked for this many minutes**: 1 to 60, 15 by default. A lock always ends by itself, never later than this after the last try, and tries refused during the lock don't extend it.
- **Wrong tries allowed from one network address, at any account**: 10 to 500, 50 by default. Beyond that, tries from that address must pass the [anti-robot check](#anti-robot-check). An administrator's login from such an address is asked for the check like any other, so nothing gives it away, but once the check is passed the try is refused. This means a flood of junk checks from a shared address (a whole office behind one network address, say) can keep administrators out from that address while it lasts. They can sign in from another address, with a certificate or through a provider, and an administrator can raise the limit.

A lock applies to one login from one network address, so someone trying from elsewhere can't lock a person out of their own network. Tries from all addresses together are limited too, at ten times the allowed number. The count lives in the database, so every server of the portal shares it.

A lock doesn't stop signing in with a certificate or through a provider, since neither counts wrong passwords. Passkeys here are a second step after the password, not a way in on their own, so a locked person can't sign in with a passkey alone. They can use a certificate or a provider, wait, or ask an administrator to unlock them. Signing in with only a passkey isn't offered.

Each lock is recorded in the [audit log](/portal/console/audit/) as **Was held back after too many wrong tries**, with the time the person can try again. An address being held back, and a person being unlocked, are recorded too.

To let someone in straight away, an administrator opens their page on [Users](/portal/console/users/#locked-out) and presses **Unlock**.

## Anti-robot check

![The Anti-robot check card: when the check is asked at sign-in, after how many wrong tries, and how hard it is.](../../../../assets/screenshots/portal-auth-policy-captcha.png)

The portal runs this check itself. The browser solves a puzzle in the background in a second or two. There's no image to read and nothing for the person to do. No request leaves the portal, and no other site or cookie is involved. Each solution works once, for the form it was made for, for five minutes.

- **At sign-in**: **Never**, **After wrong tries for the login or the network address** (the default; set **Ask after this many wrong tries**, 1 to 10, 3 by default) or **Always**.
- **How hard the check is**: **Low**, **Medium** (the default) or **High**. A harder check takes the person's browser longer.

Some places always use the check, whatever you choose for sign-in:

- **Create an account** and **Forgot your password?**
- a network address over its limit of wrong tries;
- every login after a lock. Every login is treated alike here, so nothing tells an administrator's login apart from anyone else's.

Tries sent at the same moment are held to the check too. The portal looks again inside the lock, so a burst of tries can't slip past a check that its first try triggered.

Public forms can also ask visitors for the check: see [Keep robots out of a public form](/portal/sites/forms/#keep-robots-out-of-a-public-form). The steps that check a login and password, or request a new account, follow the same limits and the same check. After the wrong tries you set, or always, checking a login needs a solved puzzle, and a visitor asking for an account must have passed one. An administrator's login from a network address over its limit is refused whether the puzzle is solved or not, just as at sign-in.

A failed check counts against the network address, not the person, and is recorded as **Failed the anti-robot check**. The check doesn't apply to certificates, providers or API tokens. Without JavaScript the check can't run, and the page says so.

## Rules for each role

![Two blocks of the Rules for each role card: the Greeter, a role of this portal's own that opens nothing in the console, with the second step left to choose, and the Supervisor, which edits Users, with the second step required and locked; each with its idle minutes, session days and password days.](../../../../assets/screenshots/portal-auth-policy-custom-roles.png)

**Rules for each role** has one block for each of the portal's roles: the roles on the Roles page, with the Administrator first and the rest ordered by code, plus the Install administrator on the default portal. A role you make appears here as soon as it exists, under the name the Roles page gives it. For each role you can ask for:

- **A second step is required.** This is ticked, and can't be unticked, for every role that administers: the Administrator, the Install administrator, and every role that opens a section of the console, such as a Supervisor that edits Users. The portal and its API refuse to change it. A role that opens no section of the console, such as a Greeter, can choose.
- **Idle minutes before a session ends**, **days a session lasts at most** and **days a password lives**. Leave one empty to use the general value above.

Anyone holding a role that opens the console is protected the way an administrator is. They're asked for their second step, and their sign-in from a network address over its limit is refused. Coming to hold such a role, whether given by hand, by a group mapping, or because the role was given its first section, starts the 14 days to set up the second step. When a role is deleted, its rules go with it, and saving this page drops any that were left behind.

Someone with several roles gets the strictest value of each setting. When a person is given a role that needs a second step, they set it up at their next sign-in, within 14 days, as described in [Two-step sign-in](#two-step-sign-in). The portal needs its secret key to keep the authenticator app's secret. Losing a role relaxes the rules from the next sign-in, while a stricter rule applies to open sessions straight away. People who sign in through a provider or with a certificate aren't asked for the portal's second step, so ask your provider to require its own for the roles that administer.

## Confirming it is you again

Some operations change who can get in or what they can do. If the person last proved who they are more than the minutes set under **A confirmation of who you are stays valid this many minutes** ago, these operations ask them to prove it again:

- saving this page;
- changing a sign-in provider, directory or SCIM token;
- giving or taking roles, setting a password or resetting a second step;
- disabling, enabling or unlocking someone, seeing the portal as them, or changing their address;
- exporting or erasing a person;
- setting connector credentials;
- creating tokens or service accounts;
- approving an app or withdrawing its approval;
- an install administrator making a portal or adding an administrator to one;
- saving a SQL connector;
- downloading the audit log or running a data console query;
- undoing or promoting a version;
- approving a proposed change.

Signing in counts as proof.

![The Confirm it is you window: the password, and the code of the second step.](../../../../assets/screenshots/portal-auth-reauth.png)

The window asks for whatever the account uses: the portal password, then a code from the authenticator app, a recovery code or a passkey; or the directory password. For someone who only signs in through a provider, it shows a button that goes back to the provider and has it ask for the sign-in again. Anything already filled in is kept, and the operation goes through once the proof is given. **Cancel** leaves everything as it was. Wrong tries count together with sign-in's and can lock the account.

Forms and moves between states can ask for the same proof: see [Ask people to confirm who they are](/portal/sites/forms/#ask-people-to-confirm-who-they-are) and [Confirm a move](/portal/sites/forms/#confirm-a-move). The server asks every time, not just the page. An API token is never asked, because its rights are explicit. While you're seeing the portal as someone else, these operations stay closed.

## Certificate sign-in

**Allow certificate sign-in** shows **Sign in with a certificate** on the sign-in page. People sign in with a certificate the server checks, such as a qualified electronic signature card. The team that runs the portal sets this up. Link each person's certificate on their [user page](/portal/console/users/#linked-accounts). A person can have one linked certificate at a time.

**Certificate authorities this portal trusts**: paste the certificate of each authority that issues your people's cards (PEM text, starting `-----BEGIN CERTIFICATE-----`), one after another, up to 10. Use the authority named as the issuer on the cards, which is often an intermediate rather than the root. Only certificates issued by one of these can sign in, and you can't turn certificate sign-in on without at least one. Several organisations can share a server whose gateway accepts all their authorities, so this list is what keeps another organisation's cards out of your portal.

**Also sign in a person whose email is in the certificate** lets someone sign in before their certificate is linked, if their email is in the certificate. It never signs in an administrator, or someone from a directory, this way.

Press **Save**. The change is recorded in the [audit log](/portal/console/audit/). If you signed in a while ago, saving this page asks you to [confirm it is you](#confirming-it-is-you-again).

## People's own accounts

Under **People's own accounts**, you can let people create their own account, and set a new password when they've forgotten theirs. Both are off until you switch them on, and both need the portal to be able to send email.

**People may create their own account** adds **Create an account** to the sign-in page of each of your sites.

1. The person enters their email address and agrees that the portal keeps their name and address so it can let them in.
2. The portal emails them a link that works for 24 hours. It gives the same answer whether or not the address already has an account. If it does, the email says so and links to the sign-in page.
3. On the link's page they write their name and choose a password, and their account is created. Your apps' person hooks see it first, just as for an account you create.

Choose **Groups people who sign up get**. To accept only some addresses, fill in **Email domains taken**, such as `primaria.ro`. If people also sign in with a provider or a directory, do name the domains: accounts created by signing up are kept by the portal, outside the provider's or directory's offboarding and second steps. People fill in required user fields on their profile later.

**People may set a new password by a link mailed to them** adds **Forgot your password?** to the sign-in page. The portal emails a link that works for an hour, and using it ends every session the person had. Some people are never sent a link: administrators; anyone a directory, SCIM, a sign-in provider or a certificate also knows; people without a password; accounts that are turned off; and, when everyone must have a second step, people who haven't set one up yet. They need to ask an administrator. The page gives them the same answer it gives addresses without an account. A link stops working once it's used, after an hour, or when the password is changed some other way.

Each address gets at most 3 links an hour, and each network 5. Turning either switch off cancels the links already sent.
