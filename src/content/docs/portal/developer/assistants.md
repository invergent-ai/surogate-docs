---
title: Assistants
description: The agents.yaml file, the assistant and website chat widgets, the console's help, builder and tagger agents, and the proposals API.
---

This page is the configuration behind [Assistants](/portal/sites/assistants/). That page covers what people see in a chat with an agent, who the agent talks with, and how you connect and use it.

## The agent and its key

The agent's key lives in a secret connector, such as `connectors/helper-key.yaml`:

```yaml
name: { ro: Cheia asistentului, en: The assistant's key }
kind: secret
```

You name the agents in `agents.yaml`, at the top of the portal's files:

```yaml
helper:
  url: https://helper-x1.cloud.surogate.ai
  agent: 7c1e9a52-3b4d-4e5f-8a6b-1c2d3e4f5a6b
  key: helper-key
  name: { ro: Asistentul primăriei, en: City Hall's assistant }
```

- `url`: the agent's own address, where it answers. Inside the same cluster, you can also use the agents' service address.
- `agent`: the agent's id, as Studio shows it.
- `key`: the connector holding the agent's key.
- `name`: what the portal calls the agent. Optional.

The portal talks to an agent with the agent's own API key, which you copy in Studio as [Connect your agents](/portal/sites/assistants/#connect-your-agents) explains. Name the agent here, with a secret [connector](/portal/developer/connectors/#a-connectors-file) for the key. Publish the files, then set the key's value in the console under **Connectors**.

The key works only for the agent and address that `agents.yaml` names. If you change either, set the key again. No action can use the key.

## The assistant on a page

To put a chat with an agent on a page, add the portal's `assistant` widget to the page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
regions:
  main:
    - id: ask
      app: portal
      widget: assistant
      preferences:
        agent: helper
        title: { ro: Întrebați-ne, en: Ask us }
```

- `agent`: an agent named in `agents.yaml`.
- `title`: the heading above the chat. Optional. Without it, the agent's `name` is the heading, and with neither, the chat has no heading.

The widget works once the agent is named in `agents.yaml` with its key. See [The agent and its key](#the-agent-and-its-key).

## The chat for visitors

To let visitors chat with an agent, give it a `website` in `agents.yaml`:

```yaml
helper:
  url: https://helper-x1.cloud.surogate.ai
  agent: 7c1e9a52-3b4d-4e5f-8a6b-1c2d3e4f5a6b
  website:
    publishableKey: surg_wk_…
```

- `publishableKey`: the website channel's key.
- `url`: the agent's own public https address, as the embed code names it. If the agent's `url` is already that address, leave this out.
- An agent used only for visitors needs no `key`.
- If the key is minted again or the channel is turned off, the chat stops until `agents.yaml` has the new key.

Then add the portal's `website-chat` widget to a region of the page's file:

```yaml
- id: help
  app: portal
  widget: website-chat
  preferences:
    agent: helper
    title: { ro: Întrebați-ne, en: Ask us }
    welcome: { ro: Bună! Cu ce vă putem ajuta?, en: Hi! How can we help? }
    accent: "#4f46e5"
```

- `title`: the chat's heading. Without it, the heading is the agent's `name`, or "Assistant".
- `welcome`: a greeting shown before the first message, up to 500 characters.
- `accent`: the chat's colour, as `#rrggbb`.
- `position`: `bottom-right` (the default) or `bottom-left`.

Leave `welcome`, `accent` and `position` out and the chat follows the look the agent's owner chose in Studio. `title` is always given: without it, the heading is the agent's `name`, or "Assistant".

To give the people who signed in an agent of their own, name it and the provider they sign in through:

```yaml
- id: help
  app: portal
  widget: website-chat
  preferences:
    agent: helper
    signedInAgent: member
    signedInProvider: keycloak
```

- `signedInAgent`: another agent of `agents.yaml` than `agent`, with its own `website`. The chat uses it for people who signed in through `signedInProvider`.
- `signedInProvider`: the slug of an OpenID Connect provider, 2 to 63 lower-case letters, digits and hyphens. It is required beside `signedInAgent` and means nothing without it. The console's page editor offers only the providers the portal has, and refuses any other.
- Anyone else, a person who signed in with a password or through another provider and an administrator seeing the portal as someone else included, gets `agent`.

For those people the chat is given `idTokenUrl` and `signInUrl`, and never the token itself. The widget reads the person's current ID token from `/_portal/api/me/id-token?agent=<id>` with the session cookie. That route answers only for an agent that a page the person sees gives to people who signed in, with the token of the provider that page names, and each read is in the audit log as `auth.id_token_read`. With under a minute left the portal renews the token with the provider's refresh token. If the provider ends the session, the route answers `401` with `sign_in_again`, and the chat shows **Sign in to continue**.

A page can have only one `website-chat` widget. Set up the channel in Studio first, as [A chat for visitors](/portal/sites/assistants/#a-chat-for-visitors) explains.

## The console's agents

The console has three agents of its own: the help agent, the builder and the tagger. Each has its own key connector, in `agents.yaml`:

```yaml
console-help:
  url: https://console-help-x1.cloud.surogate.ai
  agent: 2d4f6a8c-1b3e-4c5d-9e7f-0a1b2c3d4e5f
  key: console-help-key
  help: true
console-builder:
  url: https://builder-x1.cloud.surogate.ai
  agent: 9a1c3e5b-7d2f-4b6a-8c0e-2f4a6b8c0d1e
  key: console-builder-key
  builder: true
tagger:
  url: https://tagger-x1.cloud.surogate.ai
  agent: 5e7a9c1b-2d4f-4a6b-8c0d-1e2f3a4b5c6d
  key: tagger-key
  tags: true
```

- `help: true`: the console's Help. One agent at most.
- `builder: true`: Describe a change. One agent at most, and never the help agent.
- `tags: true`: Suggest tags. One agent at most, and never the help agent.
- Each of them needs its `key`.

A few more rules:

- **The help agent** belongs to the console alone. No page's assistant names it, no job's `askAgent` asks it, it has no `website`, and no other entry in `agents.yaml` is the same agent under another name.
- **The builder:** like the help agent, the builder belongs to the console alone.
- **The tagger:** the console's help agent can't also be the tagger.

To learn what each one does, see [Help in the console](/portal/sites/assistants/#help-in-the-console), [Describe a change](/portal/sites/assistants/#describe-a-change) and [Suggest tags for content](/portal/sites/assistants/#suggest-tags-for-content).

## The portal as a tool of an agent

The portal serves an MCP server at `/_portal/mcp`. An agent connects with a [service account](/portal/console/service-accounts/)'s token, as [Give an agent the portal as a tool](/portal/sites/assistants/#give-an-agent-the-portal-as-a-tool) explains. Give the token these scopes:

- `mcp`: **Use the portal as a tool of an agent**;
- `data`: **Read and change records of the data models, as the person may**, if the agent should read records;
- `proposals`: **Propose changes**, for the console's builder.

## Propose a change through the API

An agent proposes changes through the portal's API, with a token that holds **Propose changes** (`proposals`), given by name only:

1. `GET /_portal/api/proposals/base` gives the newest version and the files a proposal may change.
2. `POST /_portal/api/proposals` with `title`, an optional `description`, `baseVersion` and `changes`: each file's new text, or `null` to remove it.
3. `GET /_portal/api/proposals/<id>` shows where the proposal stands, including the note.

A token can propose and withdraw, but never approve, whatever other scopes it holds. What an administrator does with a proposal is described on [Proposed changes](/portal/console/proposals/).
