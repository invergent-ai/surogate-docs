---
title: The Forms tab
sidebar:
  label: Forms
---

Staff fill in a **form** to start a case and to complete a step. Keel builds each form from fields: the start form from the case type's required fields, and a step's form from the fields that step writes. On the **Forms** tab you decide the order, grouping and labels of those fields, and you see a preview of the form exactly as staff will.

![The Forms tab: the list of forms, the Start form's sections in the middle, and the Preview on the right.](../../../../assets/screenshots/keel-builder-forms.png)

## The list of forms

The left side of the tab lists:

- **Start form**: the form a case starts with;
- each step that writes fields, and each vote, stage by stage;
- each optional action's step.

Pick one to edit its layout in the middle. You can also jump here from a step: **Edit form** in the step's panel opens its form on this tab.

## What a form shows

- The **start form** always shows the case type's required fields. Your layout can add any other field as well.
- A **step's form** shows the fields the step writes, and nothing else. It also shows the step's outcomes as a choice, and the person picks one before they submit.
- A **vote's form** shows its outcomes and nothing else, so it takes no layout. The tab tells you: "A vote's form shows its outcomes only."

## Laying out a form

A layout is a list of sections, each with its fields in the order you want them.

- **Outcome label**: what a step's form calls its choice of outcome, such as `Decision`. Leave it blank and the form says **Outcome**.
- **Add section** adds a section. Each has a **Title** and **Help**, then its fields in order.
- In a section, the **Add** menu places any field the form may show. Each placed field has:
  - **Field**: which field it is.
  - **Hint**: how it is shown, such as **Long text** for text, **Money** for a decimal, **Drop-down** or **Choice cards** for a choice, **Checkbox** or **Switch** for yes or no. **Default** lets the field's type decide.
  - **Help**: a line under the field.
  - **Placeholder**: text shown in an empty box.
  - **Move up**, **Move down** and **Remove**.
- **Remove section** takes the section out. A section with fields asks first: "Its fields leave the form, with their help and placeholders."

You can place each field once. Fields the form shows that you have not placed are listed under the sections: "Not placed: … They show last, in a group with no title."

If you placed a field that the step no longer writes, the tab warns you: "Keel will not show this field: the step no longer writes it." A hint that does not fit the field's type gets its own warning: "This hint does not fit the field; Keel ignores it."

## The preview

The **Preview** on the right draws the form you picked as staff will see it. Type in it and pick an outcome to try it out. Nothing you enter there is saved.

If a form cannot be drawn yet, the preview tells you so: "This form cannot be drawn yet. The dry run says why."
