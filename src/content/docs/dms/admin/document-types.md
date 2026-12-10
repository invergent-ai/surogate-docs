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
| **Fields** | **Add a field** adds a row. |

![The type Contract with its six fields](../../../../assets/screenshots/dms-types-contract.png)

### Fields

Each field has a **Field label**, a **Field key** (the name its values are stored under, suggested from the label), a **Kind of value** and **Required**. The kinds are **Text**, **Long text**, **Number**, **Date**, **List of options** (write one option per line), **Person**, **Unit** and **Yes or no**. Use the arrows to move a field up or down, and the bin to remove it.

![A type with a list of options and personal-data defaults](../../../../assets/screenshots/dms-types-permit.png)

## Default folder

A document filed with a type that has a default folder goes to that folder. If you change a document's type to one with a default folder, the document moves there too.

## The type «Șablon»

The DMS comes with a type named «Șablon». Its documents are [document templates](/dms/admin/templates/): Word or Excel files that the DMS fills when someone generates a document. You cannot delete this type, and a template whose document changes to another type is no longer offered for generating.

## Changing a type that has documents

You can always rename a type, change labels, turn **Required** on or off, add fields, reorder them and add options. The DMS refuses changes that would lose data: removing a field that documents have a value for, changing the kind of such a field, or removing an option a document holds. To retire a field, leave it in place.

Documents already filed are not checked again when you change a type. If you make a field required, they stay readable and keep their state, and the DMS asks for the value the next time someone saves their metadata or validates them.

A type cannot be deleted.
