---
title: Document types
sidebar:
  label: Document types
---

A document type decides which fields a document has and where it is filed. This page is for administrators who manage document types: how to make one, and what you can still change once documents use it.

## What a type is

A **document type** lists the fields a document of that type has, the folder its documents are filed in by default, the nomenclator entry its dosare probably have and its personal-data defaults. **Administration** › **Document types** lists the types with their **Fields**, **Default folder**, **Suggested entry** and how many **Documents** use each one.

![The list of document types with their fields, default folders and suggested entries](../../../../assets/screenshots/dms-types-list.png)

## Make or change a type

Press **New type**, or open a type to change it.

| Part | What to enter |
|---|---|
| **Type name** | The name people see. Two types cannot share a name. |
| **Default folder** | Optional. A document filed with this type goes to this folder. |
| **Suggested nomenclator entry** | Optional. The entry, from the edition in force, that dosare holding documents of this type probably have. |
| **Personal data** | The default classification: **Unclassified**, **No personal data** or **Holds personal data**, with categories and a purpose. |
| **Anonymize before publishing** | A document of this type is published only as an anonymization that a person confirmed and that holds none of the names the records give ([Anonymizing documents](/dms/work/anonymization/#publishing-afterwards)). |
| **Print and download only after approval** | While a document of this type is a draft or validated, **Print** and **Download** are offered only to the people who prepared it and to a person asked to sign it ([The document page](/dms/work/document-page/#the-viewer)). Approval opens them for everyone who may read the document. |
| **Archive automatically** | **Days** and **Event**: the type's documents move to Archived by themselves that many days (1 to 3,650) after approval, after publication or after the dosar is closed. **No automatic archiving** clears both. See [Automatic archiving](#automatic-archiving). |
| **Fields** | **Add a field** adds a row, and **Add from the library** takes one from [the attribute library](/dms/admin/attribute-library/). |

![The type Contract with its six fields](../../../../assets/screenshots/dms-types-contract.png)

### Fields

Each field has a **Field label**, a **Field key** (the name its values are stored under, suggested from the label), a **Kind of value** and **Required**. The kinds are **Text**, **Long text**, **Number**, **Date**, **List of options** (write one option per line), **Person**, **Unit** and **Yes or no**. Use the arrows to move a field up or down, and the bin to remove it. A **Text** or **Long text** field also has **Anonymize**: **No**, **A label** (write what the value is replaced with in **Replace with**) or **Initials**, so that "Ion Popescu" becomes "I.P.". When someone anonymizes a document of this type, the value of every field marked this way is replaced wherever it stands in the file ([Anonymizing documents](/dms/work/anonymization/#what-is-replaced)).

![A type with a list of options and personal-data defaults](../../../../assets/screenshots/dms-types-permit.png)

Two more controls are on each field's row, **Shown to** and **Changed by**. Each is a button that shows what is chosen now, such as "Shown to: Everyone", and opens a menu of **Everyone** and the roles. Tick **Everyone** to clear the roles, or tick roles to take the field off **Everyone**; the menu stays open while you tick several. You see the two buttons only if you also hold **Manages roles and permissions**. If you manage types without it, you see no buttons, and a save keeps the roles the fields already have.

- **Shown to**: by default **Everyone**, so whoever reads the document sees the field. With roles chosen, only people who hold one of those roles (through a grant, in any scope) see it. For everyone else the field is left out of the document's page, the forms, the folder list, the attachments, the search results, the history and exports. A field shown to some roles is not searchable by anyone, the people who see it included, and a query that names it is refused. Whoever does not see it cannot change it either. A holder of **Manages document types** for the whole institution sees and changes every field.
- **Changed by**: by default **Everyone**, so whoever may edit the document changes the field. With roles chosen, only people who hold one of them change it. The field stays visible and searchable, but the others see it greyed out with "Your roles cannot change this field." and a request that changes it is refused with "Your roles do not let you change some of the fields." A value sent back as it is stored is not a change, so a form that sends all the fields still saves. A role that changes a field also sees it.

A required field cannot be limited to roles, because a person who files a document fills in every required field. A role that a field names cannot be deleted until the field stops naming it. Give a field that is filled when a document is filed no restriction on who changes it.

### Fields from the library

**Add from the library** puts an attribute in the type. The field reads "From the library, version {version}", and its key, label, kind and options are locked, because they belong to the attribute. **Required**, **Shown to** and **Changed by** stay the type's own. When the attribute changes, the field changes with it ([The attribute library](/dms/admin/attribute-library/)).

## Automatic archiving

With **Archive automatically**, the DMS archives the type's documents once a day, in the early hours, at the hour your IT team sets. It goes through the same checks as **Archive**: the document must be in a state that leads to Archived, nobody may have it checked out, and its file must have passed the check at reception or been accepted. A draft in a closed dosar is not archived and is listed as an exception.

The step is made in the name of the person who last saved the rule, with the access that person holds that day. The editor says "The archives are made in the name of {name}." If that person is deactivated, or may not read and archive the documents, the documents are left and listed in the report **Automatic archiving exceptions** ([Archive reports](/dms/archive/reports/)). Any administrator who opens the type, presses **Make the archives in my name** and saves becomes the person the archives are made in the name of.

## Default folder

A document filed with a type that has a default folder goes to that folder. If you change a document's type to one with a default folder, the document moves there too.

## The type «Șablon»

The DMS comes with a type named «Șablon». Its documents are [document templates](/dms/admin/templates/): Word or Excel files that the DMS fills when someone generates a document. You cannot delete this type, and a template whose document changes to another type is no longer offered for generating.

## Changing a type that has documents

You can always rename a type, change labels, turn **Required** on or off, add fields, reorder them and add options. The DMS refuses changes that would lose data: removing a field that documents have a value for, changing the kind of such a field, or removing an option a document holds. To retire a field, leave it in place.

Documents already filed are not checked again when you change a type. If you make a field required, they stay readable and keep their state, and the DMS asks for the value the next time someone saves their metadata or validates them.

A field taken from the library changes when its attribute does, for every type at once. A change that would leave a document's value without a match is refused, and the message names the types ([The attribute library](/dms/admin/attribute-library/#change-an-attribute)).

A type cannot be deleted.
