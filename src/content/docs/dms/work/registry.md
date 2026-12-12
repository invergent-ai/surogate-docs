---
title: Registering documents
sidebar:
  label: Registry
---

For staff who register documents coming in, going out or moving inside the institution: how to register one, read its numbers, reply to it, correct it and cancel it.

## What a registration is

A registration gives a document a number. Every registration gets a number in the institution's **main register**, such as `12/03.11.2026` (the number, then the date it was given). If you register in a **service register**, which one unit keeps, the registration also gets a second number from that register, such as `UP-10/2026`. Numbers are assigned when you save and never change. Once a number has been used, no other registration gets it, even if the first one is cancelled.

There are five kinds of registration:

| Kind | What it is | Who it concerns | Units it names |
|---|---|---|---|
| **Incoming** | A document that arrives. | The **Petitioner**, required. | The **Principal unit** it is for, required. |
| **Outgoing** | A document that leaves. | The **Addressee**, required. | The **Issuing unit**, required. |
| **Internal** | A document between two units. | None. | The **Issuing unit** and the **Principal unit**, both required. |
| **Reply** | The answer to an incoming registration. | The **Addressee**: the petitioner of the incoming registration unless you choose another. | The **Issuing unit**, required. |
| **For information** | A document to be read, with no answer expected. | The **Sender**, optional. | The **Principal unit**, required. The **Issuing unit** is optional. |

Incoming, outgoing and reply registrations also ask for the **Source**: **E-mail**, **Post**, **Courier**, **Delivered in person**, **Portal**, **Fax** or **Military post**. An outgoing registration or a reply may also have the source **Picked up in person**, for a document the addressee collects at the counter.

An outgoing registration or a reply has one addressee, and may also have **parties**: the bodies and people it is addressed to, each in a role and with its own address. See [Parties and postal documents](#parties-and-postal-documents).

The **Registry** section of the sidebar holds **Registrations**, **For my unit** and **Correspondents**, and, for people who register, **Emergency register** ([Emergency register](/dms/work/emergency-register/)). A registration can be read by the people who hold the right in a unit it names, and by the person who registered it. See [Finding registrations](/dms/work/registry-lists/).

## Register a document

1. In **Registry**, open **Registrations**, choose **New registration** and then the kind: **New incoming**, **New outgoing**, **New internal** or **New for information**. To answer an incoming registration, open it and choose **Reply**. To add a registration to another one's thread, open that one and choose **Add to the thread**.
2. In the first card, choose the **Register**. You are offered only the registers you can use for this kind, with the one you used last at the top. Then choose the **Document type** (one of that register's types) and the **Source**.
3. Write the **Description** and, if needed, the **Notes**.
4. Pick the correspondent: type a CNP, a CUI or a name in **Search by CNP, CUI or name** and use **Choose** beside the right row. If the person or company is not in the directory yet, choose **New correspondent**. See [Correspondents](/dms/work/correspondents/).
5. Fill in the numbers the kind asks for. Incoming and for-information registrations take **Sender's number and date**, **Sender's date** and **Registered-mail number**. Outgoing registrations and replies take **Registered-mail number** and **Date sent**.
6. In **Documents**, drop the files or pick them with **Choose files**. **Add existing documents** links documents already in the DMS that you can read. For each file, the form asks for the type's fields, such as **Received on** for a petition.
7. In **Destination**, choose the units the kind requires and, if other units should get a copy, the **Secondary units**.
8. Choose **Register**. If something is missing or refused, the form shows a list headed "To fix before registering:", and nothing gets a number until it is fixed.

While a register is being taken over after an outage, the form says so above the fields ("The register … is being taken over from the emergency register: it takes no registration until the takeover is closed.") and **Register** cannot be pressed with that register chosen. Choose another register, or wait until the takeover is finished. See [Emergency register](/dms/work/emergency-register/).

![The form of a new incoming registration with the register, the type and the source chosen, the description written and the search offering one correspondent](../../../../assets/screenshots/dms-registry-form.png)

When you save, the registration's page opens with both numbers: "Registered as 12/03.11.2026 in Main register. And as UP-10/2026 in Urban planning register." The files upload after that, so a large file never holds up the number. If a file fails, add it again from the registration's page with **Upload files**.

![The page of a new registration with the note of its two numbers and the buttons Print the receipt and Another of the same kind](../../../../assets/screenshots/dms-registry-registered.png)

The DMS also tells the people the registration is for, in their Notifications: the head of the unit it is addressed to (everyone who holds a post in the unit when it has none) and, when the register names a person field, the person in that field. You are not told of your own registration.

**Print the receipt** makes a PDF with both numbers, the register, the date and time and a QR code, and the rows that the register's administrator chose: the kind, the type, the correspondent's name, the units and so on. A receipt never shows a CNP, an identity document or an address. A phone that reads the QR code shows the number, the date and time, the sender, a short description and, when your installation has a public address, a link to the registration. **Another of the same kind** opens a fresh form with the same register, type and source.

**Print the label** opens **Print labels** and saves a PDF of labels carrying the registration's QR code. Stick one on the paper letter before it is scanned. See [Print labels](/dms/work/registry-lists/#print-labels).

### Register from a document

You can also start the form from a document you already have:

- On the document's page choose **Register**. You see it when you may register in some register and the document is not archived.
- When you upload one file from a library folder, tick **Register after upload** in the dialog. The dialog stays open while the file uploads, and the form opens as soon as it is done. If the upload fails, the dialog says why and the form does not open. If you close the dialog first, the file still uploads but the form does not open. The box is not shown for several files at once, or when you may not register.

The form opens with the document already in the **Documents** card. When you choose the register, and again whenever you change it, the description, the correspondent, the sender's number and the sender's date are filled in from the document's metadata, as far as the administrator of the register said which metadata fills which field ([Take from the document's metadata](/dms/admin/registers/#take-from-the-documents-metadata)). Without that, the description starts as the document's title. A field you typed is never overwritten: changing the register refills only the fields you have not touched. When the document names a correspondent that the directory cannot match with certainty, the search box starts with that name. Nothing is numbered until you choose **Register**, and you can change everything before.

## The page of a registration

The header shows the registration's number or numbers, its kind and status, and the buttons you are allowed to use: **Reply** (on an incoming registration), **Add to the thread**, **Correct**, **Cancel the registration**, **Print the receipt** and **Print the label**. Below come the cards **Registration**, the correspondent (**Origin** or **Addressee**, as saved), **Destination**, **Parties** (for an outgoing registration, a reply, or any registration that has parties), **Documents**, **Metadata** and **Notes**, with **Correspondence thread**, **Comments** and **Changes** on the right. If the correspondent's directory entry has changed since, the card says "The directory's data changed since." When the register has columns of document metadata, the **Metadata** card lists what the registration kept of them, each under its column's heading, as it was when the registration was made. A later change of the document does not change it. A registration entered from paper after an outage shows **Offline** beside its number and the line "Taken over from the emergency register on {date} by {name}". Its number, date and hour are those written on paper ([Emergency register](/dms/work/emergency-register/)). A registration taken over from an earlier registry system shows **Migrated** beside its number and the line "Taken over from the earlier system on {date} by {name}". Its number and date are those of the earlier system, and it starts no Keel process. Its documents are the ones the migration filed with it ([Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system)). When the paper of the registration was handed over, the card **Physical handovers** lists every handover it was in (not the cancelled ones), newest first, each with its number, its receiver and its state, and a link when you may open it ([Physical handovers](/dms/work/physical-handovers/)).

![The page of an incoming registration with its correspondence thread: the registration, its reply and a later incoming one](../../../../assets/screenshots/dms-registry-thread.png)

### Documents

![The Documents card of a registration: a file with Open, Download, Download with the number and Remove from the registration](../../../../assets/screenshots/dms-registry-documents.png)

- **Open** and **Download** give you the file exactly as stored.
- **Download with the number** gives you a copy of a PDF with the registration's number stamped on its first page. The copy is made on request and not kept, and the stored file is never changed. Files that are not PDFs, encrypted PDFs and signed files get no numbered copy (on a signed file, the stamp would break the signature). Download the original and the receipt instead. A document that is in several registrations has a numbered copy from each of them, with that registration's number, and the [document's page](/dms/work/document-page/) offers the ones you may read.
- **Remove from the registration** asks for a reason. The line stays on the page, showing who removed the document, when and why.
- **Upload files** and **Add documents** add more. A registration holds at most 100 documents. A document can belong to one registration in each register, when the registers allow it ([Documents in several registers](/dms/admin/registers/#documents-in-several-registers)).
- A document deleted through a selection shows as "Document eliminated" with the date.

A registration entered from paper after an outage has no file yet: add its scan here with **Upload files** or **Add documents**.

Uploaded files go to the register's folder. If the register has no folder, the DMS tells you, and an administrator sets one in **Registers**. See [Registers and address lists](/dms/admin/registers/).

### Who reads the documents

While a registration is active, people in the units it names can read its linked documents, even from a folder that is not theirs, as long as they could read documents of that type. This loan is read-only: they cannot edit, comment on, move or sign the documents. It ends when the registration is cancelled, when the document is removed from the registration, or when the document is deleted. Beside such a document, the registration's page says "You read it because the registration lends it to your unit."

The document's own page shows which registration holds it.

![The page of a registered document: the line Registered as 3/03.11.2026 (UP-3/2026) under the header](../../../../assets/screenshots/dms-registry-document-line.png)

### The thread

Every registration belongs to a thread. A reply joins the thread of the incoming registration it answers, and any other kind can join a thread through **Add to the thread**. The **Correspondence thread** card lists the thread's registrations in order and marks the one you are on. Any you cannot read show only as "A registration you cannot read."

### Comments and notes

Write a remark under **Comments** and choose **Add the comment**. A comment can be 1 to 2,000 characters long and cannot be changed afterwards. You can edit the **Notes** card in place with **Edit**.

### Correct a registration

Choose **Correct** to change the description, the correspondent, the units, the sender's numbers or the registered-mail number. Write the **Reason for the correction** (3 to 500 characters). The **Changes** card keeps every correction: who made it, when, which fields it touched and why.

![The dialog Correct registration with the description changed and the reason written](../../../../assets/screenshots/dms-registry-correct.png)

A correction that changes the unit tells the new unit, as a registration does.

You cannot correct the kind, the register, the type, the numbers or the registration a reply answers. If one of these is wrong, cancel the registration and register the document again. If someone changed the registration while you had it open, the DMS tells you who ("The registration was changed meanwhile by …"), and you redo your correction on the updated version.

### Cancel a registration

**Cancel the registration** is available to people who hold **Cancels registrations**. The dialog asks for the **Decision** (at least 10 characters) and the **Order** that puts it into effect.

![The dialog Cancel registration 12/03.11.2026 with a decision and an order written](../../../../assets/screenshots/dms-registry-cancel.png)

Its numbers stay used and are never given to another registration. The documents stay in the DMS and can be registered again. A cancelled registration cannot be replied to, corrected or used to add to its thread. In the list it is struck through and marked **Cancelled**, and its page gains a **Cancellation** card showing who cancelled it, when, the decision and the order.

## Parties and postal documents

A registration that goes out, or that answers, may be addressed to several **parties**: an authority, the other side, an intervener, a court. The **Parties** card lists them in the order they were added, and offers **Add a party**. Without parties it says **No party added yet.**

- **Add a party**: search the directory of correspondents (**Search the directory**), choose one, choose the **Role** (the roles your administrator offers) and save. A correspondent is a party once on a registration. The party keeps the name and address as they were when you added it, so a later change in the directory does not change a letter already made.
- A party's **Registered-mail number** and **Day sent** (not in the future) are set with **Edit**. **Remove** takes the party off. Nothing about parties changes on a cancelled registration.
- Whoever may correct the registration may add, change and remove its parties.

### Postal documents

**Postal documents** on the card makes one document for each party you choose:

1. Choose the template, the role (or all the parties) and tick the parties that get a letter. At least one, at most 50.
2. Choose **Make the documents**.

Each document is filled with that party's name, address and role and the registration's number, date and description, filed with the registration in its register's folder, and left as a draft that you read, change and sign. The documents are in the template's own format, Word or Excel; no PDF is made here. A registration holds at most 100 documents: when the documents it already holds and the parties you chose would pass that, the DMS refuses before it makes anything. The shipped set has three postal templates for this: a letter to a party, a covering letter and a confirmation of receipt ([Generating documents from templates](/dms/work/templates/)).

### Address labels

**Address labels** prints a PDF of labels for the parties you choose: the name, the lines of the address and the registered-mail number when it is set. Choose the **Label size** (the same A4 sheets and rolls as for the registration labels), the **First free label** on a sheet, and 1 to 10 **Copies** of each party's label. At most 240 labels are printed at once. These labels carry personal data, unlike the registration labels, which carry none. Each print is recorded.

### The postal docket

**Postal docket** on the list of registrations prints the day's docket (borderou de predare la poștă), a PDF for the post office. Choose the **Day**, and if you wish part of a **Registered-mail number** or of a **Recipient**'s name (accents and capitals ignored). The PDF carries the institution's name and the day, a numbered row for each item sent that day with the columns **Nr.**, **Număr recomandată**, **Destinatar**, **Adresa** and **Înregistrare**, and lines for the signatures of the person who hands the mail over and of the one who receives it. It lists only registrations you may read, never a cancelled one, up to 2,000 rows. If nothing was sent that day with these filters, the DMS says **No postal item on the chosen day with these filters.** A day in the future is refused.

## A registration made by capture

A scanner, a watched folder, a mailbox or the upload page may register what arrives, without anyone opening the form ([Capturing documents](/dms/work/capture/)). The registration is the same as one you make: it has its number, its documents and its thread. Its **Changes** card says who made it: the person who filed the document, or the person the capture's flow files as. For a message, the source is **E-mail** and the description is the subject. When the flow is set to, the sender gets an e-mail that the document is registered, with the same receipt you print. It is never sent to a mail system or to the mailbox's own address. When a capture cannot decide by itself, for instance because it has no correspondent or the person has no right in the register, it waits in the inbox and says why. A registration you make by hand for that document settles it.

## When something is refused

| What the DMS says | Why | What to do |
|---|---|---|
| You cannot register this kind of document in any register. | No register of a unit where you hold **Registers documents** takes this kind. | Ask your administrator for the right, or for a register that takes it. |
| The register "…" does not accept documents of the type "…". | The register has a fixed list of types. | Choose one of its types or another register. |
| The register "…" does not accept registrations of the kind …. | The register was set up for other kinds. | Choose another register. |
| The register "…" is not active. | An administrator switched it off. | Choose another register, or ask for it to be switched on. |
| The document "…" is already in registration …. | A document is in one registration of each register. | Remove it from that registration first, or cancel that registration. |
| The document "…" is already in registration …, and the register "…" does not accept documents from its register. | The document is registered in another register, and the register you chose does not take documents from it. | Choose a register that does, or ask your administrator to add the other register under **Accepts documents from**. |
| A registration holds at most 100 documents. | The limit is reached. | Register the rest in a second registration of the same thread. |
| The registration was changed meanwhile by …; reload the page and make the correction again. | Someone corrected it while you had it open. | Reload the page and correct again. |
| Write the decision (at least 10 characters) and the order or instruction that gives effect to the cancellation. | The cancellation needs both. | Fill in both fields. |
| The registration does not exist or you may not read it. | The link is wrong, or no unit you hold a right in is named by it. | Ask the person who registered it. |
| The register "…" is being taken over: it takes no new registrations until the emergency numbers are taken over. | After an outage the registry is entering the registrations it wrote on paper, and they come first. | Wait until the takeover is finished, or register in another register. See [Emergency register](/dms/work/emergency-register/). |

## Mailing a reply

For a **Reply** or an **Outgoing** registration whose correspondent has an e-mail address, the page of the registration has an **E-mail** section with a switch: **Send to the correspondent by e-mail when the document is approved**. While it is on, the document goes to the correspondent as an attachment, in the version current when it is approved, and the section shows **Sent {date} to {address}**. If it cannot go (no address, no mail server) the section says why and nothing else is held up.

It goes once for each version: a Keel flow that also mails the reply does not send it a second time. When the mail server has taken the message, the registration's **Source** becomes **E-mail** and its **Date sent** is filled in by the DMS, as a correction with the reason "Trimis pe e-mail de DMS." (sent by e-mail by the DMS).
