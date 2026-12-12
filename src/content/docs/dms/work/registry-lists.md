---
title: Finding registrations
sidebar:
  label: Find registrations
---

For staff looking for a registration: the list and its filters, finding one by number or QR code, exporting and printing the register, and the list of what is addressed to your unit.

## The list

**Registry** › **Registrations** lists the registrations you can read, newest first. These are the ones in registers kept by a unit where you hold the right, the ones that name such a unit, and the ones you registered yourself.

![The list of registrations with their numbers in the main register and in the service register, and one cancelled registration struck through](../../../../assets/screenshots/dms-registry-list.png)

The columns are those of the register you filter on, and those of the main register when you filter on none: your administrator chooses them for each register ([Columns](/dms/admin/registers/#columns)). The default ones are **Number**, **Date**, **Number in the register**, **Kind**, **Source**, **Register**, **Document type**, **Origin or addressee**, **CNP/CUI**, **Unit**, **Description**, **Reply to**, **Thread**, **Status** and **Notes**. A register may also show a column of a document's metadata, under the heading the administrator gave it. Click a heading to sort by it. A cancelled registration is struck through and marked **Cancelled**. The list shows only the last four digits of a CNP, but a CUI in full. The last column, **Actions**, has **Open**, **Print the receipt** and, if you are allowed to use them, **Reply**, **Add to the thread** and **Cancel the registration**.

## Find by number or by QR code

Type a number in **Number or QR code** and choose **Find**. Any form of the number works: `12/03.11.2026` from the main register, or `UP-10/2026` from a service register. An old number taken over from an earlier system is found the same way, by its number and its year. Receipts carry a QR code, and a scanner types its content into the same field. The code holds several lines of text, and the field reads the first line, which is the number. When exactly one registration matches, its page opens.

## Filters

Choose **Filters** to narrow the list. The filters combine, so a registration has to match all of them:

![The filters of the list: register, document type, dates, number, units, thread, description, status, names, CNP, CUI, source and kind](../../../../assets/screenshots/dms-registry-filters.png)

- **Register**, **Document type**, **From** and **To**, **Registration number**.
- **Unit**, with **and subunits**, and **Issuing unit**.
- **Correspondence thread**, **Description** and **Status**.
- **Petitioner or addressee name**, **CNP**, **Company name** and **CUI**.
- **Source** (**E-mail**, **Post**, **Courier**, **Delivered in person**, **Portal**, **Fax**, **Military post** or **Picked up in person**, **Offline** or **Migrated**), and **Kind**: **Incoming**, **Outgoing**, **Internal**, **Reply**, **For information**. **No reply** keeps only the incoming registrations nobody has answered yet, and **Registered by me** keeps the registrations you made yourself. For all that you did and were asked, see [My register](/dms/work/my-register/).

The source **Offline** keeps the registrations entered from paper after an outage, whatever their source on the paper was; each shows **Offline** beside its number ([Emergency register](/dms/work/emergency-register/)).

The source **Migrated** keeps the registrations taken over from an earlier registry system, with the numbers and dates they had there; each shows **Migrated** beside its number ([Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system)).

Choose **Filter** to apply them and **Clear the filters** to start over. The filters are saved in the page address, so you can send the link to a colleague.

When you search by name, CNP or CUI, the audit log records which filters you used and how many rows came back, never the values you typed.

## Export and print

**Export** saves whatever the filters show as **CSV** or **XLSX**. An export holds at most 100,000 registrations. If the list is longer, the DMS tells you and you narrow the filters.

**Print the register** saves a PDF of one register's registrations over a period. Filter the list down to one register, choose **Print the register**, then set **From** and **To**. An administrator can also print from the register's card on the **Registers** page. The period can be at most 400 days and cannot end later than today. A print holds at most 2,000 registrations; for more, pick a shorter period or export to XLSX.

## Print labels

A **label** is a sticker with a registration's QR code. Stick it on the first page of a letter, and when the letter is later scanned in a stack, the DMS knows which registration it belongs to. See [Separator sheets and registration labels](/dms/admin/separator-sheets/#how-a-batch-is-cut).

1. In the list, tick the registrations you want labels for (or tick the box at the top to select everything on the page) and choose **Print labels (n)**. From a single registration's page, choose **Print the label** instead.
2. In **Print labels**, choose the **Label size**, the **First free label** and the number of **Copies**, then choose **Print**.

![The Print labels dialog for the two registrations that are ticked: label size A4, 3 by 8, the first free label and the copies](../../../../assets/screenshots/dms-registry-labels.png)

The **Label size** is the label stock you print on: **A4, 3 by 8 (70 x 37 mm)**, **A4, 3 by 7 (70 x 42.3 mm)**, **A4, 2 by 7 (99.1 x 38.1 mm)**, **A4, 4 by 10 (48.5 x 25.4 mm)**, **Roll, 62 x 29 mm**, **Roll, 50 x 25 mm**, **Roll, 57 x 32 mm** or **Roll, 100 x 50 mm**. **First free label** only applies to A4 sheets, and lets you start on a sheet that is partly used. On a roll, each label is one page. **Copies** is how many labels to print for each registration.

Your browser saves a PDF. Print it at full size, never "fit to page": if the printer shrinks the page, the labels slide out of place and the QR code becomes too small to read. Cancelled registrations have no label.

A label carries the registration's QR code, its numbers, the register's name and your institution's name. When the size leaves room, it also carries the number as a Code 128 bar code, which a hand scanner can type into **Number or QR code**. **A4, 4 by 10 (48.5 x 25.4 mm)** and **Roll, 50 x 25 mm** have no Code 128, and on other sizes a long number may leave it out. A label never shows a correspondent's name, a CNP, a description or a document title.

## Hand over the paper

The same ticks also start a **physical handover**: choose **Hand over ({count})** to pass the paper of the ticked registrations to a person, a unit, the archive or someone outside. You need the right to register in their registers. While a handover waits, the number of a registration shows **Handed to {name}, {time}**, and **Received by {name}, {time}** once the receiver confirmed. See [Physical handovers](/dms/work/physical-handovers/).

## For my unit

**Registry** › **For my unit** lists the registrations addressed to the units where you hold a position in the org chart. It shows the last 30 days by default; change **From** to look further back. **and subunits** adds the units below yours.

![The list For my unit for a person who holds a position in the Urban Planning Department](../../../../assets/screenshots/dms-registry-unit.png)

If you hold no position, the list is empty and says "You hold no position in the org chart, so the unit's list is empty." Ask your administrator to place you in a unit of the org chart.
