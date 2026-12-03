---
title: Sign in to the console
sidebar:
  label: Sign in
---

Every portal's console lives at `/_portal/admin/` on any of the portal's addresses, for example `https://www.example.ro/_portal/admin/`. You sign in to the portal that owns that address. The same email can belong to users in two portals, and those are two separate accounts.

## With an email and a password

The sign-in page is titled **Portal administration**, with the line "Sign in to manage the portal."

1. Type your **Email** and your **Password**. If your portal has a [directory](/portal/console/directories/), the field reads **Email or username**, and you can type your work username instead.
2. Press **Sign in**.

![The sign-in page with Email or username, when the portal has a directory.](../../../../assets/screenshots/portal-sign-in-username.png)

If the login or password is wrong, the page says **The login or the password is not right.** The same message appears for an email the portal doesn't know, so the page never reveals which emails exist.

Too many wrong attempts in a short time (10 in 15 minutes by default; your portal can change the numbers) lock the account for a while. During that time sign-in is refused with the same message, even with the right password. If the portal knows where visitors connect from (the team that runs it sets this up), attempts are counted per network, so someone guessing from somewhere else can't lock you out. The lock lifts by itself after the number of minutes the [sign-in policy](/portal/console/sign-in-policy/#wrong-tries) sets. An administrator can lift it straight away on your [user page](/portal/console/users/#locked-out) or by [setting a new password](/portal/console/users/#password). You can also set a new password yourself with **Forgot your password?**, which lets you in at once.

After a few wrong attempts, or on every attempt if your portal is set up that way, the button reads **Checking…** for a moment while the page runs an [anti-robot check](/portal/console/sign-in-policy/#anti-robot-check) in your browser. You don't need to read or click anything, but it does need JavaScript. If it fails, the page says **The anti-robot check did not succeed; try again.**

### When your password has expired

Your portal can make passwords expire after a set number of days. As the date gets close, a banner in the console says **Your password expires in** a number of days, with a **Change password** button.

Once your password has expired, or no longer meets the portal's rules, signing in takes you to a single page, **Choose a new password**, which ticks off the rules as you type. Your other sessions end. Until you choose a new password, every other page of the console and the portal's sites sends you back there. Press **Sign out** if you want to leave without changing it.

![The page that comes after signing in with an expired password: Choose a new password, with the rules.](../../../../assets/screenshots/portal-auth-password-change.png)

## When you forgot your password, or have no account

If your portal allows it, the sign-in page shows **Forgot your password?** and **Create an account**. Both send you a link by email. Open it within the time the email gives, on the same portal. See [Sign-in policy: People's own accounts](/portal/console/sign-in-policy/#peoples-own-accounts).

## The second step

If your portal asks for one, signing in has a second step after your password.

![The second step: Use a passkey, or a code from the authenticator app.](../../../../assets/screenshots/portal-second-step.png)

- **A code from your authenticator app:** type the six digits the app shows and press **Continue**.
- **A passkey:** press **Use a passkey** and confirm on your device with your fingerprint, face or PIN.
- **Lost your phone?** Press **Use a recovery code** and type one of the codes you saved. Each code works only once.

After five wrong codes, you start again from the password. A passkey only works on the address where you added it, so on the portal's other addresses, use your app or a recovery code. If you've run out of ways in, ask an administrator to [reset your two-step sign-in](/portal/console/users/#two-step-sign-in).

Administrators always need a second step. The Administrator and Install administrator roles ask for it whatever the policy says, wherever the portal can keep its secret.

### The first time

If your portal requires a second step and you don't have one yet, your first sign-in walks you through setting it up:

1. Open an authenticator app on your phone, such as Google Authenticator or Microsoft Authenticator, and scan the code on the page. If you can't scan it, type the key shown underneath instead.
2. Type the code the app shows and press **Confirm**.
3. The page shows ten **recovery codes**, just this once. Copy them, keep them somewhere safe, then press **I have saved them**.

You can set it up like this on your first sign-in, within 7 days of an administrator resetting yours, or within 14 days of the portal starting to require it or of you being given a role that needs it. Outside those windows, the page tells you the portal needs two-step sign-in and an administrator has to reset yours. Later on, you manage it on [My account](/portal/console/account/).

## With a certificate

If your portal allows it, the page shows **Sign in with a certificate**. Insert your card (a qualified electronic signature card, for example), press the button, choose the certificate when the browser asks, and type its PIN. An administrator has to link your certificate to your account first. If it doesn't work, the page says **Sign-in with a certificate did not work**. Check that the card is in the reader, and ask an administrator whether it's linked.

Certificate sign-in has no second step, because the card and its PIN already count as two.

## With your organisation account

If your portal has a sign-in provider, the page also shows a button for it, such as **Continue with Entra ID**.

1. Press the button. Your organisation's sign-in page opens.
2. Sign in there. You come back to the console, signed in.

If it doesn't work, the page shows one of these:

| Message | What it means |
|---|---|
| **Sign-in did not work. Try again.** | The sign-in was interrupted or took too long. Start again from the button. |
| **This account has no access to this portal.** | Your organisation account isn't a user of this portal, or the account is disabled. Ask an administrator to add you. |

## When the console asks it is you

Before a change that affects who can get in, the console may open **Confirm it is you** and ask for your password again, followed by your second-step code if you have one. See [Confirming it is you again](/portal/console/sign-in-policy/#confirming-it-is-you-again). A recent sign-in counts, so you're only asked if you signed in a while ago (10 minutes by default). Whatever you'd filled in is kept, and the change goes through once you confirm.

## When you have an account to activate

An administrator may create an account for you. You'll get an email with **Activate your account**. Open its link, choose a password that meets the rules the page lists, and press **Activate account**. The link works once and lasts a few days. If the page says **The link has expired; ask the administrator for a new one.** or **This link has already been used.**, ask your administrator to send a new one.

## Who sees what

After you sign in, the left side of the console lists the pages your roles give you:

- An **install administrator** sees **Tenants**, and on the main portal also **Users**, **Groups**, **Organizations**, **Sign-in** and **Directories**.
- An **administrator** sees **Users**, **Groups**, **Organizations**, **Sign-in** and **Directories**.
- Everyone sees **My account** and **My tokens**.

If you open a page your roles don't allow, it says **You have no access here**. See [Roles](/portal/reference/roles/).

## Language, theme and signing out

At the bottom of the left side you'll find your name and three buttons: the language (**RO** or **EN**), the theme (system, light or dark) and **Sign out**.

You stay signed in while you use the console. After 12 hours without using it, or 7 days in total, you need to sign in again. Your portal can set different times in its [sign-in policy](/portal/console/sign-in-policy/). If an administrator sets a new password for you, your other sessions end. You can see and end your sessions on [My account](/portal/console/account/#sessions).
