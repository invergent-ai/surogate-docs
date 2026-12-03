---
title: Processing captures
sidebar:
  label: To process
---

This page is for staff who process a unit's captures. It covers the inbox, checking the parts the DMS made, splitting and filing them, and what to do when a capture is waiting.

## The list

**Capture** › **To process** lists the captures of every unit where you process captures, plus your own. The oldest come first, and a capture that has been waiting a long time is marked **old**.

![To process with three captures: one ready to file and two that need attention, with their reasons](../../../../assets/screenshots/dms-capture-inbox.png)

The columns are **Received**, **Channel**, **Title**, **Pages**, **Documents** (such as "0 of 4": how many documents have been made from its parts), **State** and **Reason**. You can filter by **State** (**Needs attention and Ready to file** by default, or **All**), **Channel** and **Reason**. Each row has **Open**, **File** (when the capture is ready) and **Discard**.

To file or discard several captures at once, tick the rows that are ready to file and use the bar **Actions for the selected captures**. A capture that is waiting for a person has no tick box. The page reports the result, for example "Filed 3 of 4.", and names each capture it could not file and why.

## A capture's page

Choose **Open**. The first card shows the state, a sentence explaining it, and the buttons that fit:

- **File all** files every part that is ready.
- **Try again** reruns the step that stopped. Use it once you have fixed what the sentence describes.
- **Continue without** plus the step's name, such as **Continue without Extraction** or **Continue without Codes**, appears when the stopped step can be skipped.
- **Apply a flow**: see below.
- **Discard** and **Restore**: see below.

When the capture runs a flow, the card says so, for example "Flow: Registry desk, version 1". A capture keeps the flow version it started with, even after a newer one is published.

The next card shows **Channel**, **Received**, **Pages**, **Size** and, when there is one, a **Reference**. It also shows how the capture arrived: **File**, **Modified** and **File size** for a scanner's file; **Sender**, **Recipients** and **Subject** for a message; the **Job name** for a printed capture.

![A capture ready to file: the channel it came by, the buttons, and its pages grouped in parts with the separator sheets left out](../../../../assets/screenshots/dms-capture-page.png)

## The pages and their codes

**Pages of the capture** shows every page as a thumbnail labelled with its part (**Part 1**, **Part 2** and so on). Choose a page to see it larger. If a page carries a DMS code, the page tells you what it is:

- **Registration**: a registration label. The page starts a part linked to that registration.
- **Separator sheet**: a sheet that divides the stack. It is left out of the documents.
- **Other code**: a bar code or QR code that the DMS did not print. It has no effect.

A page that was left out says why: "Blank page left out" or "Separator sheet".

![The evening's capture: the codes read on its pages, the separator sheets left out, and part 1 linked to its registration](../../../../assets/screenshots/dms-capture-codes.png)

## The parts

Each part has its own card with **Part 1**, **Pages** (the part's own pages, numbered from 1), a title, a **Document type**, a **Folder** and the fields of the type. The card also says how the part got its values: **Rule “Petitions”** when a flow's rule picked it up, or **Otherwise: a person chooses** when no rule did. A part linked to a registration shows that registration's line as well.

- **Save** keeps your changes. You must save a part before you can file it: "Save the correction before filing the part."
- **File** files the part as a document, created in your name.
- **Split** cuts the part into two or more (see below).
- **Open the document** appears once the part is **Filed**.

![The card of part 2: its title and folder set by the rule Applications, its type from the separator sheet, the fields of the type, and the buttons Save, Split and File](../../../../assets/screenshots/dms-capture-part.png)

A part linked to a registration says "It is filed in the register's folder." and has a **Remove the link** button. The folder shown on the card is ignored, because a registered document always goes to its register's folder. Links come only from a label printed on the page; you cannot make one by hand.

A flow can fill in a part's title, type, folder and some of its data for you. A rule never overwrites what you typed yourself.

Once a part is filed, its card shows the rule that took it and a button to open the document.

![Part 3 of a capture, filed: the rule that took it, the data read from the form and the buttons Download as and Open the document](../../../../assets/screenshots/dms-capture-part-filed.png)

## Split a part

Two letters scanned without a separator sheet between them end up as one part. To cut it in two:

1. On the part's card, choose **Split**. The dialog **Split part 3** shows the part's pages side by side.
2. Click the gap between two pages to cut there. Each gap is named, for example **Cut after page 1**, so you can also reach it with the keyboard. A cut is marked "cut"; click again to undo it.
3. The dialog tells you how many parts you will get, for example "2 parts are made." Choose **Split**.
4. The capture is read again. When it shows **Ready to file**, check the new parts.

![The Split part 3 dialog with a cut between the two petitions](../../../../assets/screenshots/dms-capture-split.png)

The DMS never cuts a signed PDF, because cutting it would break the signature. File it whole.

## When a capture waits

A capture marked **Needs attention** tells you in plain words what is wrong. The common reasons, and what to do about each:

| Reason | What it says | What to do |
|---|---|---|
| **Data to check** | Check the data read from part {n}. | Open [To validate](/dms/work/capture-validate/). |
| **Template not settled** | Part {n} fits several templates. Choose one. | On the part, **Choose the template**, then **Try again**. |
| **No template** | Part {n} has no capture template. Choose one or go on without extraction. | Choose one, or choose **Continue without Extraction**. |
| **No rule fits** | No rule of the flow {flow} fits part {n}; choose the folder. | On the part, choose the **Folder**, **Save**, then **Try again**. |
| **Dosar not open** | The unit {unit} has not opened the dosar of position {indicativ} for {year}; open it or choose the folder. | Ask the unit to open the dosar, or choose another folder, then **Try again**. |
| **The rule's folder is missing** | The flow {flow} cannot find the folder it sends part {n} to; choose the folder. | Choose the folder yourself and tell the flow's administrator. |
| **Filing refused** | Part {n} could not be filed, and why. | Read the reason on the part, fix it and **Try again**. |
| **Two codes on one page** | Page {n} has two different DMS codes; split the capture by hand. | Choose **Continue without Codes**, then split the part yourself. |
| **Separator sheet no longer in use** | The separator sheet on a page is no longer in use; choose the folder by hand. | Choose the part's folder. |
| **Signed file with separator sheets** | A file is signed and is not split. | File it whole, or scan it again without the signature. |
| **Password protected file** | A file is password protected. | Save it without a password and capture it again. |
| **File cannot be read** | A file is damaged or in an unknown format. | Capture it again. |
| **No pages** | The capture has no pages. | Discard it. |
| **Missing program** | The reading program is missing on the server. | Tell the administrator. |
| **Stage failed** | The step failed. | **Try again**. |
| **Handwriting, reading off**, **Handwriting not read**, **Daily handwriting limit** | A handwritten field could not be read. | Fill in the field yourself. See [Checking the data read from forms](/dms/work/capture-validate/#handwriting). |

If a flow's rules sent a part nowhere, choose its folder and save.

![The capture waiting because no rule fits part 5, with a folder chosen on the part's card](../../../../assets/screenshots/dms-capture-attention.png)

## Apply a flow

**Apply a flow** reruns a waiting capture with a different flow. It is available only while none of the parts has been filed. Choose a **Flow** from those switched on and press **Apply**. The warning reads: "The parts and the corrections made on them are lost; the order of the pages stays, and the capture is processed again with the flow chosen." If the flow is refused, the page says why and the capture stays as it was.

## Discard and restore

**Discard** asks for a **Reason for discarding** of 3 to 500 characters. A discarded capture shows who discarded it, when and why. **Restore** brings it back, as long as its files have not been deleted yet.

## Processing history

At the bottom of the capture's page, **Processing history** lists each step with its **State** (**Running**, **Done**, **Skipped**, **Needs attention**, **Failed**, **Superseded**), the result, when it **Started** and how long it took. A step that was retried shows every attempt. **Skipped by** names the person who chose to continue without a step.
