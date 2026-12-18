---
title: Sign in with your organisation account
sidebar:
  label: Sign-in
---

If your administrator has connected Studio to your organisation's directory, you sign in with your organisation account (the one you use for your email and your other work systems) and have no separate Studio password to keep. Your roles in Studio follow the groups you belong to in that directory.

<!-- summary -->
- Choose **Sign in with ...** on the login page and sign in as you do for your other work systems.
- Administrators and the owners of shared projects are asked for a second step, such as a code from an authenticator app.
- Your roles come from your groups in the directory, and they update at your next sign-in or within the hour.
- Signing out in Studio also signs you out of your organisation account on that browser.
- Administrators choose who may still use a password, and see every sign-in and refused sign-in under **Settings → Sign-in**.

Your administrator sets this up in the server configuration. If you don't see the button below, your installation doesn't use it.

## Signing in

1. Open Studio. The login page shows a button with your organisation's name for the account, for example **Sign in with Organisation account**.
2. Choose it. You go to your organisation's sign-in page. Sign in there, as you do anywhere else.
3. You come back to Studio, signed in.

![The Studio login page: Sign in, Access your workspace, the Sign in with Organisation account button above the username and password form](../../../../assets/screenshots/work-sign-in-login.png)

The first time, Studio finds your account by the email address your organisation holds for you. If you already had a Studio account with the same address, it is linked to your organisation account. From then on you sign in with your organisation account, and the old password stops working. If you have no Studio account yet, one is made for you.

If the address belongs to a different kind of account, or to an account that is already linked to another organisation account, Studio can't link it, and says so. Ask your administrator. The attempt is recorded in **Sign-in activity**.

## The second step

People who can change things for others must pass a second step when they sign in: platform administrators, and owners of a project that other people belong to. Your organisation's sign-in page asks for it, for example a code from an authenticator app. You are asked once, not every time you open Studio.

If you are asked and don't complete it, Studio shows **Your role needs two-step verification. Sign in again and complete it.** Viewers, editors and people who own only a project of their own are not asked.

## Your roles

Your **platform administrator** role and your role in each project come from the groups you belong to in your organisation's directory:

- Your administrator chooses which group makes a platform administrator.
- A project's owners (or your administrator) choose which group gives which role in that project. See [Organisation groups](/work/settings/members/#organisation-groups).

Studio applies them when you sign in, and again when it renews your sign-in during the day. If you are added to or taken out of a group, the change reaches you at your next sign-in, or within the hour. A role someone gave you by hand is never changed by your groups. A change that your groups make when your sign-in is renewed, or that Studio cannot make (for example, taking the last owner out of a project), is written to **Sign-in activity** as a roles change.

## Signing out

Choose **Log out**. Studio signs you out and then also ends your session at your organisation's sign-in, so the next person at this browser has to sign in again. If your organisation turns your account off, you are signed out of Studio within the hour.

## Messages you may see

| Message | What to do |
|---|---|
| **Sign-in was cancelled.** | You stopped on your organisation's sign-in page. Try again. |
| **The sign-in took too long. Try again.** | Start again from the login page. |
| **Your role needs two-step verification. Sign in again and complete it.** | Sign in again and finish the second step. |
| **An account with your email already exists and cannot be linked. Ask your administrator.** | An account that can't be linked has your address. |
| **This account has been deactivated.** | Ask your administrator. |
| **The sign-in service cannot be reached. Try again in a moment.** | Your organisation's sign-in is down. Try again soon. |
| **This account signs in with ...** | You typed a password for an account that uses your organisation account. Use the button instead. |
| **Password sign-in is turned off. Use ...** | Your administrator allows passwords only for a few emergency accounts. Use the button. |

## For administrators: Settings → Sign-in

Platform administrators see the **Sign-in** tab in **Settings**. Everyone else doesn't see it. Your server administrator connects the directory in the server configuration. This tab shows what they set and holds the choices that are yours to make.

![Settings → Sign-in: the Single sign-on card with the issuer, client id and groups claim and the two addresses to register at the provider, and the Administrators card with one group, studio-admins](../../../../assets/screenshots/work-settings-sign-in.png)

### Single sign-on

Shows which organisation sign-in is connected, what the button says, which directory claim carries groups and what counts as a second step. It also shows the two addresses your server administrator registers at the directory, each with a **Copy** button. If nothing is connected, the card says "Set up by your server administrator in the server configuration." and the other cards stay off, except **Sign-in activity**.

### Administrators

Type the names of the directory groups whose members are platform administrators and press Enter after each. While the list is not empty, a person's **admin** role follows their membership of those groups at each sign-in. If the list is empty, Studio leaves the admin role as it is.

### Password sign-in

Choose **All accounts** (the default) or **Emergency accounts only**.

- With **Emergency accounts only**, nobody signs in with a password except the emergency accounts you pick below. Everyone else uses the button.
- Pick **at least one emergency account that is an active administrator**. It is the way in when your organisation's sign-in is down. The tab refuses to save without one.
- While **Emergency accounts only** is on, you can't deactivate, delete or take the administrator role from the last emergency account that is an active administrator. Name another one first.
- If an emergency account you named has since been deactivated or deleted, the list shows it as such with a **Remove** button. It never stops you saving the other choices.
- An emergency account is a local account that doesn't use your organisation account. It signs in with a password and no second step, so keep two of them, store their passwords somewhere sealed, and test one every quarter. Every time one is used, Sign-in activity says "emergency account".
- This choice is only on single-organisation installations. Where anyone can create projects, it is switched off and says **Available on single-organisation installations.**

### Sign-in activity

A list of the installation's sign-ins, refused sign-ins, sign-outs and changes to these settings, newest first, with the time, what happened, who, and the details (for example "wrong username or password" or "two-step verification is required"). Choose **Load more** for older ones. Opening the list is recorded in the audit log.

![The Sign-in activity card: a password sign-in by an administrator, two refused password sign-ins, and a sign-out and a sign-in with the organisation account, each with its time, account and details](../../../../assets/screenshots/work-settings-sign-in-activity.png)

Disabling a person in your directory ends their Studio session within the hour. It doesn't turn off their Studio account or their app tokens: do that under **Settings → Users** when someone leaves.
