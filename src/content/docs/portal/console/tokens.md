---
title: My tokens
---

A token lets the command line or a script act as you, without your password. If the program isn't acting for you, make a [service account](/portal/console/service-accounts/) instead. Everyone who signs in to the console has **My tokens**, and a token can never do more than you can do in the console yourself.

## Create a token

1. Press **New token**.
2. Give it a name you'll recognise later, such as "laptop" or "nightly backup".
3. Tick its **Scopes**, which set what the token may do. **Your own account** is ticked to start with.
4. Press **Create token**.
5. Press **Copy** and keep the token somewhere safe. This is the only time the console shows it: "Copy it now. You won't be able to see it again."
6. Press **Close**.

![My tokens: the tokens laptop and smoke, each with the start of its value, its scopes, and when it was created and last used.](../../../../assets/screenshots/portal-tokens.png)

Every token starts with `pat_`. The list shows the first few characters after that, so you can tell your tokens apart, along with each token's scopes and when it was created and last used.

## Scopes

A token can only do what its scopes allow, and never more than you can do in the console. Give each token only the scopes it needs:

| Scope | What the token may do |
|---|---|
| **Your own account** | Read your details and permissions |
| **Read users, groups and settings** | Read the tenant's users, groups, organizations and sign-in settings |
| **Read how the portal is built** | Read the sites, pages, apps, events, and the names of groups and organizations, but never people. Meant for a [coding agent](/portal/developer/agents/) |
| **Change users, groups and settings** | Change those too |
| **Roles, passwords and other tokens** | Give roles, set passwords, link accounts, and make SCIM tokens and service accounts |
| **Read the audit log** | Read and export the [audit log](/portal/console/audit/) |
| **Export and erase personal data** | Answer [personal data](/portal/console/users/#personal-data) requests |
| **Manage tenants** | Create and change [tenants](/portal/console/tenants/). For install administrators |
| **Make preview environments** | Make, sync and delete [previews](/portal/developer/previews/) with fake people, and sign in to them, without touching the portal itself. Only an administrator can give it, by name |
| **Propose changes** | Propose changes to the sites for an administrator to approve under [Proposed changes](/portal/console/proposals/), and read your own proposals, but never approve them. Only an administrator can give it, by name |
| **Full access** | Everything above, except making previews and proposing changes |

Tokens made before scopes existed have **Full access**. If a token tries something its scopes don't allow, the portal refuses with "This token is not allowed to do this."

You can also make tokens from the command line: see [Developer: The command line](/portal/developer/command-line/#tokens).

## Revoke a token

Press **Revoke** beside it, then **Revoke** again to confirm. Anything using it can no longer connect. Revoked tokens stay in the list, marked **Revoked**.

Revoke any token you no longer use, or one someone else may have seen, and create a new one in its place.
