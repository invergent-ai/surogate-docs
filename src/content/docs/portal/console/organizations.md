---
title: Organizations
---

**Organizations** holds your structure: directorates, departments, offices and teams, nested inside one another. You need the **Administrator** role to manage it.

The list shows the structure as a tree. Each organization is indented under the one it belongs to, shows which one it is **Part of**, and shows how many members it has.

![The Organizations page: Head office with Finance and IT inside it, and Internal audit.](../../../../assets/screenshots/portal-organizations.png)

## Add an organization

1. Press **New organization**.
2. Type its **Name**.
3. In **Part of**, choose the organization it belongs to, or **Nothing (top level)**.
4. Press **Create organization**.

Two organizations in the same place can't share a name. If you try, the console says **An organization with this name already exists here.** A name also can't contain `/`, because [page permissions](/portal/sites/permissions/) refer to organizations by their path, such as `Primăria/Direcția IT`.

## Members

Open an organization to see its **Members**. You add and remove people the same way as for a [group](/portal/console/groups/#members), then press **Save members**. A person can belong to several organizations.

## Rename or move an organization

1. On the organization's page, press **Edit**.
2. Change the **Name**, or pick another organization in **Part of** to move it there, along with everything inside it.
3. Press **Save**.

**Part of** never offers the organization itself or anything inside it, so you can't move an organization into itself. If the name is already taken in the new place, the console refuses the change and keeps both the name and the place as they were.

![The Edit organization dialog: Name and Part of.](../../../../assets/screenshots/portal-organization-edit.png)

## Delete an organization

Press **Delete organization**, then **Delete organization** again to confirm. You can only delete an empty organization. If it still has members or organizations inside it, the page says **Remove its members and sub-organizations first.**
