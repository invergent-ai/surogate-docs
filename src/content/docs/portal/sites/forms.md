---
title: Forms
description: Build a form, put it on a page or give it its own address, say who sends it and who reads what was sent.
---

A form asks visitors or signed-in people for something: a request, a registration, a complaint. The portal draws it, checks what is sent and keeps it for the form's reviewers.

Reviewers read submissions on [Forms](/portal/console/forms/) in the console. Administrators [build forms in the console](/portal/console/forms/#build-a-form) by dragging fields onto the form. The fields are the components of [form.io](https://form.io)'s builder.

## What people see

**A visitor or a person signed in** sees the form on a page, in the site's design. They see its fields, its button and, if the form asks for consent, a box to tick:

![A contact form on a page: "Message to the city hall" with Full name, Email, Your message, a box "I agree that the city hall uses my data to reply to this message." and the Send message button.](../../../../assets/screenshots/portal-form-contact.png)

A long form can be split into steps. Each step is a tab at the top, and people move between them with **Next** and **Previous**:

![The first steps of a building permit request: the tabs Applicant, Property and work, Details and Consent, with the step Property and work open and the Next button.](../../../../assets/screenshots/portal-request-step.png)

Once the form is sent, the person sees its confirmation, or whatever its [actions](/portal/sites/actions/#what-people-see) tell them.

**The form's reviewers** read what was sent on [Forms](/portal/console/forms/) in the console. Each submission shows who sent it, their answers and, if the form asked for consent, the text the person agreed to:

![The Forms page with a submission open: Ioana Marinescu's building permit request, with each field and its answer and the consent text.](../../../../assets/screenshots/portal-forms-submission.png)

## Write a form

Administrators build forms in the console: see [Build a form](/portal/console/forms/#build-a-form). A form has:

- an id: lower-case letters, digits and hyphens, starting with a letter. You can't change it once saved. It is part of the form's [own address](#its-own-address);
- a name, in both languages;
- the language its text is written in, Romanian unless you choose another;
- whether it goes in steps. If it does, each top-level panel of the form is a step;
- the sites that offer it. If you choose none, every site offers it;
- the thank-you message people read once they've sent the form. If you leave it out, the portal thanks them for you.

## What a form may hold

- **Fields:** text, text area, whole number, number, email, web address, checkbox, select boxes, select, radio, day and time. A select can be searchable and can take several values.
- **More fields:** phone number, currency, date and time, slider, files, password, formatted text and fields from a JSON. [Form fields](/portal/sites/form-field-types/) describes each one, every setting in its dialog, and how a field's label and instructions are placed.
- **[Extension fields](/portal/sites/form-fields/):** a barcode or QR code, a barcode scanner, an IBAN and a signature.
- **Layout:** panels, columns, fieldsets, tabs and wells, nested up to eight deep.
- **Text blocks**, using the markup a site's pages allow.
- **One submit button.**

Each field has a **Key**, a name that is unique within the form, such as `name` or `birth_date`. A select, radio or select boxes field lists its own options. A form holds up to 300 components.

A field can appear only when another field has a value. Set this with **Shown when** in the form builder. A field hidden by its condition isn't required, and whatever was typed in it isn't kept.

A form can't hold scripts. The portal refuses a form with custom conditions, calculated values, custom validation, logic, options loaded from an address, form.io's own rich text editor (use [Formatted text](/portal/sites/form-field-types/#formatted-text) instead), or a template that calls anything. The refusal names the part that caused it. To show and hide fields, use conditions.

## Translations

You write a form's text in the form's language. Every piece of text then needs a translation into each other language of the sites that offer it. The form builder's **Translations** tab has a row for each one. For example, a form written in Romanian and offered on a Romanian and English site needs an English translation of every label, placeholder, description, option and tab. The portal refuses a form that leaves a translation out, and tells you which text it is.

The portal translates form.io's own words, such as Next, Previous and the error messages.

## Who sends it and who reads what was sent

- **Who may send it:** tick **Anyone may send it, signed in or not** to open the form to everyone. Otherwise, **Who may send it** names who may: **Anyone signed in**, groups, organizations or people. By default, or if it names no one, the form is for **Its reviewers only**.
- **Who reads what was sent:** **Who reads what was sent** names the people, groups or organizations who read, export and delete submissions. By default it is **Administrators only**. Administrators can always read submissions, and reviewers can send the form too.

Set both in the form builder, on the **Who can use it** tab: see [Build a form](/portal/console/forms/#build-a-form). Each one is a picker, explained in [Choose who](/portal/sites/permissions/#choose-who).

People who may not send a form don't see it on any page, and its address behaves as if the form didn't exist.

## Forms for records

You can bind a form to a [data model](/portal/sites/data-models/) so it creates the model's records and opens existing ones to edit, with the model's figures and checks updating as people type. See [Forms for records](/portal/sites/model-forms/).

## Ask people to confirm who they are

A form that changes something important can ask the person to prove who they are again before it's sent. In the form builder, tick **Ask people to confirm who they are again when they send it, if they have not lately**. This is for forms people sign in to send. You can't tick it on a public form, because visitors have no account to confirm. You also can't tick it on a form bound to a data model, which asks through its model's own moves instead (see [Confirm a move](#confirm-a-move)).

![The form builder's Who can use it tab for a form that is not public: "Ask people to confirm who they are again when they send it, if they have not lately" is ticked, and the boxes for offline and the anti-robot check are greyed out.](../../../../assets/screenshots/portal-auth-form-reauth-setting.png)

When someone sends the form and hasn't proved who they are within the minutes set in [Sign-in policy](/portal/console/sign-in-policy/#confirming-it-is-you-again), the page opens the **Confirm it is you** window. It asks for their password and the code or passkey of their second step, or shows a button back to the provider if they sign in there. What they wrote stays put. Once they confirm, the form is sent. If they cancel, nothing is sent. Signing in counts as proof. The portal itself checks every time, so a form sent without the proof is refused even if the page didn't ask.

![A form with its fields filled in, and over it the window "Confirm it is you": "To go on, the portal asks you to prove who you are again. What you filled in is kept." with boxes for the password and for the code of the second step, and the buttons Confirm and Cancel.](../../../../assets/screenshots/portal-auth-form-reauth-dialog.png)

## Confirm a move

A [data model](/portal/sites/data-models/) with states can ask for the same proof before a record moves from one state to another. In the model editor, on the **States** tab, tick **Asks the person to confirm who they are again** on the move. The move is then refused to anyone who hasn't proved who they are lately, wherever they make it: the record page, the listing's dialog, the data API, GraphQL, or a new record created with its move. The pages open the same window and make the move once the person confirms. ![The States tab of a model: the move "submit", with "Asks the person to confirm who they are again" ticked, beside "Asks for a comment", the button's words, the states it goes from and who may make it.](../../../../assets/screenshots/portal-auth-move-setting.png)

![The monthly sheet of a form bound to a model, a draft, and over it the window "Confirm it is you" that opened when the person pressed Submit.](../../../../assets/screenshots/portal-auth-bound-move-dialog.png)

An action an administrator wrote makes its moves without asking, since nobody is there to answer and an administrator chose to run it. API tokens aren't asked either.

## Keep robots out of a public form

A public form can ask visitors to pass the portal's own anti-robot check before anything is kept. In the form builder, tick **Ask visitors to pass the anti-robot check before it is sent**. The visitor's browser solves a small puzzle in the background, in a second or two, and sends the answer with the form. Nothing leaves the portal. Each solution works only once.

![The form builder's Who can use it tab for a public form: "Anyone may send it" and "Ask visitors to pass the anti-robot check before it is sent" are ticked.](../../../../assets/screenshots/portal-auth-form-captcha-setting.png)

![A public form filled in by a visitor, with the line "Checking…" under the Send button while the browser solves the puzzle.](../../../../assets/screenshots/portal-auth-form-captcha.png)

A visitor who fails the check is refused, and the failure counts against their network address, as at sign-in. Signed-in people aren't asked. The setting is only for public forms that aren't filled in offline: a form sent offline arrives later, by which time its puzzle would have expired. You set how hard the puzzle is in [Sign-in policy](/portal/console/sign-in-policy/#anti-robot-check).

A public form whose steps create a new account must use the check. The step that creates the account refuses any visitor who hasn't passed it, and says why.

## Put a form on a page

In the [page builder](/portal/console/pages/#forms), use **Add a form** on a part of the page. It lists the forms the site offers. A page can show up to five forms. A form can also open in a [pop-up window](/portal/console/pages/#pop-up-windows) from a button.

## Its own address

Each form also has its own address on every site that offers it, `/_portal/forms/<id>`, showing just the form in the site's design. Add `?locale=en` for another language. On a domain that serves several sites, add `?site=<site>`.

## What the portal checks

The browser checks the form as people fill it in. When it arrives, the portal checks it again by the same rules, whatever the browser did:
- required fields;
- lengths and number limits;
- email and web addresses;
- that each choice is one of its options;
- that each value is the right kind.

Fields the form doesn't have are dropped. A form that fails isn't kept, and the person is asked to check it. What they typed stays.

In the form builder you set whether a field is required. On a field's **Limits** tab you set the minimum and maximum characters of a text, the minimum and maximum words of a long text, the minimum and maximum of a number, and a pattern the whole value must match. A pattern is a regular expression of up to 200 characters, with no back references or lookarounds; group alternatives, as in `(RO|MD)[0-9]+`. If no value could pass your limits, such as a minimum above its maximum, or a pattern that isn't a valid expression, the builder tells you before you save. Developers: see [Developer: Forms](/portal/developer/forms/#what-the-portal-checks).

A visitor can send up to ten forms a minute from one address. A form filled in by a robot gets a thank-you and isn't kept.

## Come back to a form

People can leave a long form and finish it later. For signed-in people, the portal saves what they've typed a couple of seconds after they stop. When they open the form again, on any computer, it's filled in as they left it. The draft is deleted once they send the form, or after 30 days untouched.

A visitor's draft lives only in the browser tab. Reloading the page keeps it, and closing the tab forgets it, so nothing is left behind on a shared computer.

You can turn drafts off for a form: in the form builder, clear **Keep what people have begun, so they can come back to it**.

## Ask for consent

A form can ask people to agree to something before they send it, such as how their data is used. The form builder asks for the text in each language. The form shows a box to tick with this text, just before its button. A step-by-step form shows it as the last step. Nobody can send the form without ticking the box. The portal keeps the text the person agreed to, in their language, with their submission. Reviewers see it on [Forms](/portal/console/forms/), and it's in the export. If the text changes while someone has the form open, they're asked to reload the page.

## Tell the reviewers

Each time the form is sent, the addresses it names (up to 20) get an email in the form's language, with a link to Forms in the console. The email can include the answers too. Leave that off if the answers are personal data that shouldn't travel by email. You can also set the email's subject in each language. All of this is set in the form builder.

Emails go out only if the portal has a mail server. Ask whoever runs the portal.

## Keep submissions for a time

If the form sets a number of days, submissions older than that are deleted, a few times a day. In the form builder, this is **Keep what is sent for (days)**. If you leave it empty, submissions are kept until someone deletes them.

## Fill in a form offline

People can fill in a public form where the connection comes and goes, such as on a tablet out in the field. Turn this on for the form in the form builder.

Open the form at its own address, `/_portal/forms/<id>`, once while online. After that, the browser can open the address without a connection. A form sent offline is kept on the device, and the page says so. It's sent when the browser is back online: when the page is opened again, or within a minute if it's still open. Each form is sent once, even if the connection drops halfway.

A form sent offline arrives as a visitor's, even if the person was signed in. Only public forms can be filled in offline. If something kept offline can't be sent, because the form changed in the meantime or no longer exists, the page asks the person to fill the form in again.

## Pick a record

A record field lets people pick a record from one of the portal's [data models](/portal/sites/data-models/).

**Choose** opens a list of the model's records, 20 at a time, with **More** for the next ones, and a search box if the model has searchable fields. Each record is named by the model's title field, or its first text field if there's no title. When several records are allowed, a person can pick up to 50 and close the list with **Done**. **Clear** empties the field.

The list shows only the records the person may see, and the portal checks the pick again when the form creates its record. A required record field must hold at least one record. A form with a record field can't be filled in offline. In the form builder, you'll find **Record** under **More fields**.

## Options from a model, a data source or a web service

A **Select**, **Radio** or **Select boxes** field can take its options from somewhere other than the list typed into the field. In the form builder, open the field and choose **Options come from**:

![The form builder with the field Waste code open: its options table, and below it Options come from set to A data model, with the model coduri, the field that is the value (cod) and the field that is the label.](../../../../assets/screenshots/portal-data-form-builder-options.png)

- **The list written here:** the options typed into the field.
- **A data model:** the records of a [data model](/portal/sites/data-models/). Set the **Field that is the value** (the record's id if left empty), the **Field that is the label** (the model's title if left empty), **Order by (field)** (put a `-` in front to sort from the last), and a **Filter** a record must meet to be offered. For example, only active values, or only those in the county chosen in another field.
- **A data source:** one of the portal's [data sources](/portal/sites/data-sources/). Its **value** and **label** columns give the options.
- **A web service (JSON):** a **Web connector**, a **Path**, a **Query string** whose values are expressions over the form, the person and what was typed, **Where the list is in the answer**, the **Path of the value** and **Path of the label** in each item, and how long to **Keep the answer**.

![A form Waste report with the field Waste code: the option "Deseuri infectioase" is shown, taken from the model of waste codes.](../../../../assets/screenshots/portal-data-form-options.png)

- The portal fetches the options, never the person's browser, and only what that person may see. The model's permissions, or the source's **Who may use this source**, apply.
- A field offers up to 1,000 options at once. For a longer list, people search to choose. The portal checks the choice again when the form is sent, on its own, however long the list has grown, and refuses a value the source doesn't offer that person. The choice's label is kept with its value.
- A field can depend on another. For example, when the county changes, the list of units is fetched again.
- A form anyone may send, signed in or not, can't take options that depend on the person, or from a source only some people may use.
- If the options can't be fetched, the field says "The options cannot be had right now."

## Fields from apps

An approved app can add field types and option lists ([Build an app](/portal/developer/build-an-app/#form-fields-and-options)). A form uses them like any other field.

The app draws its own field, and the field's value is checked when the form is sent. A select's options come from the app, which sees the request as coming from the person filling in the form. If the app doesn't answer, the form says it can't be filled in right now. A form can use up to 10 such selects, and can't be filled in offline. In the form builder, drag them from **From apps**, which lists the approved apps' fields and option lists, each with its app's name. Developers: see [Developer: Forms](/portal/developer/forms/#fields-from-an-app).

## After it is sent

A form can run [actions](/portal/sites/actions/) once it's sent and kept: work out a reference number, tell the person something, or send them to a payment page. Build them under **Steps** in the form builder: see [Steps](/portal/console/forms/#steps). Developers can also write them in the site's configuration: see [Developer: Forms](/portal/developer/forms/#actions-after-it-is-sent).

If an action fails, the submission is still kept, and the person is told, with the failing action's error message if it has one.

## From an app

Every sent form raises the portal's `form.submitted` event, with the form's id and the submission's id. Connect it to an app's receiver, or to a webhook, on [Events](/portal/console/events/). A program can read submissions with a token that has the **forms** scope, acting as one of the form's reviewers.

## Personal data

What a signed-in person sent, and any drafts they began, are included in their data export and deleted when they are erased (see [Users](/portal/console/users/)). A visitor's submission isn't linked to anyone.
