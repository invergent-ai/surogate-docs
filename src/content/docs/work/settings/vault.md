---
title: Vault
---

The **Vault** holds the keys and tokens your project's agents use: API keys for tools, channel tokens, and coding-agent and git credentials. You save a key's value once. Surogate stores it encrypted and never shows it again.

Open **Settings**, then **Vault**. The tab is there in both Dev and Work mode and shows the active project's keys. To see another project's keys, switch projects first.

## Add a key

1. Choose **Add key**.
2. Enter a **Name**, for example `GITHUB_TOKEN`, and the **Value**. The value field is masked.
3. Choose **Save**. A message confirms **Saved** and the name.

Both fields are required. If you save under a name that already exists, the new value replaces the old one.

## Replace a key's value

Choose **Update** on the key's row, enter the new value and choose **Save**. To close the field without saving, choose **Cancel** on the row.

The name stays the same, so everything that refers to the key picks up the new value straight away.

## Remove a key

Choose **Remove**. Studio first checks whether the key is still in use and lists any running agent's tools or active channel that needs it.

- **A key in use can't be removed.** Stop those agents or disconnect the channel first.
- **A key owned by a system agent can't be removed** either.

:::caution
If you remove a key that a voice line or model still points to, that line or model stops working. To rotate a key, replace its value with **Update** instead.
:::

## The key list

The header counts the keys (**3 keys**). Each row shows:

| Column | What it shows |
|---|---|
| Name | The key's name |
| **Used by** | The agent, user or part of Surogate that uses it, or **Not used** |
| Added | When the key was added |

- **Keys that belong to one agent's own account**, such as its git token, are listed for information only, without **Update** or **Remove**.
- **Tokens the platform creates for itself** aren't listed at all.
- **Keys from tools and channels** land here by themselves when you connect the tool or channel, so you don't always add keys by hand.

An empty vault tells you it's empty.

## Who can change it

Everyone in the project can open the tab and see which keys exist. To change anything, you need the **Editor** role ([what each role can do](/work/settings/members/#what-each-role-can-do)).

For a **Viewer**, **Add key** is switched off with the hint **Viewers can't change this project**, and **Update** and **Remove** don't show.

## Where keys are used

Everything else refers to a key by its name, so the value never reaches the agent's sandbox.

- **MCP servers.** When you add a remote MCP server with an **API key**, the key is saved here under the server's name, and the server keeps only a reference to it. The proxy adds the key to each call. See [MCP servers](/work/library/mcp-servers/) and [MCP & Vault](/develop/features/mcp-and-vault/). The **Vault** entry on the MCP Servers tab and the **Key vault** button on an agent's **Tools** section both open this tab.
- **Model deploy forms.** Models that Surogate only forwards requests to (an OpenRouter or URL model) take their API key from the vault. See [Models](/develop/features/models/#the-key-picker).
- **Voice providers.** For the [Voice channel](/work/channels/voice/#language-and-voice), you pick each speech provider's key from the vault. The exception is **Hugging Face or your own server**, where a key is optional.
