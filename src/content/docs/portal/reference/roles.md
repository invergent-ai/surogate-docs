---
title: Roles
---

In Surogate Portal, a role decides what someone can do in the console. Every portal starts with four roles, and you can add as many as you need on [Roles](/portal/console/roles/).

| Role | Where | What it allows |
|---|---|---|
| **Administrator** | Any tenant | Everything: the tenant's users, roles, groups, organizations, sign-in, [access](/portal/console/access/) and every section of the console. Administrators see and edit every site and page. |
| **Developer** | Any tenant | The sections that build a portal, at **Edit**. It can be renamed, changed and deleted. |
| **Manager** | Any tenant | People and roles at **Edit**; the audit log and access at **View**. It can be renamed, changed and deleted. |
| **User** | Any tenant | Nothing in the console. Every new account has it. It can be renamed, changed and deleted. |
| **Install administrator** | The main portal (the default tenant) | Everything an administrator does on the main portal, and create and manage tenants. |

On the main portal, you need the **Install administrator** role to manage users and sign-in. A plain **Administrator** there sees only **My tokens**.

A person can hold several roles and gets the rights of each. You set them on a user's page under [Roles](/portal/console/users/#roles), or in the **New user** dialog, which asks for at least one.

If you change your own roles, the console updates straight away. Only administrators can change their own roles.

Every tenant keeps at least one active administrator, so you can't remove the role from the last one or disable them. You also can't delete the **Administrator** role.

A [service account](/portal/console/service-accounts/) can hold any of its tenant's roles except install administrator. Each of its tokens is also limited by that token's scopes.

Roles can also come from a directory or a sign-in provider, through [group mappings](/portal/console/group-mappings/). These are kept separate from roles given by hand, and they update at the person's next sign-in or sync. A mapping can give any role the tenant has.
