---
title: Roles
description: Make roles in the console, give a person several of them, and use a role in every permission.
---

A role is a name for what a person may do. You make roles on **Roles** and give them to people. Then, wherever the portal asks who may see, edit or call something, you can answer with a role. A person can hold several roles and gets the rights of each one. To manage roles you need the **Administrator** role, or a role that opens **Roles** at **Edit**.

**Roles** lists every role with its code and how many people hold it. The four roles every portal starts with are marked **Predefined**.

![The Roles page: Administrator, Platform administrator, Developer, Manager, User, DSP/DMS user, Provider user and Viewer user, each with its code and how many people hold it.](../../../../assets/screenshots/portal-roles-list.png)

## The four roles every portal has

| Role | What it opens in the console |
|---|---|
| **Administrator** | Everything. You can't delete it or narrow its sections. |
| **Developer** | The sections that build a portal: sites, pages, menus, content, data, forms, flows, jobs, endpoints, search, versions and workflows, all at **Edit**. It doesn't open people, roles, sign-in or the audit log. |
| **Manager** | People: users, groups, organizations, invitations and roles at **Edit**, plus the audit log and **Access** at **View**. Nothing that builds the portal. |
| **User** | Nothing in the console. Every new account starts with it. |

You can rename, change and delete Developer, Manager and User like any role you make. **Reset to default** gives one of them back the sections it started with.

## Make a role

1. Press **New role**.
2. Type the **Code**: lower-case letters, digits and underscores, starting with a letter, such as `user_furnizor`. Permissions refer to the role by this code, so you can't change it once the role is saved.
3. Type the **Name in Romanian** and the **Name in English**, and add a **Description** if you like.
4. Under **Start from**, choose **An empty role**, or pick another role to start with its console sections.
5. Press **Create role**. The role's page opens.

Codes are unique. If you reuse one, you'll see **A role with this code already exists.**

## What a role opens in the console

On a role's page, **Console sections** has a line for every section of the console. Set each one to **No access**, **View** or **Edit**, then press **Save sections**.

![The Console sections of the role Platform administrator: Users, Roles and Data at Edit, the Audit log at View, every other section at No access.](../../../../assets/screenshots/portal-role-edit.png)

- At **View**, a person can open and read the section, but every button that changes something is hidden, and the server refuses any change.
- At **Edit**, they can change it too.
- A person with two roles gets the higher level for each section.
- The console's menu shows only the sections a person's roles open. If they type the address of another page, they see **Your roles do not allow this page**, and the server won't send that page's data to anyone whose roles don't open it.

The **Administrator** role has every section at **Edit**. Its page says so, and you can't change its levels.

## Clone, rename and delete

- **Clone role** makes a new role that starts with the same console sections. The original stays as it was.
- To rename, change the names and the description, then press **Save**. The code never changes, so renaming a role never breaks a permission that uses it.
- **Delete role** asks you to confirm first. If a model, a site, a form or an endpoint still uses the role, the console lists where and won't delete it until you take it out of those places. It also tells you if a [group mapping](/portal/console/group-mappings/) gives the role. If only people hold it, the console tells you how many will lose it, and deleting takes it from all of them.

## Who may give which role

Someone who isn't an administrator, but whose roles open **Roles** or **Users**, can give roles, within these limits:

- They can't give or take the **Administrator** role.
- They can't give or take a role that opens a section they don't have themselves.
- They can't add a section they don't have themselves to a role.
- They can't change their own roles.

If they try any of these, they see **You cannot give or take a role that has more access than you have.**

The same limits apply to everything else that changes what someone can do:

- Someone who isn't an administrator can't do the following to a person or program that holds the Administrator role, or a role with a section they don't have: set the password, reset the second step, end the sessions, link a sign-in identity, disable, export or erase them, or make a token or a client for a service account.
- They can't change or delete such a role either. Nor can they map an outside group, in a directory or a provider, to the Administrator role or to a role with more access than they have.
- A job runs with the rights of the person it names. Someone who isn't an administrator can only save a job that runs as themselves, or as a person who holds no administrator role and no section they lack. The same goes for asking a job to run right away. Only an administrator can change a job that runs as an administrator.
- Deciding who may use a model or an endpoint belongs to the **Access** section. Someone who edits **Data** or **Endpoints** without **Access** can save a model or an endpoint only if its permissions, the roles that hide its fields and the roles that may call it stay as they were. Writing to a database with SQL in a form, an endpoint or a job needs **Connectors** at **Edit**.
- Some changes ask people to confirm it's them if they signed in a while ago: roles, relations, who may use the executor, running a job right away, saving a data source or an endpoint, and a model or job that gives or hides access.
- Only an administrator can change the sections of the **User** role, which every new account gets. Nobody but an administrator can change their own fields.
- The **Data console** is never a section of a role. It reads records past their access rules, so only the Administrator has it.

## Roles from an action

A job that runs as an administrator can make and change roles with the Portal administration actions. The same limits apply as in the console:

- **Make a role** takes the role's id (its code, which never changes), its name in each language, an optional description, and **Rights**: the console sections it opens, each `'view'` or `'edit'` (for example `users: 'view'`, `sign_in: 'edit'`). It refuses any section the console doesn't have.
- **Change a role** takes the role's id and any of the name, the description and the rights. Anything you leave out stays as it is. The rights you give replace the role's sections.
- **Remove a role** is refused while a model, a site, a form or an endpoint uses the role, while a group mapping gives it, or while anyone still holds it. Take it from them first with **Give or take roles**.
- **Give or take roles** works on any role in the portal, just as the console does. A run can't give the Administrator role unless it holds it, and it never leaves the portal without an active administrator.

A run never gives a role a section it doesn't hold itself, and never changes a role that has a section it lacks.

## Where a role is used

Wherever a picker asks who may see or edit something, choose **A role**. That covers sites, pages, blocks, forms, libraries, folders, and who may use a model's records. See [Choose who](/portal/sites/permissions/#choose-who). A role can also narrow who may call an [endpoint](/portal/sites/endpoints/#who-may-call-it), and a [service account](/portal/console/service-accounts/) can hold any role.

To see what a role gives a person, use [Check access](/portal/console/access/).

Every change to a role, and every time someone gives or takes one, goes in the [audit log](/portal/console/audit/), with the before and after.
