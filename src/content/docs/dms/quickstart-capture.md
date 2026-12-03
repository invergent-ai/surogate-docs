---
title: Surogate DMS capture quickstart
sidebar:
  label: Quickstart for capture
---

In about twenty minutes you turn a stack of paper into filed documents that anyone with access can find.

You make a channel and a flow, print separator sheets, scan a stack, check how the DMS cut it, and file it.

The screenshots come from Example City Hall, a demo institution with made-up people and documents. For steps 1 to 4 you play Elena Marin, the administrator. For steps 5 to 10 you are Andrei Ionescu, the registry clerk.

You need:

- the [Quickstart for administrators](/dms/quickstart-admin/) finished, so you have the org chart, the folders, the nomenclator and the document types **Application** and **Petition**;
- for Elena, **Manage capture** for the whole institution, which the Archive administrator role holds;
- for Andrei, **Process captures** in the Registry Office, which the Registrar role holds. That role also holds **Access to documents with personal data**, which the inbox needs;
- a scanner that saves a PDF, or a phone that takes photographs.

## 1. Make the separator sheet profiles

Open **Administration** › **Separator sheets** and choose **New profile**. Enter the **Name** Applications and choose the **Document type** Application. Leave the **Folder** at **The channel's folder** and the **Template** at **No template**, then choose **Save**.

![The dialog New separator sheet profile filled in for Applications: the document type Application and the folder of the channel, with no template](../../../assets/screenshots/dms-capture-sheet-new.png)

The page says "The profile was made." and shows the sheet's code. Make a second profile the same way, named Petitions, with the type **Petition**. Each time a profile's sheet appears in a stack, it starts a new document and tells the DMS what that document is. See [Separator sheets and registration labels](/dms/admin/separator-sheets/).

## 2. Make a channel

Open **Administration** › **Capture channels** and choose **New channel**. Choose **Web upload** as the **Kind of channel**. Enter the **Name** Registry Office desk, choose the **Unit** Registry Office and the **Default folder** Registry Office, and choose **Save**.

![The dialog New capture channel for a web upload channel called Registry Office desk, with the unit Registry Office and its default folder](../../../assets/screenshots/dms-capture-qs-channel.png)

The channel now appears in the list as **Active**. Andrei will choose it as the destination when he sends a stack. See [Capture channels](/dms/admin/capture-channels/).

## 3. Draw a flow

A flow tells the DMS what to do with a channel's captures.

1. Open **Administration** › **Capture flows** and choose **New flow**.
2. Enter the **Name** Registry desk and choose **Create**. The new flow opens with the two steps every flow has: **Split** and **Filing**.
3. Choose **List** in **How the flow is shown**.
4. Choose **Add a step** and add **Barcodes**. Add **OCR** and **Routing** the same way. The steps stay in the order you add them.
5. In **Routing**, choose **Add a rule** and enter the **Name** Applications.
6. Under **When**, choose **all the conditions fit**, then choose **Add a condition**.
7. Choose the **Fact** **The separator sheet** and the **Operator** **is**. For the value, enter the Applications profile's code, which you can copy from the **Code** column of **Separator sheets**.
8. Under **Then**, choose the **Destination** **The dosar of the year of a position**, the **Unit** Urban Planning Department and the **Position** III-1 Building permits.
9. Enter the **Title** `Application received on {date}`.
10. Add a second rule named Petitions. Its condition is the Petitions profile's code, its **Destination** is **The type's folder**, and its **Title** is `Petition received on {date}`.
11. Leave **Otherwise** at **a person chooses the folder**, and **Filing** at **A person files**.
12. Choose **Check**. The page says "The flow has no problems."

The rules leave the type alone because the sheet already gives each document its type. Choose **Drawing** to see the flow.

![The flow Registry desk as a drawing: Barcodes, Split, OCR and Routing with its three branches, then Filing](../../../assets/screenshots/dms-capture-qs-flow.png)

See [Capture flows](/dms/admin/capture-flows/).

## 4. Publish it, switch it on and give it to the channel

1. Choose **Publish**, add a **Note** such as First version, and choose **Publish** in the dialog.
2. Choose **Switch on**.
3. Open **Capture channels** and choose **Edit** on Registry Office desk.
4. Choose the **Flow** Registry desk and choose **Save**.

From now on, every capture sent to that channel runs through the flow. A capture keeps the flow version it started with, even if you publish a new one later.

## 5. Print the sheets

Now you are Andrei. Open **Capture** › **Separator sheets**.

1. Choose **Print** on **Applications**. The stack in this quickstart has two applications, so enter 2 in **Number of copies**.
2. Choose **Print** in the dialog, and print the PDF at full size.
3. Print one copy of **Petitions** the same way.

Do not write on the sheets: the DMS has to read them.

![The Print separator sheets dialog for the Applications sheet, with the number of copies](../../../assets/screenshots/dms-capture-sheets-print.png)

## 6. Scan the stack and send it

Build the stack with a separator sheet in front of each document:

- an Applications sheet, then a one-page application;
- an Applications sheet, then a two-page application;
- a Petitions sheet, then two one-page petitions.

Leave out the sheet between the two petitions on purpose. Scan the whole stack into one eight-page PDF.

1. Open **Capture** › **New capture**.
2. Choose **Registry Office desk** in **Destination**. Do this first, because you cannot change the destination once you have chosen a file.
3. Choose **Choose files** and choose the PDF.
4. Enter the **Title** Morning post.
5. Choose **Submit**.

![The New capture page with three photographs chosen: the files, a tile for each page with buttons to turn, move and remove it, and the switch for one document](../../../assets/screenshots/dms-capture-new.png)

The screenshot shows three photographs, the way a phone sends them. Your scanned stack is a single file, so the **Files** list shows just that one. See [Capturing documents](/dms/work/capture/).

## 7. Watch it being read

After **Submit**, the capture's page opens and shows how far along it is: **Waiting**, then **In progress** with the current step. The page refreshes by itself.

![A capture in progress: the flow Registry desk, version 1, the OCR step running, and the pages already marked with their parts](../../../assets/screenshots/dms-capture-qs-progress.png)

Once the DMS has read the pages, the state changes to **Ready to file**.

## 8. Check the parts and split one

Open **Capture** › **To process**, then open **Morning post**. Under **Pages of the capture**, check what the DMS did.

![The capture Morning post ready to file: its eight pages, the three separator sheets marked and left out, and the pages grouped in parts 1 to 3](../../../assets/screenshots/dms-capture-page.png)

Pages 1, 3 and 6 are marked **Separator sheet** and are left out of the documents. Page 2 is part 1, pages 4 and 5 are part 2, and pages 7 and 8 are part 3. Part 3 holds both petitions, because there was no sheet between them. Each part's card says **Rule “Applications”** or **Rule “Petitions”** and shows the title and folder the rule chose, along with the type the sheet gave.

1. Choose **Split** on the card of part 3.
2. Click between the two pages and check that the dialog says "2 parts are made."
3. Choose **Split**.

![The Split part 3 dialog with a cut between the two petitions](../../../assets/screenshots/dms-capture-split.png)

The DMS reads the capture again. When it shows **Ready to file** once more, it has four parts.

## 9. File the capture

Choose **File all**. The page says "Filed as 4 documents.", and each part now shows **Filed** and **Open the document**.

![The capture Morning post filed as four documents, with the pages and the parts they made](../../../assets/screenshots/dms-capture-qs-filed.png)

## 10. Find the documents

Open **Library**. The two applications are in **Urban Planning Department** › **Building permits 2026**, titled "Application received on" followed by the day of the capture. The two petitions are in **General Secretariat** › **Petitions 2026**. Each document's header says it was captured through Registry Office desk.

## Next steps

- [Example: scan a day's incoming mail](/dms/examples/incoming-mail/) adds registration labels, a form read with a template and a flow that files by rules.
- [Processing captures](/dms/work/capture-inbox/) explains what to do when a capture waits.
- [Capture templates](/dms/admin/capture-templates/) shows how to read the data on a form.
- [Capture flows](/dms/admin/capture-flows/) covers the rules and the check in full.
