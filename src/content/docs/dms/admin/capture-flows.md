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
| **Validation** | Asks a person to check what was read. | **Validation by a person**: **Never**, **When it does not conform** or **Always**. |
| **Routing** | Chooses the folder, type, title and data of each part by rules. | The rules and **Otherwise**, see below. |
| **Filing** | Files the parts. | **Filing**: **Automatic filing** or **A person files**. |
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

A condition looks at one fact about the part.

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

## The Keel step

When your institution has Keel, the **Keel** step starts one Keel process for each document the flow files. The **Keel process** is the process key. The DMS sends Keel only the identifiers of the document, its folder, the capture and the flow, with no title, field value or file name. Keel reads the document through its own account.

![A draft of Incoming mail with a Keel step: the Keel process incoming-mail, and the warning that Keel is not configured](../../../../assets/screenshots/dms-capture-flow-keel.png)

Without Keel, **Check** warns "Keel is not configured; the Keel step will be skipped." The documents are still filed, but no process starts. If a start rule on the destination folder already starts the same process, **Check** warns about **Two processes**. See [The Keel integration](/dms/admin/keel-integration/).

## Before real use

1. Draw the flow and run **Check** until it shows no errors.
2. Run **Try on a capture** on three real captures from each channel that will use the flow, and compare the result with what a person would file.
3. Check that the person who will switch the flow on may file in every unit the rules send parts to.
4. **Publish** the flow, **Switch on** the flow, and give it to the channels.
