---
title: Quickstart
description: Sign in to the Surogate Portal console, add your first user and make them an administrator.
---

In this quickstart, which takes about five minutes, you'll sign in to your portal's console, add a colleague, make them an administrator and create a token for yourself.

You need two things: your portal's address and an administrator account. Whoever set up the portal can give you both.

## 1. Sign in

1. Open your portal's address followed by `/_portal/admin/`, for example `https://www.example.ro/_portal/admin/`.
2. You see a page titled **Portal administration**, with the line "Sign in to manage the portal."
3. Type your **Email** and **Password** and press **Sign in**.

![The sign-in page: Portal administration, with Email, Password and Sign in.](../../../assets/screenshots/portal-sign-in.png)

If your portal uses an organisation account for sign-in, press **Continue with** followed by the account's name instead. See [Sign in to the console](/portal/console/sign-in/).

The console opens on **Users**. If you're an install administrator, you land on **Tenants** instead.

## 2. Add a user

1. On **Users**, press **New user**.
2. Type their **Email** and **Name**.
3. Under **How they sign in**, keep **A local account**. The portal emails them a link where they choose their own password. Pick another option only if they sign in with your organisation's account.
4. Under **Roles**, keep **User** ticked.
5. Fill in any other fields your portal asks for. You must fill in the ones marked **Required**.
6. Press **Create user**.

![The New user dialog: Email, Name, how they sign in and the Roles.](../../../assets/screenshots/portal-user-new.png)

The console then opens the new user's page.

## 3. Make them an administrator

1. On the user's page, under **Roles**, tick **Administrator**.
2. Press **Save roles**. The console says **Roles saved.**

Once they open the emailed link and choose a password, they can sign in to the console and manage the portal's people and sign-in. Because they're an administrator, they'll set up a second step (an authenticator app or a passkey) the first time they sign in.

## 4. Create a token for yourself

1. Open **My tokens** and press **New token**.
2. Name it, for example "laptop", and press **Create token**.
3. Copy the token straight away, because the console shows it only once. Then press **Close**.

## Next

- [Make a site and change its settings](/portal/console/sites/)
- [Let people sign in with their organisation account](/portal/console/sign-in-providers/)
- [Build your organisation chart](/portal/console/organizations/)
- [Put people in groups](/portal/console/groups/)
