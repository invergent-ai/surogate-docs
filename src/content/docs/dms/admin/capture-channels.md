---
title: Capture channels
sidebar:
  label: Capture channels
---

A capture channel is a way for documents to reach the DMS: a web upload, a scanner's watched folder, a mailbox or a virtual printer. This page shows administrators how to set up each one.

## The Capture channels page

**Administration** › **Capture channels** lists the units' channels. You see it when you hold **Manage capture** for the whole institution (see [Roles and permissions](/dms/reference/roles/)). **Manage capture** shows you every channel's state, but not the captures themselves. A person's own channels, **My captures** and **My printer**, are not listed here.

![The Capture channels page: a web upload channel, a mailbox switched off, a watched folder and a virtual printer, with their units, states and the last read of the folder](../../../../assets/screenshots/dms-capture-channels.png)

The columns are **Name**, **Kind**, **Unit**, **State** (**Active** or **Off**), **Last read** and **Waiting** (how many of the channel's captures are waiting to be processed). **Last read** says "Not read yet" until a folder or mailbox has been read, then shows the time and how the read ended. **New channel** makes a channel, **Edit** changes one and **Test** tries it.

**Test** sums up what it found in one sentence, for example "Registry Office scanner: All is well." Channels that are off are not tested. When the sentence reports a problem, here is what to do:

| Sentence | What to do |
|---|---|
| The folder does not exist in the capture folder. | Make the folder, or correct the **Path in the capture folder**. |
| The path of the folder is not allowed. | Use one to four parts separated by `/`, each starting with a letter or a digit. |
| The server has no access to the folder. | Ask your operator to give the DMS access to the shared folder. |
| The channel has too many captures waiting; reading resumes when the queue empties. | Get the channel's waiting captures processed. |
| Signing in to the mailbox failed; check the user and the password. | Correct the **User** and the password, or the secret of Microsoft 365. |
| The mail server does not answer. | Check the **Host**, the **Port number** and the **Network**. |
| The certificate of the mail server is not trusted. | Add the **CA certificate (PEM)** of the server. |
| The DMS network does not allow the mail server. | Ask your operator to allow the server. |
| The folder of the mailbox does not exist. | Correct the **Folder read**. |
| Messages cannot be moved to the folders for taken and rejected messages. | Correct the two folder names, or give the mailbox the right to make folders and move messages. |

## Settings every channel has

Choose **New channel**, then the **Kind of channel**. You cannot change the kind or the unit afterwards.

![The first settings of the scanner: its unit, its default folder, automatic filing and the flow it runs](../../../../assets/screenshots/dms-capture-channel-steps.png)

| Setting | What it does |
|---|---|
| **Name** | A name no other unit channel already has. Case and accents do not count as a difference. |
| **Unit** | The unit whose people process the channel's captures. They need **Process captures** and **Access to documents with personal data** in that unit. |
| **Default document type** | Optional. The type offered for each part. |
| **Default folder** | Optional. The library folder offered for each part. It must be a library folder. |
| **Automatic filing** | The channel files its captures into the default folder on its own. The hint says "Captures file themselves, as the person who switches this on.", and afterwards "Files as {person}." The documents are filed as that person, with the access that person has at the moment of filing. If they lose the right, the capture waits. |
| **Flow** | The [capture flow](/dms/admin/capture-flows/) the channel's captures run, chosen from the flows that are switched on, or **No flow**. |
| **Active** | Whether the channel takes new files. A channel that is off takes none. |

A channel with a flow runs the flow's steps, using those steps' settings. If the flow is switched off, the channel goes back to its own settings, **Automatic filing** included. The channel's **Barcodes** and **Extraction** sections apply only when it has no flow; they are described [below](#barcodes-and-extraction).

## Web upload

A **Web upload** channel is a destination offered on the **New capture** page. People choose it under **Destination** to send files to the unit. It has one setting of its own, **One document by default**: whether a capture's files make a single document unless the person chooses otherwise. See [Capturing documents](/dms/work/capture/#send-a-capture).

## Watched folder

A scanner writes finished files into a shared folder, and the DMS takes each file once and turns it into a capture. Your operator connects the shared folder to the DMS and gives the scanner the right to write there, so ask them which folder is yours.

![The settings of the watched folder Registry Office scanner: the barcode and extraction sections, the folder it watches and how it waits for a file](../../../../assets/screenshots/dms-capture-channel-folder.png)

| Setting | What it does |
|---|---|
| **Path in the capture folder** | The folder to watch, as one to four parts separated by `/`. Two channels cannot watch the same folder, or one inside the other. |
| **Wait until stable (seconds)** | A file is taken once its size and time have stayed the same for this long. Set it higher than the longest pause your scanner makes while writing. |
| **Marker file .ready** | When this is on, a file `scan.pdf` is taken only once a file `scan.pdf.ready` sits beside it. Use it if your scanner can write such a marker. |
| **Keep in Preluate (days)** | The DMS moves each file it takes into a folder called Preluate, which it makes inside the watched folder, and keeps it there for this many days. |

The DMS leaves alone any file a scanner or office program is still writing, and any folder inside the watched folder. A file that is too large goes to a folder called Respinse, with a note beside it explaining why. The DMS makes both folders itself, so do not write in them.

If the folder cannot be read, the DMS tries again after a while. **Last read** shows how the last try ended.

## Mailbox

If your institution has this option, a channel can read a mailbox. The DMS signs in over IMAP, takes the new messages and makes a capture of each one. Ask whoever runs your mail server for the values below.

![A new mailbox channel for the Registry Office: the mail server, the sign-in and the folder it reads](../../../../assets/screenshots/dms-capture-channel-mailbox.png)

| Setting | What it does |
|---|---|
| **Host**, **Port number** | The mail server. The port is 993 unless you change it. |
| **Network** | **through the proxy** or **direct**. Your operator can tell you which one reaches your server. |
| **Sign-in** | **Password**, with the **User**, the **Mailbox address** and the password; or **Microsoft 365**, with the **User** (the address of the mailbox), the **Mailbox address**, the **Tenant ID**, the **Client ID** and the **Client secret**. |
| **Folder read** | The mail folder to read, `INBOX` unless you change it. |
| **Folder for taken messages**, **Folder for rejected messages** | Where a message goes once the DMS has made a capture of it, and where it goes when that failed. The DMS creates these folders if they are missing. |
| **Every (minutes)** | How often the mailbox is read. |
| **What becomes a document** | **The attachments** (each attachment is a part), **The message**, or **The message and its attachments**. |
| **CA certificate (PEM), if the server has no public one** | Needed only when the server's certificate comes from an authority the DMS does not know. |

Once saved, the password and the client secret are never shown again. The field stays empty, with **Set** beside it to show that one is stored. Type a new value to replace it, or leave the field empty to keep it.

Each message becomes one capture. If the DMS cannot open a message, for example because it is encrypted, the capture waits and says why.

**Register automatically.** A mailbox channel with no flow can still register what it files. Switch on **Register automatically** in the channel's form (only a mailbox has it) and fill in the same settings as the [Registration step](/dms/admin/capture-flows/#the-registration-step) of a flow: the register, the kind, the source, the type, the principal unit, where the correspondent comes from, and whether to send the receipt. The register must exist and be open when you save the channel. The registration is made after the filing, whoever files, and a channel that has a flow follows the flow's steps and not these. The receipt goes only to a capture that has a sender, so only to one that came by a mailbox: the sender gets an e-mail with the registration's receipt attached. For Microsoft 365, the mailbox must first be set up for the application in Microsoft's own administration pages. Go through Microsoft's current instructions with the person who runs your Microsoft 365.

## Virtual printer

A **Virtual printer** channel gives a unit a printer that any program can print to, and whatever is printed becomes a capture for the unit. Its only setting of its own is the **Location**, which people see when they add the printer to their computers.

When you make the channel, and each time you choose **Renew the address** in its **Edit** dialog, the dialog shows the printer's address once, in two forms: one for macOS and Linux, and one for Windows that starts with `https`. Copy both straight away and give them to the people who will add the printer. The address is the printer's only credential, so anyone who has it can print to it. If it is lost or leaks, choose **Renew the address**. The old address stops working at once, and everyone has to add the printer again.

People add it the same way as [My printer](/dms/work/capture/#my-captures-and-my-printer), with the same steps for Windows, macOS and Linux. A unit's printer files into the unit's inbox, **To process**. A person's own printer belongs to them, and its captures land in **My captures**.

## Barcodes and extraction

The channel form ends with two sections that apply only to a channel with no flow. A flow has the same settings in its own steps.

**Barcodes** has three settings, described in full in [Separator sheets and registration labels](/dms/admin/separator-sheets/).

- **Separators**: a separator sheet cuts the batch into documents.
- **Registrations**: a registration label starts a document linked to that registration.
- **Blank pages**: which blank pages to leave out: **After separator sheets**, **All** or **None**.

**Extraction** reads the data of a form with a [capture template](/dms/admin/capture-templates/).

- **Read the data with a template** switches it on.
- **Template**: **Automatic**, or one template that is active and published.
- **Required**: a capture that no template fits stops and waits for a person.
- **Validation by a person**: **Never**, **When it does not conform** or **Always**. A part with a handwritten field is always checked by a person.

## Before real use

Before the first real batch, run through these checks once for each channel, on the real equipment.

1. Choose **Test** on each channel and read the sentence.
2. For a scanner, scan a long batch and check that no capture holds only part of it. If one does, switch on **Marker file .ready** or raise **Wait until stable (seconds)**.
3. For a mailbox, send it a message with two attachments and check that two parts appear.
4. For a printer, add it on a Windows, a macOS and a Linux computer, print a long document and check the pages and their order.
5. Print the separator sheets, scan a test batch with one sheet upside down, and check that every document starts on the right page. See [Separator sheets and registration labels](/dms/admin/separator-sheets/).
6. Try each template on a filled test form, and each flow on test captures, before you switch them on. See [Capture templates](/dms/admin/capture-templates/) and [Capture flows](/dms/admin/capture-flows/).
