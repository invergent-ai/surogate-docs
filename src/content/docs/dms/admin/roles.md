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

1. Under **Type of recipient**, choose a **Person**, a **Position** (whoever holds it), a **Unit** (everyone who holds a position in that unit) or a **Group** (everyone in the group; see [Groups](#groups)).
2. Choose the recipient.
3. Under **The unit it applies to**, leave it empty to apply across the whole institution, or choose a unit and tick **Include the subunits**.
4. Under **Document types** and **States of the document**, tick the types and states the role applies to. If you tick nothing, it applies to all of them.
5. If the role holds a registry permission, tick the **Kinds of registration** the grant covers. If you tick nothing, it covers all kinds.
6. Press **Grant**.

![Granting the role Standard user to the unit Urban Planning Department and its subunits](../../../../assets/screenshots/dms-roles-grant.png)

Administration permissions only take effect when the role is granted for the whole institution, with no limits on type, state or kind of registration.

**Who the role was granted to** lists each grant with its recipient, where it applies, its types, its states and its kinds of registration. **Revoke** removes a grant.

![The grants of Standard user: a person, a unit and a unit with its subunits](../../../../assets/screenshots/dms-roles-grants.png)

### Kinds of registration

A grant of a role that holds **Sees registrations**, **Registers documents** or **Cancels registrations** may be limited to some kinds of registration: **Incoming**, **Outgoing**, **Internal**, **Reply** or **For information**. The limit narrows all three together. A grant for incoming registrations only reads, registers and cancels incoming registrations and does none of it for an outgoing one, and the register's form offers it for incoming ones only. A grant with kinds is not for the whole institution, so a role that holds an administration permission or **Manages the registers** gives none of it through that grant.

To let a person read every kind but register only incoming ones, make two grants of two roles: one role with **Sees registrations** for all kinds, and one role with **Registers documents** for **Incoming**. The DMS refuses a grant with kinds when the role holds none of the three permissions.

## Groups

A **group** is a named set of people that a role, or a [collection](/dms/work/favorites-and-collections/), can be given to in one step, instead of person by person. A group is made one of two ways:

- **Members added by hand**: an administrator adds and removes the members one at a time.
- **From the identity directory**: the group carries the exact name of a group in your institution's identity directory, written as the directory writes it. Its members are the people whose last sign-in named that group. Nobody adds or removes them by hand. A name the DMS has no group for grants nothing.

Two groups cannot have the same name, nor the same name in the directory.

Open **Administration › Groups**; it is for people who manage access for the whole institution. The page lists the groups by name with their **Source** and how many people are in each now.

- **Add a group** asks for the **Group name** and **Where the members come from**: **I add them one by one** or **From the identity directory**. The second adds **Name of the group in the directory**, to be written exactly as the directory writes it. A refused name is shown under its field.
- **Members** opens the list under the row. In a group made by hand, **Remove {name}** takes a person out, and **Add a member** adds an active person. In a directory group the list has no controls, and the page says that the members come from the sign-in. Taking the last person who can manage access out of a group that gives them that right is refused.
- **Edit** changes the name and, for a directory group, its name in the directory. The source of a group never changes: make a new group instead.
- **Delete** asks first. A group that a grant or a collection still names cannot be deleted, and the page says which.

Every change to a group is recorded in the audit log. A group is chosen as a recipient wherever a person, a position or a unit is: when you grant a role, and among the recipients of a collection.

## How grants add up

A person may do everything that any of their grants allows. A person also holds what is granted to a group they belong to, from their next request after they join it. In the demo city hall, Andrei Ionescu holds Standard user for the General Secretariat and its subunits, and again for the Finance Department. He also holds Access to special data for the General Secretariat. Radu Florea holds Standard user through the unit Legal Department, because he holds a position in it. Mihai Stan holds the custom role Approver through the position Secretary General, for the whole institution.

### Four permissions for drafts, Keel and mail

Four permissions are held over a document, like the document permissions: within a unit, for some types and some states.

| Permission | What it lets a person do |
|---|---|
| **Deletes drafts** | Delete a draft for good, with its versions, when nothing holds it. The reasons a draft is kept are in [The document page](/dms/work/document-page/#deleting-a-draft). It also needs the right to read the document. |
| **Marks rejections at approval** | Have a rejection recorded in their name from a step of a Keel flow, so the document shows the red **Rejected** pill. A reviewer who may only read and comment holds it. |
| **Starts ad-hoc circuits in Keel** | Start the ad-hoc circuit for a document from its page ([The Keel integration](/dms/admin/keel-integration/#the-ad-hoc-circuit)). |
| **Sends documents by e-mail** | Send a document from its page, as an attachment or a link that expires, and see what the document has had mailed, with the addresses ([Send a document by e-mail](/dms/work/document-page/#send-a-document-by-e-mail)). It also needs the right to read the document. |

The Archive administrator, the Electronic archivist and the Standard user hold all four, and the Registrar holds **Sends documents by e-mail**, since the Registrar sends the replies. A custom role that edits drafts does not delete them until you tick **Deletes drafts** on it. An installation that already has a role with one of these permissions must take it off before it moves to this version: the upgrade stops before it changes anything. A custom role does not send documents by e-mail until you tick **Sends documents by e-mail** on it.

See [Built-in roles](/dms/reference/roles/) for what each built-in role may do.
