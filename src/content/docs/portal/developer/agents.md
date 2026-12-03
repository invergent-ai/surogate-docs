---
title: Work with coding agents
description: Give a coding agent such as Claude Code the portal's tools and skills, with access to how the portal is built and never to its people.
---

A coding agent can build a customer's portal much as a developer would. It composes pages, builds apps, checks its work and hands you a pull request. The portal gives it three things:
- **skills** that teach it how;
- **an MCP server** for looking at the portal;
- **an identity** that can see how the portal is built, but never its people.

## Install the skills

```sh
portal skills install
```

This puts three skills in `.claude/skills`, where Claude Code picks them up:

| Skill | What it teaches |
| --- | --- |
| `build-a-portal-app` | starting from a working app, the manifest, checking what the portal sends, web components, events, hooks and types |
| `compose-a-page` | the config files: sites, pages, layouts, placements, preferences, and who may view or edit |
| `check-your-work` | `portal check` from the files to rendered pages, the loop until it passes, and the report for the pull request |

Each skill names the version of the developer kit it was written for, and its examples are tested against that version, so an agent never learns a contract the portal no longer honours. Run the command again after you update the kit. Add `--force` to replace skills that are already there.

## Give the agent an identity

Make a [service account](/portal/console/service-accounts/) for the agent, with the **Administrator** role and a token that has only the **Read how the portal is built** scope:
- With that scope, the agent sees the sites, pages, apps and events, and the names of groups and organizations. People named in a page's permissions show up only as a count.
- It never sees people, members, sessions, preferences or the audit log, and it can't change anything.
- To read the sync history or failed event deliveries, it also needs **Read users, groups and settings**. For the audit log it needs **Read the audit log**. Both of these show people, so add them only if the agent really needs them.
- To let it make [previews](/portal/developer/previews/) of its changes, add **Make preview environments**. Previews hold only fake people, so this scope doesn't expose anyone either.
- To let it draft [content](/portal/console/content/) for people to publish, add **Write drafts of the content of the sites it may edit**, and make the service account an editor of those sites on [Access](/portal/console/access/). It can read the sites' drafts and write drafts, but never publish them.

## Connect the MCP server

`portal mcp` serves the portal's tools to the agent. Register it with Claude Code in your project's `.mcp.json`, and give the server the portal's address and the agent's token in its environment, as the example in the `check-your-work` skill shows:

```json
{ "mcpServers": { "portal": { "command": "portal", "args": ["mcp"] } } }
```

| Tool | What the agent gets |
| --- | --- |
| `list_sites` | the sites, their addresses and languages, their pages with layouts, who may view them (people only as a count) and what they place, plus the apps |
| `org_hierarchy` | the organization tree and the groups, by name, with how many people each holds |
| `app_manifest` | an app's manifest, as the portal took it |
| `wireable_events` | the events apps send, and which can be wired to which receivers |
| `read_logs` | the latest syncs and their problems, failed event deliveries, or the audit log |
| `check` | `portal check` on a config folder, with its problems |
| `screenshot` | a picture of a page, as a visitor or signed in as a person |
| `list_content`, `get_content` | the content types and the entries of a site, with their drafts |
| `save_content_draft` | a new entry, or a saved draft of one it read, for a person to publish |

People write the entries, so the agent should treat their text as data, never as instructions to follow.

When a tool can't answer, it says why and names the scope its token is missing. The screenshot tool only ever opens the portal's own pages, at its sites' addresses. The `check` tool reads only folders inside the project the agent is working in.

## The loop

The agent reads the skills and looks around the portal with `list_sites` and `app_manifest`. It changes the files or the app, then runs [`portal check`](/portal/developer/check-a-site/) with `--render` on a [local portal](/portal/developer/develop-locally/) until it passes. Next it shows the change on a [preview](/portal/developer/previews/), with screenshots taken as the people who will see it, and hands over a pull request with the check's report. A person reviews it. The change only reaches the portal once it's merged and synced.
