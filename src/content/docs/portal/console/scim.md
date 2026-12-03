---
title: SCIM provisioning
description: Let Microsoft Entra ID, Okta or another identity system create, update and disable the portal's people and groups.
---

With SCIM, your identity system keeps the portal's people and groups up to date for you. People it assigns to the portal get an account, changes to their name or email carry over, and people it removes are disabled.

## Connect your identity system

1. On **Directories**, in the **SCIM provisioning** card, press **New SCIM token**.
2. Name it after the system that will use it, such as "Entra ID", and press **Create token**.
3. Copy the token and the **SCIM address**. The token is shown only this once.
4. In your identity system's provisioning settings, enter the SCIM address as the tenant URL and the token as the secret token.

## What SCIM does here

- When the identity system creates a person, they get an account with their email. If someone in the portal already has that email, SCIM takes over their account. The one exception is an administrator's account.
- When you turn a person off or delete them in the identity system, they're disabled in the portal. Their account stays, so if the identity system creates them again, they get the same account back.
- People are matched by the user name the identity system sends, even when it isn't an email.
- Groups the identity system pushes appear in **Groups**, and only SCIM can change their members and names. If a pushed group has the same name as a group you made by hand, it takes that group over. If the identity system later deletes it, the group comes back to you with the members you gave it. SCIM only adds people it provisioned to its groups.
- For people who come from SCIM, the identity system manages their name and email. They sign in with a sign-in provider, often the same system through [SAML or OpenID Connect](/portal/console/sign-in-providers/).

To revoke a token, press **Revoke** in the card. The system using it can no longer provision anyone.
