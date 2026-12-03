---
title: Integrations
---

The **Integrations** page lets your agent use the apps you already work in, such as Gmail, Slack and GitHub. Surogate connects them through Composio, so you sign in once and the agent gets the tools.

To open it, go to the agent's chat and click the **Connect your accounts** strip under the message box. The strip only appears when the agent has integrations assigned. The page lives at `/work/agents/<agentId>/integrations`. Its header reads "Integrations", with the subtitle "Connect third-party services to enhance your agent's capabilities." The **Back** link takes you back to the chat.

## Layout

- **Search box**: type in "Search integrations…" to filter the list by name.
- **Category sections**: toolkits are grouped under headings, one per category. Anything without a category goes under "Other".
- **Toolkit rows**: one row per integration, with an expand toggle, a logo (or its first letter if there is no logo), the name, and a **Connect** / **Disconnect** button.

Expand a row to see its description and an auth-mode badge, **API Key** or **OAuth**, which tells you how that toolkit signs in.

## Connecting a tool

![The Composio toolkit catalog, filtered by search](../../../../assets/screenshots/work-toolkits-catalog.png)

1. Open the **Integrations** page for the agent.
2. Find the service, by searching or by browsing the categories.
3. Click **Connect** on its row. The button reads "Connecting" while it works.
4. If the toolkit uses OAuth, a popup opens. Sign in with the provider and approve access there.
5. The page keeps checking until the provider reports the connection. Then it closes the popup, marks the row **connected**, and the button changes to **Disconnect**.

The list also refreshes whenever you come back to the window, so a connection you finished in another tab shows up on its own.

## Disconnecting a tool

1. Find the connected toolkit's row.
2. Click **Disconnect**. It reads "Disconnecting" while it works.
3. The row goes back to disconnected and the button changes back to **Connect**.

## Errors

If a connection fails to start, or a disconnect fails, an error message appears near the top of the page, for example "Failed to start the connection" or "Failed to disconnect". Fix the cause, then try again.

## Notes

- Integrations belong to one agent. The connections you make here apply only to the agent whose page you're on.
- The catalog and connection state come from Composio through the agent runtime. If the agent has no integrations back end configured, the page has nothing to show.
