---
title: Emergency register
sidebar:
  label: Emergency register
---

For registry staff when the DMS will be down for a while: how to keep the register on paper with numbers reserved beforehand, and how to enter those registrations afterwards with their own numbers and dates.

Three things carry the work, and they are kept apart on this page. **Emergency numbers** are numbers reserved in advance for one register. The **continuity kit** is the spreadsheet you fill in while the DMS is down. The **takeover** is the step after the repair in which the paper registrations are entered, and in which the register takes no new registration of its own.

## Before the outage

Your administrator reserves the numbers. See [Emergency numbers](/dms/admin/registers/#emergency-numbers) for what that does to the register's counters. Once they are reserved, **Registry** › **Emergency register** lists a card for the register. It names the register and its state (**Reserved**), the numbers ("Numbers 1 to 5", and for a service register "(service numbers RU-1/2026 to RU-5/2026)"), how many are free, used and given up, and who reserved them and when. **Show the numbers** lists each number and what became of it.

You see the page when you may register in some register or manage the registers.

Download the kit for each register and each document type you may need:

1. On the register's card choose **Continuity kit**.
2. Choose the **Document type** and press **Download the kit**. The file is called `kit-avarie.xlsx`.
3. Keep it where you can open it with the DMS down: on the registry's computers, and print it if you write on paper.

Whoever may register in the register can download its kit. The kit is made for one register and one type; a register with several types has one file for each.

### What is in the kit

The workbook has these sheets:

- **Registru** is the sheet you fill in: one row for each paper registration. Its headers are in Romanian, and the lists in it too, as the table below shows.
- **Numere de avarie** lists each reserved number, with its service number and its state: **liber** (free), **folosit** (used) or **anulat** (given up).
- **Câmpuri** says, for each column, what to write in it.
- Two more sheets are hidden. They hold the lists and the name of the register, the type and the numbers the file was made for. Do not delete them: without them the DMS refuses the file.

The columns of **Registru**:

| Column | What to write |
|---|---|
| **Nr. înregistrare** | One of the reserved numbers, a whole number. Required. |
| **Nr. serviciu** | Optional. If you write it, it must be the service number that goes with this number on **Numere de avarie**. |
| **Data** | The date on the paper, such as `01.03.2026`. Required. It must be in the year the numbers were reserved in, not before the day they were reserved and not in the future. |
| **Ora** | The hour on the paper, as `09:30`. Optional: without it the registration gets 00:00. |
| **Fel** | The kind of registration, chosen from the list. Required. |
| **Sursa** | How the document arrived or left, chosen from the list. |
| **Descriere** | What the document is, up to 2,000 characters. Required. |
| **Observații** | Notes, up to 4,000 characters. |
| **Fel corespondent**, **Nume**, **Prenume**, **Denumire**, **CNP**, **CUI**, **E-mail**, **Telefon**, **Adresă** | The correspondent, as in the registration form. A person has a surname and first name, a company or institution has a name. A CNP has 13 digits. |
| **Unitate emitentă**, **Unitate destinatară**, **Unități în copie** | The units, by name or code; several copies are separated by `;`. As in the form, a kind that needs a unit needs it here. |
| **Răspuns la** | For a reply, the number of the incoming registration it answers in the main register, such as `12/03.11.2026`. That registration may be a row of the same file. |
| **Nr. expeditor**, **Data expeditor**, **Nr. recomandată**, **Data expedierii** | The sender's number and date, the registered-mail number and the day it was sent. These dates may be of another year. |
| **Înregistrat de** | The e-mail address of the person who registered it on paper. Without it, the person who imports the kit is the one who registered it. |

The lists give the Romanian words. **Fel**: Intrare is an incoming registration, Ieșire outgoing, Intern internal, Răspuns a reply and Informativ for information. **Sursa**: Poștă is post, Curier courier, Delegat delivered in person, Ridicare personală picked up in person, Poștă militară military post, and E-mail, Portal and Fax are as in the form. The spreadsheet refuses an entry that is not on the list, a number that is not one of the reserved ones and a date outside the year.

Do not type a formula in a cell: the DMS refuses it. The kit holds no documents and does not join a registration to a thread. Add the scan afterwards, from the registration's page.

## During the outage

Write each registration on the next free reserved number, in the kit or on paper, with the date and, if it matters, the hour. Use the numbers of **Numere de avarie** and none other. A number you do not use stays free and is given up later.

## After the repair

### Start the takeover

A person who holds **Takes over the emergency register** and may register in the register starts it. On the register's card choose **Start the takeover** and confirm: "The register "…" will take no registration of its own until the takeover is closed. Start it?" The card then reads **Being taken over**.

From now until the takeover is finished the register takes no registration made in the DMS, so that the paper numbers come first and the register stays in order:

- The registration form shows "The register … is being taken over from the emergency register: it takes no registration until the takeover is closed." and **Register** cannot be pressed while that register is chosen. Another register is not blocked.
- A capture that would register in it waits in the inbox and says why. Confirming a handover to the archive is refused when the archive's inventory register is the one being taken over.

### Import the filled kit

1. On the card choose **Import the filled kit** and pick the workbook. The DMS checks it and opens a report. Nothing is entered yet.
2. The report has a row for each line of the kit with its **Number**, its **Date** and hour, a verdict (**Correct**, **Warning** or **Error**) and each problem in words. **All**, **With errors**, **With warnings** and **Failed** filter the rows.
3. Fix every error in your file and import the corrected file: it opens a new report. A file with an error cannot be entered.
4. When no row is an error, press **Enter {count} registrations** and confirm: "{count} registrations will be entered in the register, in the order of the dates on the paper. Continue?"

The DMS enters the rows in the order of their dates on the paper, one at a time. Each becomes a registration with the number, the date and the hour of the paper, in the name of the person written in **Înregistrat de** or, without one, of the person who imports. A bar shows how far it is, and at the end: "The import finished: {created} registrations entered, {failed} failed."

A row can still fail while it is entered, for instance when someone registered on its number meanwhile or a right was withdrawn. That row fails alone with its reason and the others are entered. If the reason can be cured, correct the row, put it in a new kit file and import it again.

What the check says, and what to do:

| What the report says | What to do |
|---|---|
| The number is not one of the register's emergency numbers. | Write one of the numbers of **Numere de avarie**, or you opened another register's kit. |
| The number was already used, or was voided. | The number already has a registration or was given up. Write the right number. |
| The number is also on row {n}. | Two rows have one number. Correct one of them. |
| The service number of this number is …. | Write the service number the sheet shows, or leave the column empty. |
| The date is not in the year of the emergency numbers, is before they were reserved, or is in the future. | Correct the date. A number reserved in one year takes paper of that year only. |
| Write the time as HH:MM. | Write the hour as `09:30`. |
| The register does not take this kind of registration. / The source is not one of this kind of registration's. | Choose from the lists. |
| A unit, a person or a correspondent field is not right. | The message names the column. Correct it as you would in the form. |
| Incoming registration … does not exist, you may not read it, or it is not before the reply. | Write the number of an existing incoming registration, or put it in the same file with an earlier date, or the same date and a lower number. |
| The same CNP (or CUI) is written on row {n} for another name. | One code belongs to one correspondent. Correct the name or the code. |

Some findings are only warnings and do not stop the import: numbers that are free and not in the file, a row with a lower number and a later date, a CNP or CUI that the directory already holds under another name (the registration keeps the name you wrote and the directory is not changed), and a column the kit does not have, which is not read.

### Keel processes

When your administrator set a rule that starts a Keel process for each registration of the register, each entered registration starts one, in the order of the dates on the paper, and the process gets the date of the paper, not the day it was entered. When the import has run, each row links to its registration (**Open the registration**) and shows where its process is: **Keel start: waiting**, **being sent**, **started**, **refused**, **not started** or **not taken**. A line above the rows counts them: "Keel processes: {started} started, {waiting} waiting, {refused} refused". See [The Start rules tab](/dms/admin/keel-integration/#the-start-rules-tab).

### Give up the numbers nobody used

On the card choose **Give up numbers**, tick the free numbers that no paper used, write the **Reason** (3 to 500 characters) and press **Give up the numbers**. A number that has a registration cannot be given up.

### Finish the takeover

When every number is used or given up, choose **Finish the takeover** and confirm. The register takes registrations again, and the next one follows the last number of the block. If a number is still free, the DMS lists it: "The takeover finishes once every number is used or given up; still free: …".

A reservation that was never taken over shows **Release the reservation** instead. It gives the numbers up as unused, for good, and the DMS asks first. If anything was written on paper on those numbers, do not release them: start the takeover instead.

## What an offline registration looks like

- The registry list shows **Offline** beside the number, and the registration's page shows it too, with the line "Taken over from the emergency register on {date} by {name}". The number, the date and the hour are those of the paper. The date in the line is the day it was entered.
- To find them all, open **Filters** on the list and choose the **Source** **Offline**. It holds every offline registration, whatever its source on the paper.
- Nobody is notified of an offline registration: the paper has already reached the units.
- It has no file. Add the scan from its page with **Upload files** or **Add documents** ([Registering documents](/dms/work/registry/#documents)).
- The export and the print of a register do not show the mark.

A number belongs to the year it was reserved in. Paper dated in another year cannot be entered with it, so reserve again in the first days of January if an outage may last past the new year.

If a refusal puzzles you, see [Registering documents](/dms/work/registry/#when-something-is-refused).
