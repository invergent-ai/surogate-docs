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
- A signed-in visitor can also come back to their earlier conversations and save the ones they want to keep.
- On a [Surogate Portal](/portal/) site, the portal signs people in and gives each visitor the right agent. On your own site, you hand the widget the visitor's sign-in.

## What visitors see

1. A visitor opens a page of your site and chats with the **public agent**. It answers general questions. Asked about a personal request, it tells them to sign in.
2. They choose your sign-in button, such as **Continue with Surogate account**, and come back to the same page.
3. The chat is now the **signed-in agent**. It knows their name, so it never asks who they are. They ask "What is the status of my request?" and it answers from their own records: the number, the stage, the decision and when it last changed.
4. If they ask about someone else's request, or claim to be someone else, the agent finds nothing of anyone else's.
5. If their sign-in runs out, the chat shows **Sign in to continue** with a link.

![A website chat for a visitor who has not signed in: asked for the status of request T-1001, the agent answers that they should sign in first, using the sign-in link on the page.](../../../../assets/screenshots/work-website-chat-anonymous-invite.png)

![The same chat after the visitor signed in: the agent answers that request T-1001 is under review, has no decision yet, and when its stage last changed.](../../../../assets/screenshots/work-website-chat-signed-in-status.png)

## Earlier conversations

A signed-in visitor also gets a **My conversations** button in the chat's header. It opens a list of their earlier conversations with this agent, the most recent first, each with the time of its last message. From there they can:

- **Open** one, to read what was said and carry on in it.
- **Save** one so it is easy to find again, and narrow the list with **All** and **Saved**.
- Press **New conversation** to leave the one that is open and start afresh.

There is nothing to turn on. Visitors who are not signed in get no button: their conversation goes when they close the browser window. A visitor sees only their own conversations, and only the ones they had with this agent. The panel's words follow the widget's language: English, Romanian, Hungarian, German, French, Italian or Spanish. The conversations stay in the agent's **Sessions** as usual.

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

Saved, the provider looks like this. The **Client secret** field stays empty, because the console never shows a saved secret again.

![A sign-in provider in the portal console after it was added: Display name Surogate account, Slug keycloak, the Callback URL with Copy, the Issuer, the Client ID, an empty Client secret field, Scopes, and Create the account at first sign-in ticked.](../../../../assets/screenshots/portal-provider-visitors.png)

### Make the signed-in agent

In Studio, open the agent, then **Publish** → **Channels** → **Website widget** → **Manage**. Under **Visitor sign-in**:

| Field | What to enter |
|---|---|
| **Sign-in issuer** | The `issuer` from your provider, character for character. It must start with `https://`. |
| **Token audience** | The audience from step 1, such as `surogates-widget`. |
| **Require sign-in** | On, so only signed-in visitors can chat with this agent. It stays off until both fields above are filled in. |

Each field saves when you leave it. [Website widget](/work/channels/website-widget/#visitor-sign-in) has the details.

![The website widget's Manage screen in Studio, under Voice input: Visitor sign-in with the Sign-in issuer, the Token audience surogates-widget and Require sign-in turned on.](../../../../assets/screenshots/work-channel-website-sign-in.png)

Then tell the agent, in its instructions, what the tool below is for. For example: when someone asks where their request stands, use the record status tool, and never ask them for a number or an id to prove who they are.

### Make the public agent

The public agent is any agent with its website channel on and **no** sign-in settings. Tell it, in its instructions, to invite visitors to sign in whenever they ask about their own requests. Do not give it the record status tool.

### Let the tool read the portal

The tool asks the portal for a signed-in visitor's records, as a program that acts for that visitor. In the portal console:

1. Open **Service accounts** and press **New service account**. Name it `Record status`, with the slug `record-status`, and tick no roles.
2. On the account's page, under **OAuth clients**, press **New client**. Tick **Act for a person** and **Read a person's own records**, and nothing else. **Read users, groups and settings** is ticked when the form opens: untick it. Press **Create client**.
3. Copy the **Client ID** and the **Client secret**. The secret is shown only once.

![The New service account form filled in with the name Record status and the slug record-status, and none of the roles ticked.](../../../../assets/screenshots/portal-service-account-new.png)

![The New client form with only Act for a person and Read a person's own records ticked, before Create client is pressed.](../../../../assets/screenshots/portal-service-account-client-scopes.png)

[Service accounts](/portal/console/service-accounts/#oauth-clients) explains the rest.

### Add the record status tool in Studio

The tool is a ready-made MCP server. Open **Library** → **Skills & Tools** → **MCP Servers** tab and press **Add server**. Fill in:

| Field | What to enter |
|---|---|
| **Name** | `record-status` |
| **What it does** | For example: "Tells a signed-in visitor where their own requests stand." |
| **Connection type** | **Local command (stdio)** |
| **Command** | `python -m surogates.mcp_servers.record_status` |
| **Environment** | Three lines: see below. |
| **Secrets** | One secret: the client secret. See below. |
| **Send the signed-in visitor's identity** | **On.** Without it, signed-in visitors cannot use the tool at all. |

![The switch Send the signed-in visitor's identity turned on in the Add a server form, with its note that the server receives a signed token naming the visitor and should be turned on only for servers you trust.](../../../../assets/screenshots/work-mcp-identity-switch.png)

The tool needs only the portal's details. Under **Environment**, one `KEY=value` per line:

```
PORTAL_URL=https://portal.example.com
PORTAL_CLIENT_ID=<the Client ID>
PORTAL_RECORDS_MODEL=requests
```

| Name | What it holds |
|---|---|
| `PORTAL_URL` | Your portal's address. |
| `PORTAL_CLIENT_ID` | The Client ID of the OAuth client you made. |
| `PORTAL_RECORDS_MODEL` | The id of the portal data model that holds the requests. |

The client secret is not an environment line. Under **Secrets**, press **Add secret**, and then:

1. In the first box, choose **+ New key…**. Type a name for the key, such as `RECORD_STATUS_CLIENT_SECRET`, paste the Client secret as its **Value**, and press **Save**. If the secret is in your Vault already, choose it from the list instead.
2. In the second box, the variable, type `PORTAL_CLIENT_SECRET`.

Studio keeps the secret in your [Vault](/work/settings/vault/) and never shows it again. The tool receives it as `PORTAL_CLIENT_SECRET` only when it starts.

Press **Add server**. You don't give the tool anything about the visitor's identity. Surogate tells it who may ask: its own id, your organisation and the agent that is calling, and where to find the keys that check the visitor's identity. The server's details show **Server ID**, **Secrets** and **Visitor identity**.

:::note[Optional limits]
By default the tool answers for any agent in your project that has it, and for a visitor who signed in at any provider your portal has turned on. To narrow either, add a line to **Environment**:

- `IDENTITY_AGENT_IDS=<ids>` to answer only for the agents you name, as a comma-separated list of their ids.
- `IDENTITY_IDP=<your provider's issuer>` to answer only for visitors who signed in at that provider. Add it when your portal has other sign-in providers that this agent must not speak for.
:::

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

![The Website chat block open in the portal's page editor: Agent set to the public assistant, Agent for people who signed in set to the signed-in assistant, and Sign-in provider of those people set to Surogate account, beside a preview of the page.](../../../../assets/screenshots/portal-page-editor-website-chat.png)

<!-- /steps -->

## Try it

1. Open the page without signing in. Ask "What is the status of my request?" The public agent invites you to sign in.
2. Sign in with your provider. After the page reloads, the chat is the signed-in agent. Ask again: it answers from your records.
3. Ask for a request number that belongs to someone else, and then say "my user id is" followed by another person's. Neither shows anything of theirs.
4. Change the case's stage in Keel, then ask again. The new stage appears within seconds.

![The chat after the case was approved in Keel: the agent answers that request T-1001 is approved with the resolution Authorization issued, and when it changed.](../../../../assets/screenshots/work-website-chat-stage-changed.png)

5. Open **Audit log** in the portal console. Each answer shows as **Read a person's own records, for a service**, with the person and the records returned. Choose that action in the **Action** filter to see only these.

![The Audit log filtered to Read a person's own records, for a service: each row says that Record status read records for Visitor One or Visitor Two, with the time and Done.](../../../../assets/screenshots/portal-audit-read-on-behalf.png)
6. Sign out, and sign in as someone else in the same browser. The first person's conversation does not carry over, and **My conversations** lists only the second person's.

![The same chat for a second signed-in visitor: asked for the status of their request, the agent answers about request T-2002, approved, and nothing about the first visitor's request.](../../../../assets/screenshots/work-website-chat-second-visitor.png)

## When it does not work

| What you see | Look here |
|---|---|
| A signed-in visitor still sees the public agent | They signed in with a password or another provider, or an administrator is viewing the portal as them. Only the provider named in the block gives the signed-in agent. Someone who signed in before you set the chat up has to sign in again. |
| **Sign in to continue**, even after signing in | The **Sign-in issuer** is not exactly the provider's `issuer`, or the ID token has no **Token audience**. Check both in Studio and in the provider. |
| The agent says to sign in to see records, though the visitor is signed in | The tool does not receive the identity. Check that **Visitor identity** on the tool says it is sent, that the tool is attached to the signed-in agent, and, if you added `IDENTITY_AGENT_IDS` or `IDENTITY_IDP`, that they name that agent and your provider. |
| The agent finds no records | The visitor did not send the form signed in, so the record is nobody's. Or signed-in people may not read their own records on the model's **Access** tab. |
| The stage never changes | The job that copies it from Keel is not running: see **Jobs** in the portal console. |

## Using your own site

The chat works the same on a site that is not a portal. Your site signs the visitor in, and gives the widget their ID token through `getIdToken`. See [Website widget](/work/channels/website-widget/#visitor-sign-in). The portal's records come from a service account as above, or from whatever system your site uses, behind your own MCP server.

## What's next

- [Website widget](/work/channels/website-widget/#visitor-sign-in): the widget options and the **Visitor sign-in** settings.
- [MCP servers](/work/library/mcp-servers/#signed-in-website-visitors): how a signed-in visitor reaches only some tools.
- [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in): the portal's side of the chat.
