---
title: Service accounts
---

A service account is an account for a program that calls the portal, such as a case system or a nightly import. It never signs in and isn't one of the portal's people. It works through its own tokens and OAuth clients, and each of those can do only what you allow. **Service accounts** is for administrators.

## Create a service account

1. Press **New service account**.
2. **Name**: what people call the program, such as "Keel".
3. **Slug**: a short name in lower-case letters, digits and hyphens, such as `keel`. You can't change it later.
4. Tick the [roles](/portal/console/roles/) the program holds. Tick **Administrator** if it manages users, groups or settings. If it only reads or writes what a particular role allows, such as an endpoint's roles, tick a role you made for it. If it only reads its own data, tick none.
5. Press **Create account**. The account's page opens.

![The New service account form filled in with the name Record status and the slug record-status, and none of the roles ticked.](../../../../assets/screenshots/portal-service-account-new.png)

![A service account's page: its API tokens, and its OAuth clients with their scopes and backends.](../../../../assets/screenshots/portal-service-account.png)

## API tokens

An API token is the simplest way for a program to call the portal. The program sends the token with every request.

1. On the account's page, under **API tokens**, press **New token**.
2. Name the token, such as "production".
3. Tick its [scopes](/portal/console/tokens/#scopes). Give it only what the program needs.
4. Press **Create token**, then **Copy**. This is the only time the console shows the token.

## OAuth clients

An OAuth client gets short-lived tokens from the portal itself, which is what programs built on standard libraries expect. A client can also let an app's backend act for the person using the app.

1. Under **OAuth clients**, press **New client**.
2. Tick its scopes. **Read users, groups and settings** is ticked when the form opens: untick it if the program doesn't need it. A client can never have **Full access**.
3. Tick **Act for a person** only if the program does work on someone's behalf. The audit log then names both the program and the person.
4. Under **App backends**, tick the apps whose backends may use this client to call the portal for the person signed in to the app. The list shows the [apps](/portal/console/apps/#add-an-app) that have a backend. You can only pick apps the portal already knows, so add the app first. If an app is removed, or its manifest moves to another server, the clients lose it.
5. Press **Create client**. Copy the **Client ID** and the **Client secret** and pass them to the program's team over a safe channel. The secret is shown only this once.

The program asks for tokens at `/_portal/oauth/token` on the tenant's address.

**A program that shows a person their own records.** Tick **Act for a person** and **Read a person's own records**, and nothing else: untick **Read users, groups and settings**, which is ticked at first.

![The New client form with only Act for a person and Read a person's own records ticked, before Create client is pressed.](../../../../assets/screenshots/portal-service-account-client-scopes.png)

On each call, the program names the person. The portal answers only with the records that person owns and may see, with only the fields they may see, and with nothing at all for a person it doesn't know or who can't sign in. Nothing of anyone else's is ever returned. Each read is in the [audit log](/portal/console/audit/) as **Read a person's own records, for a service**, with the person and the records returned. A program like this is how a [signed-in website chat](/work/channels/signed-in-visitors/) tells a visitor where their own request stands. Developers: see [Developer: Data models](/portal/developer/data-models/#records-for-a-service).

## Revoke, disable and delete

- **Revoke** next to a token or a client stops it immediately. Revoked ones stay in the list, marked **Revoked**.
- **Disable** at the top stops every token and client of the account until you press **Enable**.
- **Delete account** removes the account along with its tokens and clients. You can't undo this.

Everything a service account does appears in the [audit log](/portal/console/audit/) under its name.

You can do all of this from the command line too. See [Developer: The command line](/portal/developer/command-line/#service-accounts).
