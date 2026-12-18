---
title: Members and roles
---

The **Members** tab shows who is in your active project and what each of them may do. Every member has one of three roles: **Viewer**, **Editor** or **Owner**.

<!-- summary -->
- Owners add people, change roles and remove members. Anyone can leave, except the last owner.
- Viewers look, editors build and chat, owners also manage people, billing and project settings.
- Only the person who started a session can continue it.
- When a member is removed, leaves or becomes a viewer, their running work is paused.
- If your organisation uses [sign-in with its directory](/work/settings/sign-in/), a project can give roles to directory groups.

You'll find the tab in Settings. It shows the active project, so to manage another project, switch to it first (see [The project switcher](#the-project-switcher)).

## Adding someone

You need the **Owner** role. The person must already have a Surogate account.

1. Open **Settings**, then **Members**.
2. In the row above the table, type the person's username or email in **Username or email**.
3. Pick their role. The picker starts on **Editor**.
4. Choose **Add member**.

The match is exact, so part of a name or email finds nothing. If the add fails, the form keeps what you typed and tells you why:

| Message | What it means |
|---|---|
| **No account has that username or email.** | Nobody matches exactly. |
| **That account is deactivated.** | The account exists but has been switched off. |
| **That person is already a member of this project.** | Change their role in the table instead. |
| **Surogate Hub could not be reached, so nothing changed. Try again.** | A temporary error. Wait a moment and try again. |

## What each role can do

The roles go up from Viewer to Editor to Owner, and each can do everything the one below it can.

<!-- cards -->
- **Viewer.** Looks around but can't change anything. Can't chat or open sessions.
- **Editor.** Does the day-to-day work: builds agents, runs training and evaluations, chats, reads every member's sessions.
- **Owner.** Everything an editor can, plus people, billing and project settings.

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

Controls that would change something are switched off, with the hint **Viewers can't change this project**. The chat, the Playground and the **Sessions** page show that message instead of their content.

A session holds a member's chat with the agent, so viewers can't open the project's conversations. If someone needs to read sessions, make them an editor.

### Editors

Editors can't change members, billing or the project's own settings. For them, billing controls show **Only owners can change this**.

### Owners

Whoever creates the project is its first owner, and a project always keeps at least one.

### Who can continue a session

Only the person who started a session can continue it: reply, take over the browser, archive or delete it. Everyone else sees **Only the person who started this session can continue it** under the chat box.

Sessions that end users start on a channel have no member as their starter, so members can only read them. Your conversations with the platform copilot are private: other members, owners included, can't see them.

## The members table

The table shows each member's name, email and role, and when and by whom they were added. Owners also get:

- **A role picker on every row.** The change applies at once.
- **A Remove button on every row except their own.** You're asked to confirm, and then their access to the project is gone. [Data Hub](/develop/features/hub/) groups update automatically to match.
- **Project name** with a **Rename** button, above the table.

You can change your own role too, for example to hand ownership to someone else and step down. If you try to demote the last owner, you'll see **A project needs an owner. Make another member an owner first.**

To leave the project yourself, use **Leave project** (below).

## Organisation groups

If your administrator has connected Studio to your organisation's directory (see [Sign in with your organisation account](/work/settings/sign-in/)), the Members tab has an **Organisation groups** card. It lists the directory groups that give people a role in this project. People get the highest role of the groups they belong to, when they sign in and when their sign-in is renewed.

1. In **Organisation groups**, choose **Add group**, type the group's name exactly as the directory spells it, and pick **Viewer**, **Editor** or **Owner**.
2. Choose **Save groups**.
3. To drop a mapping, remove its row and choose **Save groups** again.

![The Organisation groups card with one row: the directory group staff mapped to Viewer, with Remove, Add group and Save groups](../../../../assets/screenshots/work-settings-members-organisation-groups.png)

People who get a role this way show **From groups** in the table. They follow the groups: when someone leaves the group, the role goes at their next sign-in. A role someone gave by hand, or changed by hand afterwards, stays as it is. Changing the role of someone who came from a group makes it a hand-given role. A project never loses its last owner this way: the change is skipped.

![A member row marked From groups, with the role Viewer and a Remove button](../../../../assets/screenshots/work-settings-members-from-groups.png)

Where anyone can create projects, only your administrator changes the groups, and owners see the card read-only with **Your administrator manages organisation groups.** On a single-organisation installation, owners change them. Every change is written to the project's [audit log](/work/settings/audit/) as **Changed organisation groups**.

## Leaving a project

**Leave project** is under the table, whatever your role. It asks you to confirm and then removes you from the project. Your schedules and missions there are paused, and the project disappears from your list.

If you're the only owner, you can't leave until you make another member an owner.

## Paused work

Work in a project runs as the person who started it. When that person can no longer run work there, the platform pauses it, so it doesn't keep spending the project's credits.

That happens when a member is removed, leaves or becomes a **Viewer**. Their running sessions, schedules and [missions](/work/tools/missions/) are all paused.

:::note
Promoting someone back to editor does **not** resume anything. Their paused work stays paused.
:::

Owners see paused schedules and missions in a **Paused work** list under the members table, which appears only when something is paused. Each row shows the **Kind** (Schedule or Mission), the **Title**, the **Member** and when it was **Paused**.

- **To get rid of an item**, choose **Cancel** on its row, then **Cancel work** to confirm. A cancelled schedule or mission can't be resumed.
- **To leave it as it is**, choose **Keep**.

## The project switcher

In Dev mode, the top of the navigation shows the active project and your role in it. Click it to open a list of your projects, each with your role, and pick one to switch. Everything in the app, including the Members tab, then shows that project.

The list ends with **New project**, which asks for a **Name** and a **Color**. You become its owner.

The Work navigation has no switcher. Work uses the project you last picked (your browser remembers it), so to change project, switch in Dev mode first.

In every mode, platform administrators also see the **Users** and **Phone numbers** tabs in Settings. This page doesn't cover them.

## In enterprise mode

Enterprise installations differ in four ways:

- Only platform administrators can create projects. Nobody else sees **New project**.
- The **Billing** tab is hidden.
- The **Authentication** tab is hidden.
- Every project is on the Enterprise plan: every allowance is unlimited, and no wallet is debited. See [Licences and enterprise mode](/develop/reference/licenses/#every-project-is-on-the-enterprise-plan).

Members and roles work as described above.
