---
title: Capture flows
sidebar:
  label: Capture flows
---

A capture flow decides what happens to a capture, from cutting the batch to filing each part. This page shows administrators how to build one, check and publish it, and try it safely first.

## What a flow is

A **capture flow** is the sequence of steps a channel's captures go through. It cuts a batch, reads it, routes the parts and files them. The one place it branches is the **routing rules**, which send each part to a folder, give it a type and a title, and fill in some of its data. What happens after filing, such as approvals and deadlines, runs on Keel instead; see [Workflows](/dms/work/workflows/).

You make flows in **Administration** › **Capture flows**, which needs **Manage capture** for the whole institution.

A channel names one flow in its **Flow** setting (see [Capture channels](/dms/admin/capture-channels/#settings-every-channel-has)); a channel with no flow runs its own settings. Each capture keeps the version of the flow it started with, so a new version only affects captures that arrive after it. Captures already waiting are unchanged.

## The Capture flows page

The page lists the flows with their **Name**, **State** (**On** or **Off**), **Version**, **Channels** and **Captures this month**. A flow that has never been published says "not published".

![The Capture flows page: two flows that are on, their versions, their channels and the captures they took this month](../../../../assets/screenshots/dms-capture-flows.png)

- **New flow** opens **New capture flow**. Write the **Name** and a **Description** and choose **Create**. The new flow starts with the two steps every flow has, **Split** and **Filing**, set to **A person files**.

Choose a flow to open it. On its page, **Rename** changes the name and the description, and a table lists each published version with its **Note**, **Published by** and **Published on**. Use **How the flow is shown** to switch between a **Drawing**, with a box for each step and a fork at the rules, and a **List**. Both show the same flow.

![The flow Incoming mail as a drawing: the steps from Start to Filing, the Routing step with three branches, and the destinations](../../../../assets/screenshots/dms-capture-flow-canvas.png)

## Steps

A flow can have the steps below, each at most once and always in this order. Every flow has **Split** and **Filing**. Choose **Add a step** to add another, and **Remove the step** in a step's panel to take it out.

| Step | What it does | Its settings |
|---|---|---|
| **Barcodes** | Reads separator sheets and registration labels. | **Separators**, **Registrations**, **Blank pages**; see [Separator sheets and registration labels](/dms/admin/separator-sheets/). |
| **Split** | Cuts the files into parts. | **Documents**: **As the capture says**, **One document** or **One document per file**. |
| **OCR** | Reads the text of the pages. | None. |
| **Extraction** | Reads the data of each part with a [capture template](/dms/admin/capture-templates/). | **Template** (**Automatic** or one template) and **Required**. |
| **Service call** | Sends the part's fields to a service your institution runs and takes back corrected fields, a type or a title. | **Service connection**, **Send the page text**, **Send the sender and the subject**; see [The Service call step](#the-service-call-step). |
| **Validation** | Asks a person to check what was read. | **Validation by a person**: **Never**, **When it does not conform** or **Always**. |
| **Routing** | Chooses the folder, type, title and data of each part by rules. | The rules and **Otherwise**, see below. |
| **Filing** | Files the parts. | **Filing**: **Automatic filing** or **A person files**. |
| **Registration** | Registers each filed part in a register. | The register, the kind, the source, the type, the principal unit, **Correspondent from**, the correspondent to use otherwise, **Send the receipt to the sender**; see [The Registration step](#the-registration-step). |
| **Keel** | Starts a Keel process for each filed document. | The **Keel process**. |

**Extraction** reads the page text itself, so a flow that has it needs no **OCR** step. In a flow without **Extraction**, add **OCR** if you want the page text read before filing.

With **A person files**, nothing is filed by rule: the capture waits in **To process** until a person files it. With **Automatic filing**, the rules file documents as the person who switches the flow on, and that person's access is checked again at every filing. The screen says "Automatic filing uses the rights of the person who switches the flow on." If that person loses the right to file in a unit, captures headed there wait.

## Rules

Choose **Routing** and then **Add a rule**. For each part, the rules are tried in order and the first one that fits takes it. **Move up** and **Move down** change the order, and **Remove the rule** deletes a rule.

![The rule Building permit applications: when the field property_address was read from the form, the part goes to the year dosar of position III-1](../../../../assets/screenshots/dms-capture-flow-rule.png)

A rule has these parts.

- **Name**, shown on each part the rule takes: Rule “{name}”.
- **When**: **all the conditions fit** or **any condition fits**.
- Conditions. Choose **Add a condition**, then a **Fact**, then an **Operator**, then the value. For **A field read**, also choose the **Field**. **Remove the condition** takes one out.
- **Then**: what to do with the part; see [Where a part goes](#where-a-part-goes).

A condition looks at one fact about the part. A rule on **The text of the pages** needs an **OCR** or an **Extraction** step before it.

| Fact | Of | Operators |
|---|---|---|
| **The channel** | The channel the capture came by. | is, is one of |
| **The separator sheet** | The sheet that started the part. | is, is one of, is missing, is there |
| **The registration** | Whether the part is linked to a registration. | is missing, is there |
| **A barcode** | The text of a code on the part that is neither a registration's nor a sheet's. | is, starts with, matches (a regular expression) |
| **The template** | The template the part was read with. | is, is one of, is missing, is there |
| **The type** | The document type of the part so far. | is, is one of, is missing, is there |
| **A field read** | The value of a field of the template, with a person's correction. | is, contains, starts with, is one of, is greater than, is less than, is missing, is there |
| **The conformity** | Whether the data conform to the template: **conforming**, **not conforming** or **confirmed by a person**. | is |
| **The sender's domain** | What follows the @ in the sender of a message. | is, is one of |
| **The message's subject** | The subject of a message. | contains |
| **The file name** | The name of the part's file. | matches (a pattern with * and ?) |
| **The text of the pages** | The text read from the part's pages; a rule reads its first 200,000 characters. | matches (a regular expression found anywhere in the text) |

Text comparisons ignore case, accents and extra white space. **is greater than** and **is less than** compare numbers and dates, and are false for anything else.

Unknown and empty facts behave differently. If the capture does not have a fact at all, every condition on it is false, **is missing** included. That happens with a sender or subject on anything other than a message, or when a step did not run on the capture, such as reading codes from a message with no pictures. If a step ran and found nothing, the fact is empty, and **is missing** is true.

## Where a part goes

**Then** and **Otherwise** can set the destination, the type, the title and the data of a part.

- **Destination** is **A library folder**, **The dosar of the year of a position** (choose the **Unit** and the **Position**), **The type's folder**, or **No new folder**. With the dosar of the year, the rule looks among the unit's folders for the position's open dosar for the current year. If the unit has no such dosar open, the capture waits and says so.
- **Type** is the document type the part gets.
- **Title** is a text for the part. The screen says "{field:cheie}, {date}, {channel} can be used." Replace `cheie` with the key of a template field: `{field:property_address}` stands for that field's value. `{date}` stands for the day the capture was received, and `{channel}` for the channel's name. The title must be 1 to 300 characters long.
- **Data** are values for the type's fields. Choose **Add a datum**, write the key of the type's field in **The type's field** (replacing the `cheie1` the screen suggests), and choose whether the value is **written here** or comes **from the field** of the template. **Remove** takes one out.

**Otherwise** says what happens to a part that no rule takes, under **A part no rule fits**: **a person chooses the folder** (the capture waits and says "No rule of the flow fits part {n}; choose the folder."), or **goes to a destination**.

Two things override a rule's folder, as they do for any filing. A part linked to a registration is filed in its register's folder, and a part whose type has its own default folder is filed there (the check warns you about this one). A rule never changes anything a person set on a part.

## Check

Choose **Check**. It saves your edits and goes through the flow step by step and rule by rule. It either says "The flow has no problems." or lists the problems, with a mark on the step or rule in the drawing and a line beside it in the list to show where each one is.

Errors stop you from publishing and switching on the flow. Warnings do not.

| Problem | What it says | Kind |
|---|---|---|
| **Unknown step** | The step {name} is not installed on this server. | Error |
| **Steps out of order** | The steps run in their order, each at most once; Split and Filing are required. | Error |
| **Wrong settings** | The step {name} is not filled in correctly, and what is wrong. | Error |
| **Template off** | The template chosen is not in use. | Error |
| **Unknown field** | The field {key} is in no template of the Extraction step. | Error |
| **Wrong destination** | The destination is not a library folder or no longer exists. | Error |
| **You may not file there** | You may not file in the unit {unit}; automatic filing would use your own rights. | Error |
| **Wrong Keel key** | The Keel process name has 1 to 200 printable characters, no spaces. | Error |
| **Rule never applies** | The rule {rule} never applies: a rule before it always fits. | Warning |
| **The type's folder wins** | The type {type} has its own default folder; the document goes there, not to the rule's destination. | Warning |
| **Dosar closed** | The destination's dosar is closed. | Warning |
| **No text to read** | The rule looks at the page text, but the flow has no step that reads it: add the OCR step or the Extraction step. | Error |
| **Connection unavailable** | The connection of the Service call step does not exist, is switched off or is not a service. | Error |
| **Register unavailable** | The register of the Registration step does not exist or is closed. | Error |
| **You may not register there** | You may not register in the register {register}; automatic filing would use your own rights. | Error |
| **Keel off** | Keel is not configured; the Keel step will be skipped. | Warning |
| **Two processes** | The destination folder already starts the process {process} for every document; two processes would start. | Warning |

## Publish and switch on

Your edits are a **draft**, and **Save** keeps them. **Discard the draft** deletes the saved draft and leaves the last published version in place.

1. Choose **Publish**. In **Publish the flow**, write a **Note** if you want one and choose **Publish**. If the flow is on, files automatically and currently files as someone else, the dialog says "Automatic filing will use your rights." Whoever publishes a flow that is on with automatic filing becomes the person it files as.
2. Choose **Switch on**. Channels can now be given the flow, and **Apply a flow** offers it. If the flow files automatically, the dialog says "Automatic filing will use your rights." Publishing and switching on both run the check for you, and both refuse if it finds an error.
3. In **Capture channels**, open each channel that should run the flow, choose the flow in **Flow**, and **Save**.

**Switch off** stops channels from being given the flow and stops **Apply a flow** from offering it. It says "Channels can no longer be given this flow and Apply a flow no longer offers it; captures started with it go on." Until the flow is switched on again, a channel that uses it runs its own settings for new captures, its own **Automatic filing** included.

## Try on a capture

**Try on a capture** runs the flow on a capture from the inbox, waiting or already filed, without changing anything. Choose the **Capture**, choose **Trying** **The draft** or **The published version**, and choose **Try**.

![The flow Incoming mail tried on the evening scan: for each part, the rule that takes it, the folder it would go to and whether the author may file there](../../../../assets/screenshots/dms-capture-flow-dry-run.png)

For each part it says which rule takes it ("Rule {name}", or "No rule fits; Otherwise"), the folder and unit it would go to, and whether "The author may file here". If the part would wait, it says "Waits at {step}: {reason}". If a step did not run on that capture, it says "The steps {steps} did not run on this capture." **Show the path** marks the part's steps on the drawing. **Facts** lists the facts the rules saw. Those facts are personal data, so only people who manage flows and may also work on the capture can run a try.

## The Service call step

The step sends each part to a service of your institution and takes from the answer the values of fields and the part's route (its type, folder, title and data). Use it where what a part is cannot be said in rules: a classifier of letters, an internal system that knows which dosar a number belongs to. It runs after **Extraction** and before **Validation**, so the template's checks judge the fields the service sets like any others, and **Routing** sees them. The service is a [capture connection](/dms/admin/capture-connections/) of the kind **Service**.

| Setting | Default | What it does |
|---|---|---|
| **Service connection** | None, required | A service connection that is on. A connection that is gone, off or not a service is refused when the flow is checked. |
| **Send the page text** | No | Adds the first 20,000 characters of the part's text to the request. The flow needs **OCR** or **Extraction** before the step, or the text is empty. |
| **Send the sender and the subject** | No | Adds the sender's address and the subject of the message, for a part that came by mail. |

**What leaves the DMS.** One request for each part, sent within 10 seconds, with the connection's secret in its header and a key that is the same on every retry, so the service can tell a repeat from a new part. It holds the capture's and the part's identifiers, the channel's name and kind, the time of arrival, the part's file name, its type and title so far, and the values of its fields. With the two settings on, it also holds the page text, the sender and the subject. No file and no page picture is sent, and nothing the service answers is written to the log. Your IT team has the exact format of the request and of the answer.

**What the service may answer.** Values for the part's fields, and a route: a type, a library folder, a title and data. The value is read as typed text would be, so a date field must be given a date it can read. A field a person typed is not changed. The template's checks then judge the field again, a required field included. Of the route, what a person set on the part stays, a rule's type or title wins over the service's, and the service's folder is used when the rule that takes the part names no destination. A part that no rule takes still waits for a person to choose its folder. An answer with anything else in it is refused, so a misspelled name does not pass unseen.

**When the service fails**, the capture waits for a person at the first part that fails. The page says why:

| The page says | What happened |
|---|---|
| The service did not answer. Try again, or skip the step. | No answer in time, an error from the service, or a connection that is off. The step asks again by itself before it gives up. |
| The service refused part {n} (status {status}). Fix the service, or skip the step. | The service answered that it refuses the part. |
| The service's answer for part {n} is not valid at {path}. Fix the service, or skip the step. | The answer is too large, a value is too long, a type or folder does not exist, or the shape is wrong. {path} says where. |

Fix the service or the connection and choose **Try again**, or choose **Continue without Service call** and the capture goes on with the parts as they are. **Check** reports a step whose connection is gone, off or not a service.

## The Registration step

After the parts are filed, the step registers each filed document in a register of the [registry](/dms/work/registry/), so that it has a number as soon as it is filed: a letter that came by mail, a form from a counter. It runs before the Keel step, so a process that starts for the document finds it registered. A part with no document, or whose document is already in a registration of the same register, is passed over.

| Setting | Default | What it does |
|---|---|---|
| **Register** | None, required | The register that gives the number; only open registers are offered. A register that is closed, or one that you may not register in when the flow files by itself, is refused when the flow is checked. |
| **Kind of registration** | Incoming | **Incoming** or **For information**. A person makes the other kinds. |
| **Source** | Post | How the document arrived. A capture that came by a mailbox is always registered with the source **E-mail**. |
| **Type when the document has none** | None | The registration's type when the document has none. A type chosen by a rule or a template wins. |
| **Principal unit** | The register's unit, else the channel's unit | The unit the registration is for. |
| **Correspondent from** | **The sender of the message** | **The sender of the message**, or **Fields read** from the part's data. |
| **Field with the CNP or the tax code**, **Field with the name** | None | With **Fields read**: the field that holds a CNP or a CUI, the field that holds a name, or both. The fields offered are those the templates in use read. |
| **Correspondent when none is found** | None | A correspondent of the directory, chosen by search, used when the sender or the fields name nobody or name more than one row. **Remove** clears it. |
| **Send the receipt to the sender** | Off | Sends the sender the receipt of the registration. Only for a capture that came by a mailbox. |

The description of the registration is the subject of the message, or the document's title when the capture has no subject.

**Whom it registers as.** The registration is made by the person who filed the part, when a person filed it, and otherwise by the person the flow files as. That person's access is worked out again at each registration: they must be allowed to register in that register and in the unit. The registration is like one made by hand, with its number, its link to the document and its entries in the audit log, which also name the capture, the part and the flow.

**The correspondent.** An incoming registration needs one; one for information may have none.

- *From the sender:* the row of the directory that has the sender's address, when exactly one active row has it. When no row has it and the message gives a name of two words or more, a new natural person is made from the name with the sender's address, unless the step names a correspondent. When two or more rows have the address, nothing is made: the step's correspondent is used, and without one the capture waits. Merge the rows of the directory.
- *From fields:* the row whose CNP or CUI is the value of the code field (the check digit is verified), otherwise the row whose name is the value of the name field, when exactly one active row has it (capitals and accents do not matter). The step never makes a row from fields. Otherwise the step's correspondent.

A capture with no sender, such as a scan or a watched folder, takes the step's correspondent, or waits.

**The receipt by e-mail.** With **Send the receipt to the sender** on, each registration sends one e-mail to the capture's sender: the subject «Înregistrarea {number} din {date}», a short text that says the message was registered and was sent by itself, and the registration's receipt as a PDF. The receipt has the rows the register chose, as **Print the receipt** prints it. It needs the mail server of your installation ([E-mail](/dms/admin/email/)); without it nothing is sent and the registration stands. If the server is down, the DMS tries again.

It is not sent when it could start a loop or has nobody to go to; the registration is made in every case. A scan or a watched folder has no sender. The sender may be the mailbox's own address, the address the DMS sends from, a mail system such as `mailer-daemon`, `postmaster`, `noreply` or `no-reply`, or an address that starts with `bounce`. The message is marked as automatic, which a mailbox of the DMS never captures, so two mailboxes cannot answer each other.

**When a capture waits.** Two reasons stop it at the step, naming the part:

- **Part {n} could not be registered: {why}. Register it by hand, or skip the step.** The reason is the registry's own sentence: the person has no right in that register, the register is closed, the unit does not exist. Nothing of the earlier parts is lost: each keeps its number.
- **Part {n} cannot be registered by itself: {what}. Register it by hand, or skip the step.** What is missing is **no correspondent is known for it**, **the document has no type** or **no unit is named for it**.

Set what is missing in the directory, in the registry or in the person's rights, then choose **Try again**, or choose **Continue without Registration** and register by hand. A capture is planned when it arrives, so a change to the settings of the step, the channel or a flow does not reach a capture planned already; for a capture with a flow, **Apply a flow** processes it again from the start with the flow's current version. A run that is tried again numbers nothing twice: a document already in a registration of the step's register is reported with its number and left alone. A registration in another register does not count, since a document may hold a number from several registers.

## The Keel step

When your institution has Keel, the **Keel** step starts one Keel process for each document the flow files. The **Keel process** is the process key. The DMS sends Keel only the identifiers of the document, its folder, the capture and the flow, with no title, field value or file name. Keel reads the document through its own account.

![A draft of Incoming mail with a Keel step: the Keel process incoming-mail, and the warning that Keel is not configured](../../../../assets/screenshots/dms-capture-flow-keel.png)

Without Keel, **Check** warns "Keel is not configured; the Keel step will be skipped." The documents are still filed, but no process starts. If a start rule on the destination folder already starts the same process, **Check** warns about **Two processes**. See [The Keel integration](/dms/admin/keel-integration/).

## Before real use

1. Draw the flow and run **Check** until it shows no errors.
2. Run **Try on a capture** on three real captures from each channel that will use the flow, and compare the result with what a person would file.
3. Check that the person who will switch the flow on may file in every unit the rules send parts to.
4. **Publish** the flow, **Switch on** the flow, and give it to the channels.
