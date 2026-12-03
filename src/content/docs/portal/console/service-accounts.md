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
2. Tick its scopes. A client can never have **Full access**.
3. Tick **Act for a person** only if the program does work on someone's behalf. The audit log then names both the program and the person.
4. Under **App backends**, tick the apps whose backends may use this client to call the portal for the person signed in to the app. The list shows the [apps](/portal/console/apps/#add-an-app) that have a backend. You can only pick apps the portal already knows, so add the app first. If an app is removed, or its manifest moves to another server, the clients lose it.
5. Press **Create client**. Copy the **Client ID** and the **Client secret** and pass them to the program's team over a safe channel. The secret is shown only this once.

The program asks for tokens at `/_portal/oauth/token` on the tenant's address.

## Revoke, disable and delete

- **Revoke** next to a token or a client stops it immediately. Revoked ones stay in the list, marked **Revoked**.
- **Disable** at the top stops every token and client of the account until you press **Enable**.
- **Delete account** removes the account along with its tokens and clients. You can't undo this.

Everything a service account does appears in the [audit log](/portal/console/audit/) under its name.

You can do all of this from the command line too. See [Developer: The command line](/portal/developer/command-line/#service-accounts).
