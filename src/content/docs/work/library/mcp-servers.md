---
title: MCP servers
---

The **Model Context Protocol (MCP)** is an open standard for connecting LLMs to outside systems: your CRM, your ticketing tool, GitHub, your internal APIs, anything that speaks MCP.

You set a server up once in the Library. After that, any agent in your workspace can attach it and use its tools.

## The MCP Servers tab

![The MCP Servers tab: the vault, the server list and the selected server’s transport, auth and exposed tools](../../../../assets/screenshots/work-library-mcp.png)

Go to **Library → Skills & Tools → MCP Servers tab.**

- **Left rail**: a **Vault** entry at the top (a lock icon, marked **In Settings**, which opens **Settings → Vault**), a search box, then the list of every server. Each row shows the server name and a `TRANSPORT · LAYER · N tools` line, with a green dot when the server is enabled.
- **Right pane**: the selected server's details. You see its name with transport and layer chips, an Enabled/Disabled status with the number of connected agents, the **Disable/Enable · Edit · Delete** buttons, its **Server ID** (with a copy button), the connection details, the auth method, whether it gets a signed-in website visitor's identity, the security-scan result, and the list of tools it exposes.

Click a server to open its details, or click **Add server** (top right) to create one.

## Adding a server

![The add-server form for a remote MCP endpoint](../../../../assets/screenshots/work-configure-add-mcp.png)

Click **Add server** to open the form titled "Add a server", with the subtitle "Connect an MCP endpoint and its tools become available to your agents." Its fields:

| Field | Notes |
|---|---|
| **Name** | Lowercase letters and hyphens (e.g. `stripe`, `github`). |
| **What it does** | One line, shown wherever the tool appears. |
| **Connection type** | **Remote endpoint (HTTP)** or **Local command (stdio)**. |
| **Web address (URL)** *(HTTP)* | The tool's MCP endpoint, e.g. `https://mcp.stripe.com`. |
| **How do you sign in?** *(HTTP)* | **API key** (stored in the Vault) or **OAuth** (sign in in a new window). |
| **API key** *(HTTP + API key)* | The key itself. It's saved securely to the Vault, and your agent never sees it. |
| **Command** *(stdio)* | The full command that starts the server, e.g. `npx -y @modelcontextprotocol/server-filesystem /workspace`. |
| **Environment** *(stdio)* | Optional. One `KEY=value` per line. For anything secret, use **Secrets**. |
| **Secrets** *(stdio)* | Optional. Keys from your Vault that the command receives as environment variables when it starts. Press **Add secret**, choose a Vault key (or **+ New key…** to save one), and type the variable it goes in. |
| **Timeout (seconds)** | Optional. Defaults to 120. |
| **Send the signed-in visitor's identity** | A switch, off unless you turn it on. See [Signed-in website visitors](#signed-in-website-visitors). |

The submit button reads **Add & connect** (HTTP + API key), **Connect** (OAuth) or **Add server** (stdio). A new server starts out **enabled**, at the **user** layer. It's also copied into the runtime's MCP registry, so the proxy picks it up on its next discovery cycle.

### What happens to your API key

When you add an HTTP server with an API key, Studio stores the key in the **Vault** under the server's name. The server itself only keeps a *reference* to that Vault entry, never the key. At runtime the MCP proxy looks up the reference and adds the key to each call, so the agent's sandbox never sees the secret. See [MCP & Vault](/develop/features/mcp-and-vault) for the full trust model.

### What happens to a local command's secrets

For a local command, **Secrets** works like the API key above. The server keeps only a reference to the Vault key and the variable it goes in. When the command starts, the proxy reads the value from the Vault and hands it over as that variable. The value is never shown in Studio again, and the agent's sandbox never sees it. In the server's details, **Secrets** lists each one as the Vault key and its variable, such as `RECORD_STATUS_CLIENT_SECRET → PORTAL_CLIENT_SECRET`.

### Choosing a connection type

- **Remote endpoint (HTTP / StreamableHTTP)**: for MCP servers hosted in the cloud, such as SaaS connectors, your internal API or third-party MCP services. This is the usual choice.
- **Local command (stdio)**: for tools that start as a subprocess, such as command-line tools or MCP servers shipped as npm packages.

## Authentication

- **API key**: a fixed key sent as a header. It's stored in the Vault and added by the proxy.
- **OAuth**: for servers that need an OAuth 2.1 sign-in (Salesforce, Slack, GitHub, most enterprise SaaS). You sign in in a browser window, and the platform stores the resulting connection (a refresh token), never your password.

The proxy also supports **Bearer token** and **no auth** for servers configured directly. The Studio "Add server" form only offers the two you'll use most. Whichever method you use, secrets live in the Vault and the proxy adds them to calls. They're never handed to the sandbox.

## The Vault

The **Vault** entry at the top of the left rail opens **Settings → Vault**. That's where the keys the proxy needs are kept, and once saved, a value is never shown again. See [Vault](/work/settings/vault/).

:::note[Credentials never reach the sandbox]
The platform trusts the agent's sandbox least of all its parts. Credentials live in the Vault, and the MCP proxy adds them as it forwards each call, so even an agent taken over by prompt injection can't steal them.
:::

For the full detail (reference syntax, encryption at rest, config layers), see [MCP & Vault](/develop/features/mcp-and-vault).

## Signed-in website visitors

A [website chat](/work/channels/website-widget/) can [let visitors sign in](/work/channels/signed-in-visitors/), so the agent knows who is asking. The switch **Send the signed-in visitor's identity** decides which servers such a visitor can reach:

- **Off** (the default): the server is closed to signed-in visitors. The agent doesn't offer them its tools, and a call to one is refused as if the tool did not exist.
- **On:** a signed-in visitor can use the server, and with every call it receives a signed token that says who the visitor is. The token is good for that server alone and for two minutes at most. The server decides what to show: a tool that returns records, for example, returns only that person's.

So a visitor who signed in can use **only** the servers that have the switch on, and none of the others. That includes a Composio toolkit attached to the same agent. Attach to the agent the visitors chat with only the servers you want them to reach.

When you turn the switch on, Studio reminds you: "The server receives a signed token naming the visitor. Turn on only for servers you trust." Visitors who signed in are people your server now knows by name, so turn it on only for servers you run, or trust as much as your own.

![The switch Send the signed-in visitor's identity turned on in the server form, with its note that the server receives a signed token naming the visitor.](../../../../assets/screenshots/work-mcp-identity-switch.png)

The server's details show the choice under **Visitor identity**: "Sent to this server for a signed-in website visitor", or "Not sent. A signed-in website visitor cannot use this server." Change it with **Edit**. It makes no difference to your own team's chats, or to anyone who is not a signed-in website visitor.

![A server's details, Visitor identity row: Sent to this server for a signed-in website visitor. Only servers that get it are open to those visitors.](../../../../assets/screenshots/work-mcp-visitor-identity-row.png)

A local command with the switch on is also told, when it starts, its own **Server ID**, your organisation and the agent that is calling, so it can check that a token was made for it.

**Record status** is a ready-made server for this: a visitor asks "what's the status of my request?" and gets the stage and decision of their own requests from your [Surogate Portal](/portal/), and nothing else. You give it the portal's address, a Client ID and a model, and its client secret under **Secrets**. [Let visitors sign in to your website chat](/work/channels/signed-in-visitors/#add-the-record-status-tool-in-studio) shows how to add it.

## Enabling, disabling, and security scanning

The **Enable / Disable** button turns the server on or off. Studio doesn't scan anything when you enable it. Instead, the **MCP proxy scans every tool a server advertises when it discovers them**, at attach or connect time. The scanner:

1. Runs each tool definition through checks for **invisible Unicode** (zero-width, bidi marks), **hidden HTML comments**, **prompt-injection patterns**, **tool-poisoning descriptions**, and **schema abuse**.
2. Computes a SHA-256 fingerprint for each tool (for rug-pull detection).
3. Drops any tool that fails. Only tools that pass are registered and offered to the agent.

The detail panel shows the result under **Security scan**: **Passed** / **Failed** with a scan timestamp, or *"Not scanned yet. Enable the server to scan its tools."* until the proxy has connected to the server.

## Attaching to an agent

Open the agent, then go to **Configure** → **Tools** → **Connect a tool**. You'll see three tabs:

- **From your Library**: the custom MCP servers you've added. Click **Attach** on the one you want.
- **Toolkits**: the live **Composio** catalog, which you can search and which can hold 1000+ toolkits. Attaching one sets up a shared `composio-{toolkit}` server for the project, and the broker sets up OAuth automatically under the agent's own account.
- **Add server**: the same "Add a server" form, so you can connect a brand-new server and attach it in one step.

Attaching a server gives the agent its **full (scanned) toolset**. Studio has no per-tool checkbox; the security scanner decides, removing unsafe tools before they reach the agent. Builders who need a tighter allow or deny list can set one in the agent config (`tools` / `disallowed_tools`).

To remove a server from an agent, detach it in the same place.

## Editing and deleting

- **Edit**: opens the same form, already filled in. For an HTTP + API-key server, leave the API-key field blank to keep the current key. For a local command, **Secrets** shows each secret by its Vault key and variable. Remove a row to stop passing it.
- **Delete**: a check runs first and lists any agents attached to the server. Stop those agents before you delete it. Servers used by system agents are protected and can't be deleted.

## Rug-pull detection

The scanner fingerprints every tool definition. If a server sends a *different* definition when it reconnects (the same tool name with different behaviour), the fingerprint no longer matches and the tool is flagged as a **rug-pull**. Usually the cause is an honest update on the server's side, but review the change before you trust the new definition.

## What MCP gives you in practice

| You want to… | Add an MCP server / toolkit for… |
|---|---|
| Create / read GitHub issues | `@modelcontextprotocol/server-github` (stdio) or the GitHub toolkit |
| Look up customer accounts in Salesforce | A Salesforce MCP server (OAuth) |
| Read internal docs from Confluence / Notion | Confluence / Notion MCP servers |
| Get current data from your data warehouse | A SQL MCP server (Postgres, Snowflake, etc.) |
| Send messages to Slack from inside an agent | A Slack MCP server (outbound, separate from the Slack channel) |
| Integrate your internal API | A custom HTTP MCP server (see [MCP & Vault](/develop/features/mcp-and-vault)) |

## What's next

Once you've covered the Library, head to [Channels](/work/channels/web/) to publish the agent, or jump to [Use cases](/work/use-cases/) for complete recipes.
