---
title: The attribute library
sidebar:
  label: Attribute library
---

An attribute is a field defined once for the whole institution. This page is for administrators who manage document types: how to make an attribute, put it in a type, and what a change to it does.

## What an attribute is

An attribute has a key, a label, a kind and, for a list of options, the options. A document type includes the attribute instead of defining the same field again, so a list such as "Stare" has the same options in every type that uses it.

**Administration** › **Attributes** lists them with the columns **Key**, **Label**, **Kind**, **Options**, **Version** and **Used in types**. A type that does not use the attribute yet shows "No type". Everyone who is signed in can read the library; to make, change or delete an attribute you need the permission to manage document types for the whole institution, the same one the **Document types** page asks for.

## Make an attribute

Press **New attribute** and fill in:

| Part | What to enter |
|---|---|
| **Key** | A lowercase word of up to 63 characters. It cannot be changed afterwards, so choose it with care. Another attribute with the same key is refused. |
| **Label** | The name people see on the document. |
| **Kind** | The same kinds as a field of a type: **Text**, **Long text**, **Number**, **Date**, **List of options**, **Person**, **Unit** and **Yes or no**. |
| **Options** | For a list of options, at least one, one per line. |

Press **Create**. If you need another key later, make a new attribute.

## Include it in a type

Open the type under **Administration** › **Document types** and press **Add from the library**. The field reads "From the library, version {version}". Its key, label, kind and options are locked in the type, because they belong to the attribute. What stays the type's own: whether the field is **Required**, the roles in **Shown to** and **Changed by**, and the other settings of the field row ([Document types](/dms/admin/document-types/)).

A field you copied into a type by hand, with the same label, is that type's own field. A change to an attribute does not touch it.

## Change an attribute

Open the attribute with **Edit**, change the label, the kind or the options, and press **Save**. The change reaches every type that includes the attribute at once, and makes a new version of the attribute (the first is version 1). Each type keeps its own **Required** setting and its roles. **History** lists the versions, newest first, with the person who made each.

The change is refused, and nothing is written, when it would harm a type: documents hold an option the change removes, the kind changes while documents hold a value for it, or the new kind cannot carry what a type does with the field. The message reads "Types the change would harm: {names}". Settle those types, for example by changing the documents that hold the option, and save again.

## Delete an attribute

**Delete** asks "Delete the attribute {key}?" and removes the attribute with its versions. This cannot be undone. While a type still includes the attribute the delete is refused and the message names the types: remove the field from each of them first.

## What the audit log records

Making, changing and deleting an attribute are entries of the audit log ("Creating an attribute", "Changing an attribute" and "Deleting an attribute"). A change also records "Changing a document type" for each type it reached ([The audit log](/dms/admin/audit-log/)).
