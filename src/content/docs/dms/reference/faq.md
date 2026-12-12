---
title: Surogate DMS FAQ
sidebar:
  label: FAQ
---

Short answers for when a message or an empty screen in the DMS leaves you wondering what happened.

<!-- faq -->

## Signing in and seeing documents

### I signed in and I see no folder
Your account exists, but either nobody has given you a role yet or your role does not cover that folder. Ask your administrator for a grant. See [Roles and permissions](/dms/admin/roles/).

### Why is Upload missing?
You see the **Upload** button only in folders where you may file documents, and never in a closed dosar. Likewise, **Import** under **Documents** appears only for people who may file documents.

### Why is a page missing from my sidebar?
The sidebar lists only the pages your roles allow. See [Sign in and find your way](/dms/work/sign-in/).

### The sign-in page says my account is deactivated
An administrator deactivated it, so ask them to turn it back on. The other sign-in messages are explained in [Sign in and find your way](/dms/work/sign-in/).

## Working with documents

### Why can I not validate this document?
Before you can validate a document, it needs a type and every required field of that type. The page tells you what is missing.

### Why can I not edit or add a version?
You can edit a document only while it is a draft or validated, and only if nobody else has it checked out. See [The life of a document](/dms/work/lifecycle/).

### Why can I not archive this document?
You need the permission to archive, and the document's file must have passed its reception check. A document that failed shows **Not accepted**, and its **Archive** tab says why. An electronic archivist can still accept it into the archive by writing down a reason.

### Why does a document ask me for a reason?
It holds a category of personal data that requires a reason for access. Whatever you write goes into the audit log. See [Personal data](/dms/work/personal-data/).

### Why is **Anonymization verified** greyed out?
It is on only when nothing is left to replace and every change you made was sent. The page says how many places of the anonymized file still hold a text that is not kept. Add the text and press **Run again**, or press **Keep** on a line that should stay as it is. See [Anonymizing documents](/dms/work/anonymization/#confirm).

### Why can I not publish this decision?
Its type is set to **Anonymize before publishing**. Anonymize the document, look at both files and press **Anonymization verified**, then publish. If the page says the anonymized version or the title still holds data, anonymize again or change the title. A new version saved after the confirmation needs a new anonymization. See [The life of a document](/dms/work/lifecycle/#rules-for-every-step).

### Why do I not see a document in a search or a collection?
Search and collections show only the documents you may read. To see documents with personal data, you also need the permission **Access to documents with personal data**.

### Why does the signed scan say it differs?
The DMS reads the scan's text and compares it, word by word, with the approved copy. It ignores line breaks, capitals, accents, a misread letter in a long word and a stamp or a footer, and counts the words that only one of the two has. When the two numbers together reach 8 words (or the limit your administrator set), the pill says **Differs from the approved copy**. Choose **See the differences** to read both texts. A page may have been swapped, or the scan may be a poor one: add a better scan, or ask the people who signed. One changed figure stays below the limit, so the pill helps but proves nothing. See [Add the signed scan](/dms/work/versions/#add-the-signed-scan).

### Why is **Download** missing?
The document's type holds printing and downloading until the document is approved, and you are not one of the people who prepared it. The page says "Printing and downloading open after approval." Ask someone who made the document or saved a version of it, or wait for the approval. A person who was asked to sign the document can download it while that request is open. See [The document page](/dms/work/document-page/#the-viewer).

### Why was my document archived by itself?
Its type archives documents automatically a number of days after approval, publication or the closing of the dosar. The **History** tab shows the step as automatic. See [The life of a document](/dms/work/lifecycle/#archived-by-the-system).

### Why can I not delete this dosar?
It has a physical record: a location, movements or a handover of its paper. The record is kept for good, so the dosar stays. See [Physical archive](/dms/archive/physical-archive/#where-a-dosar-is-kept).

### Why did I get an e-mail from the DMS?
It is a notification that also reaches your mailbox: a mention, a signature asked of you, a registration for your unit and so on. It says only what the line in the DMS says, with a link. To stop a kind, open **Notifications** and switch it off under **By e-mail**; it stays in your list.

### Why do I keep getting a reminder?
A signature request with a due date waits for you. The reminder comes every day from a few days before the due date until you sign or refuse. Open the document on its **Signatures** tab and answer.

### The signing app is not found
The app is not started or not installed on this computer. Start it from the Start menu, or ask your IT department to install it. If the page says the app is too old, ask for an update; if it says the connection key is missing, press **Connect this computer** again. See [Sign with the signing app](/dms/work/signing-app/#when-something-does-not-work).

### My certificate is not accepted
The first time you sign with a certificate, tick **This certificate is mine** after you check that it is yours. An expired, revoked or untrusted certificate is refused by the check, and the dialog says why. See [Sign with the signing app](/dms/work/signing-app/#choose-the-certificate-and-sign).

### Can the DMS write a letter for me?
Yes, from a template. Choose **Generate from a template** on a document, on a registration or in a folder, fill in the fields and the DMS files the Word, Excel or PDF document as a draft. See [Generating documents from templates](/dms/work/templates/). Without a template for your letter, ask your administrator ([Document templates](/dms/admin/templates/)).

## The registry

### I do not see the Registry section
The section appears once you hold at least one of these permissions: **Sees registrations**, **Registers documents**, **Cancels registrations** or **Manages the registers**. Ask your administrator for a grant. See [Registers and address lists](/dms/admin/registers/).

### Can I change a registration number?
No. A number never changes, and it is never reused for another registration, even after a cancellation. If the kind, the register or the type is wrong, cancel the registration and register the document again. See [Registering documents](/dms/work/registry/).

### Why does **Download with the number** give a message?
The DMS makes a numbered copy only of a PDF that is unencrypted and unsigned, because stamping the first page would break a signature. For other files, download the original and the receipt instead.

### Where do I see what is addressed to my unit?
In **Registry** › **For my unit**. It lists the registrations addressed to every unit where you hold a position in the org chart. See [Finding registrations](/dms/work/registry-lists/).

### Why can I not confirm this handover?
It was handed to someone else, or you handed it over yourself: the person who hands paper over never confirms it to another. For a unit, only its head confirms, or anyone holding a post in it when it has no head. A read-only account confirms nothing. See [Physical handovers](/dms/work/physical-handovers/#confirm-the-receipt).

### Why can I not register in this register?
If the form says "The register … is being taken over from the emergency register", the registry is entering the registrations it wrote on paper during an outage. The register takes nothing of its own until the takeover is finished: wait for it, or choose another register. If there is no such message, see [When something is refused](/dms/work/registry/#when-something-is-refused). See [Emergency register](/dms/work/emergency-register/).

### Why does an offline registration have an older date than the ones after it?
Its number was reserved before the outage, and its date and hour are the ones written on paper, not the day it was entered in the DMS. The registration's page says when it was taken over from the emergency register. See [What an offline registration looks like](/dms/work/emergency-register/#what-an-offline-registration-looks-like).

### Why does a migrated registration have no Keel process?
It is history. A registration taken over from an earlier registry system starts nothing in Keel and tells nobody, even where a rule starts a process for each new registration. The cases of dosare that are still open are made in Keel, and the migration links the documents of their dosare to them. See [Migration from an earlier system](/dms/admin/registers/#migration-from-an-earlier-system).

### Why are some numbers of an old year missing?
The earlier system did not give them, or the file did not carry them. A migration takes the numbers it is given and only warns of a gap. Its page shows, for each register and year, the first and last number taken over and how many.

## Capture

### I do not see the Capture section
You see **New capture** and **My captures** if you hold **Uploads documents** somewhere, or **Process captures**. You see **To process**, **To validate** and **Separator sheets** only if you hold **Process captures**. Ask your administrator for a grant. See [Capturing documents](/dms/work/capture/).

### Why is To process empty or missing?
It lists captures from the channels of units where you hold both **Process captures** and **Access to documents with personal data**. Ask your administrator for both, in the channel's unit. **To process** also lists the captures you sent or printed yourself, and **My captures** lists only those.

### Why did my scan not split?
There are three likely reasons. A signed or password-protected PDF is never cut. A sheet from a profile that has been switched off stops the capture, with a message saying so. And a channel with **Separators** off reads the sheets but cuts nothing. See [Separator sheets and registration labels](/dms/admin/separator-sheets/).

### Why does a capture wait?
Look at the capture: a sentence on it says what is wrong and what to do. See [Processing captures](/dms/work/capture-inbox/#when-a-capture-waits).

### Where are the captures of my printer?
Your own printer's captures are in **Capture** › **My captures**. A unit's printer sends its captures to **To process** instead.

### Can capture find a firm's data by its CUI?
Yes, when your administrator has made a connection to a source that holds it. A template field can look the CUI up and fill other fields, such as the name and the address, from the row it finds. The part shows where each filled value came from, and when the source has no row, has several, or does not answer, nothing is filled and you type the values. See [Capture connections](/dms/admin/capture-connections/) and [Capture templates](/dms/admin/capture-templates/#fill-other-fields-from-a-connection).

## What the DMS does not do

A few things the DMS does not do:

- editing the older Office formats (`.doc`, `.xls`, `.ppt`, `.odt`) in the browser, two people editing one file at once, and printing from the viewer;
- deleting a document that is past Draft, or a draft that was ever used (registered, signed, asked to sign, in a Keel flow): such a document is archived, and dosare are deleted together after a selection. A draft nothing holds is deleted by a person who may delete drafts ([Deleting a draft](/dms/work/document-page/#deleting-a-draft));
- following a document and a page of shared documents. Sending a document by e-mail, as an attachment or as a link that expires, does exist ([Send by e-mail](/dms/work/document-page/#send-a-document-by-e-mail));
- approval workflows of its own (a flow that spans people and systems runs in Keel: see [Workflows and cases with Keel](/dms/work/workflows/));
- scanning from the program of a scanner on your computer (TWAIN and WIA), printing labels in the language of a label printer (the DMS makes PDFs), and printing to the DMS printer from a phone (photograph the pages with **New capture** instead);
- creating accounts, setting passwords or a second factor: sign-in belongs to your institution's sign-in service.

## Pages for IT teams

The **API integration** page under **Administration** is for the IT team that connects other systems to the DMS, and this guide does not cover it. The guides for installing, updating and running the DMS are described on [Guides and API description for your IT team](/dms/admin/it-guides/). The **Keel integration** page is covered: see [Keel integration](/dms/admin/keel-integration/).
