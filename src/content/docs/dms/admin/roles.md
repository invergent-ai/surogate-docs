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

## Access on a folder or a document

A grant gives a role by unit, document type and state. An **access entry** gives a role to one recipient, a person, a position, a unit or a group, over one folder or one document, whichever unit owns it, on top of the grants. The two add up: a person reads a document when a grant or an entry allows it.

If you manage access for the whole institution, you find **Access** on a document, in the bar of actions above it, and on a folder, in the folder's menu. Both open the same dialog:

- **Given access** lists the entries that reach the folder or the document, each with its recipient, its **Role** and **Take away**. An entry that comes from a folder above says **From the folder {folder}** and has no button: take it away on that folder.
- **Give access** adds an entry. Choose the kind of recipient (**Person**, **Position**, **Unit** or **Group**) and the recipient, then the **Role**, then press the button.
- **Restricted** (a document only) is a switch; see [Restricted documents](#restricted-documents).

An entry on a folder covers the folder, every folder below it and all the documents in them: a document moved into the folder is covered at once, and one moved out is not. An entry on a document covers that document only. The recipient is matched as in a grant. An entry gives the permissions of the role that act on documents, over the documents reached, and nothing else: read, read the card, edit, move, comment, unlock, the steps of the lifecycle, ask for a signature, delete, mark as rejected, start a Keel process and send by e-mail. It does not let anyone create a document in the folder, manage the folder or open personal data above their clearance. A role with no permission that acts on documents is refused. The same role to the same recipient over the same folder or document is refused too.

A folder or a document takes its entries with it when it is deleted. A role, a unit, a position or a group that an entry still names cannot be deleted: take the entry away first. Every change is recorded in the audit log.

### Restricted documents

An administrator can mark a document **Restricted**. It then leaves the rights its unit gives: the grants, of any scope and any role, the Archive administrator's included, and the lending of a registration no longer reach it. What still reaches it: access entries, access rules, collections, an open request to sign, and the person who filed a document that has no type. The clearance for personal data still applies to all of them. Clearing the switch gives the rights back. The line under the switch says: "Only the people given access here, by a rule or by a collection can open it; the unit's rights no longer reach it." When an access rule restricts the document, the dialog says "Restricted by the rule on {field}" and the switch is off, because it shows the mark set by hand. Switching it on adds that mark, so that clearing the rule's cause later does not open the document to the unit.

An administrator who restricts a document by mistake can clear it, since the same permission reads and clears the mark, but cannot open the document through a grant until then.

## Access rules

An **access rule** reads one metadata field of the documents and decides who reaches a document from the value it holds. It is how a case with several panels keeps each panel's files apart: the documents carry the panel in a field, and the rule reads it.

**Access rules** is in the administration menu, after **Groups**, for people who manage access for the whole institution. The page lists the rules, each with the **Field key** it reads, what it **Matches**, the role it gives (empty for a rule that only restricts), **Only these people** (Yes for a rule that restricts) and how many **Documents** it applies to now. **Delete** asks first and then takes the rule away at once. A rule cannot be changed on the page: delete it and add it again.

Choose **Add a rule** and fill in:

| Field | What it does |
|---|---|
| **Field key** | The key of a text or list-of-options field that some document type defines. The rule applies to every document, of any type, that holds a non-empty value under that key. A key that no type has is refused under the field. |
| **Matches** | **a unit of the person**: whoever holds a position in a unit whose name or code is the field's value. **a group of the person**: the members of a group whose name, or name in the identity directory, is the field's value. **a set value**: the rule's own **Value**, which the document's value must equal. |
| **Value** | Only for a set value. Once a role is chosen, a set value also asks for the recipient of the role, a **Person**, **Position**, **Unit** or **Group**. |
| **Role** | The role it gives, with the permissions that act on documents. **No role** makes a rule that only restricts. |
| **Only these people** | A document the rule applies to leaves the unit's rights, as a restricted document does. |

The button stays off until the rule gives a role, restricts, or both, and has what its match needs. Values are compared without regard to capitals or the spaces around them, and capitals and accents of the Latin, Greek and Cyrillic alphabets are treated the same, so "ÎNVĂȚĂMÂNT" equals "Învățământ". A rule's change takes effect for every document at once, and the search follows. A document whose field is edited later follows the rule from that edit. A role, person, position, unit or group that a rule names cannot be deleted: delete the rule first.

**An example.** The documents of a case carry a field `complet` with the value `C1` or `C2`. The groups `C1` and `C2` hold the members of each panel. One rule, **a group of the person** on `complet`, with a role that reads and **Only these people** on, shows each member the files of their own panel and none of the other's, while the documents with no `complet` stay with the unit as before.

**Whoever may change the field decides the restriction.** A person who edits `complet` on a document moves it between panels, so give a field that a restricting rule names **Changed by** the roles that may change it ([Document types](/dms/admin/document-types/#fields)). The one exception is the field Keel writes after a case is assigned ([The panel of a case](/dms/admin/keel-integration/#the-panel-of-a-case)): Keel acts as an ordinary clerk, so lock such a field only to a role the clerk holds.

## How grants add up

A person may do everything that any of their grants allows. A person also holds what is granted to a group they belong to, from their next request after they join it. Access given on a folder or a document, and access rules, add to the grants. A **Restricted** document leaves the rights its unit gives. In the demo city hall, Andrei Ionescu holds Standard user for the General Secretariat and its subunits, and again for the Finance Department. He also holds Access to special data for the General Secretariat. Radu Florea holds Standard user through the unit Legal Department, because he holds a position in it. Mihai Stan holds the custom role Approver through the position Secretary General, for the whole institution.

### Four permissions for drafts, Keel and mail

Four permissions are held over a document, like the document permissions: within a unit, for some types and some states.

| Permission | What it lets a person do |
|---|---|
| **Deletes drafts** | Delete a draft for good, with its versions, when nothing holds it. The reasons a draft is kept are in [The document page](/dms/work/document-page/#deleting-a-draft). It also needs the right to read the document. |
| **Marks rejections at approval** | Have a rejection recorded in their name from a step of a Keel flow, so the document shows the red **Rejected** pill. A reviewer who may only read and comment holds it. |
| **Starts ad-hoc circuits in Keel** | Start the ad-hoc circuit for a document from its page ([The Keel integration](/dms/admin/keel-integration/#the-ad-hoc-circuit)). |
| **Sends documents by e-mail** | Send a document from its page, as an attachment or a link that expires, and see what the document has had mailed, with the addresses ([Send a document by e-mail](/dms/work/document-page/#send-a-document-by-e-mail)). It also needs the right to read the document. |

The Archive administrator, the Electronic archivist and the Standard user hold all four, and the Registrar holds **Sends documents by e-mail**, since the Registrar sends the replies. A custom role that edits drafts does not delete them until you tick **Deletes drafts** on it. An installation that already has a role with one of these permissions must take it off before it moves to this version: the upgrade stops before it changes anything. A custom role does not send documents by e-mail until you tick **Sends documents by e-mail** on it.

### One permission for anonymization

**Anonymizes documents** lets a person anonymize a document and confirm the anonymization ([Anonymizing documents](/dms/work/anonymization/)). It is held over a document like the permissions above, within a unit, for some types and some states, and it also needs the right to read the document. Only the Archive administrator holds it at first. Give it, on a custom role or a grant, to the people who check decisions before they are published. When the language model is on, a person who anonymizes a document sends its text to the model, even a document with special categories, because that person asked for that document.

### One permission for notifications

**Manages notifications** lets a person open **Notification settings**: which kinds of notification are written and mailed, who is told besides the usual people, the e-mail texts and the timing of reminders ([Notification settings](/dms/admin/notifications/)). It is not held over a document: it applies to the whole institution. Only the Archive administrator holds it at first; give it, on a custom role or a grant, to the people who should run that page.

See [Built-in roles](/dms/reference/roles/) for what each built-in role may do.

### One permission for the physical archive

**Manages the physical archive** is held by the Archive administrator and the Electronic archivist. It lets a person set the location of a dosar, lend dosare and record their return, confirm the paper handed to the archive, see every physical handover, and choose the archive's inventory register ([Physical archive](/dms/archive/physical-archive/)). It applies to the whole institution. Give it, on a custom role or a grant, to anyone else who runs the archive.

### One permission for the emergency register

**Takes over the emergency register** lets a person start the takeover of a register's emergency numbers, give numbers up, import the filled continuity kit and finish the takeover ([Emergency numbers](/dms/admin/registers/#emergency-numbers)). It applies to the whole institution, and it works only in registers where the person may register: it does nothing alone, because the registrations it enters are made in their name. Only the Archive administrator holds it at first. Give it, on a custom role or a grant, to the head of the registry. A person who may register but does not hold it sees the block of emergency numbers and downloads the kit, and may not take it over. Reserving the numbers is **Manages the registers**, which holds no right to take over.

### One permission for the migration

**Takes over an earlier registry system** lets a person start and finish a migration, check and run its parts and link its dosare to Keel cases ([Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system)). It applies to the whole institution, and it works only in registers where the person may register: the registrations it takes over are made in their name, a cancelled one needs the right to cancel, and a document needs the right to add documents in the register's folder. Only the Archive administrator holds it at first. Give it, on a custom role or a grant, to the person who runs the takeover, for as long as it lasts.
