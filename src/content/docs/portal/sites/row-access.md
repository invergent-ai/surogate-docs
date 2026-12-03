---
title: Access to records by condition
description: Give people a verb on some of a model's records only, and keep who worked for which entity, and why.
---

A model can give people a verb only on the records a condition picks. A DSP user reads the sheets of their own county, and a provider edits the sheets of their own entities. The portal holds to it everywhere records are read or written. You write the conditions in the console, on a model's **Access** tab, under **Data**. You need the **Administrator** role, or a [role](/portal/console/roles/) that opens **Data** at **Edit**.

## What people see

People only ever see the records their rules reach. Here is the same list, seen by two people:

![The sheet register as Ana Pop, who works for DSP Cluj: the sheet of SCJU Cluj and the sheet of the Military Hospital in Cluj, which is in her county, with Edit and Delete.](../../../../assets/screenshots/portal-register-ana.png)

![The same register as Maria, a provider whose own entity is SCJU Cluj: one sheet, with Edit and no Delete.](../../../../assets/screenshots/portal-register-maria.png)

A record out of reach is treated as if it did not exist, wherever someone asks for it: in a list, in a search, at the record's own address, in a [KPI](/portal/sites/kpis/), over the [API](/portal/sites/data-models/#the-api) and [GraphQL](/portal/sites/data-models/#graphql), in an [action list](/portal/sites/actions/#records) and in the choices of a link field. A page of a list is filled with rows the person may see, and the count is the count of what they see.

The same goes for a [listing's grid](/portal/sites/listings/). Its rows, their count, its groups and their totals, its search and its filters all read only the records the person may see, and so do the files it exports, in every format. It also holds for the options a form field takes from a model, and for a data source that queries the portal's own data: the query runs over the records the person may see, as if the others were not in the tables.

A model's own rules, calculated fields and checks that look at other records (`records.count("fisa1", {})`, say) follow the same rule. They find only the records the person who saves may see, and only the fields that person sees. A lookup that names a field the person does not see fails as if the model had no such field. Two reads belong to the portal itself and see every record, whoever saves: what a model takes from another record on its own account (a field filled from a reference table), and the check that a code is unique.

## Write the conditions

On the model's **Access** tab, under **Access by condition**, each verb (**Read**, **Add**, **Change**, **Remove**) has its own rules:

![The Access tab of the model Monthly sheet 1: under Access by condition, Read has two rules, one for the DSP/DMS user role and one for the Provider user role, each with its condition.](../../../../assets/screenshots/portal-model-access-rules.png)

1. Under the verb, press **Add a rule to** it.
2. Under **Who may**, press **Add…** and choose **A role**, a group, an organization or a person.
3. Under **Only the records for which**, write the condition.
4. Press **Save**. A wrong condition is not saved, and the message shows under it.

If a person has several rules for a verb, or several roles, they get the records that any of them reaches. The grants above the rules (read every record, read their own) still work as before, and a rule adds to them.

### What a condition says

A condition is true or false for each record. It can read:

- `record.<field>`: a field of the record. Through a link, `record.<link>.<field>` reads a field of the record it points at, such as `record.entitate.judet`.
- `user.id` and `user.roles`: who is asking, and the codes of their roles.
- `user.fields.<key>`: the person's own [user fields](/portal/console/user-fields/).

It can compare with `==`, `!=`, `<`, `<=`, `>` and `>=`, join with `&&` and `||`, negate with `!`, and check membership of a list with `in`: `record.entitate in user.fields.entitati`.

| For | Write |
|---|---|
| A DSP user reads their county's entities, or their network's | `record.entitate.judet == user.fields.judet \|\| record.entitate.retea == user.fields.retea` |
| A provider reads and changes the sheets of their own entities | `record.entitate in user.fields.entitati` |
| Only the records the person added | `record.owner == user.id` |

When the person has no value for a field the condition reads, the condition is false for every record. A DSP user with no county sees nothing, and it is never an error. The same is true for a record with no value in a field the condition reads. Negating the condition does not make it true: `!(record.judet == user.fields.judet)` is also false for a person with no county, and for records with no county. To check whether a field is set, compare it with `null`: `user.fields.judet != null`, or `record.judet == null` for the records with no county.

You can compare a text field with a link, a date or a time. They are compared as written text, so a text that is not a valid id is simply not equal to one.

The console refuses a condition that has a syntax error, names a field the model does not have or a user field the portal does not have, compares values of different kinds, or reads through a field that is not a link. The message names the model and the rule.

### Writing

- **Add**: the new record must satisfy the rule for the person's role. A DSP user in Cluj cannot add a sheet for an entity in Iași.
- **Change**: the condition must be true both before and after the change, so nobody can move a record out of their own reach.
- If the rules do not allow a change on a record the person cannot see, the answer is that the record does not exist. If they can see it but may not make the change, it is refused with **Nu aveți drept asupra acestei înregistrări.**

No rule narrows an administrator. The [data console](/portal/console/data-console/) runs SQL for administrators and does not follow these rules.

## Working on behalf of an entity

A record can be about an entity, such as a hospital or a provider, that is not the person filling it in. On the **Access** tab, under **The entity a record is about**, choose the **Holder field**: the link that says which entity the record is about. The holder is that entity, not the person who added the record.

A person works on behalf of an entity when the record's holder is not one of their [own entities](/portal/console/user-fields/). In that case:

1. Only the people named under **Who may work on behalf** may do it, and only where the entry's condition holds. For example, `user.fields.judet != null` keeps out anyone with no county. Administrators may too. Anyone else is refused with **Nu puteți opera în numele acestei entități.**
2. The person gives a **reason** of 5 to 1,000 characters. On a page's list the portal asks for it, and without it the change does not happen: **Motivul intervenției este obligatoriu.** Besides free text, the model can offer **Reasons offered**, one a line.
3. The portal keeps a record of the change: the holder, the person, their institution, the day and time, what was done and the reason.
4. While working for an entity, the person cannot change which entity the record is about, unless the record is in the state it starts in (see below).

Someone working on a record of one of their own entities is not asked for a reason, and nothing extra is kept.

In the record's history, every version the change makes says which entity it was done for and why, next to the person who did it.

### The entity changes only in the first state

If the model has states, the entity a record is about can only be changed while the record is in its starting state (Draft, say), and only to an entity the person may write under the rules above. Once the record leaves that state, nobody can change it, administrators included. The answer is **Entitatea titulară se schimbă doar cât înregistrarea este în starea în care începe.** The refused attempt goes into the audit log. A model without states has no such rule.

To give the reason through the API, use the `reason` parameter, or the `X-Portal-Reason` header written as percent-encoded text. Through GraphQL, use the `reason` argument of the change. In an [action list](/portal/sites/actions/#records), use the action's **Reason** expression.

### Find what was done on behalf of an entity

In the [audit log](/portal/console/audit/), choose the action **Work on behalf of an entity**:

![The audit log filtered by Work on behalf of an entity: Ana Pop for SCJU Cluj from DSP Cluj with her reason, and a refused attempt without one.](../../../../assets/screenshots/portal-audit-on-behalf.png)

Each entry names the entity, the person, the institution and the reason. Refused attempts, whether for a missing reason or for no right to work for the entity, appear too, marked **Refused**, and nothing was written for them. The CSV download has the institution and the reason as columns.

Developers: see [Developer: Data models](/portal/developer/data-models/#access-by-condition).


## Fields hidden from a role

Some fields are only for some roles. A viewer might see the sheets but not the contact person's phone. On the model's **Fields** tab, each field has **Hidden from roles**: tick the roles that should not see it.

![The Fields tab of the model Monthly sheet 1: the field Contact person has Hidden from roles with the Viewer user role ticked.](../../../../assets/screenshots/portal-model-field-hidden.png)

For a person who does not see a field, the field does not exist anywhere:

![The sheet register as a person with the Viewer user role: the same sheets, with no Contact person column.](../../../../assets/screenshots/portal-register-vlad.png)

- It is missing (not just empty) from lists, from the record, from its history and past versions, from the [API](/portal/sites/data-models/#the-api) and [GraphQL](/portal/sites/data-models/#graphql) (the schema does not have it), from the fields of a form that adds or changes a record, and from what an [action list](/portal/sites/actions/#records) or a [job](/portal/sites/jobs/) reads.
- A filter, sort or search that names it is refused, as for a field the model does not have. A search in the listing looks only in the fields the person sees.
- They cannot write it. Whatever it holds is kept when they save the rest of the record.
- A [KPI](/portal/sites/kpis/) that groups, sums or filters by it is not shown to them. The figures that do not read it still are.
- When a form checks a record before saving (`evaluate`), it leaves the field out of its answer and refuses a value for it. So does a save that has rules or calculated fields: its answer says nothing about the field, or about anything wrong with it.
- A listing's grid and its exports have no column for it. A search, filter, sort or group that names it is ignored, as for a column the listing does not have. A data source that queries the portal's data gets no such column, and a query that names it is refused. A form field cannot take its options from it or order them by it.
- A form bound to the model (a model's own form, or a listing's dialog) is drawn without it: no input, no column, no label. A form that asks for every field of its model leaves the hidden ones empty for them, and the record is still made.
- A record's versions leave it out as well. The list of what changed does not name it, a link keeps no field hidden from the person, a link to a record out of their reach or with a title they do not see is shown without the title, and the lines of a header show none of their hidden fields. This holds in a version, in a comparison and in GraphQL. A data source that queries the portal's data reads the versions of records only for an administrator, and an archived record only for those who may see it archived.
- Going back to an earlier version of a record is refused to anyone who does not see every field of it or of its lines, because it would write the fields they cannot see.

Access is the union of a person's roles, so a field is hidden from a person only when every one of their roles is ticked. Someone with both the Viewer role and the DSP role, with the field ticked for Viewer only, sees it. The role **User**, which every account has, counts only when it is the only role they hold, and a visitor counts as holding it. Tick **User** to hide a field from visitors and from everyone with no other role. Administrators see every field.
