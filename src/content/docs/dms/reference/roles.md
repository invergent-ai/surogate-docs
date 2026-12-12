---
title: Built-in roles and permissions
sidebar:
  label: Built-in roles
---

What each built-in role may do, as the **Roles and permissions** page shows it on a new installation. Your administrator may have changed these roles or added others.

## The built-in roles

- **Standard user**: files, edits, comments on and validates documents, and asks for signatures. Also deletes drafts, has a rejection recorded in their name from a Keel step, and starts ad-hoc circuits.
- **Registrar**: registers documents and reads the registry and its registrations. Also reads, uploads and comments on documents, and works the captures of its units.
- **Capture operator**: works the captures of its units. Reads, uploads and comments on documents, with access to documents with personal data, but has no registry permissions.
- **Electronic archivist**: everything a standard user does, plus approving, publishing, archiving and reopening documents. Also manages folders, runs the selection and the handover, and accepts documents that failed their reception checks. Like a standard user, deletes drafts, has rejections recorded and starts ad-hoc circuits.
- **Archive administrator**: everything an archivist does, plus administering the DMS: document types, the org chart, people, roles, collections, signatures, the nomenclator, the audit log, and the capture channels, separator sheets, templates and flows.
- **Auditor**: reads documents and the audit log, the archive, the integrity checks and the alerts.
- **Data protection officer (DPO)**: sees the personal-data register, the reasons for access, the alerts and the audit log, and manages the personal-data categories. Does not read documents.
- **Access to special data**: opens documents that hold special categories of personal data. It is always given on top of another role.
- **Integration**: the role for connected systems that act on behalf of a person. People never hold it. It also lets a connected system ask the DMS to check a signed file that came from somewhere else.

## Permissions by role

| Permission | Standard user | Registrar | Capture operator | Electronic archivist | Archive administrator | Auditor | Data protection officer (DPO) | Access to special data | Integration |
|---|---|---|---|---|---|---|---|---|---|
| Reads documents | yes | yes | yes | yes | yes | yes |  |  |  |
| Sees the card only |  |  |  |  | yes |  |  |  |  |
| Anonymizes documents |  |  |  |  | yes |  |  |  |  |
| Uploads documents | yes | yes | yes | yes | yes |  |  |  |  |
| Edits documents | yes |  |  | yes | yes |  |  |  |  |
| Moves documents |  |  |  | yes | yes |  |  |  |  |
| Comments | yes | yes | yes | yes | yes |  |  |  |  |
| Unlocks checked-out documents |  |  |  |  | yes |  |  |  |  |
| Validates | yes |  |  | yes | yes |  |  |  |  |
| Approves |  |  |  | yes | yes |  |  |  |  |
| Publishes |  |  |  | yes | yes |  |  |  |  |
| Archives |  |  |  | yes | yes |  |  |  |  |
| Reopens |  |  |  | yes | yes |  |  |  |  |
| Manages folders |  |  |  | yes | yes |  |  |  |  |
| Asks for signatures | yes |  |  | yes | yes |  |  |  |  |
| Deletes drafts | yes |  |  | yes | yes |  |  |  |  |
| Has a rejection at approval recorded in their name (from a Keel step) | yes |  |  | yes | yes |  |  |  |  |
| Starts ad-hoc circuits in Keel | yes |  |  | yes | yes |  |  |  |  |
| Sends documents by e-mail | yes | yes |  | yes | yes |  |  |  |  |
| Access to documents with personal data | yes | yes | yes | yes | yes | yes | yes |  |  |
| Access to documents with special data (GDPR art. 9 and 10) |  |  |  |  | yes |  | yes | yes |  |
| Classifies a document's personal data |  |  |  | yes | yes |  |  |  |  |
| Manages document types (and the attribute library) |  |  |  |  | yes |  |  |  |  |
| Manages the org chart |  |  |  |  | yes |  |  |  |  |
| Manages roles and permissions |  |  |  |  | yes |  |  |  |  |
| Manages people |  |  |  |  | yes |  |  |  |  |
| Manages collections |  |  |  |  | yes |  |  |  |  |
| Consults the audit log |  |  |  |  | yes | yes | yes |  |  |
| Manages electronic signatures |  |  |  |  | yes |  |  |  |  |
| Validates signed files from other systems |  |  |  |  | yes |  |  |  | yes |
| Manages the nomenclator |  |  |  |  | yes |  |  |  |  |
| Manages notifications |  |  |  |  | yes |  |  |  |  |
| Manages the physical archive |  |  |  | yes | yes |  |  |  |  |
| Sees registrations | yes | yes |  |  | yes | yes |  |  |  |
| Registers documents |  | yes |  |  | yes |  |  |  |  |
| Cancels registrations |  |  |  |  | yes |  |  |  |  |
| Manages the registers |  |  |  |  | yes |  |  |  |  |
| Takes over the emergency register |  |  |  |  | yes |  |  |  |  |
| Takes over an earlier registry system |  |  |  |  | yes |  |  |  |  |
| Process captures |  | yes | yes |  | yes |  |  |  |  |
| Manage capture |  |  |  |  | yes |  |  |  |  |
| Reads the archive |  |  |  | yes | yes | yes | yes |  |  |
| Sees the integrity checks, the incidents and their procese-verbale |  |  |  | yes | yes | yes |  |  |  |
| Starts checks, opens quarantined files, closes incidents, makes archival copies again and asks for time stamps |  |  |  | yes | yes |  |  |  |  |
| Closes the mismatches found in the audit log, with a note |  |  |  |  | yes |  |  |  |  |
| Accepts into the archive, with a written reason, documents that failed the reception checks |  |  |  | yes | yes |  |  |  |  |
| Prepares the selection: the proposal, the proces-verbal, the National Archives' answer and the holds |  |  |  | yes | yes |  |  |  |  |
| Orders the deletion of documents whose elimination was confirmed |  |  |  | yes | yes |  |  |  |  |
| Acts on behalf of another person (service accounts only) |  |  |  |  | yes |  |  |  | yes |
| Manages the personal-data categories, the purposes and the defaults |  |  |  |  | yes |  | yes |  |  |
| Sees the personal-data register and the reasons for access |  |  |  |  | yes |  | yes |  |  |
| Sees the unusual-activity alerts and their rules |  |  |  |  | yes | yes | yes |  |  |
| Receives the unusual-activity alerts, takes and closes them, and sets the rules |  |  |  |  | yes |  | yes |  |  |
| Prepares the handover of permanent documents to the National Archives: the package, the proces-verbal and the confirmation |  |  |  | yes | yes |  |  |  |  |

## How grants narrow a role

You give someone a role through a **grant**, to a person, a position, a unit or a [group](/dms/admin/roles/#groups). A grant can cover the whole institution, or one unit with or without its subunits, and it can be limited to certain document types and states.

A person who is switched to **Read only** keeps only the permissions that read, whatever their grants give ([A person's page](/dms/admin/people/#a-persons-page)). Administration permissions work only when the grant covers the whole institution with no such limits. The same goes for **Manage capture**. **Process captures** works in a unit only if the person also holds **Access to documents with personal data** in that same unit, because a capture's pages may show personal data. See [Roles and permissions](/dms/admin/roles/).
