---
title: Environments
description: Send a version of the sites from one portal to another, such as from Test to Production, for its administrators to approve.
---

Try changes on one portal, then send them to the portal people use. Nothing changes there until its administrators approve.

Many institutions run more than one portal: one for trying changes, such as **Test**, and the one people use, **Production**. Each of these is an environment. When a version is ready on Test, an administrator sends it to Production, where it arrives as a [proposed change](/portal/console/proposals/).

## What people see

**On Test,** an administrator opens a version on [Versions](/portal/console/versions/#send-a-version-to-another-environment) and presses **Send to Production**. The button stays greyed out until the key Production accepts the version with is set. That key is a [connector](/portal/sites/connectors/) on Test, and the console lists it with the other connectors, marked not connected until you set its value:

![The Connectors page: the connector "Key for Production" among the other keys, marked Not connected, with the Set credentials button.](../../../../assets/screenshots/portal-connectors-console.png)

**On Production,** the version arrives under [Proposed changes](/portal/console/proposals/). Its administrators read it, preview it, and approve or reject it. The key itself is a Production token, made by someone signed in there:

![The New token dialog: a Name, and the scopes to pick from, among them "Propose changes to pages, forms and app pieces, for an administrator to approve".](../../../../assets/screenshots/portal-token-new.png)

## What travels

A version carries every kind of file a proposal may change: pages, layouts, designs, forms, flows, values, data models, endpoints, jobs, guides and content types. If Production has one of these files and the version doesn't, the proposal removes it there.

Everything that belongs to a single portal stays put: each site's own settings (its addresses and who may edit it), connectors and their keys, apps, agents, Keel and the DMS, and the list of environments itself.

## Name the environments

You tell a portal which other portals it sends to under **Integrations → Environments** in the console. **Add environment** adds one. **Remove** takes one out when you save, and its key stays on its connector. Developers: see [Developer: Environments](/portal/developer/environments/).

![The Environments page: the environment production, with its name in each language, the other portal's address, and its key marked Not connected, with Set the key and New key.](../../../../assets/screenshots/portal-environments-settings.png)

Each environment has:

- an id, such as production: lowercase letters, digits and dashes, starting with a letter. A portal has at most 10 environments;
- a name for the console to show, in Romanian, English or both;
- the other portal's address, with no path. Inside the same cluster, its service address works too;
- a key: a secret [connector](/portal/sites/connectors/) on this portal that holds the key Production accepts the version with. **New key** creates it. Once the environment is saved, **Set the key** sets its value. See [Integrations](/portal/console/integrations/#keys).

The key opens only for the address the environment names. If you change the address, save, and the page asks you to set the key again. The key is only for sending versions: no action may use it, and neither Keel, the DMS nor an agent may name it.

## Make the key

The key is a token on the other portal that is allowed to propose changes:

1. On **Production**, someone signed in makes a token under **Tokens** with **Propose changes** and nothing else. Proposals arrive under that person's name, and nobody can approve their own proposal, so pick someone other than the administrators who will approve. An account made just for this works well.
2. Copy the token.
3. On **Test**, under **Integrations → Environments**, choose **Set the key** beside the environment's key and paste the token.

The version's page on Test now offers **Send to Production**. Until the key is set, the button stays greyed out.

## Send a version

See [Send a version to another environment](/portal/console/versions/#send-a-version-to-another-environment).
