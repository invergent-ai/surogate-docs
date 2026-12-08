---
title: Roles and permissions
sidebar:
  label: Roles and permissions
---

Keel has two sets of roles, one for each app. This page tells you who can do what in each.

- In **Keel Builder**, your role is your project role in Surogate Studio: **Viewer**, **Editor** or **Owner**. Owners change roles in Studio (see [Members and roles](/work/settings/members/)).
- In the **business app**, a person is **staff**, or staff and a **supervisor**. Owners appoint supervisors in Keel Builder, and supervisors add the rest of the staff.

## Keel Builder

| What | Viewer | Editor | Owner |
|---|---|---|---|
| See case types, rules, calendars, queues, scenarios, connections, versions and drafts | Yes | Yes | Yes |
| See the supervisors and the business app's address | Yes | Yes | Yes |
| See the agents of the case types, their figures, the steps they work and what they may use | Yes | Yes | Yes |
| Read an agent's sessions and raised hands, open a session, export an agent's runs for audit | No | Yes | Yes |
| Start drafts and change them; create case types, rules, calendars, queues, scenarios and connections | No | Yes | Yes |
| Ask the designer agent in a draft | No | Yes | Yes |
| Set up the project's helpers, by opening the project | No | Yes | Yes |
| Run dry runs and tests, publish drafts, move running cases | No | Yes | Yes |
| Discard a draft | No | One they created | Any |
| Set, replace and delete credentials | No | Yes | Yes |
| See effects and retry failed ones | No | Yes | Yes |
| Appoint, invite and demote supervisors | No | No | Yes |
| Create, see and revoke service keys | No | No | Yes |

Where editors see the save state, viewers see **You can view this project. Its editors and owners change it.**

## The business app

| What | Staff | Supervisor |
|---|---|---|
| See the Work page, every case of the project, and its history | Yes | Yes |
| Start cases | Yes | Yes |
| Claim, work and submit steps given to them or waiting in their queues; vote in their queues | Yes | Yes |
| Answer agents' questions given to them or waiting in their queues | Yes | Yes |
| Delegate an item they hold to a person or an agent, or return it to its queue | Yes | Yes |
| Reassign any open item except a vote to a person or an agent | No | Yes |
| Start optional actions, message agents, watch agents' sessions | Yes | Yes |
| Ask the case agent about a case or a process instance, and have it fill in their own form | Yes | Yes |
| Edit a case's documents while holding one of its steps; comment otherwise | Yes | Yes |
| See the Team page: invite, add and remove staff | No | Yes |
| See the Overview: figures, what needs attention, case types and where cases wait | No | Yes |
| Read the Audit: who did what in the project, with filters and a CSV export | No | Yes |
| Add and remove queue members, people and agents (Team page, **Queue settings**) | No | Yes |
| Turn agents off and on | No | Yes |
| Set and clear authority limits of staff and agents | No | Yes |
| Move a case by hand | No | Yes |
| Open the project in Keel Builder from the business app | No | Yes |

Supervisors cannot remove another supervisor from the staff. An owner has to demote them in Keel Builder first. Supervisors also don't define queues, serving orders or priorities. Builders do that.

## Agents and systems

- **Agents** act in a case much like people. They complete the steps given to them, take work items as queue members or delegates, raise hands, and start cases as intake agents. Maker-checker and authority limits apply to them just as they do to people.
- **Helpers** (the case agent and the designer agent) hold no work. The case agent reads a case or a process instance as the person asking, and fills in only that person's form. Keel records its reads as that person's views. The designer agent acts in one draft on behalf of the builder whose chat it is, and cannot publish.
- **Service keys** let another system your team connects act as a system of the project, so it can start cases and send case events. A key never completes a step. Owners create and revoke keys on the Settings page of Keel Builder (see [Settings](/keel/builder/settings/)).
