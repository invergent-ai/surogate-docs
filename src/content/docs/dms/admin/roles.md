---
title: Roles and permissions
sidebar:
  label: Roles and permissions
---

Roles decide what people may do in the DMS. This page is for administrators who manage them: what a role is, how to make one and how to grant it to a person, a position or a unit.

## Roles

A **role** is a set of permissions. **Administration** › **Roles and permissions** lists the roles on the left: the built-in ones (**Access to special data**, **Archive administrator**, **Electronic archivist**, **Auditor**, **Integration**, **Capture operator**, **Data protection officer (DPO)**, **Registrar** and **Standard user**) and any you made. You can change the permissions of a built-in role, but not its name. Choose a role to see its permissions, grouped under **Documents**, **Registry**, **Capture** and **Administration**.

![The role Standard user and its permissions, in the groups Documents, Registry, Capture and Administration](../../../../assets/screenshots/dms-roles-list.png)

### Make a role

Press **New role**, type a **Role name** and press **Create**. Then tick the permissions the role should have and press **Save**.

![The role Approver with its permissions ticked](../../../../assets/screenshots/dms-roles-new.png)

## Grants

A role does nothing until it is **granted**. Choose the role and press **Grant the role**:

1. Under **Type of recipient**, choose a **Person**, a **Position** (whoever holds it) or a **Unit** (everyone who holds a position in that unit).
2. Choose the recipient.
3. Under **The unit it applies to**, leave it empty to apply across the whole institution, or choose a unit and tick **Include the subunits**.
4. Under **Document types** and **States of the document**, tick the types and states the role applies to. If you tick nothing, it applies to all of them.
5. Press **Grant**.

![Granting the role Standard user to the unit Urban Planning Department and its subunits](../../../../assets/screenshots/dms-roles-grant.png)

Administration permissions only take effect when the role is granted for the whole institution, with no limits on type or state.

**Who the role was granted to** lists each grant with its recipient, where it applies, its types and its states. **Revoke** removes a grant.

![The grants of Standard user: a person, a unit and a unit with its subunits](../../../../assets/screenshots/dms-roles-grants.png)

## How grants add up

A person may do everything that any of their grants allows. In the demo city hall, Andrei Ionescu holds Standard user for the General Secretariat and its subunits, and again for the Finance Department. He also holds Access to special data for the General Secretariat. Radu Florea holds Standard user through the unit Legal Department, because he holds a position in it. Mihai Stan holds the custom role Approver through the position Secretary General, for the whole institution.

See [Built-in roles](/dms/reference/roles/) for what each built-in role may do.
