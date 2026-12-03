---
title: Forms for records
description: A form bound to a data model creates its records and opens existing ones to edit, with a grid for the lines of a record, live figures and checks, and the model's states as buttons.
---

Bind a form to a [data model](/portal/sites/data-models/) and it creates the model's records and opens existing ones to edit. The model's figures, required fields and checks show up as people type.

Instead of sending an answer for someone to read, a bound form saves a record, and the portal checks it again when the person saves.

Use one for records people fill in more than once, over a period, such as a monthly sheet. The figures the model calculates are shown but never typed, a field that doesn't apply is hidden, and a record can move through states such as draft, submitted and accepted.

## What people see

People open the form from a page, from a [listing](#open-a-record), or at its own address, `/_portal/forms/<id>`. A new record starts empty, apart from what the portal fills in. To open an existing record, add `?record=` and the record's id to the address.

![The monthly sheet form for May: panels Reporting period, Beds and occupancy and Waste. Days in the month and Occupancy are grey, filled in by the portal. A grid has a row for each waste code, with Opening stock, Generated, Treated, Closing stock and Difference. Under the Closing stock of 180103* a red message says the sheet has a deficit of 1189.7500 kg.](../../../../assets/screenshots/portal-forms-model-sheet.png)

- **Figures the model calculates** are grey, and nobody can type in them. They update as the person types: here, the days in the month, the occupancy, each row's difference and the total.
- **A field that does not apply** is hidden, or shown but switched off, depending on the model. Anything typed into it is cleared. A whole section with a condition works the same way ([see below](#make-a-form-for-a-model)):

  ![The monthly sheet with Does not apply ticked: Why it does not apply is asked for and the Waste section is gone, with its grid and total.](../../../../assets/screenshots/portal-forms-model-section.png) In the grid, a cell can be off on one row and on in another. For example, the Treated cell is off for a waste code that isn't treated.
- **A field that is asked for** has a star. Some fields are required at every save and others only when the record is submitted. The star looks the same either way.
- **A field the person may not change** is grey, for them only. Someone else may be able to change it.
- **A message** shows under a field or grid cell once the person has touched it, and under every field once they try to save. So a form you've just opened doesn't fill up with errors.
- **A value taken from another record** shows when the form opens, and again when the fields that pick that record change. Above, the opening stock is last month's closing stock, taken from the previous month's sheet. If there's no such record, the form says so and shows the model's default value.

- **Instructions** under a field tell the person how to fill it in: see [Instructions on the fields](#instructions-on-the-fields).

If something changed on the portal while the person was typing, the portal's version wins. The form shows the portal's values and messages, and keeps what the person typed.

### Instructions on the fields

The model can give each of its fields [instructions](/portal/sites/data-models/#instructions-on-a-field) in each language. A form bound to the model shows them under the field, in the reader's language. Here the form is in English, and the fields Number of beds and Bed-days occupied in the month have instructions:

![The monthly sheet form: under the field Number of beds, its instructions, The number of beds the unit has on the last day of the month, and under Bed-days occupied in the month its own.](../../../../assets/screenshots/portal-model-instructions-form.png)

Someone who reads Romanian sees the same form with the instructions in Romanian:

![The same form in Romanian: Număr de paturi with its instructions under it in Romanian.](../../../../assets/screenshots/portal-model-instructions-form-ro.png)

- **You write nothing on the form.** A field you place from **Fields of the model** takes the model's instructions in the form's language, and the other languages come in as the form's translations.
- **The form's own instructions win.** To say something different on this form, click the field in the builder and write **Instructions** on its **Display** tab, as for any [form field](/portal/sites/form-field-types/#label-position-and-instructions). They replace the model's, and you translate them on the form's **Translations** tab. If you leave a field's **Instructions** box empty, it uses the model's.
- **A grid shows them on the column.** A column whose field has instructions gets a **?** button in its heading. The explanation shows on hover, on keyboard focus and on a tap, and **Escape** closes it. A screen reader also reads the instructions when the person reaches a cell in that column.

  ![The grid of the sheet with the ? of the column Generated in focus: its explanation, The kilograms generated in the month, with a decimal point, shows under the heading.](../../../../assets/screenshots/portal-model-instructions-grid.png)

- **Every other way to fill in the field shows them too:** the model's own form, `model-<id>`, and a listing's **Add** and **Edit** window ([below](#open-a-record)).
- If a field is [hidden from a person's role](/portal/sites/row-access/#fields-hidden-from-a-role), they don't see its instructions either.

### Save, and move between states

**Save** keeps the whole record or nothing: the header and every line of the grid are written together. Saving checks only the rules that must hold at every save. Anything that waits until the record is submitted shows as a warning.

When the model has [states](/portal/sites/data-models/), the form shows the record's current state and a button for each move the person can make from it, such as **Submit**:

![The monthly sheet after Save and Submit were pressed with a wrong balance. A list headed To fix names each row and field with its message, as a link. The buttons Save and Submit are below.](../../../../assets/screenshots/portal-forms-model-problems.png)

A move saves what was written and moves the record in one go. If a check fails, nothing moves: the form lists every problem, each with a link to its field or cell, and the record stays in its state.

If a move needs a comment, the form asks for it first:

![A dialog over the sheet, Ask for a check, with a box holding the comment Please check the closing stock of 180103* before I submit, and the buttons Confirm and Cancel.](../../../../assets/screenshots/portal-forms-model-comment.png)

A record that can no longer be changed, because of its state or its [lock](/portal/sites/data-models/), opens read-only. The reason shows above it, and there's no **Save**:

![The submitted sheet: State: Submitted, a note that the record cannot be changed in this state, and every field and cell grey.](../../../../assets/screenshots/portal-forms-model-submitted.png)

## Make a form for a model

Administrators bind forms on [Forms](/portal/console/forms/#build-a-form). **New form** makes one, and **Edit** opens one.

1. On **Settings**, choose the **Model of the data**. The form now creates that model's records.

   ![The Settings tab of a form: its id, its names, its language, and the Model of the data set to Monthly sheets, with a line saying what binding does.](../../../../assets/screenshots/portal-forms-model-setting.png)

2. On **Fields**, the palette gets a **Fields of the model** group, with one entry per field of the model, plus **Lines** if the model has lines. Drag the fields onto the form and arrange them in panels, columns or tabs, as on any form. Each field keeps the model's name and label. You can only place fields of the model: the form won't save with any other kind.

   ![The form builder with the palette group Fields of the model open: Lines, Year, Month, Number of beds, and the other fields of the model, beside the form's panels.](../../../../assets/screenshots/portal-forms-model-builder.png)

3. **Lines** shows the record's lines as a grid. Click it to choose the columns. Each column is a row in its settings, with the **Field of the lines**, a **Label** (the field's own label if left empty) and a **Width in characters**. Drag a row to move its column. The model's link back to the record never appears as a column.

   ![The Lines component's settings: a table of columns, each with a field of the lines, a label and a width, and Add Another.](../../../../assets/screenshots/portal-forms-model-lines-edit.png)

   If the model's rows are fixed (one for each code in a list), the code column is read-only and nobody can add or remove rows. If the rows are free, the grid has **Add a row** and **Remove the row**, within the minimum and maximum the model allows.

4. **Who can use it** sets who may open the form. Someone who can't send the form but can see or change the model's records can still open it, to read or change a record.

5. **Show a section on a condition.** A panel, fieldset, well or tab can say when it applies. In its settings, **Active when** takes a condition over the model's fields, such as `no_beds_in_use != true`. The section shows only while the condition is true. While it's false, nothing in the section is required or kept. This setting only appears on a form bound to a model.

   ![The settings of the Waste panel: its title, Active when with the condition no_beds_in_use != true, and its key.](../../../../assets/screenshots/portal-forms-model-section-edit.png)

   The condition belongs to the fields in the section, so it applies wherever they are filled in: in another form, in a listing's dialog or through the API. That has two consequences. Two forms can't put the same field under different conditions. And a form that shows the field outside any section clashes with one that puts it under a condition, because the condition would hide it there too, so put the same condition on both. A model's own form follows the model as it is. A step of a step-by-step form can't have a condition, so put it on a section inside the step. A condition the portal can't work out counts as false.

   A **File** field of the model becomes a **Files** field on the form, with the model's limits: the allowed extensions, the number of files, the largest file and what happens when a name is taken are all set once, on the model. The form's own settings for the field don't change them, and the form won't save with any other kind of field in place of a File field. See [Files in records](/portal/sites/data-models/#files-in-records).

A form has one grid. A form bound to a model can't be filled in offline and keeps no drafts of its own. The record itself is saved as a draft instead.

A bound form can also go step by step. Each top-level panel is a step, what was written on one step carries over to the next, and **Save** and the model's moves sit below the steps as the form's own buttons.

Each model also has its own form, `model-<id>`, made for it: every field of the model, calculated ones read-only, and the grid of its lines. It works just like a form you bind yourself.

## Open a record

A [listing](/portal/sites/listings/) can name a form bound to its model. **Add** then opens the form, and **Open** and **Edit** open it on the record:

![A listing of monthly sheets with Add above, and Open and Edit on each row: May as a draft, April submitted, March as a draft.](../../../../assets/screenshots/portal-forms-model-listing.png)

A listing without a form keeps its small dialog for **Add** and **Edit**. If the model calculates, checks or has states, or has a File field, the dialog works the way the form does:

![The Add dialog of an orders listing. Quantity of 150 shows the message At most 100 pieces in one order. Total, calculated, is grey. Management approval, asked for because the total is over 1000, has a star.](../../../../assets/screenshots/portal-forms-model-dialog.png)

The dialog shows each field's [instructions](#instructions-on-the-fields) under it, for every model, with or without logic. A screen reader reads them when the person reaches the field:

![The Add dialog of the orders listing with the focus in Quantity: under it, The number of pieces, at most 100 in one order, and under Unit price, The price of one piece, with a decimal point.](../../../../assets/screenshots/portal-model-instructions-dialog.png)

## Who sees and does what

- A signed-in person saves with the form's own buttons, and the record is written as that person. Where the form is open to everyone, a visitor sends it like any other form, with the rows they wrote in the grid. The form's **Create a record** action then makes the record, with the same checks, and the visitor doesn't see the record again. A model's own form makes the record and carries the rows. A form open to everyone that's bound to a model must have that action, or the portal refuses it.
- Files for a File field upload as soon as they're chosen and wait for the record for a day at most. A signed-in person who opens a record sees its files as downloads, and **Remove** takes one off when they save. On a form open to everyone, a visitor can add files only if the model lets everyone add records. The files are kept with the record made by the form's **Create a record** action.
- What a person can change in a record, field by field, comes from the model: its permissions, the rights set on each field, the record's state and its lock.
- The portal checks everything again when the record is saved, however it arrives: the form, a listing's dialog, the API or an action. The form gives people early feedback, and the portal does the real check.
- The form never sends what the portal calculates. A value taken from another record is sent only if the person typed it themselves.

Developers: see [Developer: Forms](/portal/developer/forms/#a-form-bound-to-a-model).
