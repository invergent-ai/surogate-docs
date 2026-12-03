---
title: User fields
description: The county, the institution or the entities a person works for, set from the console and read by access rules.
---

A user field is anything the portal keeps about a person besides their name and email: a department, a phone number, a county, the entities they work for. You define the fields on **User fields**, then fill them in on each person's page. Access rules and expressions read them as `user.fields.<key>` (see [Access to records by condition](/portal/sites/row-access/)).

You need the **Administrator** role, or a [role](/portal/console/roles/) that opens **Users**.

## Define the fields

You'll find **User fields** under **People**, and there's a button for it on **Users** too. Each field is a card:

![User fields: judet is a link to the model Counties, read by the rules of two models; institutie is a link to Institutions and is the person's institution.](../../../../assets/screenshots/portal-user-fields.png)

1. Press **Add a field**.
2. Fill in the **Key**: letters and digits, starting with a lower-case letter, such as `judet`. Rules use this key to read the field.
3. Fill in **Name in Romanian** and **Name in English**.
4. Choose the **Type**: **Text**, **Number**, **Yes or no**, **Date**, **Email**, **Phone**, **Link to a record** or **Links to several records**.
5. For a link, choose **Records of the model** it points at, such as Counties.
6. Tick **Required** if every person must have a value.
7. Press **Save**.

**Link to a record** holds one record, such as a county. **Links to several records** holds several, such as the entities a person works for.

Two fields can take on a special job:

- **The person's institution**, on a single link: the institution the person acts for. The portal records it with every change they make on behalf of an entity.
- **The person's own entities**, on a multiple link: the entities the person belongs to. A change to a record of one of these counts as the person's own work. A change to a record of any other entity is made [on behalf of that entity](/portal/sites/row-access/#working-on-behalf-of-an-entity).

Each job can go to one field only. The console refuses a link with no model, a link to a model that doesn't exist, and a second institution field or a second list of own entities.

## A field that rules read

Under a field's name, the card shows which models' rules read it. You can't remove that field until you take it out of those rules. Its **Remove** button is off, and any save that would take it away is refused, naming the model and the rule.

## Give a person their values

On a person's page, the portal's own fields are under **Details**. A link field works as a search: type part of a title, press **Add** next to the record you want, then press **Save**. The record then shows by its title, with a **×** to remove it.

![Ana Pop's Details: County Cluj and Institution DSP Cluj chosen from the records, and the fields Own entities and Network empty.](../../../../assets/screenshots/portal-user-attributes.png)

You can set these values for people who come from a directory or SCIM too. The values belong to the portal, not to the directory. A change takes effect from the person's next request, without them signing in again. Every change goes into the [audit log](/portal/console/audit/) with the old and the new value.

If a person has no value for a field, a rule that reads it is simply false for them, never an error. So a DSP user with no county sees no records until you set one.

Developers can also write the fields as a file. See [Developer: Data models](/portal/developer/data-models/#user-fields).
