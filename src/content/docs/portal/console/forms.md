---
title: Forms
description: Read, export and delete what people sent through the forms you review.
---

**Forms** shows what people have sent through the portal's forms. It appears in the menu for each form's reviewers and for administrators, who also build the forms here. For what a form can hold and who sends it, see [Forms](/portal/sites/forms/) in the site guide.

## What the list shows

Choose the **Form**. The list shows what was sent through it, newest first: when, by whom (or **Visitor**, for someone who wasn't signed in), and the first few answers. **Older** loads the next ones.

Under the form's name you'll find its own address, `/_portal/forms/<id>`, on each site that offers it.

## Read a submission

**Open** shows each answer under its field's label, in your language. If the form asks for consent, **Agreed to** shows the text the person agreed to.

- Ticked boxes and multiple choices are listed together.
- A checkbox reads Yes or No.
- A field left empty shows a dash.
- [Formatted text](/portal/sites/form-field-types/#where-people-read-it) keeps the formatting it was written with. In the list, you see only its text.
- A [password](/portal/sites/form-field-types/#where-the-password-goes) is never shown. The form's password field has no row here and no column in the export.

## Report

**Report** covers the chosen form's last 30, 90 or 365 days. It shows:

- how many submissions came in overall, and on each day that had any;
- for each choice in the form (a list, radio buttons, boxes to tick or a checkbox), how many people picked each option.

Anything people typed in their own words is never counted.

## Runs

**Runs** lists what the form's [actions](/portal/sites/actions/) did each time someone sent it, newest first: when, and whether they finished or failed, with the reason for any failure. **Open** shows the run's log. Runs are kept for 30 days.

## Export

**Export CSV** downloads every submission of the form, up to 50,000, newest first. Each submission is one row, with when it was sent, its language, the sender's email, and one column per field. The file opens in Excel or LibreOffice. Any value that starts like a formula is written so that a spreadsheet won't run it.

## Delete

**Delete** removes one submission, and **Delete all** removes every submission of the form. Both ask you first, and neither can be undone.

Submissions belong to their form's id. If a form is removed from the portal, its submissions are hidden, and they show up again if a form with the same id comes back. If the submissions should go along with the form, delete them first.

## Build a form

Administrators see **Build forms** at the top of the page. **New form** makes one, and **Edit** opens one. The builder has these tabs:

- **Settings:**
  - the form's id (lower-case letters, digits and hyphens, which you can't change once saved);
  - its name in each language;
  - the language its text is written in;
  - whether it goes step by step;
  - where field labels go by default: above, to the left or to the right;
  - the sites that offer it (tick none and every site offers it);
  - the thank-you message shown once it is sent, in each language;
  - whether people can leave the form and come back to it later;
  - who gets an email when it is sent, and whether the email includes the answers;
  - whether people must agree to a text before sending, and that text in each language;
  - how many days submissions are kept (leave it empty to keep them forever);
  - whether a public form can be filled in offline at its own address;
  - whether visitors must pass the anti-robot check before a public form is sent: **Ask visitors to pass the anti-robot check before it is sent**;
  - whether signed-in people must confirm who they are again when they send it, if they haven't done so lately: **Ask people to confirm who they are again when they send it, if they have not lately**;
  - the **Model of the data** the form is bound to, if any. The form then creates that model's records and opens existing ones for editing. See [Forms for records](/portal/sites/model-forms/).
- **Who can use it:** who sends the form, and who reads what was sent. Each uses the picker described in [Choose who](/portal/sites/permissions/#choose-who): **Add…** opens the choices, and **Remove** takes one away.
  - **Anyone may send it, signed in or not**: tick this to make the form public.
  - **Who may send it**: **Its reviewers only** by default. It notes: "Reviewers also send it. To let anyone send it, make it public." It is switched off while **Anyone may send it, signed in or not** is ticked. There's no **Everyone** option here: to let everyone send the form, make it public.
  - **Who reads what was sent**: **Administrators only** by default. It notes: "Administrators always read what was sent." The people you choose can read, export and delete the submissions.
- **Fields:** drag fields from the left onto the form and drop them where they belong.
  - **Fields:** text, text area, whole number, number, checkbox, select, radio, select boxes and the submit button.
  - **More fields:** email, web address, phone number, day, time, currency, date and time, slider, files, password, formatted text and fields from JSON. [Form fields](/portal/sites/form-field-types/) describes each one.
  - **Layout:** panels, columns, fieldsets, tabs, wells and text blocks.
  - **Fields of the model:** for a form bound to a model, one entry for each of the model's fields, plus **Lines** where the model has lines: a grid whose columns you choose.
  - **From apps:** the fields and option lists that approved [apps](/portal/console/apps/) offer forms, each named with its app, such as **CRM: Signature**. This group only appears when an app offers some. A select from an app shows where its options come from, rather than the values themselves. A form can take options from at most 10 app lists.

  Click a field to change it. **Display** sets its label, the text shown inside it, its help, where its [label goes and its instructions](/portal/sites/form-field-types/#label-position-and-instructions), whether it is required, and its options. A select can also search and accept several values: see [Dropdown with search and with checkboxes](/portal/sites/form-field-types/#dropdown-with-search-and-with-checkboxes). **Slider** is under **More fields**: see [Slider](/portal/sites/form-field-types/#slider). The **Key** is the name the answer is saved under. It follows the label until you change it. **Shown when** shows the field only when another field has a value. In a step-by-step form, each panel at the top level is a step.
- **Steps:** what the form does once it is sent and saved. See [Steps](#steps) below.
- **Translations:** a row for each piece of text in the form, with a box for each of its sites' other languages. Every row needs a translation before you can save the form.

**Save** saves the form, and the pages that show it change straight away. If the portal refuses it, the reasons are listed above the form. If someone changed the portal's files since you opened the form, reload it and make your changes again. **Remove** takes the form off every page. What was sent through it stays, under its id.

If a form was written by hand with parts the builder doesn't support, it opens as one the console can't draw. Change it in the portal's files instead.

### Steps

**Steps** builds the form's [actions](/portal/sites/actions/): what runs, in order, each time the form is sent and saved. Each action is a row. Click its name to open it. **Up**, **Down** and **Remove** sit beside it.

![The Steps tab of the contact form: four actions in a list, Set values, Show a notice, Send a notification and Show a message. Set values is open, with the value referinta worked out from the submission's id. Under the list, the names expressions can use.](../../../../assets/screenshots/portal-form-steps.png)

- **Add an action…** offers the actions a form can run, grouped by kind: values, control, the page, calls, records and messages.
- Each action asks for what it needs, and a box marked `*` must be filled in. Values are [expressions](/portal/sites/actions/#expressions). Under the list, **Expressions can use** shows what they can read, such as the form's fields as `form.<key>` and values set by earlier actions as `vars.<name>`.
- You pick connectors, models, flows, guides and folders from the ones the site has.
- **More** sets when an action runs (**Only when**), a **Note** for the people who build the form, the **Message if it fails** that the person sees, and actions to run **When it fails**. In those, `vars.error` holds what failed: its message and the action.
- **For each**, **Repeat** and **Group** hold actions of their own, built the same way.
- If the console spots a problem, such as a name an expression can't read, it shows it at the box as you type, and the row is marked as having problems.

If the portal refuses the form because of its steps, **Some steps have problems** shows on every tab. **Open Steps** takes you to them, with each problem shown at its action.

**Other sites it may send people to** lists the addresses outside the portal that **Go to a page** may send people to, each on its own line.

You build every action here, including apps' actions and the file actions. If someone wrote a key by hand that the builder doesn't draw, it is kept as it is when you save. Developers: see [Developer: Forms](/portal/developer/forms/#actions-after-it-is-sent).
