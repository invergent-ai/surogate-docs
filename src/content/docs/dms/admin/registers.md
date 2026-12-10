---
title: Registers and address lists
sidebar:
  label: Registers
---

Registers give each registration its official number. This page shows administrators how to set up the registers, their numbering and address lists, and who may register and cancel.

## The two numbers

Every registration takes a number in the **main register**. When it is made in a service register, it also gets a second number from that register. People register in the [Registry](/dms/work/registry/), and that page explains how a registration works. This page covers what you set up.

- The **main register** comes with the DMS, and the institution has exactly one. It cannot be added to, renamed, switched off or deleted, and it has no prefix, suffix or step. Its numbers show the number within the year and the day it was given: `12/03.11.2026`.
- A **service register** is one you make for a unit, for example a register for the Urban Planning Department. Its numbers are made of the **Prefix**, the number and the **Suffix**, with `{an}` standing for the year. With the prefix `UP-` and the suffix `/{an}`, a number reads `UP-10/2026`.

The DMS never leaves gaps in a register. A number is given when a registration is saved and is never given again, and a cancelled registration keeps its numbers.

## The Registers page

**Administration** › **Registers** lists the main register first and then the service registers.

![The Registers page: the main register with its unit and folder, and two service registers with their prefix, suffix, step, types and next number](../../../../assets/screenshots/dms-registry-registers.png)

Each card shows which unit keeps the register, its **Folder for documents**, the **Series** currently open with the last number given, and the **Next number**. The buttons are **Edit**, **Reset**, **History**, **Print the register** and **Deactivate** (or **Activate**).

The main register has only **Edit**, **History** and **Print the register**. Its **Edit** dialog sets the unit that keeps it, its folder and its description. Until the first number of the current year is given, you can also set that year's start number. That is how an institution switches over from a paper register part-way through a year.

### Make a register

Choose **New register**.

![The dialog New register filled in for a Human resources register: the unit, the prefix HR-, the kinds and two document types](../../../../assets/screenshots/dms-registry-register-new.png)

| Field | What to write |
|---|---|
| **Name** | A name no other register has. Case and accents do not count as a difference. |
| **Unit that keeps it** | The unit. Anyone who holds **Registers documents** in that unit can register in this register. |
| **Folder for documents** | A library folder of that unit or of a unit below it. Files uploaded to its registrations are filed there. |
| **Description** | Free text. |
| **Prefix**, **Suffix** | Up to 20 characters each. `{an}` stands for the year. A prefix or suffix may not put a digit next to the number. |
| **Step** | How much each number goes up by, 1 to 1,000. |
| **Start number** | The number the first series starts at, from 1. |
| **Yearly reset** | Whether each year starts a new series. |
| **Active** | An inactive register takes no registrations. Registers are never deleted. |
| **Kinds of registration** | The kinds it takes, at least one: **Incoming**, **Outgoing**, **Internal**, **Reply**, **For information**. |
| **Document types** | The types it takes. An active register needs at least one. |

Changes to the prefix, suffix, step or start number apply from the next number on. Numbers already given never change.

If a register has no folder, its registrations cannot take uploaded files, though they can still link documents already in the DMS. You cannot delete a folder that a register names, a unit that keeps a register, or a unit that a registration names.

### The yearly reset

The main register, and every service register with **Yearly reset**, starts a new series with the first registration of a new year. Nothing happens at midnight; that first registration closes the old series and opens the next one from the **Start number**. A register without **Yearly reset** keeps one series until you reset it. **History** lists a register's series with the year, the numbers, who opened and closed each one and when, and why: the first registration, the start of a year or a manual reset.

### Reset a register

**Reset** closes the open series and opens the next one from a new **Start number**. You can also change the **Prefix** and **Suffix**. Write a **Reason** of at least 10 characters. The dialog shows the number the current series closes at and the number the next registration will get.

Two refusals protect the numbering. "The new series would repeat numbers given in 2026 (the highest: 10). Change the prefix or the suffix, or start from a number higher than 10." means the new series would repeat numbers already given this year. "The register was reset meanwhile; reload the page." means another administrator reset it first.

### Switch a register off

**Deactivate** stops a register from taking registrations. The numbers it already gave stay, and **Activate** opens it again.

## Who may register and cancel

Four permissions govern the registry.

| Permission | What it allows |
|---|---|
| **Sees registrations** | Read the registrations of registers kept in the grant's units, and those that name those units. Open the unit's list, comment, export what the person can read, and print a register kept there. |
| **Registers documents** | Register in registers kept in the grant's units, for the grant's types. Correct those registrations, add and remove their documents, create and correct correspondents, and read the directory. |
| **Cancels registrations** | Cancel a registration in a register kept in the grant's units. |
| **Manages the registers** | For the whole institution only: create and change registers, reset them, set the main register's unit, folder and start of the year, manage the address lists and deactivate correspondents. |

The built-in role **Registrar** holds **Sees registrations**, **Registers documents** and the permissions to read, upload and comment on documents and to open documents with personal data. The **Archive administrator** holds all four. The **Standard user** and the **Auditor** hold **Sees registrations**. To give **Cancels registrations** to the head of the registry, put it in a role you make. See [Roles and permissions](/dms/admin/roles/).

A person can register in a register when they hold **Registers documents** for the registration's type and for either the unit that keeps the register or the whole institution. Until the main register has a unit, only people who hold the permission for the whole institution may register in it. The states listed on a grant do not limit registry permissions, because a registration has no state.

## Address lists

**Administration** › **Address lists** keeps the countries, counties and localities that correspondents' addresses are chosen from. The DMS starts with Romania and its counties; you import localities and other countries from an Excel file.

![The Address lists page on the Localities tab: localities with their county code, a search box and a county filter](../../../../assets/screenshots/dms-registry-addresses.png)

The **Countries**, **Counties** and **Localities** tabs list the rows, with **Search** and, for localities, a county filter. Each row has an **Active** switch. A row that is switched off is no longer offered, but registrations that already name it keep it.

### Import a list

**Template** downloads a workbook with the import columns, and **Export XLSX** saves your current list in the same columns. The DMS reads the first sheet, which needs a header row, and matches columns by name in any order, ignoring case and accents.

| List | Columns |
|---|---|
| Countries and counties | `Cod`, `Denumire` |
| Localities | `Denumire` and `Cod județ`. Optional: `Cod SIRUTA`, `Tip` and `Aparține de`. |

Choose **Import XLSX**, pick the file and choose **Check**. The dialog says how many rows would be added and changed, and lists any problems row by row. **Apply** becomes available only when there are none, so a file with a problem changes nothing. Rows the file does not mention stay as they are.

![The dialog Import XLSX after Check: four rows would be added, and row 5 names a county that does not exist](../../../../assets/screenshots/dms-registry-addresses-import.png)

The national statistics institute publishes the list of localities. Before your first import, check that the file has the columns above.

### Roles of the parties

The same page has a section **Roles of the parties**: the roles a party may have on an outgoing registration or a reply ([Parties and postal documents](/dms/work/registry/#parties-and-postal-documents)). The DMS starts with four, «Autoritate», «Parte», «Intervenient» and «Instanță». **Add the role** adds one by its name. Each row has a name you can change and a switch **Role offered**. A role is never deleted: the parties that have it keep it, and a role that is switched off is only no longer offered. You need the right to manage the registry for the whole institution.

## What is recorded

Every one of these actions writes an entry in the audit log: **Registration made**, **Registration consulted**, **Registration corrected**, **Document added to a registration**, **Document removed from a registration**, **Comment on a registration**, **Registration cancelled**, **Registration receipt downloaded**, **Registry search**, **Registry export**, **Register created**, **Register changed**, **Register reset**, **Register printed**, **Labels printed**, **Correspondent created**, **Correspondent changed**, **Correspondent consulted**, **Address changed** and **Address lists imported**. The entries hold ids, codes and counts, never a description, note, name, CNP, CUI or address. **Registry search** is written only when a list looks a person up by CNP, CUI or name.

## Before real use

1. In **Registers**, set the main register's unit and folder.
2. Make the service registers, each with its unit, its kinds, its document types and its folder.
3. Grant **Registrar** in each register's unit, and give **Cancels registrations** to the head of the registry.
4. Import the localities.
5. Register a few real correspondents. If the DMS refuses a CNP or CUI that is correct, report it as a fault to the people who support your installation.
6. Print a receipt, read its QR code with the scanner you will use, and check that the registration opens.
7. Choose the label stock, print a label of a test registration, stick it on a letter, scan the letter as a capture (see [Capturing documents](/dms/work/capture/)) and check that the part is linked to the registration. See [Print labels](/dms/work/registry-lists/#print-labels).
