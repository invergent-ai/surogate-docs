---
title: Separator sheets and registration labels
sidebar:
  label: Separator sheets
---

Separator sheets and registration labels let you scan a whole stack at once and have the DMS cut it into documents. This page shows administrators how the cutting works and how to make and print sheets.

## How a batch is cut

A scanner reads a stack of paper as one batch. Two kinds of printed code tell the DMS where one document ends and the next begins.

- A **separator sheet** is a page you put between two documents. The DMS leaves the sheet itself out, and the page after it starts a new part.
- A **registration label** is a label you stick on the first page of a registered letter. That page stays in the document. It starts a new part and links it to its registration, and the part is then filed in the register's folder. See [Print labels](/dms/work/registry-lists/#print-labels).

The detailed rules:

- A **profile** sheet gives the part that follows it the profile's type and folder. The **Plain separator sheet** gives neither, so the part keeps the channel's.
- A label right after a separator sheet adds the registration to the part the sheet started.
- A receipt used as a cover sheet, followed by the labelled letter, makes one part, because both name the same registration. Two letters under one registration need a separator sheet between them.
- Pages before the first sheet or label make a part of their own. A capture that holds only separator sheets stops and says it has no pages.
- When **One document** is off for the capture, each file also starts a part.
- A signed or password-protected PDF is never cut; it stays whole as one part. If a code is found in it, the capture stops and says so.
- A page with two different DMS codes stops the capture, and you split it by hand.
- Any other bar code or QR code changes nothing. The capture's page lists it as **Other code**.

The codes are read when the capture is taken in, and the capture's page shows what was read; see [Processing captures](/dms/work/capture-inbox/#the-pages-and-their-codes). A channel can stop acting on sheets and labels with its **Separators** and **Registrations** settings. The codes are then still listed, but nothing is cut or linked.

## Profiles

**Administration** › **Separator sheets** lists the **Plain separator sheet** and the profiles. A profile is a kind of sheet that says what the document after it is.

![The Separator sheets page: the plain sheet and two profiles with their codes, types and folders, all in use](../../../../assets/screenshots/dms-capture-sheets-admin.png)

The columns are **Name**, **Code**, **Document type**, **Folder** and **State** (**In use** or **Switched off**). Staff who hold **Process captures** see the same page with the profiles in use, and can print sheets. Only you can make and change profiles.

### Make a profile

Choose **New profile**.

![The dialog New separator sheet profile filled in for Applications: the document type Application and the folder of the channel, with no template](../../../../assets/screenshots/dms-capture-sheet-new.png)

| Field | What to choose |
|---|---|
| **Name** | A name no other profile has (case and accents do not count as a difference). It is printed on the sheet. |
| **Document type** | Optional. The type of the document that follows the sheet. |
| **Folder** | The library folder for that document, or **The channel's folder**. If the type has its own default folder, the document is filed there instead. |
| **Template** | A [capture template](/dms/admin/capture-templates/) that reads the form that follows the sheet, or **No template**. |

Choose **Save**. The page says "The profile was made. The sheet's code is" followed by the code, which the DMS generates. The sheet carries the same code in two forms, so it reads whichever way up it goes through the scanner.

A profile's code, type, folder and template never change, because sheets already printed and sitting in a drawer must keep meaning what they said. To change any of them, make a new profile. Profiles are never deleted.

### Rename, switch off and switch on

- **Rename** changes only the name. Sheets already printed keep the old name.
- **Switch off** asks "Switch the profile off?" and warns that sheets printed with this profile will no longer cut captures. A capture that holds one stops, and a person chooses the folder by hand. Staff no longer see the profile in their list.
- **Switch on** puts the profile back to work. Sheets printed earlier cut captures again.

If a profile's type or folder is later deleted, the profile keeps cutting, and the documents it starts go to the channel's folder.

## Print the sheets

Choose **Print** on the row of a profile in use. The **Print separator sheets** dialog names the sheet and asks for the **Number of copies**, from 1 to 100. Each copy is one page.

![The Print separator sheets dialog for the Applications sheet, with the number of copies](../../../../assets/screenshots/dms-capture-sheets-print.png)

Your browser saves a PDF, which the DMS does not keep. Print it at full size, with no fitting to the page, and do not write on the sheets. Each sheet shows its name, type and folder, and its fixed wording is in Romanian.

## Blank pages

Many scanners scan both sides of a sheet, so the back of a separator sheet comes out as a blank page. A channel's **Blank pages** setting says which blank pages are left out of the parts:

- **After separator sheets**, the default: the blank back of a separator sheet.
- **All**: every blank page, in any capture.
- **None**: no page is left out.

A page counts as blank when it has no marks beyond the grain of the paper and faint show-through. A page that is left out stays in the captured file, and the capture's page says "Blank page left out". The blank test was tuned on generated pages rather than real scans, so try it with your own paper before you rely on **All**.

## Registration labels

Labels are printed from a registration. Anyone who can read a registration can print its label: choose **Print labels** in the Registry list, or **Print the label** on a registration. See [Print labels](/dms/work/registry-lists/#print-labels). A label carries the registration's QR code, its numbers, the register's name and your institution's name. It never carries a correspondent's name or a document's title. The label keeps the short code, because a label is small. A registration's receipt carries a longer QR code with more text, and Capture reads that too, so a receipt used as a cover sheet works as before.

## When a sheet or a label stops a capture

A capture that cannot be cut or filed waits and says why. Staff see these reasons on [To process](/dms/work/capture-inbox/#when-a-capture-waits).

| Reason | What it says | What to do |
|---|---|---|
| **Two codes on one page** | Page {n} has two different DMS codes; split the capture by hand. | Choose **Continue without Codes** and split the part by hand, or scan the pages again without the second code. |
| **Separator sheet no longer in use** | The separator sheet on page {n} is no longer in use; choose the folder by hand. | Choose the folder of the part, or switch the profile on. |
| **Signed file with separator sheets** | File {n} is signed and is not split. File it whole, or remove the signature before scanning. | File it whole, or scan it again without the signature. |
| **No pages** | The capture has no pages. | Discard it. |
| **Filing refused** | Part {n} could not be filed, and why. | The linked registration may not exist, may be cancelled, or may be in a register with no folder. Read the reason on the part. If you remove the link with **Remove the link**, the part is filed in the folder it has. |

Only a label on the page can link a part to a registration. You cannot add the link by hand.
