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
| **Required** | A case must start with a value: the start form always asks for it. |
| **Personal data** | Marks the field as holding personal data. |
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

## People and queues

A **Person** field holds one member of the project's staff, and a **Queue** field one of the project's queues. A form shows each as a list to pick from: by name, never by id. A **Person** field's **People from** limits the list to the members of one queue, such as the underwriters; with **Any member of the staff**, it lists everyone on the staff. A step can take its queue or its person from such a field: see [Taken from a field](/keel/builder/steps/#taken-from-a-field). **People from** limits what a form lists, nothing more: it does not stop a person who is on the staff from being named some other way. A title or a summary may show a **Queue** field, and never a **Person** field. A list of people has no list to pick from in a form: an agent, a rule or a system fills it.

## Remove a field

Open the field and press **Remove field**. Keel Builder asks first, **Remove *label*?**: "No step requires it any more. Steps and forms that name it, and the case's title and summary, will need changing." Press **Remove**, then run a [dry run](/keel/builder/publish/#dry-run) to find the steps and forms that still name it.

## Files and documents

A **File** field holds one file. A list of **File** items holds several. **Accepts** limits which files the field takes. A file's kind comes from its name: a `.pdf` file is `application/pdf`, whatever the browser says. A file of another kind is refused when the step is completed, and already when it is added if no file field of the step takes it, with the list of what the step takes. In the business app, a step that writes a file field lets the person add the file from the step's form, and the case's files panel lists every file in the case. Office documents open there in the web editor. See [Files and documents](/keel/business/open-case/#files-and-documents).
