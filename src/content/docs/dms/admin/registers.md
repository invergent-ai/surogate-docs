---
title: Registers and address lists
sidebar:
  label: Registers
---

Registers give each registration its official number. This page shows administrators how to set up the registers, their numbering and address lists, and who may register and cancel.

## The two numbers

Every registration takes a number in the **main register**. When it is made in a service register, it also gets a second number from that register. People register in the [Registry](/dms/work/registry/), and that page explains how a registration works. This page covers what you set up.

- The **main register** comes with the DMS, and the institution has exactly one. It cannot be added to, renamed, switched off or deleted, and it has no prefix, suffix or step. Its numbers show the number within the year and the day it was given: `12/03.11.2026`.
- A **service register** is one you make for a unit, for example a register for the Urban Planning Department. Its numbers are made of the **Prefix**, the number and the **Suffix**, with `{an}` standing for the year and `{luna}` for the month in two digits. With the prefix `UP-` and the suffix `/{an}`, a number reads `UP-10/2026`.

The DMS never leaves gaps in a register. A number is given when a registration is saved and is never given again, and a cancelled registration keeps its numbers.

## The Registers page

**Administration** › **Registers** lists the main register first and then the service registers.

![The Registers page: the main register with its unit and folder, and two service registers with their prefix, suffix, step, types and next number](../../../../assets/screenshots/dms-registry-registers.png)

Each card shows which unit keeps the register, its **Folder for documents**, the **Series** currently open with the last number given, and the **Next number**. The buttons are **Edit**, **Reset**, **History**, **Export configuration**, **Print the register** and **Deactivate** (or **Activate**). Above the cards, **New register** makes a register and **Import a register** makes one from a saved configuration ([below](#move-a-register-to-another-installation)).

The main register has only **Edit**, **History**, **Export configuration** and **Print the register**. Its **Edit** dialog sets the unit that keeps it, its folder and its description. Until the first number of the current year is given, you can also set that year's start number. That is how an institution switches over from a paper register part-way through a year.

### Make a register

Choose **New register**.

![The dialog New register filled in for a Human resources register: the unit, the prefix HR-, the kinds and two document types](../../../../assets/screenshots/dms-registry-register-new.png)

| Field | What to write |
|---|---|
| **Name** | A name no other register has. Case and accents do not count as a difference. |
| **Unit that keeps it** | The unit. Anyone who holds **Registers documents** in that unit can register in this register. |
| **Folder for documents** | A library folder of that unit or of a unit below it. Files uploaded to its registrations are filed there. |
| **Description** | Free text. |
| **Prefix**, **Suffix** | Up to 20 characters each. `{an}` stands for the year and `{luna}` for the month. A prefix or suffix may not put a digit next to the number. |
| **Step** | How much each number goes up by, 1 to 1,000. |
| **Start number** | The number the first series starts at, from 1. |
| **Numbers start again** | **Every year**, **Every month** or **Never**. See [The automatic reset](#the-automatic-reset). |
| **Active** | An inactive register takes no registrations. Registers are never deleted. |
| **Kinds of registration** | The kinds it takes, at least one: **Incoming**, **Outgoing**, **Internal**, **Reply**, **For information**. |
| **Document types** | The types it takes. An active register needs at least one. |
| **Accepts documents from** | The other registers whose documents this one also takes, up to 50. A service register only. See [Documents in several registers](#documents-in-several-registers). |

Changes to the prefix, suffix, step or start number apply from the next number on. Numbers already given never change.

If a register has no folder, its registrations cannot take uploaded files, though they can still link documents already in the DMS. You cannot delete a folder that a register names, a unit that keeps a register, or a unit that a registration names.

### The automatic reset

A register's numbers start again by itself, at the period you chose under **Numbers start again**: **Every year**, **Every month** or **Never**. Nothing happens at midnight. The first registration of a new period closes the old series and opens the next one from the **Start number**. A register that never starts again keeps one series until you reset it by hand. **History** lists a register's series with the period (a year, or a month such as `03.2026`), the numbers, who opened and closed each one and when, and why: the first registration, the start of a year, the start of a month, a manual reset or, for a year a migration took over, **taken over from an earlier system**.

- **Every year** is the only period of the main register, because its number in the year and the day it was given is the one a paper register had. A service register may have any of the three.
- **Every month** is for a service register. Put `{luna}` in the prefix or the suffix, so that two months never give the same number: with the prefix `RU-{luna}-`, the twelfth registration of March reads `RU-03-12`. The dialog says so under the choice, and the DMS refuses a monthly register without `{luna}`.
- **Turning a register to monthly** keeps its numbers going through the month you turn it in, and the first registration of the next month opens a new series.
- **Changing the prefix, the suffix or the period** is refused when the new number would already belong to a registration of the open period. The message names the year or month and the highest number.

### Reset a register

**Reset** closes the open series and opens the next one from a new **Start number**. You can also change the **Prefix** and **Suffix**. Write a **Reason** of at least 10 characters. The dialog shows the number the current series closes at and the number the next registration will get.

Two refusals protect the numbering. "The new series would repeat numbers given in 2026 (the highest: 10). Change the prefix or the suffix, or start from a number higher than 10." means the new series would repeat numbers already given this year. "The register was reset meanwhile; reload the page." means another administrator reset it first.

A register that has emergency numbers not yet taken over cannot be reset: "The register “…” has emergency numbers that were not taken over; the reset waits for the takeover to finish." See [Emergency numbers](#emergency-numbers).

### Switch a register off

**Deactivate** stops a register from taking registrations. The numbers it already gave stay, and **Activate** opens it again.

### Emergency numbers

While the DMS is down the registry writes its register on paper. **Emergency numbers** are the numbers it writes on, set aside before the outage so that they are the register's own and nothing else can take them. What the registry does with them is on [Emergency register](/dms/work/emergency-register/).

A person who holds **Manages the registers** opens **Registry** › **Emergency register** and chooses **Reserve numbers**: the **Register**, **How many numbers (1 to 500)** and a **Note**, then **Reserve**.

- The numbers come out of the register's counters at once, under the same locks as a registration: the main numbers and, for a service register, its own numbers with the prefix and suffix of the day. No registration can take them, and the next registration takes the number after the block.
- A register has one block that is not finished at a time. A second reservation is refused until the first is taken over and finished, or released if it was never used.
- A register that numbers again every month, or whose prefix or suffix has `{luna}`, has no emergency numbers, because its labels depend on the month. Neither does a register that is switched off. The main register can have a block of its own (main numbers only).
- A block belongs to the year it was reserved in, and the paper entered with it must be dated in that year. If an outage may last past the new year, reserve again in the first days of January.
- A register with a block that is not finished cannot be reset by hand ([Reset a register](#reset-a-register)).

The takeover is started, numbers are given up, the filled kit is checked and imported and the takeover is finished by a person who holds **Takes over the emergency register** and may register in that register ([Who may register and cancel](#who-may-register-and-cancel)). Only the Archive administrator holds it at first; give it to the head of the registry on a role you make, or on a grant. Without it a registrar sees the block and downloads the kit, and may not take it over.

While a block is being taken over, its register accepts no registration of its own, from the form, from a capture or from the archive's inventory entry: "The register “…” is being taken over: it takes no new registrations until the emergency numbers are taken over." The card of the block shows **Being taken over** until someone chooses **Finish the takeover**. A reservation that was never taken over is released with **Release the reservation**, by whoever manages the registers or holds **Takes over the emergency register** in that register; its numbers are given up as unused, for good.

Reserving, starting the takeover, giving numbers up, finishing it, entering each paper registration and downloading a kit are all recorded ([Audit log](/dms/admin/audit-log/)).

### Migration from an earlier system

An institution that kept its registry in another system takes that system over with a **migration**: its registrations come into the DMS with the numbers and dates they have, so that every old number is found unchanged and the numbering goes on after the last one. The person who runs it holds **Takes over an earlier registry system** and may register in each register the migration writes to ([Who may register and cancel](#who-may-register-and-cancel)). They open **Registry** › **Migration** and choose **Start a migration**, with the **Name of the earlier system** and a **Note**. A migration takes its registrations and documents in **parts**, one file each, and is finished after the last one.

Before the first part, check that every register the earlier system used exists here under the name the file will write, accepts the types it used, and has a **Folder for documents**, because a register without one takes no document.

1. **Registrations first.** Choose **Registrations template**, fill it (a row for each registration: the register, the type, the number and date of the earlier system, the service number, the correspondent with the earlier system's own code, a cancellation if there was one) and choose **Check a registrations part**. A part holds at most 20,000 rows and 10 MiB, so cut a large register by year. The report says on each row what is wrong, in words, and nothing is taken over while a row has an error. Start the part from its report: the DMS runs it in the background, in the order of the dates, and the report shows each row as it is taken over.
2. **Documents after them.** Put the scanned files in your staging area ([Uploads and import](/dms/work/upload/)), choose **Documents template**, name in each row the registration (its number and date as the DMS wrote them) and the file, and choose **Check a documents part**. Each file is filed in the folder of its registration's register and linked to the registration. A row that names a registration no part took over is refused.
3. **Dosare and Keel cases.** A row may also name the dosar of the earlier system and the Keel case made for it; see below.
4. **Finish the migration** after the last part. A finished migration takes no more parts and links no more cases.

**The periods.** A migration takes the numbers of each year into that year's series of the register. A year the DMS already numbers itself, because a registration was made in it, takes no number of an earlier system: the report says "The DMS already numbers 2026 itself: its numbers can no longer be taken over." So take over the **current year first**, before the first registration of that year in the register and in the main register (every registration takes a main number); past years can be taken over at any time. The migration closes the series of the past years, leaves the current year's series open at the last number it took, and the next registration made in the DMS takes the number after it. A reservation of emergency numbers counts as the DMS's own numbering of its year. A register that never starts again takes its history before its first registration here. A register that is switched off takes its history too. Gaps are allowed: the earlier system may have none of a number, and the report only warns.

**Correspondents.** A person or company of the file is matched by the code the migration already gave it, then by its CNP or CUI, then, for a company without a code, by the one active entry of that name in the directory; otherwise the migration makes a new entry. An existing entry is never changed.

**What a migration does not do.** A registration it takes over starts no Keel process and tells nobody, even where a rule starts one for each new registration: it is history. The list shows it with **Migrated**, and the history of a register shows the years a migration took over, with the reason **taken over from an earlier system**.

**Dosare.** When the earlier system grouped documents in dosare that now have a case in Keel, write the dosar and the case on the documents rows. The DMS links each document of the dosar to the case, and Keel shows them as its own. If Keel has not made the case yet, the documents are filed and wait: on the migration's page, **Dosare of the earlier system** lists each dosar with its documents and **Link to a Keel case** takes the case's identifier, number and type, and links them. A dosar takes one case only.

The migration's page lists its parts with who checked each and how many rows were taken over, and under **Numbers taken over** each register's series with the first and last number taken. Starting and finishing a migration, taking over each registration and linking a dosar to a case are recorded ([Audit log](/dms/admin/audit-log/)).

### Columns

Each register has its own **Columns**: what the list, the export and the print of that register show, in the order you choose. A new register starts with the default columns: the number, the date, the number in the register, the kind, the source, the register, the document type, the origin or addressee, the CNP/CUI, the unit, the description, the reply, the thread, the status and the notes. The main register has the same default and you may change it.

- Choose **Add a column** and pick one from the list, or add a column of the document's metadata with **Add a metadata column**: the **Key of the metadata field** and the **Heading of the column** (1 to 100 characters, written in the language your institution uses; it is not translated). Use the arrows to move a column and the bin to remove it. You may have from 1 to 20 columns, none twice. The number always stays.
- The list **Registrations** shows the columns of the register you filter on, and those of the main register when you filter on none. **For my unit** shows those of the main register.
- The CSV and Excel exports follow the columns. A **CNP/CUI** column becomes two columns in the file, so a person's CNP never sits in a company's column. The CNP is masked as in the list.
- On the printed register, the description and the notes are wide and the numbers and dates narrow.

### Take from the document's metadata

A registration can be made from a document ([Registering a document you already have](/dms/work/registry/#register-from-a-document)). Under **Take from the document's metadata** you name, for each of five fields, the key of the metadata field it starts from. A key left empty means the field is not taken from the document.

| Field | What the key must hold |
|---|---|
| **Registration description** | Text, cut to 2,000 characters. Without a key, or when the document has no value, the description starts as the document's title. |
| **Correspondent CNP or CUI** | A CNP (13 digits) or a CUI (2 to 10 digits). The directory entry that holds it is chosen. |
| **Correspondent name** | A name. When no code matched, the one active entry with the same name (capitals and accents ignored) is chosen. |
| **Sender's number** | Text. |
| **Sender's date** | A date. |

- Only active correspondents are matched. A code that matches nobody, and a name that matches none or several, choose nobody: the form's search box starts with the name so the registrar picks the entry. The DMS never creates a correspondent from this.
- What the form fills in is a suggestion. The registrar may change everything, and registering takes what the form sends.
- For every metadata column of the register, the registration keeps the value that its first document had when it was registered, and never changes it. The list, the export, the print and the **Metadata** card of the registration show that same value, whatever happens to the document afterwards. A registration made without a document, or from a document without that key, shows an empty cell. A person, a unit or a choice is kept as its text at that time.
- A field that its document type shows only to some roles is left out of a registrar's snapshot when the registrar is not shown it. When the registrar is shown it, every reader of the register then sees the value: do not give a register a column for such a field.
- The person needs the right to register in the register and to read the document. Someone who may not read the document is told it does not exist.

### Tell a person of each registration

A registration always tells the head of the unit it is addressed to ([Notification settings](/dms/admin/notifications/)). Under **Person to tell of each registration** you can also choose a person field of the register's metadata: the person in that field, on the document the registration was made from, is told as well. **Nobody** is the choice when you want none. The field must be one of the register's metadata columns and a person field of a document type, so the page offers only those.

### The receipt

The receipt is a PDF with both numbers, the register, the date and time, the cancellation when there is one, and a QR code. Under **Receipt** in the register's dialog you choose the rest:

- **The rows.** The kind, the document type, the source, the description, the correspondent, the issuing unit, the destination unit, the units in copy, the reply, the thread, the documents, who registered it, the sender's number and date, the registered-mail number, the date sent, and each metadata column of the register. They are printed in this fixed order, whatever order you ticked them in, and a row the registration has no value for is left out. A register that has chosen nothing prints the first twelve (up to who registered it). Taking a metadata column off the register's columns takes its row off the receipt.
- **Never printed.** A CNP, an identity document, an address and the notes are not offered, because a receipt is handed to the person at the counter and leaves the institution.
- **Header under the institution's name.** Up to 5 lines and 500 characters of plain text. Empty prints nothing.
- **The QR code.** It holds several lines of text: the registration's identifier, the number (and the service number), the date and time, the sender's name for an incoming registration or for information (else the issuing unit), the description cut to 80 characters and, when the DMS has a public address, the link to the registration. A phone shows the text. The DMS and Capture read only its first line, so the **Number or QR code** field of the list takes what a scanner types from the code, and a scan with a receipt on it is linked to the registration. The labels keep a short code, because a label is small.

### The archive's inventory register

The paper that reaches the archive can be entered in a register of its own, as the archive's inventory. Make a service register for the archive's unit that takes informative registrations and accepts one document type, give the archivists who confirm the receipt of paper the right to register in it, and choose it on **Physical archive** under **Archive inventory register** ([Physical archive](/dms/archive/physical-archive/#the-archives-inventory-register)). From then on, each handover the archive confirms is entered there, in the name of the person who confirms, with the numbers of the register. An archivist who may not register there cannot confirm, and nothing is received. A loan and its return make no entry.

### Documents in several registers

A document belongs to one registration in each register. When it is already in a registration of one register, it may also be registered in another and then holds a number from each. You decide which registers take documents from which, with **Accepts documents from** on the register that receives them:

- The document must not already be in a registration of the receiving register.
- Every register the document is in must be one that the receiving register accepts documents from. If one is not, nothing is registered and the message names the document, the registration that holds it and the receiving register.

The list is not symmetric: if register B accepts documents from A, A does not accept them from B. The main register accepts none, and a register never lists itself. Changing the list does not touch documents already registered; it applies to the next registration.

### Move a register to another installation

**Export configuration** on a register's card saves a file with every setting the register has: its name and description, its unit and folder, its prefix, suffix, step, start number and period, its kinds and document types, its columns, its map from metadata, its receipt, the names of the registers it accepts documents from, and whether it is active. The file holds no number and no series: the numbers a register gave stay where they were given. The main register's file can be saved too, but not imported.

**Import a register** makes a new service register from such a file. It never changes a register that exists, and a name already in use is refused. The DMS looks for what the file names: the **unit** by its code and then by its name, the **folder** by the names of its path from the root, each **document type** by name, and each register it accepts documents from by name. A code or a name that two units share counts as not found. When something is not found, nothing is made, and the dialog says which of the four parts is missing and what is missing in it (**Not found here:**). Make the unit, the type or the folder, or import first the register it accepts documents from, and import again. A file of the main register, a file of another format and one larger than 256 KiB are refused. Both actions need the permission to manage the registers.

## Registrations made by a capture

A [capture flow](/dms/admin/capture-flows/#the-registration-step), or a mailbox channel that has no flow ([Capture channels](/dms/admin/capture-channels/#mailbox)), can register what it files. Such a registration is an ordinary one. The registrar is the person who filed the part or, when a rule filed it, the person the flow files as, and that person needs the right to register in the register and the unit, worked out at each registration. The audit entry names the capture, the part and the flow. A correspondent made from the sender's name is a new row of the directory, a natural person with the sender's address, which a person may merge or correct afterwards. The receipt e-mail has the subject «Înregistrarea {number} din {date}» and the same receipt PDF that **Print the receipt** makes.

## Who may register and cancel

Six permissions govern the registry.

| Permission | What it allows |
|---|---|
| **Sees registrations** | Read the registrations of registers kept in the grant's units, and those that name those units. Open the unit's list, comment, export what the person can read, and print a register kept there. |
| **Registers documents** | Register in registers kept in the grant's units, for the grant's types. Correct those registrations, add and remove their documents, create and correct correspondents, and read the directory. |
| **Cancels registrations** | Cancel a registration in a register kept in the grant's units. |
| **Manages the registers** | For the whole institution only: create and change registers, reset them, set the main register's unit, folder and start of the year, manage the address lists, deactivate correspondents, and reserve emergency numbers. |
| **Takes over the emergency register** | For the whole institution only, and only together with **Registers documents** in the register: start the takeover of a register's emergency numbers, give numbers up, import the filled continuity kit and finish the takeover. See [Emergency numbers](#emergency-numbers). |
| **Takes over an earlier registry system** | For the whole institution only, and only together with **Registers documents** in the register (and **Cancels registrations** for a cancelled registration, and the right to add documents in the register's folder): start and finish a migration, check and run its parts, and link its dosare to Keel cases. See [Migration from an earlier system](#migration-from-an-earlier-system). |

The built-in role **Registrar** holds **Sees registrations**, **Registers documents** and the permissions to read, upload and comment on documents and to open documents with personal data. The **Archive administrator** holds all six. The **Standard user** and the **Auditor** hold **Sees registrations**. To give **Cancels registrations**, **Takes over the emergency register** and **Takes over an earlier registry system** to the head of the registry, put them in a role you make. See [Roles and permissions](/dms/admin/roles/).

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

Every one of these actions writes an entry in the audit log: **Registration made**, **Registration consulted**, **Registration corrected**, **Document added to a registration**, **Document removed from a registration**, **Comment on a registration**, **Registration cancelled**, **Registration receipt downloaded**, **Registry search**, **Registry export**, **Register created**, **Register changed**, **Register reset**, **Register printed**, **Register configuration exported**, **Register imported from a configuration**, **Labels printed**, **Correspondent created**, **Correspondent changed**, **Correspondent consulted**, **Address changed** and **Address lists imported**. The entries hold ids, codes and counts, never a description, note, name, CNP, CUI or address. **Registry search** is written only when a list looks a person up by CNP, CUI or name.

## Before real use

1. In **Registers**, set the main register's unit and folder.
2. Make the service registers, each with its unit, its kinds, its document types and its folder.
3. Grant **Registrar** in each register's unit, and give **Cancels registrations** to the head of the registry.
4. Import the localities.
5. Register a few real correspondents. If the DMS refuses a CNP or CUI that is correct, report it as a fault to the people who support your installation.
6. Print a receipt, read its QR code with the scanner you will use, and check that the registration opens.
7. Choose the label stock, print a label of a test registration, stick it on a letter, scan the letter as a capture (see [Capturing documents](/dms/work/capture/)) and check that the part is linked to the registration. See [Print labels](/dms/work/registry-lists/#print-labels).
