---
title: The Data tab
sidebar:
  label: Data
---

The **Data** tab is where you define the case type's **fields**, the data every case of that type carries. Steps read and write fields, decisions and rules test them, and forms are built from them.

![The Data tab of Mortgage pre-approval: each field with its label, type, Required, Personal data, Read by and Written by.](../../../../assets/screenshots/keel-builder-data.png)

## The field list

| Column | What it shows |
|---|---|
| **Field** | The field's name, as conditions and templates use it. |
| **Label** | What people see. |
| **Type** | The field's type in words, such as **Text**, **Decimal**, `Choice of 3` or **Files** for a list of files. |
| **Required** | **Yes** when every case must start with a value. |
| **Personal data** | **Yes** when the field is marked as personal data. |
| **Read by** | Where it is read: steps by name, and decisions, rules, waits, conditions, the title and the summary. |
| **Written by** | Where it is written: steps by name, rules, and the **Start form**. |

You never fill in **Read by** and **Written by** yourself: Keel works them out from the case type as you edit it. A field that nothing reads or writes yet shows **None**. While Keel is still working, the columns stay empty. If it cannot work them out, a warning says why.

![The Data tab of a new case type, Loan request: three fields, none read by a step yet.](../../../../assets/screenshots/keel-builder-data-fields.png)

## Add or change a field

Editors and owners press **Add field** to add one. Anyone can press a row to open a field and read it.

![The Add field dialog: Name applicant, Label Applicant, Type Text, Required on.](../../../../assets/screenshots/keel-builder-add-field-filled.png)

| Setting | What it is |
|---|---|
| **Name** | Lower-case letters, digits and `_`, starting with a letter, such as `loan_amount`. It cannot be changed once the field exists, and some words, such as `now`, `in` or `int`, are taken. |
| **Label** | What people see, such as `Loan amount`. |
| **Type** | **Text**, **Whole number**, **Decimal**, **Yes or no**, **Date**, **Date and time**, **Choice**, **Person**, **Queue**, **File**, **List** or **Object**. |
| **Unit** | For a whole number or a decimal. "A currency's code, such as EUR, shows as money. Other text follows the value." |
| **Accepts** | For a file: the extensions and types of file it takes, separated by commas, such as `.pdf, image/*`. "File extensions or types, separated by commas, such as .pdf, image/*. Leave it empty to take any file." |
| **Choices** | For a choice: each with a **Value** and a **Label**. **Add choice** adds one. |
| **People from** | For a person: the queue whose members a form offers, or **Any member of the staff**. |
| **Items** | For a list: the **Item type**, and what that type takes. A list of files holds several documents, and its **Item type** has its own **Accepts**. |
| **Fields** | For an object: its own fields, each with a **Name**, a type and **Required**. |
| **Required** | A case must start with a value: the start form always asks for it. A computed field is never required. |
| **Computed** | For text, a whole number, a decimal or yes or no: the field's value is worked out by Keel from other fields, and no one fills it in. See [Computed fields](#computed-fields). |
| **Formula** | For a computed field: how its value is worked out. "Worked out from the case's other fields each time the case changes; no one fills it in. For example: sum(items, i, i.price)." |
| **Default value** | For a field that is not computed, and is not a file, a list, an object or a queue: what a form opens with for the person using it. See [Default values](#default-values). |
| **Personal data** | Marks the field as holding personal data. A field of personal data cannot be searchable. A person a supervisor has withheld personal data from reads `•••` in its place, wherever the case shows it. See [Personal data](#personal-data). |
| **Searchable** | For text, a number, yes or no, a choice, a person or a date: staff can search the cases of this type by the field. "Staff can search the cases of this type by this field in Advanced search on the Cases page." Not a field inside a list or an object, and not a field of personal data, because a search would tell what it holds. See [Searchable fields](#searchable-fields). |
| **Calendar invitation** | For a date or a date and time: mails the people the case concerns an invitation for it. "Mail the people the case concerns an invitation for this date, and an update when it changes." A field of personal data cannot be one, because its value is mailed, and neither can a field inside a list or an object. |

**Accepts** takes an extension, such as `.pdf`, or a type of file, such as `application/pdf`, or a family, such as `image/*`. Capitals are lowered when you save. If an entry is neither, Save says so, such as "exe is neither an extension, such as .pdf, nor a type, such as image/*.", and if one is listed twice, "Each extension or type is listed once." Nothing is saved until you fix it.

Press **Save**. Viewers see the same dialog, read-only, with **Close** instead.

![The Add field dialog for a decimal: Type Decimal, Unit EUR, with the unit's help line under it.](../../../../assets/screenshots/keel-builder-add-field-decimal.png)

## Calendar invitations

Mark a **Date** or **Date and time** field **Calendar invitation** when its value is a date people must be at, such as the day of a hearing or an outside meeting. Keel then sends the people the case concerns an email with an invitation their calendar adds with one click, with no further setting:

- **When the date is set**, the people who hold the case's open steps, and the members of the queues those steps wait in, each get an invitation. A person an agent or a system step was holding the case from is invited as soon as a person step holds it.
- **When the date changes**, they get an update, and so does everyone who was invited before, even if they have left the queue. The event in their calendar moves; it is not added twice. A date and time written in another time zone, but the same moment, is not a change.
- **When the date is cleared, the field is taken away, or the case closes**, they get a cancellation, if the date is still ahead. A date that has already passed is never invited and never cancelled: a hearing that was held stays in the calendar.

The email is the one called **A date is set or moved** in [Notifications](/keel/builder/settings/#notifications), so its words can be changed there, and each person can turn it off in [Your settings](/keel/business/settings/) as **A calendar invitation**. The email names the case and the date and links to the case. An update or a cancellation says so in its subject: "Invitation", "Update" or "Cancelled". An agent is never invited, and no one is told twice for the same date.

## Computed fields

Switch **Computed** on for a field whose value follows from other fields, such as a guarantee that is a share of an amount, or the total of a list of payments. Type the **Formula** in the same words a [check or a condition](/keel/builder/steps/) uses, over the case's other fields, such as `amount * rate / 100.0`. Keel then works the value out for you:

- **Every time the case changes**: when it starts, when a step is completed, when a rule gives its result, when a process ends, and when the case moves to a newer version. A field that reads another computed field is worked out after it.
- **Nobody fills it in.** It is not on the start form or any step's form, and a step, a rule or an agent cannot write it. Publishing refuses a case type that does, and a computed field cannot be required, nor be inside a list or an object.
- **A field its formula needs has no value yet**: then the field has none either, until that field is set. A formula that cannot be worked out any other way, such as a division by zero, stops the change that caused it, and says which field. Nothing is saved.
- **A check can read it**, and sees it as the step would leave it: a step that asks for payments can refuse to finish until the total of the payments covers the guarantee.

For a list of objects, add up what each entry gives with `sum`, as in `sum(payments, p, p.amount)`: `payments` is the list, `p` stands for each entry and `p.amount` is what to add. `count(payments)` counts the entries and `count(payments, p, p.amount > 100.0)` the ones that hold. `min` and `max` give the least and the greatest. The sum of an empty list is 0.0, a decimal: write `int(sum(...))` when it holds whole numbers and may be empty. Its least or greatest is an error. A decimal is kept to six places at most.

**Publish** checks each formula and says what is wrong: it does not compile over the case's fields, it gives a number where the field holds text, or it reads a field that, at a step that uses it, may have no value. Formulas that read each other in a circle are refused, and so is a formula that reads the person using the form, which only a [default value](#default-values) may.

### Example: a guarantee

A **Guarantee** case type asks for the applicant and the value to guarantee. A [decision table](/keel/builder/rules/) gives the percent and the most the guarantee can be, by the size of the value: 20% up to 3,000 EUR for a small one, 10% up to 25,000 EUR above 200,000 EUR. A computed field **Guarantee to cover** is the value times the percent, held to that limit. The step **Collect the payments** writes a list of payments, and a computed field **Paid so far** is the sum of their amounts. The step has one check, "The payments do not cover the guarantee.", which holds while **Paid so far** is under **Guarantee to cover**: the case closes only once the payments cover it.

## Default values

A **Default value** is what a form opens with in the field, for the person using it, so that the person has less to type. Type it with the words `user` and `now`:

| Reads | What it is |
|---|---|
| `user.name`, `user.email` | The person's name and email, as they signed in. |
| `user.role` | `supervisor` or `staff`. |
| `user.queues` | The keys of the queues the person is in, such as `'tax' in user.queues`. |
| `user.unit`, `user.unit_name` | The unit the person belongs to in the [organisation chart](/keel/business/supervisors/), by its id and by its name. Empty where the chart has none. |
| `user.id` | The person's id, for a **Person** field, such as the applicant who is the person starting the case. |
| `now` | The moment the form is read, for a **Date** or a **Date and time**. A **Date** is the day in UTC. |

Examples: `user.name` for a text field, `user.id` for a person field, `now` for a date, `user.role == 'supervisor'` for a yes or no.

- **The start form** and the forms of the steps and actions a person holds, or may take from their queue, open with the defaults of the fields that have no value yet in the case. A field the case already holds is left as it is.
- **The person can change it** before pressing **Start** or **Submit**: what is sent is what they leave in the field. Nothing is filled in behind their back, and no one else's form, a system's or an agent's, is filled in. A default is a suggestion: it does not prove who the person is, and Keel does not check a value against it.
- **A default that cannot be worked out for this person**, such as the first of the queues of someone who is in none, or that gives a value the field does not take, such as a choice it does not list, leaves the field empty. It never stops the form from opening.
- **Publish** checks the default: it must give the type the field holds, and may read only `user` and `now`, not the case's fields.

## Searchable fields

Mark a field **Searchable** and staff can narrow the cases of the case type by it, in **Advanced search** on the [Cases page](/keel/business/cases/#advanced-search): the cases whose amount is between two figures, whose hearing falls in a month, whose applicant's name holds a word. Nothing else is set: the fields are searchable at once, for the cases already running too.

- **What staff can ask.** For text, **Is** and **Contains** (a fragment, without regard to case). For a whole number, a decimal, a date and a date and time, **Is**, **At least** and **At most**; two conditions on one field make an interval. For yes or no, a choice and a person, **Is**.
- **How a value is read.** A decimal is compared as a number, so `182000` and `182000.00` are the same (to 15 significant digits). A date is the day it is written. A date and time is the moment it is, wherever in the world it was written. A text reads its first 1,000 characters.
- **Every condition must hold.** A case whose field holds something else than the field takes now, because an older version of the case type kept it in another shape, is not found by a condition on that field.
- **After an upgrade** the administrator runs `keel migrate`, which brings the cases already there into the search. Until it has finished, a search finds only the cases it has done.
- **Publish** refuses nothing here but a field of personal data marked searchable.

## People and queues

A **Person** field holds one member of the project's staff, and a **Queue** field one of the project's queues. A form shows each as a list to pick from: by name, never by id. A **Person** field's **People from** limits the list to the members of one queue, such as the underwriters; with **Any member of the staff**, it lists everyone on the staff. A step can take its queue or its person from such a field: see [Taken from a field](/keel/builder/steps/#taken-from-a-field). **People from** limits what a form lists, nothing more: it does not stop a person who is on the staff from being named some other way. A title or a summary may show a **Queue** field, and never a **Person** field. A list of people has no list to pick from in a form: an agent, a rule or a system fills it.

## Remove a field

Open the field and press **Remove field**. Keel Builder asks first, **Remove *label*?**: "No step requires it any more. Steps and forms that name it, and the case's title and summary, will need changing." Press **Remove**, then run a [dry run](/keel/builder/publish/#dry-run) to find the steps and forms that still name it.

## Files and documents

A **File** field holds one file. A list of **File** items holds several. **Accepts** limits which files the field takes. A file's kind comes from its name: a `.pdf` file is `application/pdf`, whatever the browser says. A file of another kind is refused when the step is completed, and already when it is added if no file field of the step takes it, with the list of what the step takes. In the business app, a step that writes a file field lets the person add the file from the step's form, and the case's files panel lists every file in the case. Office documents open there in the web editor. See [Files and documents](/keel/business/open-case/#files-and-documents).

## Personal data

A field marked **Personal data**, and an object or a list that has one inside, holds personal data. Keel treats it in three ways.

- **Who reads it.** Everyone on the staff, and every service key, reads it unless a supervisor withholds the right. A person without the right reads `•••` for each such value: in the case, its data, its history, the history of a field, an export, the cases list and the titles and summaries the lists show. A search never matches it. Supervisors give or withhold the right on the Team page, see [Personal data](/keel/business/supervisors/#personal-data); you give or withhold it for a service key when you [create it](/keel/builder/settings/#create-a-key). The case itself, its rules and its agents work on the real values.
- **Anonymizing a case.** A supervisor can anonymize a closed case: each value of its personal data fields is replaced for good, and nobody reads it again.
- **Keeping it for a time.** A case type can anonymize its closed cases by itself after some days. See [Personal data retention](/keel/builder/case-type-settings/#personal-data-retention).

What a person types in free text, such as a question to an agent or a note, may name someone and is not searched for personal data. Keep personal data in fields marked as such.
