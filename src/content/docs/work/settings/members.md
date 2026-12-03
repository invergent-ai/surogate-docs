---
title: Members and roles
---

The **Members** tab shows who is in your active project and what each of them may do. Every member has one of three roles: **Viewer**, **Editor** or **Owner**. Owners add people, change roles and remove members. Anyone can leave, except the last owner.

You'll find the tab in Settings. It shows the active project, so to manage another project, switch to it first (see [The project switcher](#the-project-switcher)).

## Adding someone

You need the **Owner** role.

1. Open **Settings**, then **Members**.
2. In the row above the table, type the person's username or email in **Username or email**.
3. Pick their role. The picker starts on **Editor**.
4. Choose **Add member**.

The person must already have a Surogate account. The match is exact, so part of a name or email finds nothing. If the add fails, the form keeps what you typed and tells you why:

- **No account has that username or email.**: nobody matches exactly.
- **That account is deactivated.**: the account exists but has been switched off.
- **That person is already a member of this project.**: change their role in the table instead.
- **Surogate Hub could not be reached, so nothing changed. Try again.**: a temporary error. Wait a moment and try again.

## What each role can do

The roles go up from Viewer to Editor to Owner, and each can do everything the one below it can.

| What | Viewer | Editor | Owner |
|---|---|---|---|
| See the project's agents, datasets, knowledge bases, skills, models, training runs and evaluations | Yes | Yes | Yes |
| Create, edit and delete them, start and stop agents, run training and evaluations, save keys in the Vault. This covers anything that spends credits | No | Yes | Yes |
| Chat with an agent, or in the Playground | No | Yes | Yes |
| Open the project's **Sessions** (conversations) | No | Yes | Yes |
| See who is in the project, and leave it | Yes | Yes | Yes |
| Add or remove members, change roles, rename the project | No | No | Yes |
| See and cancel **Paused work** | No | No | Yes |
| Read the project's sign-in settings (**Authentication**) and change them | No | No | Yes |
| See the plan, credits and [usage](/work/settings/usage/) | Yes | Yes | Yes |
| Change the plan, update the payment method, top up, change add-ons | No | No | Yes |
| Set up payouts for [monetized agents](/work/monetize/) | No | No | Yes |
| Create, edit and delete a monetized agent's offers | No | Yes | Yes |

Platform administrators pass every one of these checks, in every project.

### Viewers

A viewer can look around but can't change anything. Controls that would change something are switched off, with the hint **Viewers can't change this project**. The chat, the Playground and the **Sessions** page show that message instead of their content. A session holds a member's chat with the agent, so viewers can't open the project's conversations. If someone needs to read sessions, make them an editor.

### Editors

Editors do the day-to-day work in the project. They build and edit agents, run training and evaluations, chat, and read every member's sessions. They can't change members, billing or the project's own settings. For them, billing controls show **Only owners can change this**.

### Owners

Owners can do everything editors can, and also manage people, billing and project settings. Whoever creates the project is its first owner, and a project always keeps at least one.

### Who can continue a session

Only the person who started a session can continue it: reply, take over the browser, archive or delete it. Everyone else sees **Only the person who started this session can continue it** under the chat box. Sessions that end users start on a channel have no member as their starter, so members can only read them.

Your conversations with the platform copilot are private. Other members, owners included, can't see them.

## The members table

The table shows each member's name, email and role, and when and by whom they were added. Owners also get a role picker on every row, and a **Remove** button on every row except their own. To leave the project yourself, use **Leave project** (below).

To change a role, pick another one in the row. The change applies at once. You can change your own role too, for example to hand ownership to someone else and step down. If you try to demote the last owner, you'll see **A project needs an owner. Make another member an owner first.**

Above the table, owners also see **Project name** with a **Rename** button.

When you remove someone, you're asked to confirm, and then their access to the project is gone. [Data Hub](/develop/features/hub/) groups update automatically to match.

## Leaving a project

**Leave project** is under the table, whatever your role. It asks you to confirm and then removes you from the project. Your schedules and missions there are paused, and the project disappears from your list. If you're the only owner, you can't leave until you make another member an owner.

## Paused work

Work in a project runs as the person who started it. When that person can no longer run work there, the platform pauses it, so it doesn't keep spending the project's credits. That happens when a member is removed, leaves or becomes a **Viewer**. Their running sessions, schedules and [missions](/work/tools/missions/) are all paused.

Promoting someone back to editor does **not** resume anything. Their paused work stays paused.

Owners see paused schedules and missions in a **Paused work** list under the members table, which appears only when something is paused. Each row shows the **Kind** (Schedule or Mission), the **Title**, the **Member** and when it was **Paused**. To get rid of an item, choose **Cancel** on its row, then **Cancel work** to confirm. A cancelled schedule or mission can't be resumed. Choose **Keep** to leave it as it is.

## The project switcher

In Dev mode, the top of the navigation shows the active project and your role in it. Click it to open a list of your projects, each with your role, and pick one to switch. Everything in the app, including the Members tab, then shows that project.

The list ends with **New project**, which asks for a **Name** and a **Color**. You become its owner.

The Work navigation has no switcher. Work uses the project you last picked (your browser remembers it), so to change project, switch in Dev mode first.

In every mode, platform administrators also see the **Users** and **Phone numbers** tabs in Settings. This page doesn't cover them.

## In enterprise mode

Enterprise installations differ in three ways. Only platform administrators can create projects (nobody else sees **New project**), and the **Billing** and **Authentication** tabs are both hidden. Members and roles work as described above.
