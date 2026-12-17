---
title: Sign in with your organisation account
sidebar:
  label: Sign-in providers
---

On **Sign-in**, an administrator connects the portal to your organisation's accounts, such as Microsoft Entra ID, ADFS, Keycloak or Google Workspace. People can then sign in with the account they already have. The portal speaks OpenID Connect and SAML, and most of these services offer both.

## Before you start

Register the portal as an application with your organisation's sign-in service. From that service you'll need:

- the **issuer**: the service's https address, such as `https://login.microsoftonline.com/<your directory>/v2.0`
- a **client ID** and a **client secret** for the portal

The service will ask you for the portal's **callback URL**. The console shows it while you add the provider (step 3 below), so you can copy it from there.

## Add a provider

1. On **Sign-in**, press **New provider**.
2. **Display name**: the name on the sign-in button. For example, "Entra ID" gives you **Continue with Entra ID**.
3. **Slug**: a short name in lower-case letters, digits and hyphens, such as `entra`. As soon as you type it, the console shows the **Callback URL**. Press **Copy** and register it with your sign-in service.
4. **Issuer**, **Client ID** and **Client secret**: copy these from your sign-in service.
5. **Scopes**: keep `openid email profile` unless your service asks for others. The list must include `openid`.
6. **Create the account at first sign-in**: when this is on, anyone your service lets in gets an account the first time they sign in. When it's off, only people you've already added as [users](/portal/console/users/) can sign in.
7. **On**: untick it to keep the provider ready but hidden from the sign-in page.
8. Press **Add provider**.

People are matched by email, so someone whose organisation email already belongs to a portal user signs in as that user. This only works when the provider says the email is verified. If it doesn't, the person can still sign in, but only to an account the provider made or linked before. No new account is made for them.

## Add a SAML provider

1. Press **New provider** and choose **SAML**.
2. Fill in **Display name** and **Slug**, as for OpenID Connect.
3. The console now shows the portal's **ACS URL** and **SP metadata URL**. Use these to register the portal with your IdP, or just give the IdP the metadata URL.
4. **SP entity ID**: how the IdP identifies the portal. Leave it empty to use the metadata URL. Only enter something else if your IdP expects it.
5. You can save at this point, with **On** unticked, and come back once you have the IdP's details.
6. **IdP sign-in URL** and **IdP signing certificate**: take these from the IdP's metadata. If the IdP is changing certificates, paste both.
7. **IdP entity ID**: the IdP's issuer, so the portal accepts sign-ins from that IdP only.
8. **Email attribute**, **Name attribute** and **Groups attribute**: the names of the attributes your IdP sends. Leave the email attribute empty to use the email the IdP names, or the NameID.
9. **ID attribute**: leave it empty to use the NameID. If your IdP sends a temporary (transient) NameID, set an attribute that stays the same instead.
10. **Trust the IdP's email**: tick this if a sign-in should be able to link an existing user by email. Without it, that can't happen.
11. Tick **On** and press **Save**.

![A new SAML provider: the portal's ACS URL and metadata URL to give to the IdP, and its SP entity ID, empty to use the metadata URL.](../../../../assets/screenshots/portal-provider-saml.png)

Sign-in always starts on the portal. A link on the IdP's own portal page that sends people straight here won't sign them in.

## Groups and existing users

- **Groups claim** (OpenID Connect) or **Groups attribute** (SAML): where the provider lists a person's groups, used by [group mappings](/portal/console/group-mappings/).
- **Link existing users by email**: someone whose email already belongs to a user signs in as that user. Administrators are never linked this way. Link them on their user page instead.

Once someone has signed in through a provider, the portal recognises them by the provider's own ID for them, even if their email changes later.

## Sign visitors in to a website chat

An OpenID Connect provider can also sign visitors in to a [website chat](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in), so the agent knows who it is talking to. SAML providers can't be used for this.

- Make a provider for your visitors, not the one your staff sign in with. Tick **Create the account at first sign-in**, so a visitor gets an account when they first sign in, and have the provider confirm email addresses.
- Name the provider in the chat's settings, under **Sign-in provider of those people**, on the page editor: see [Assistants](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in).
- While a chat names a provider, the portal keeps each person's sign-in with it for as long as their session in the portal lasts, to give to the chat. If you turn the provider off or delete it, the chat gives everyone its first agent again.

Here is a provider for visitors, once saved. **Create the account at first sign-in** is ticked, and the **Client secret** field is empty because the console never shows a saved secret.

![A saved provider for website visitors: Display name Surogate account, Slug keycloak, the Callback URL with Copy, the Issuer, the Client ID, an empty Client secret field, Scopes, and Create the account at first sign-in ticked.](../../../../assets/screenshots/portal-provider-visitors.png)

[Let visitors sign in to your website chat](/work/channels/signed-in-visitors/) sets up the whole thing, from the provider to the tool that answers about a person's own records.

## Change or delete a provider

Press a provider in the list to edit it.

![Editing the Entra ID provider: Display name, Slug, Callback URL with Copy, and Issuer.](../../../../assets/screenshots/portal-provider-edit.png)

The **Client secret** field shows empty. Leave it empty to keep the saved secret, or type a new one to replace it. Then press **Save**.

To delete the provider, press **Delete provider** in the same window and confirm. Nobody can sign in with it after that. Their accounts stay, and anyone who has a password can still sign in with it.

Deleting a provider also unlinks everyone who signed in through it, and for administrators a new provider won't link them back. So before you delete the provider you use yourself, set yourself a password on your user page or link your account to another provider. Otherwise you won't be able to sign in again.
