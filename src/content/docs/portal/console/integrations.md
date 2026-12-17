---
title: Integrations
description: Connect the portal to Keel, to the DMS and to Surogate agents.
---

Under **Integrations**, you connect the portal to the services it works with: [Keel](#keel), the [document management system](#documents-dms), [Surogate agents](#agents) and the [other portals](/portal/sites/environments/#name-the-environments) it sends its versions to.

Like every other change, saving one of these pages makes a new version of the portal. If a change would cut off something that still uses the service, the console refuses it and lists what uses the service, so you know what to change first.

## Keys

A service's key never goes into its settings. It lives in its own secret [connector](/portal/console/connectors/), and the setting names that connector:

- **New key** makes the connector, with an id and a name.
- **Set the key** asks for the value. You enter it once and it is never shown again.
- Next to each key, **Connected** or **Not connected** tells you whether its value is set.

Each key serves one setting only. Keys already held by Keel, the DMS, an agent or an environment still appear in the list, but you can't pick them.

A key is tied to the address it is used with. If you change Keel's API address or project, the DMS's API address, or an agent's address or id, the page reminds you to set the key again after saving.

Any field refuses a value that looks like a key, such as one starting with `surg_sk_`, `keel_`, `sdms_sk_` or `pat_`. This keeps keys out of the settings by accident: paste them only through **Set the key**.

## Keel

![The Keel page before Keel is connected: the API address, the project and the app address to fill in, the service key with New key, the Advanced settings, and the portal's issuer and keys address to copy for Keel.](../../../../assets/screenshots/portal-keel-settings.png)

- **API address** and **App address:** Keel's business API, and its business app, where a case's link opens. Inside the same cluster, you can also use the API's service address.
- **Project:** the id of the Keel project the portal's people work in.
- **Service key:** the key of Keel's project, used by [Keel actions](/portal/sites/keel/) and by jobs that run on Keel's events. You don't need it just to show Keel's work on pages.
- **Advanced:** the audience the portal uses for Keel, and how long it waits for an answer, from 1,000 to 10,000 ms.
- **What it needs from the portal:** the portal's issuer and keys address. Press **Copy** and send them to Keel's administrator.
- **Workflows section:** where Keel's builder is, who can open the console's [Workflows](/portal/console/workflows/) section at each level, who works in Keel and who supervises, and who can change and start each workflow.

**Turn off** disconnects Keel. The key's value stays on its connector, ready if you reconnect. See [Keel](/portal/sites/keel/) for what Keel does on the portal.

## Documents (DMS)

The [DMS](/portal/sites/documents/) page works the same way as Keel's. You set its API and app addresses, its **Service key** for jobs that run on its events, and, under **Advanced**, the audience, the timeout and the largest file people can upload, from 1 to 5,120 MB.

![The Documents (DMS) page: the API and app addresses, the service key, and what the DMS needs from the portal.](../../../../assets/screenshots/portal-dms-settings.png)

## Agents

Here you list the [Surogate agents](/portal/sites/assistants/) the portal's pages chat with, up to 20 of them. Press **Add agent** to add one:

- **Id in the portal:** how the pages refer to it. You can't change it once saved.
- **Name**, in each language. Optional.
- **Address** and **Agent id in Surogate Studio:** where the agent answers, and its id, both from Surogate Studio.
- **API key:** the key the portal uses to chat with the agent. Choose **None** if the agent is only a website chat.
- **Website chat:** lets visitors chat with the agent on the site. Paste the **Publishable key** from the agent's Website channel in Surogate Studio. You can leave **Public address** empty when the agent's own address is https. An agent that a website chat gives to people who signed in is added the same way: see [Assistants](/portal/sites/assistants/#a-chat-for-visitors-who-sign-in).
- **Role in the console:** **Console help**, **Content tagger** or **Builder**. Only one agent can hold each role, so giving it to one agent takes it from the agent that had it. A role needs the API key, and the help and builder agents have no website chat. See [Assistants](/portal/sites/assistants/#describe-a-change).

![The Agents page: the agent helper with its name, address, Surogate Studio id, its API key marked Not connected with Set the key and New key, its website chat and its role.](../../../../assets/screenshots/portal-agents-settings.png)

**Remove** takes the agent out when you save. Any page or job that names it has to stop using it first. If the agent you remove holds a role, that role is turned off.
