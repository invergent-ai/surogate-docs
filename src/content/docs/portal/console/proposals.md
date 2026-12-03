---
title: Proposed changes
description: Changes to the sites that wait for an administrator, who reads them, previews them, and approves or rejects them.
---

Changes that don't come from the portal's administrators never go straight to the sites. Instead, the portal's AI (such as the [builder](/portal/sites/assistants/#describe-a-change) that people describe a change to) **proposes** the change. It waits under **Proposed changes** until an administrator reads it, opens a preview, and approves or rejects it. **Proposed changes** is for administrators, and appears on portals where the portal keeps the site files itself.

## What may be proposed

A proposal changes what the sites are built from:

- pages, layouts and a site's design;
- forms, flows, values, data models, endpoints, jobs and guides;
- content types, vocabularies and collections.

A proposal can never change a site's own settings, its addresses or who may edit it. Connectors, apps, agents, the links to other products, user fields and file folders are off limits too. Those stay with the portal's administrators and developers.

## The list

Waiting proposals come first, followed by the latest decided ones: **Published**, **Rejected** or **Withdrawn**. Each shows its title, how many files it changes, and when it was proposed.

## Read a proposal

Open a proposal to see:

- **What it is for:** its title and description.
- **Each file it changes,** with the lines it removes and adds. A new file shows every line as added, and a removed file shows every line as removed.
- **Whether it would break the site.** The proposal is checked the same way a save is, and checked again against the newest version when you preview or approve it. If it would break the site, it lists why and can't be approved.
- **What to look at closely.** The page points out the files where any of these change:
  - who a job runs as;
  - who can reach a page, a form or an endpoint;
  - who may see or change something;
  - what is called, emailed or asked outside the portal.

## Preview a proposal

**Make a preview** creates a [preview environment](/portal/developer/previews/) of the sites as they are now, with the change applied. Nothing in the change runs until you ask. **Open the preview** shows it the way a visitor would see it. A preview lasts seven days, or until the proposal is decided. A portal can have up to ten previews at once, counting its developers' previews too.

## Approve or reject

- **Approve and publish:**
  - The change is saved as a [version](/portal/console/versions/) with the proposal's title, and goes live.
  - You can't approve a change you proposed yourself. Someone else has to.
  - **Stale proposals:** if the same files on the sites have changed since the proposal was made, it can't be approved. Reject it and ask for it again.
  - If only other files have changed, the proposal is published on top of them.
- **Reject:** write why. Nothing changes, and whoever proposed it reads your note.

Whoever proposed a change can withdraw it while it's waiting. Each proposer can have up to five proposals waiting and make up to thirty an hour, and the portal holds up to twenty waiting in total. A decided proposal keeps its files for 90 days.

## For agents and developers

An agent proposes changes through the portal's API, using a token that holds **Propose changes**, given by name only. The calls are described in [Developer: Assistants](/portal/developer/assistants/#propose-a-change-through-the-api).

A token can propose and withdraw, but it can never approve, whatever else it holds.
