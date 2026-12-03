---
title: Forms
description: The keys of a form's file, and the actions that run once it is sent.
---

This page is the configuration behind [Forms](/portal/sites/forms/). That page covers what people see, how administrators build a form in the console, who sends it and who reads what was sent.

## Write a form

Forms use [form.io](https://form.io)'s format: the same components form.io's builder makes, written as JSON or YAML.

Each form is a file in the portal's files, `forms/<id>.yaml`. Its id uses lower-case letters, digits and hyphens, and starts with a letter. See the [config example](#a-forms-file).

- `name`: the form's name, in both languages.
- `language`: the language its components are written in. The default is `ro`.
- `display`: `form`, or `wizard` for a form in steps, where each step is a top-level `panel`.
- `sites`: the sites that offer the form. Leave it out to offer it on every site.
- `confirmation`: what a person reads after sending the form. Without it, the portal simply thanks them.

## A form's file

In `forms/<id>.yaml`, here `forms/cerere-audienta.yaml`:

```yaml
name: { ro: Cerere de audiență, en: Meeting request }
public: true
permissions:
  review: [group:Registratura]
components:
  - { type: textfield, key: name, label: Nume, input: true, validate: { required: true } }
  - { type: email, key: email, label: Email, input: true, validate: { required: true } }
  - type: select
    key: topic
    label: Subiect
    input: true
    dataSrc: values
    data: { values: [{ label: Taxe, value: taxes }, { label: Urbanism, value: planning }] }
  - { type: textarea, key: details, label: Detalii, input: true }
  - { type: button, key: submit, label: Trimite, action: submit }
i18n:
  en: { Nume: Name, Subiect: Subject, Taxe: Taxes, Urbanism: Planning, Detalii: Details, Trimite: Send }
confirmation:
  ro: Mulțumim. Vă vom contacta în cel mult trei zile lucrătoare.
  en: Thank you. We will contact you within three working days.
```

- `public: true` lets anyone send the form. `permissions.review` names who reads what was sent.
- `components` are form.io components, each with a `type`, a `key` and a `label`. `validate` sets what is required.
- `i18n` gives each text in the other language, using the original text as the key.
- `name`, `language`, `display`, `sites` and `confirmation` are described under [Write a form](#write-a-form).

## What a form may hold

A block of text is a component of type `content`, written in the markup that a site's pages allow.

## A field shown on a condition

Add this to a component:

```yaml
conditional:
  show: true
  conjunction: all
  conditions: [{ component: topic, operator: isEqual, value: planning }]
```

- The field shows only when the `topic` field equals `planning`.

## Translations

You write a form's text in its `language`. Under `i18n`, give each text in every other language its sites use, with the original text as the key.

## Who sends it and who reads what was sent

- **Who sends it:** `public: true` lets anyone send it, signed in or not. Otherwise, `permissions.submit` names who can: `signed-in`, groups, organizations or people.
- **Who reads what was sent:** `permissions.review` names the people, groups or organizations who can read, export and delete its submissions.

List them one per entry, as `signed-in`, `group:<name>`, `organization:<path>` or `user:<email>`.

## A form on a page

To place a form on a page, add the portal's `form` widget to the page's file (`sites/<site>/pages/<page>.yaml`):

```yaml
- { id: audienta, app: portal, widget: form, preferences: { form: cerere-audienta } }
```

- `form`: the id of a form the site offers.
- `popup: true`: the page shows a button, and the form opens in a [pop-up window](/portal/developer/layouts/#a-pop-up-window) over the page. `button` sets the button's words, `{ ro, en }`, in every language of the site. Without it, the button shows the form's name. `button` only works together with `popup: true`.

```yaml
- { id: callback, app: portal, widget: form, preferences: { form: callback, popup: true, button: { ro: Rugați-ne să vă sunăm, en: Ask us to call you } } }
```

A form in a pop-up window is sent with `popup` in its body, naming the window (`form:<id>`, or `window:<id>` for a form inside a pop-up window block). That's how [`closeFormPopup` and `closePopup`](/portal/developer/actions/#ui-actions) know which window to close.

## What the portal checks

Set lengths and number limits under a component's `validate`: `minLength`, `maxLength`, `minWords`, `maxWords`, `min` and `max`. `required: true` makes a field required.

`pattern` is a regular expression that the whole value must match. The portal checks it in time linear in the length of the value, so patterns can't use back references (`\1`) or lookarounds (`(?=…)`, `(?!…)`, `(?<=…)`, `(?<!…)`). A field whose pattern has them refuses every value. The console warns you about this before it saves.

## Come back to a form

To turn drafts off for a form, set `drafts: false`.

## Consent

In the form's file:

```yaml
consent:
  text:
    ro: Sunt de acord cu prelucrarea datelor mele pentru această cerere.
    en: I agree to my data being used for this request.
```

- `consent.text`: what the person agrees to, in each language.

## Tell the reviewers by email

In the form's file:

```yaml
notify:
  to: [registratura@primarie.ro]
  answers: false
```

- `to`: the addresses, at most 20.
- `answers`: whether the email includes the answers.
- `subject`: the email's subject, in each language. Optional.

## Delete submissions after a time

In the form's file:

```yaml
retention:
  days: 365
```

- `days`: how many days a submission is kept.
- Without `retention`, submissions stay until someone deletes them.

## Fill in offline

In the form's file:

```yaml
public: true
offline: true
```

- `offline: true` lets people fill in the form in the browser without a connection. The form must be public.

## Confirm who sends it

```yaml
public: false
reauth: true
```

- `reauth: true` asks a signed-in person to prove who they are again before the form is sent, unless they did so within the sign-in policy's minutes. The server answers `403` with `reauth_required`, and the page asks them and sends again. A public form can't use it, and neither can a form bound to a model (`model:`). For a bound form, put `reauth: true` on the transition in the model's `states` instead:

```yaml
states:
  field: stare
  initial: draft
  list: {…}
  transitions:
    - id: send
      label: { ro: Transmite, en: Send }
      from: [draft]
      to: sent
      by: [group:staff]
      reauth: true
```

## Keep robots out

```yaml
public: true
captcha: true
```

- `captcha: true` makes a visitor send a solved challenge along with the form. The page gets the challenge from `/_portal/api/auth/captcha?form=form`, solves it with the worker the portal serves at `/_portal/captcha/worker.js`, and sends `{ "data": {…}, "captcha": { "challenge": "…", "nonce": "…" } }`. A missing or wrong solution gets `400` with `captcha_required` or `captcha_failed`, and nothing is saved. The form must be public, and can't be offline.
- The actions `checkCredentials` and `registerPerson` take an optional `captcha` expression (a map of `challenge` and `nonce`), solved for the form `check` or `register`. When a visitor runs `registerPerson`, it needs one unless the form it runs for has `captcha: true`.

## A record field

Among a form's `components`:

```yaml
- type: record
  key: applicant
  label: Solicitant
  model: people
- type: record
  key: related
  label: Cereri legate
  model: requests
  multiple: true
```

- `model`: the data model to pick records from.
- `multiple: true`: the person can pick up to 50.

## A form bound to a model

A form with `model` creates records of that model and opens existing ones for editing. [Forms for records](/portal/sites/model-forms/) in the site guide describes what people see.

```yaml
name: { ro: Fișa lunară, en: Monthly sheet }
language: en
model: monthly_reports
sites: [reports]
permissions: { submit: [signed-in] }
components:
  - type: panel
    key: period
    title: Reporting period
    components:
      - { type: textfield, key: year, label: Year, input: true }
      - { type: textfield, key: month, label: Month, input: true }
  - type: lines
    key: lines
    label: Waste by code
    lineColumns:
      - { field: code, label: Code, width: 12 }
      - { field: generated, label: Generated, width: 12 }
      - { field: closing }
```

- `model`: the id of one of the portal's models. Add `?record=<id>` to the form's own address to open a record.
- Each field is a component whose `key` is a field of the model. The loader refuses any other key on an input component. The component can be any type the form supports. The model, not the component, decides what is required, active and read-only, so a `required` set on the component is ignored. A form bound to a model needs no submit button.
- `lines` is a component for the grid of the model's lines (its `lines` setting). A form can have at most one, and only if it is bound to a model that has lines. `lineColumns` lists 1 to 40 columns, in order. `field` is a field of the line model, never the link back to the record. `label` is the column heading, in the form's language and translated like any label (the field's own label by default). `width` is 4 to 80 characters.
- On every change, the page runs `evaluateAggregate`, the same code the server runs, and calls `POST /_portal/api/data/<model>/evaluate` for anything that depends on other records. It saves with `POST` or `PATCH` on `/_portal/api/data/<model>` (the header's fields and `lines: [...]` in one body) and moves between states with `POST /_portal/api/data/<model>/<id>/transition`.
- A panel, a fieldset or a well can carry `activeWhen: <CEL>`, and so can a tab of a `tabs` component (`{ label, key, activeWhen, components }`). It is a condition over the model's fields, at most 2,000 characters. The loader passes it down to the fields in the section: each field's `activeWhen` becomes `(its own) && (the section's)`, and a grid's columns get it with the header's names written as `parent.<name>`. That way the portal enforces it everywhere: a value sent for an inactive field is refused, a saved one is cleared, and none is required. It also means the models the portal runs differ from the model files.

  `activeWhen` is refused on a form with no model (`section_unbound`), on a step of a `wizard` (`section_wizard`), when it isn't valid over the model's fields (`section_condition`), and when another form puts the same field under a different condition or shows it outside any section (`section_conflict`). A model's own form claims nothing here, and a form uses each key only once, so a field is never in two sections of the same form.
- A form bound to a model with `public: true` sends its answer like any other form, and only a `createRecord` action for the model in `actions.submitted` makes the record (without one, the reason is `public_no_record`). With a `lines` grid, the action's `values` must carry the rows under a `lines` key, such as `lines: 'form["lines"]'` (otherwise the reason is `public_no_lines`). The page puts the grid's rows in the submission under the grid's `key`, as a list of objects with the line model's fields, and the data layer checks them like any other write. `model-<id>` forms do all of this for you.
- **Everything the model says is in the page.** The page runs the model's own logic, so the model's rules, lock, states, prefill, results and linked models, with all their expressions and messages, are sent to the browser of anyone who can open a bound form, signed in or not (public bound forms included). Don't put anything in a model's expressions or messages that someone who can open a form bound to it shouldn't read.
- `offline: true` is refused on a form bound to a model, and the form keeps no drafts. `display: wizard` works, with each top-level panel as a step.
- Each model's own form `model-<id>` is bound to the model, with a `lines` component for the model's lines.

## Fields from an app

An approved app can add field types and option lists (see [Build an app](/portal/developer/build-an-app/#form-fields-and-options)). Use them among a form's `components`:

```yaml
components:
  - { type: appfield, key: sig, label: Semnătură, input: true, app: crm, field: signature, validate: { required: true } }
  - { type: select, key: county, label: Județ, input: true, dataSrc: app, data: { app: crm, options: counties } }
```

- `appfield`: a field type from an approved app, named by `app` and `field`.
- `dataSrc: app`: a select whose options come from an app, named by `data.app` and `data.options`.

## Actions after it is sent

Once a form is sent and saved, it can run [actions](/portal/sites/actions/): work out a reference number, tell the person something, or send them to a payment page. If the actions fail, the person is told, with the failing action's `errorMessage` if it has one.

In the form's file:

```yaml
redirects: [https://plati.example.ro]
actions:
  submitted:
    - type: redirect
      to: '"https://plati.example.ro/plata?ref=" + urlEncode(submission.id)'
```

- `redirects`: the https sites the form may send people to.
- `actions.submitted`: the [actions](/portal/sites/actions/) that run once the form is sent and saved.

[Developer: Actions](/portal/developer/actions/) lists the keys of an action list.

## Options from a model, a data source or a web service

A choice field's `optionsFrom` is described in [Developer: Data sources](/portal/developer/data-sources/#a-fields-options).
