---
title: Actions
description: Lists of actions that run when something happens, such as a form being sent; values worked out with CEL expressions.
---

An action list is a short program that the portal runs when something happens. That might be a form being sent ([After it is sent](/portal/sites/forms/#after-it-is-sent)), a [logic flow](/portal/sites/flows/) being called, an [endpoint](/portal/sites/endpoints/) receiving a request or a [scheduled job](/portal/sites/jobs/) starting. Each action does one small thing: it works out a value, logs a line, tells the person something or sends them to another page.

You build action lists in the console. A form's list is on the **Steps** tab of the form builder (see [Steps](/portal/console/forms/#steps)). [Flows](/portal/console/flows/), [endpoints](/portal/sites/endpoints/) and [jobs](/portal/sites/jobs/) each have their list in their own editors. Developers: see [Developer: Actions](/portal/developer/actions/).

## What people see

When someone sends a form, they see whatever its actions tell them. In this example a resident has filed a building permit request. The form's actions worked out the fee with a [logic flow](/portal/sites/flows/), gave the request a number, saved it as a record and then told the person:

![A building permit request after it was sent: a green notice, "Request CAS-2026 was registered. Estimated fee: 1020 lei.", and under it the message with the request's number and the fee.](../../../../assets/screenshots/portal-request-sent.png)

- The notice at the top comes from a notice action (see [UI actions](#ui-actions)). The text under it comes from a message action, which tells the person something and ends the run.
- A notice or a message can include a value that an earlier action set. Here it shows the request's number and the fee.
- A redirect action would have sent the person to another page instead.

**In the console,** the form's reviewers can see every run of its actions under **Runs** on [Forms](/portal/console/forms/#runs): when it ran, and whether it is done, failed or waiting.

![The Forms page with Runs open: the last run of the Building permit request form, marked Done, above the request that started it.](../../../../assets/screenshots/portal-forms-runs.png)

## An action list

A form has one action list, which runs once the form is sent and saved. Flows, jobs and endpoints have their own lists. Every action does one kind of thing, and it can also have:
- a note for whoever reads the list later;
- a condition: an expression that must be true for the action to run;
- actions to run after it succeeds;
- actions to run if it fails, after which the list carries on;
- a stop, so the run ends after this action. Messages and redirects end the run by default, but you can let the run carry on after them;
- an error message: what the person is told if the run fails at this action, in each language.

## Expressions

You work out values with [CEL](https://cel.dev), the same expression language Keel uses. An expression can read:
- what was sent, by each field's key;
- the submission's id;
- the person who sent it (id, name, email and roles), or nothing if it was a visitor;
- the site and the language;
- when the run started;
- the values that earlier actions set;
- the portal's [named values](/portal/sites/values/).

Whole numbers are integers and everything else is a decimal. You can mix the two in arithmetic, so a price times 1.19 works whatever the person typed. Reading a field that was not sent is an error, so check first that it was sent. If an expression reads a name that is not on the list above, the portal refuses to save the configuration. Besides CEL's own functions, you get functions to replace text, encode text for a web address, take a slice of a list or a text, sort a list, and round a number (to the nearest, down or up).

## The actions

Extensions add more actions:

- [document actions](/portal/sites/document-actions/) make and read PDF, Word, Excel and CSV files and barcode images;
- [file management actions](/portal/sites/file-management/) copy, move and rename files, and make and unpack ZIP archives;
- [payments](/portal/sites/payments/) take payments through Stripe;
- [marketing actions](/portal/sites/marketing/) keep newsletter lists in Mailchimp or Constant Contact;
- [CRM actions](/portal/sites/crm/) work with records in Dynamics 365 and Salesforce;
- [security actions](/portal/sites/security/) make RSA keys, check DKIM records, and encrypt and decrypt with AES and RSA;
- [portal administration actions](/portal/sites/portal-actions/) make and change the portal's own pages, sites, folders and roles;
- [people actions](/portal/sites/people-actions/) find, invite and change the portal's own people;
- [web pages actions](/portal/sites/web-pages/) read other sites' pages;
- [Google Drive actions](/portal/sites/google-drive/) work with files in Google Drive and make Google Docs from templates;
- [Microsoft 365 actions](/portal/sites/microsoft-365/) work with files in OneDrive and SharePoint;
- [database actions](/portal/sites/database-actions/) run SQL on your own databases and load the rows into a data model.

The built-in actions let you:

- Work out values and keep them for later actions.
- Run actions together as a group, whose error handler catches their errors.
- Run actions for each item of a list, or a set number of times.
- Fail with a message.
- End the run.
- Write a line in the run's log, as information or as a warning.
- Wait up to 5 seconds.
- Read JSON text into a value, or write a value as JSON text.
- **Read XML** (under **Values**, anywhere): turns XML into a value. Each element becomes a key (a namespace prefix stays, as in `soap:Body`) and attributes become `@name`. An element's text is `#text` when the element has attributes or children, and the element itself otherwise. Repeated elements become a list, and an empty element is an empty text. Values stay text, so convert them in an expression, such as `int(...)`. The XML comes from an expression's text or from a file in a folder. A DTD, `<!DOCTYPE` or an entity is refused ("The XML has a DTD or entities: this is not accepted."), so nothing from outside is ever read; only the five predefined entities and numeric references are accepted. XML can be at most 2 MB, 64 levels deep and 100,000 elements. Malformed XML gives "The XML is not valid at line L, column C."
- **Run JavaScript**, and in a job also **Run a script** and **Run a program**, under **Code**: see [Automation jobs](/portal/sites/jobs/#run-javascript).
- Tell the person something, in each language, and end the run. The text can include a value an action set.
- Send the person to another page, and end the run.
- Run a [logic flow](/portal/sites/flows/#call-a-flow) and keep its outputs.
- Run one of the portal's [endpoints](/portal/sites/endpoints/#private-endpoints) and keep its answer.
- Run an [app's action](#app-actions) and keep its outputs.
- Start a case or process in [Keel](/portal/sites/keel/#start-cases-from-the-portal), or send one a message or a signal.
- Ask one of your [agents](/portal/sites/assistants/) for an answer, a summary or a knowledge-base article, and keep the result.
- Call a service through a [connector](/portal/sites/connectors/#call-a-service).
- Send a [text message](/portal/sites/connectors/#text-messages-and-slack) through Twilio or Clickatell once the run ends well.
- Post to a [Slack channel](/portal/sites/connectors/#text-messages-and-slack) once the run ends well.
- Send a [push notification](/portal/sites/connectors/#push-notifications-to-a-mobile-app) to a mobile app's devices once the run ends well.
- Send an [email](/portal/sites/connectors/#email), with files, once the run ends well, through the portal's mail server or [your own mail account](/portal/sites/connectors/#mail-accounts).
- Send a [notification](/portal/sites/notifications/) to people of the portal once the run ends well.
- Make [hashes, signatures and random values](/portal/sites/connectors/#hashes-signatures-and-random-values).
- List a [folder](#files)'s files, read a file, write a file (a [signature](/portal/sites/form-fields/#save-a-signature-as-a-file) too) and delete a file.

A redirect can go to a page of the same site, or to another https site that the form names.

## Ask an agent

An action can ask one of the agents connected to the portal for an answer and keep it (the agent needs its key: see [Assistants](/portal/sites/assistants/)). Only a [job](/portal/sites/jobs/) can ask an agent, because an agent takes longer to answer than a form, an endpoint or a [flow](/portal/sites/flows/) will wait. So to summarize what a form receives, have the form create a record, and ask the agent from a job that starts when that record is created.

- The task is to answer the prompt (the default), to summarize it, or to write a knowledge-base article from it, with a title and sections. The answer comes back in the prompt's language.
- The prompt is an expression that gives the words, up to 50,000 characters.
- The answer is kept as text for later actions.

Each question is its own conversation, and its use is billed to the agent's project. A run can ask agents at most 5 times. It waits at most 90 seconds for an answer, and stops waiting ten seconds before the run's own time is up, so an error handler still has time to run. An answer can be at most 256 KB. If the agent cannot answer, or stops to ask a question of its own, the run fails at that action and the error handler sees why. A failed run is not retried.

## Files

The file actions work on one of the portal's [folders](/portal/console/files/#folders).

- **Who may do what:**
  - Someone who edits the folder can do everything they could do under Files in the console.
  - Anyone else, visitors included, can only make a new file, and never in a public folder. If a file with the same name is already there, the action fails.
- **Names:** a file's name uses lower-case letters, digits, dots, `-` and `_`, with an extension the portal accepts.
- **Limits:**
  - a file can be at most 700 KB;
  - a run can read at most 50 times and change files at most 20 times;
  - a listing gives at most 1,000 names.

Once a file is written it stays written, even if a later action fails.

## Records

These actions work on the records of a [data model](/portal/sites/data-models/). They act as the person whose run it is (a visitor too), with that person's permissions on the model.

- Add a record.
- Change the fields you give.
- Delete a record. If the model [archives](/portal/sites/data-models/#archiving) records, the record is archived instead of removed, and the action can give a reason. A model that asks for a reason needs one.
- Read one record.
- Find up to 100 records by their filterable fields, in an order you choose.

Each change happens straight away, so if a later action fails, what was already changed stays changed. A run can make at most 20 changes and 50 reads. A [named value](/portal/sites/values/) can never be written to a record. A flow's test uses its own records, which the test lists by model.

## UI actions

A form's actions can tell the page what to do once everything else is done. These actions do not end the run, and only the first 10 count:

- Show a notice above the thank-you message, with its text in each language and a tone: information, success or warning. The text can include a value an action set.
- Start a [user guide](/portal/sites/guides/) that applies to this page.
- Reload the page after a moment.
- Close a [pop-up window](/portal/console/pages/#pop-up-windows): see [Close a pop-up window](#close-a-pop-up-window).

A redirect wins over all of them: the person goes to the other page first. If the same form is sent again, it gives the same answer it gave the first time. A form sent from an offline device shows none of them.

### Close a pop-up window

A form shown in a [pop-up window](/portal/console/pages/#pop-up-windows) can close its window once it has done everything else. In the form builder, on the **Steps** tab, **Add an action…** offers two actions under **The page**:

- **Close the pop-up form** closes the pop-up window of the form that ran it. In a form that is not in a pop-up window, it does nothing.
- **Close the pop-up window** closes a named pop-up window. **Pop-up window** names it by the id of its block on the page, such as `feedback`. Left empty, it means the window the form is in. If the form is in a different window from the one named, nothing closes.

![The Steps tab of the form that adds a request: Create a record, Show a notice, and Close the pop-up form, open, with Reload after closing set to The listing on the page.](../../../../assets/screenshots/portal-popups-action-close-form.png)

![The Steps tab of the feedback form: Show a notice, and Close the pop-up window, open, with Pop-up window set to feedback and Reload after closing set to Nothing.](../../../../assets/screenshots/portal-popups-action-close-window.png)

Both actions ask what to do under **Reload after closing**, once the window is closed:

- **Nothing**: the page stays as it is.
- **The page**: the page loads again.
- **The listing on the page**: the [listings](/portal/sites/listings/) on the page fetch their rows again, without reloading the page. Use this after a form that adds or changes a record.

Since the window is gone, any notice the form shows appears on the page once the window closes. A form that is not in any pop-up window does nothing for these actions, and its run says so in the log. A redirect still wins: the person leaves the page, whatever the window was asked to do.

![The Requests listing after a request was added in a pop-up window: the window is closed, the new request is first in the list, and the notice "The request was added." is shown.](../../../../assets/screenshots/portal-popups-after-send.png)

Developers: see [Developer: Actions](/portal/developer/actions/#ui-actions).

## When something fails

When an action fails, its error handler actions run and then the list carries on. If it has no error handler, the failure passes up to the error handler of the group around it. If there is none, the run ends. Inside an error handler, the error's message tells you what went wrong.

A run stops after 10 seconds or 10,000 steps, a loop goes over at most 1,000 items, and a value can be at most 1 MB. When the portal is very busy, a run may not start. The form is still saved, and the person is told that the follow-up steps could not be done. Each run is kept for 30 days with its log, and reviewers find them under **Runs** on [Forms](/portal/console/forms/#runs).

## App actions

An approved app can add actions of its own, such as sending an SMS.

- **What it takes:** the inputs the app's manifest declares, which the portal checks when the files are published. If the action needs a connector of the app's type, an administrator sets its credentials under **Connectors**.
- **What it gives:** the action's outputs, kept for later actions.
- **Where:** in a form, flow, job or endpoint that may change records. Never in a GET endpoint, one anyone may call, or a flow's tests. A run can call at most 10.
- **When it fails:** the app is not approved, it does not answer in time, or its answer does not match what its manifest says. The run's error handler can read why.

In the console, **Run an app's action** is under **Calls** in **Add an action**:

- **App** offers the approved apps that have actions. If the chosen app is waiting for approval, the action is kept and the console says so.
- **Action** offers the chosen app's actions.
- **Inputs** lists the action's inputs by title and type, and points out the required ones you have not filled in yet. Each value is an expression, so put text in quotes, such as `'0712 345 678'`.
- **Connector** offers the connectors of the app's type that the action needs, and says so when it needs none.
- **Keep it as** names the variable that keeps its outputs.

To write one, see [Build an app](/portal/developer/build-an-app/#actions).
