---
title: Assistants
description: Put a chat with one of your Surogate agents on a page, for the people signed in to the portal or for any visitor.
---

An assistant puts a chat with one of your Surogate agents on a page of the portal. Signed-in people open it and talk with the agent, which answers using everything it has: its skills, its tools and its knowledge.

Each person sees only their own chats, and the agent keeps what it remembers about each person separate from everyone else.

## What people see

**Signed-in people** see the chat on the page, under its heading:

![A page of the site with the assistant "Ask us": the New chat button, "What should we do?" and a box to send a message.](../../../../assets/screenshots/portal-assistant-signed-in.png)

- The chat sits in a frame of its own, so the site's styles and the chat's styles never mix.
- People can start a new chat, go back to an earlier one, or forget the one that's open. Each chat is named after its first message.
- The portal's own words follow the page's language. The chat's own controls are in English.

**Visitors** see a link to sign in, which brings them back to the page afterwards:

![The same page for a visitor: "Sign in to talk with the assistant."](../../../../assets/screenshots/portal-assistant-visitor.png)

**No chat** is offered to people who may not see any page with the assistant. An agent can only be reached from the pages it is placed on, by the people who may see those pages. An administrator seeing the portal as someone else gets no chat either.

## Who the agent talks with

When a chat starts, the agent is told the person's name and email. What it remembers about one person stays with that person: no one else's chat can reach it.

Each person may start 20 chats in ten minutes and send 40 messages in five minutes, so no one can keep the agent busy for everyone else.

Memory belongs to the agent's key. If you make the agent a new key in Studio, everyone's memory with the agent starts afresh.

The agent's usage is billed to the agent's project, like all its work. The portal keeps the list of each person's chats. The agent keeps the chats themselves, and records each turn.

When a person forgets a chat, it disappears from their list in the portal. The agent still keeps the chat, with the person's name and email, as it does with all its work.

## Connect your agents

The portal talks to an agent using the agent's own API key.

1. **Copy the agent's key in Studio.** Open the agent, then **Channels → Web → Manage**, and copy the key. It starts with `surg_sk_`. Studio shows it once.
2. **Add the agent** under **Integrations → Agents** in the console: its address and its id from Studio, and its **API key**, a key made there with **New key**. See [Integrations](/portal/console/integrations/#agents).
3. **Save.** Then press **Set the key** next to the key and paste its value.

The key works only for the agent and address it was set for. If you change either one, set the key again (the page reminds you). No action can use the key.

Now place the assistant on a page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Assistant** with **Add a widget…**, then fill in its settings in its row:

- **Agent**: the agent to talk with. It is required, and lists the agents the portal's configuration names for this. When there is none, the widget is listed as **needs an agent** and can't be added.
- **Title**: the chat's heading, for each language. Without a title, the heading is the agent's name. With neither, the chat has no heading.

The form reminds you that **Who sees this block**, in the widget's row, decides who may chat with the agent and use what it can do. Choose it with that in mind. Developers: see [Developer: Assistants](/portal/developer/assistants/#the-assistant-on-a-page).

## A chat for visitors

A page can also offer a chat to all its visitors, signed in or not. This is the agent's website channel, the same chat Surogate can put on any website. It floats in a corner of the page and opens when the visitor clicks it.

1. **Turn on the website channel in Studio.** Open the agent, then **Channels → Website**. Turn it on and add every address the portal serves the page on to its allowed origins.
   - Each origin must match exactly, in scheme, host and port: `https://portal.primaria.ro` and `https://www.portal.primaria.ro` are two different origins.
   - The chat refuses to work on a page at any address not in the list.
   - Set a limit on the number of messages in one chat while you're there. Without one, chats have no limit.
   - **Save.** Then copy the publishable key, which starts with `surg_wk_`, and the agent's address from the embed code.
2. **Give the agent its website** under **Integrations → Agents**: tick **Visitors chat with it on the site** and paste the publishable key. You can leave the public address empty when the agent's own address is https. See [Integrations](/portal/console/integrations/#agents).
3. **Place the website chat**, one per page. On [Pages](/portal/console/pages/#the-portals-widgets), add **Website chat** with **Add a widget…**, then fill in its settings in its row:
   - **Agent**: the agent whose website channel this is. It is required, and lists the agents that have a website.
   - **Agent for people who signed in**: optional. A second agent, for the people who signed in through the provider below. It lists the agents that have a website, and must be another agent than **Agent**. Leave it empty to give everyone **Agent**. See [A chat for visitors who sign in](#a-chat-for-visitors-who-sign-in).
   - **Sign-in provider of those people**: shows once you've chosen that agent, and is required then. It lists the providers under **Sign-in** that use OpenID Connect.
   - **Title**: the chat's heading, for each language. If you leave it empty, it is the agent's name, or "Assistant".
   - **Welcome message**: its greeting, up to 500 characters, for each language. Left empty, the chat shows the agent's own.
   - **Colour**: **The agent's own colour**, unless you set one.
   - **Position**: which corner it sits in, bottom right or bottom left. Left unset, it is the agent's own corner.

   Once a page has a website chat, the widget is listed as **one per page** and can't be added again. Developers: see [Developer: Assistants](/portal/developer/assistants/#the-chat-for-visitors).

**What the chat looks like.** The chat wears the look its owner chose in Studio, under the website channel's **Appearance**: the subtitle, the logo, the accent colour, the welcome message, the corner and the suggested questions. The suggested questions appear as buttons under the welcome message, and a click sends one as the visitor's first message:

![The website chat on a portal page: the title Asistent (test) and a subtitle in the agent's accent colour, a welcome message, and three suggested questions as buttons under it.](../../../../assets/screenshots/portal-website-chat-suggested-questions.png)

- **The block's own settings win.** Set **Welcome message**, **Colour** or **Position** on the block, and the page uses yours instead of the agent's.
- **The title is always the block's.** It is the **Title** you give, or the agent's name from [Integrations](/portal/console/integrations/#agents), or "Assistant". It is never the title set in Studio.
- **Nothing to change in the portal.** When the owner changes the look in Studio, the portal's pages follow. A visitor's browser remembers the look it last saw, so from their second visit the chat button already has the agent's colour and corner.
- **The logo needs an `https` link in Studio.** A logo uploaded as an image stays in the snippet Surogate gives for other sites, and doesn't reach the portal.

**What visitors and the agent keep:**
- The chat runs on the agent's runtime, which stores each conversation as it stores all the agent's work.
- A visitor's chat lasts as long as they stay on the page. Going to another page starts a new chat.
- The agent's memory of a visitor stays with that visitor, through a cookie the agent's address sets in their browser for a year. Mention it in your cookie notice.
- Browsers that block cookies from other sites, as Safari does, may not keep that memory, or the chat, when the agent's address differs from the portal's.

**The publishable key:**
- It is designed to sit in a page.
- The allowed origins stop other websites' pages from using it, but they can't stop a program that calls the agent directly.
- All the chat's visitors share the agent's limit on how fast it answers.
- If the key is minted again, or the channel is turned off, the chat stops until the portal's configuration has the new key.

The page is the same for every visitor who isn't signed in, so it stays as fast as any other public page.

## A chat for visitors who sign in

A website chat can give the people who signed in a second agent of their own. That agent knows who each person is, and can use tools that answer about them alone, such as where their own request stands. Everyone else keeps the first agent. [Let visitors sign in to your website chat](/work/channels/signed-in-visitors/) walks through the whole setup, from the sign-in provider to the tool.

1. **Give the agent its sign-in in Studio.** Open the agent, then **Channels → Website**, and fill in **Visitor sign-in**. Turn on **Require sign-in** there, so the agent never chats with a visitor it can't identify.
2. **Add both agents** under **Integrations → Agents**, each with **Visitors chat with it on the site** ticked and its publishable key.
3. **Add the sign-in provider** under **Sign-in**, as [Sign in with your organisation account](/portal/console/sign-in-providers/) describes. Give it the name visitors will see on the button, and tick **Create the account at first sign-in**.
4. **Set the website chat** on its page: choose **Agent**, then **Agent for people who signed in** and **Sign-in provider of those people**.

![The Website chat block open in the portal's page editor: Agent set to the public assistant, Agent for people who signed in set to the signed-in assistant, and Sign-in provider of those people set to Surogate account, beside a preview of the page.](../../../../assets/screenshots/portal-page-editor-website-chat.png)

**What people see:**
- A visitor who isn't signed in chats with **Agent**. It can invite them to sign in when they ask about something personal.
- Someone who signs in through the provider named in the chat comes back to the same page, and now chats with **Agent for people who signed in**.
- If their sign-in with the provider has ended, the chat says **Sign in to continue**, with a link that brings them back to the page.
- Someone who signed in with a password, or through another provider, keeps **Agent**. So does an administrator seeing the portal as someone else.

**What the portal keeps:**
- Only for the provider that a website chat names, the portal keeps the person's sign-in with it, for as long as their session in the portal lasts, and gives it to the chat. It keeps nothing for any other provider.
- Every time the chat asks for it, the audit log records **Fetched the sign-in token for the website chat**.
- If you turn the provider off or delete it, everyone gets **Agent** again.
- Pick the provider your visitors use, not the one your staff sign in with.
- A person who edits pages by their own rights can only choose a provider that some page already names. An administrator can choose any.

Developers: see [Developer: Assistants](/portal/developer/assistants/#the-chat-for-visitors).

## Help in the console

One agent can also be the console's help. The tenant's administrators then find **Help** at the bottom of the console's menu. It opens a chat with that agent alongside the page they're working on:

![The console's Content page with the Help panel open on the right: "Help in the console", the New chat button and a box to send a message. Help and Describe a change are at the bottom of the menu.](../../../../assets/screenshots/portal-assistant-help-open.png)

- **Who sees Help:** the tenant's administrators, and on the default tenant, its install administrators. The agent doesn't need to be placed on any page for them.
- **Who does not:** everyone else, and an administrator seeing the portal as someone else.
- **Each administrator's chats are their own,** just as on a page. Signing in again from the chat brings them back to the same page of the console.
- **What the agent knows** is what you give it in Studio. To let it look things up in the portal, [give it the portal as a tool](#give-an-agent-the-portal-as-a-tool).
- **Keep the help agent for the console alone.** Anyone who can reach an agent can reach whatever its tools reach. So:
  - no page's assistant names it;
  - no job asks it;
  - it has no website chat;
  - no other agent in the portal's configuration is the same agent under another name.

Give the console its own agent, with its own key, and give it the role **Console help** under **Integrations → Agents**. Developers: see [Developer: Assistants](/portal/developer/assistants/#the-consoles-agents).

## Describe a change

One agent can be the console's **builder**. Everyone who writes content, and the tenant's administrators, then find **Describe a change** in the console's menu. There they describe a page or an app in their own words:

![The console with the Describe a change panel open: the New chat button, "What should we do?" and a box to send a message.](../../../../assets/screenshots/portal-assistant-describe-open.png)

The builder writes the change as the portal's files and proposes it. An administrator approves it under [Proposed changes](/portal/console/proposals/) before anything goes live.

1. **Give the agent the role Builder** under **Integrations → Agents**. Only one agent can be the builder, and it needs its key. Like the help agent, the builder belongs to the console alone, and it can't also be the help agent.
2. **Give it the portal as a tool** (see below), with a token holding both **Use the portal as a tool of an agent** and **Propose changes**. Give it nothing else, because everyone who writes content can reach what its tools reach.
3. **Tell it in Studio what it is for.** For example: describe the change back to the person, make it, propose it with a title and the name of who asked for it, then say that an administrator will look at it.

The builder can only change what a proposal may contain: pages, layouts, designs, forms, flows, contracts, values, data models, endpoints, jobs, guides, content types, vocabularies and collections. Everything it proposes is checked, and waits for an administrator.

**What the builder reaches:**
- It works as its own account, across the whole portal. Someone who writes content for one site can ask it to read or change any of these files on any site. Nothing goes live until an administrator approves it.
- Its proposals carry the builder's account, not the name of the person who asked. Tell it to write who asked, and why, in each proposal's description.
- The builder has the same limits as any proposer: at most five proposals waiting, and thirty an hour, shared by everyone who asks it. It can withdraw a proposal the person no longer wants.
- With **Propose changes**, the portal's tools never read records, whatever else its token holds.

## Suggest tags for content

One agent can suggest tags for the content people write. The content editor then shows **Suggest tags** under an entry's tags.

- Give the agent the role **Content tagger** under **Integrations → Agents**. Only one agent can be the tagger, and it needs its key. The console's help agent can't be the tagger.
- The agent receives the entry's title and text, and answers with tags. The portal keeps only what fits as a tag.
- **Give the tagger an agent with no tools.** Everyone who writes content can ask it, and what it reads comes from what they write.
- **Who may ask:** signed-in people who edit a site's or a library's content.
- **Its use:** each request is a separate conversation, billed to the agent's project.

## Give an agent the portal as a tool

An agent can use the portal itself while it works. Through the portal's MCP server, it can search a site and read the records of the data models its account may see.

1. **Make the agent an account.** Make a [service account](/portal/console/service-accounts/) for the agent. Give it the roles and data model permissions for what it may read. It can read nothing more.

2. **Give it a token.** Make a token for it with the **Use the portal as a tool of an agent** scope, and copy it.
   - If the agent should read records, add **Read and change records of the data models, as the person may**.
   - The tools only read, but with that scope the token can also change, through the portal's API, any records the account may change. Keep the token only in Studio's vault.

3. **Add the server in Studio.**
   - First put the token in the vault, as a credential.
   - Then add an MCP server. Its transport is HTTP, and its address is the portal's public one, such as `https://portal.primaria.ro/_portal/mcp`. The address identifies the tenant, so use the one people use.
   - For its authentication, choose **Bearer** and the credential.
   - Finally, give the server to the agent.

The agent now has these tools:

| Tool | What it does |
| --- | --- |
| `search_site` | Searches a site as a visitor would: its public pages, news and documents. |
| `list_records` | Lists the records of a data model the account may see, or those that match words or field values, a page at a time. |
| `get_record` | Reads one record. |
| `list_site_files` | Lists the files a proposal may change, their sizes, and the newest version. With **Propose changes** only. |
| `read_site_file` | Reads one of those files, 90,000 characters at a time. With **Propose changes** only. |
| `propose_change` | Proposes a change for an administrator to approve. Sent again, the same change is proposed once. With **Propose changes** only. |
| `get_proposal` | Reads where a proposal stands, the administrator's note included. With **Propose changes** only. |
| `withdraw_proposal` | Withdraws a proposal that still waits. With **Propose changes** only. |

A token with **Propose changes** gets `search_site` and the proposal tools. `list_records` and `get_record` are for agents that don't propose changes.

Each tool asks the portal as the agent's account, so the agent finds only what that account may see. The portal's audit log records each tool the agent uses, with the account's name. An answer longer than 100 KB is cut short, and the agent is told so.

The portal keeps these tools' names and descriptions the same from one version to the next, because Surogate sets aside any tool whose description changes after it first saw it.
