---
title: Let visitors sign in to your website chat
sidebar:
  label: Signed-in visitors
description: Let visitors sign in on your site so the website chat knows who they are, and can tell them where their own requests stand.
---

A website chat can know who it is talking to. A visitor signs in on your site, and the agent can then answer questions about that person alone, such as "What is the status of my request?"

<!-- summary -->
- Visitors sign in with an OpenID Connect provider you choose, such as Keycloak or Microsoft Entra ID. Surogate never sees their passwords.
- You use two agents: one for everyone, and one for the people who signed in. Only the second can use tools that know who the visitor is.
- A visitor can only read their own records. The tool has no way to ask for anyone else's.
- On a [Surogate Portal](/portal/) site, the portal signs people in and gives each visitor the right agent. On your own site, you hand the widget the visitor's sign-in.

## What visitors see

1. A visitor opens a page of your site and chats with the **public agent**. It answers general questions. Asked about a personal request, it tells them to sign in.
2. They choose your sign-in button, such as **Continue with Surogate account**, and come back to the same page.
3. The chat is now the **signed-in agent**. It knows their name, so it never asks who they are. They ask "What is the status of my request?" and it answers from their own records: the number, the stage, the decision and when it last changed.
4. If they ask about someone else's request, or claim to be someone else, the agent finds nothing of anyone else's.
5. If their sign-in runs out, the chat shows **Sign in to continue** with a link.

## What you need

- **Two agents**, each with its [website channel](/work/channels/website-widget/) turned on and the addresses of your site as **Allowed origins**.
- **An OpenID Connect sign-in provider** that gives each signed-in person an ID token, and that confirms email addresses.
- **A Surogate Portal site** with a page for the chat. If your site is not a portal, see [Using your own site](#using-your-own-site).
- To answer "where does my request stand", a **data model** in the portal that holds the requests, and optionally [Surogate Keel](/keel/) to run them.
- The project [**editor** role](/work/settings/members/#what-each-role-can-do) in Studio, and the **Administrator** role in the portal.

Why two agents? A signed-in visitor can use only the tools that are set to receive their identity. Giving those visitors their own agent keeps everything else about your public agent as it is.

## Set it up

<!-- steps -->

### Prepare the sign-in provider

In your provider's own admin screens:

1. Register the portal as an application that uses the authorization code flow and has a client secret. The provider will ask for the portal's **callback URL**. The portal shows it in the next step, so you can come back and fill it in.
2. Make the provider add an **audience** of your choice to the ID tokens it gives this application, for example `surogates-widget`. You will type the same name in Studio. In Keycloak, add a mapper of type **Audience** to the application, with **Included Custom Audience** set to that name and **Add to ID token** on. The labels differ a little between versions.
3. Make the provider confirm every email address, and let visitors register if you want them to. In Keycloak, turn on **Verify email** and **User registration** in the realm's settings. The portal makes an account for a visitor only when the provider says their email is confirmed, and the agent is given the email only then.
4. Open `<your provider's address>/.well-known/openid-configuration` and copy the value of `issuer`. In Keycloak it looks like `https://auth.example.com/realms/shop`.

:::note
Keep a visitor's sign-in at the provider alive at least as long as they stay signed in to the portal. When it ends first, the chat asks them to sign in again.
:::

### Add the provider to the portal

In the portal console, open **Sign-in** and press **New provider**. Use these settings, and leave the rest as they are:

| Field | What to enter |
|---|---|
| **Display name** | The name on the sign-in button, such as `Surogate account`. Visitors see **Continue with Surogate account**. |
| **Slug** | A short name, such as `keycloak`. The console now shows the **Callback URL**: press **Copy** and register it with your provider. |
| **Issuer** | The `issuer` you copied. |
| **Client ID** and **Client secret** | From the application you registered. |
| **Create the account at first sign-in** | On, so each visitor gets an account the first time they sign in. |
| **On** | Ticked. |

Press **Add provider**. [Sign in with your organisation account](/portal/console/sign-in-providers/#add-a-provider) explains each field.

Use a provider for your visitors, not the one your staff sign in with.

### Make the signed-in agent

In Studio, open the agent, then **Publish** → **Channels** → **Website widget** → **Manage**. Under **Visitor sign-in**:

| Field | What to enter |
|---|---|
| **Sign-in issuer** | The `issuer` from your provider, character for character. It must start with `https://`. |
| **Token audience** | The audience from step 1, such as `surogates-widget`. |
| **Require sign-in** | On, so only signed-in visitors can chat with this agent. It stays off until both fields above are filled in. |

Each field saves when you leave it. [Website widget](/work/channels/website-widget/#visitor-sign-in) has the details.

Then tell the agent, in its instructions, what the tool below is for. For example: when someone asks where their request stands, use the record status tool, and never ask them for a number or an id to prove who they are.

### Make the public agent

The public agent is any agent with its website channel on and **no** sign-in settings. Tell it, in its instructions, to invite visitors to sign in whenever they ask about their own requests. Do not give it the record status tool.

### Let the tool read the portal

The tool asks the portal for a signed-in visitor's records, as a program that acts for that visitor. In the portal console:

1. Open **Service accounts** and press **New service account**. Name it `Record status`, with the slug `record-status`, and tick no roles.
2. On the account's page, under **OAuth clients**, press **New client**. Tick **Act for a person** and **Read a person's own records**, and nothing else. Press **Create client**.
3. Copy the **Client ID** and the **Client secret**. The secret is shown only once.

[Service accounts](/portal/console/service-accounts/#oauth-clients) explains the rest.

### Add the record status tool in Studio

The tool is a ready-made MCP server. Open **Library** → **Skills & Tools** → **MCP Servers** tab and press **Add server**. Fill in:

| Field | What to enter |
|---|---|
| **Name** | `record-status` |
| **What it does** | For example: "Tells a signed-in visitor where their own requests stand." |
| **Connection type** | **Local command (stdio)** |
| **Command** | `python -m surogates.mcp_servers.record_status` |
| **Environment** | One `KEY=value` per line: see below. |
| **Send the signed-in visitor's identity** | **On.** Without it, signed-in visitors cannot use the tool at all. |

Press **Add server**. The environment is what the tool needs to check who is asking and to reach the portal:

```
IDENTITY_ISSUER=<the identity issuer>
IDENTITY_JWKS_URL=<the identity issuer>/.well-known/jwks.json
IDENTITY_AUDIENCE=<the tool's own id>
IDENTITY_ORG_ID=<your organisation id>
IDENTITY_AGENT_IDS=<the signed-in agent's id>
IDENTITY_IDP=<your provider's issuer>
PORTAL_URL=https://portal.example.com
PORTAL_CLIENT_ID=<the Client ID>
PORTAL_CLIENT_SECRET=<the Client secret>
PORTAL_RECORDS_MODEL=requests
```

| Name | What it holds |
|---|---|
| `IDENTITY_ISSUER` | The address Surogate signs the visitor's identity as. |
| `IDENTITY_JWKS_URL` | Where Surogate publishes the keys that check that identity: the same address, followed by `/.well-known/jwks.json`. |
| `IDENTITY_AUDIENCE` | This tool's own id. |
| `IDENTITY_ORG_ID` | The id of your organisation in Surogate. |
| `IDENTITY_AGENT_IDS` | The id of the signed-in agent, as under **Agent id in Surogate Studio** in the portal's [Integrations](/portal/console/integrations/#agents). Several agents go in one comma-separated list. |
| `IDENTITY_IDP` | Your provider's issuer: only people who signed in there count. |
| `PORTAL_URL` | Your portal's address. |
| `PORTAL_CLIENT_ID` and `PORTAL_CLIENT_SECRET` | The OAuth client you made. The secret is the only secret in the list. |
| `PORTAL_RECORDS_MODEL` | The id of the portal data model that holds the requests. |

Studio does not show three of these, so get them as follows:

- **The identity issuer and your organisation id:** ask whoever looks after your Surogate installation.
- **The tool's own id:** press **Ctrl+/** (**⌘+/** on a Mac) to open the [Copilot](/work/tools/copilot/) and ask it to list your MCP servers with their ids. Then open the tool, press **Edit**, set `IDENTITY_AUDIENCE` and press **Save changes**.

When you save, the server's details show **Visitor identity** as sent to this server. Only people who can edit the server can read the environment values back; everyone else sees the names alone.

### Attach the tool to the signed-in agent

Open the signed-in agent, then **Configure** → **Tools** → **Connect a tool** → **From your Library**, and press **Attach** on `record-status`. Attach it to this agent only.

### Make records the visitor owns

The tool shows a visitor the records they own: the ones they sent themselves, signed in. Make a data model for the requests, with the fields the tool reads, and a form that fills it in. [Keep a record in step with its case](/portal/sites/keel/#keep-a-record-in-step-with-its-case) builds all of it in the console, and keeps each record's stage in step with its case in Keel.

On the model's **Access** tab, make sure signed-in people may read their own records. A visitor can see nothing of a model they may not read.

### Put the chat on a page

In the portal console, open **Pages**, open the page, press **Add…**, then **Add a widget…**, and choose **Website chat** under **The portal's**. Set:

| Field | What to choose |
|---|---|
| **Agent** | The public agent. Everyone sees it first. |
| **Agent for people who signed in** | The signed-in agent. |
| **Sign-in provider of those people** | The provider from step 2, such as **Surogate account**. This field shows once you have chosen the signed-in agent. |

Both agents must be listed under **Integrations** → **Agents** with **Website chat** ticked and their publishable keys. Press **Save**. [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors) covers the other settings.

<!-- /steps -->

## Try it

1. Open the page without signing in. Ask "What is the status of my request?" The public agent invites you to sign in.
2. Sign in with your provider. After the page reloads, the chat is the signed-in agent. Ask again: it answers from your records.
3. Ask for a request number that belongs to someone else, and then say "my user id is" followed by another person's. Neither shows anything of theirs.
4. Change the case's stage in Keel, then ask again. The new stage appears within seconds.
5. Open **Audit log** in the portal console. Each answer shows as **Read a person's own records, for a service**, with the person and the records returned.
6. Sign out, and sign in as someone else in the same browser. The first person's conversation does not carry over.

## When it does not work

| What you see | Look here |
|---|---|
| A signed-in visitor still sees the public agent | They signed in with a password or another provider, or an administrator is viewing the portal as them. Only the provider named in the block gives the signed-in agent. Someone who signed in before you set the chat up has to sign in again. |
| **Sign in to continue**, even after signing in | The **Sign-in issuer** is not exactly the provider's `issuer`, or the ID token has no **Token audience**. Check both in Studio and in the provider. |
| The agent says to sign in to see records, though the visitor is signed in | The tool does not receive the identity. Check **Visitor identity** on the tool, and that `IDENTITY_AUDIENCE`, `IDENTITY_AGENT_IDS` and `IDENTITY_IDP` match. |
| The agent finds no records | The visitor did not send the form signed in, so the record is nobody's. Or signed-in people may not read their own records on the model's **Access** tab. |
| The stage never changes | The job that copies it from Keel is not running: see **Jobs** in the portal console. |

## Using your own site

The chat works the same on a site that is not a portal. Your site signs the visitor in, and gives the widget their ID token through `getIdToken`. See [Website widget](/work/channels/website-widget/#visitor-sign-in). The portal's records come from a service account as above, or from whatever system your site uses, behind your own MCP server.

## What's next

- [Website widget](/work/channels/website-widget/#visitor-sign-in): the widget options and the **Visitor sign-in** settings.
- [MCP servers](/work/library/mcp-servers/#signed-in-website-visitors): how a signed-in visitor reaches only some tools.
- [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in): the portal's side of the chat.
