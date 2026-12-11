---
title: Personal data and the reason for access
sidebar:
  label: Personal data
---

For everyone who opens documents: how to spot a document with personal data, when the DMS asks why you are opening it, and who classifies documents. Pages for data protection staff come at the end.

## What you see

A document that holds personal data has a **Personal data** pill beside its title. Its **Metadata** tab ends with a **Personal data** card showing the level, the categories of data and the purpose, and where each comes from: the document's type, its dosar, a person's classification or the automatic detection. For a document the detection marked, the card says "Detected automatically on" and the date, with "it waits for a person to confirm it" until someone does, and then "Detected automatically; confirmed by" their name and the date.

![A document with the Personal data card: contact data, answering petitions](../../../../assets/screenshots/dms-pd-document.png)

To open such a document you need the **Access to documents with personal data** permission, which the built-in Standard user role includes. Special categories, such as health data, also need **Access to documents with special data**.

## Detected automatically

The DMS can read a document's text when it is filed and look for personal data in it: a CNP, an identity card number, the zone of an identity document, an IBAN, an e-mail address, a phone number, an address, and any other pattern your administrator keeps. It also runs again when a new version is saved. A CNP whose control digit is wrong is not counted. When the findings reach the score the administrator set, and automatic marking is on, the document is marked in the name of the person who switched automatic marking on, with the categories of the patterns that fired. Automatic marking is off until an administrator switches it on. Until then the scan only records what it found, and a person decides.

The scan keeps how many times each pattern was found and never the value found, so the card shows "CNP (cod numeric personal): 2" and not the number.

Under the categories, the block **Found by the automatic scan** lists the patterns that had matches, the score against the threshold and what became of the scan: the document was marked, the score was reached but automatic marking is off, the score was not reached, the document already held the categories, a person's classification stood, or the file has no text to scan. When the language model has not answered yet, or could not be asked, the block says so. The result of the patterns stands either way.

If you hold **Classifies a document's personal data**, each finding has **Confirmed** and **Rejected**. Their names say which pattern they are for, such as "Confirm CNP". Choose for as many findings as you like and press **Save the verdicts**:

- Confirming a finding keeps the categories it named, and the card says "Detected automatically; confirmed by" your name and the date.
- A category the detection marked is taken back only when every finding that names it was rejected. A finding you left without a verdict keeps its category. Rejecting every finding takes back all the detection marked, and the document inherits its classification again.
- On a document nobody has classified, because automatic marking is off or the score was not reached, confirming a finding adds the categories it names to the document in your name.
- A rejection holds on that document: a new scan of the same version does not bring the finding back unless the document now holds more of the same data. **Scan again** queues a new scan of the current version that forgets what was rejected on this document, and the result shows when it is done.
- Rejections also teach the pattern. When people reject a pattern on enough documents of one type (the setting **Rejections before a type learns**, 3 unless changed), that pattern needs more matches on that type before it marks another document. Your administrator can make a pattern forget what it learned.

Your own classification always wins. The detection never changes a classification a person set and never removes a category you chose: where someone already classified the document, the scan only lists what it found. A reader who may not classify sees the findings and the verdicts without the buttons. The **History** tab shows a marking the detection made as "Classified by the automatic detection".

To find these documents, the **Filters** card of the search has **Detected automatically**, and the search box takes `date_personale:detectat` and `date_personale:neconfirmat` ([Search](/dms/work/search/#filters)).

## The reason for access

For some categories, the DMS asks you to write down why you are opening the document. Your reason goes into the audit log, where the data protection officer can see it, and it covers that document for 8 hours. Type it in **Reason**, add a registration number or reference if you have one, and press **Open the document**.

![The Reason for access dialog over a petition that holds health data](../../../../assets/screenshots/dms-pd-reason.png)

## Classify a document

A document usually inherits its personal-data classification from its type and its dosar. People who hold **Classifies a document's personal data** can change it, and what they set always wins over what the automatic detection marked. Choose **Change the classification**, then pick **Inherited (from type and dosar)**, **No personal data** or **Holds personal data**. Tick the categories and the processing purpose, write the **Reason for the change** and press **Save the classification**.

![The classification dialog: Holds personal data, the Health data category and a reason](../../../../assets/screenshots/dms-pd-classify.png)

## For the data protection officer and administrators

**Archive** › **Personal data** has the tabs **Register**, **Documents**, **Reasons for access**, **Categories** and **Purposes**, and, for people who hold **Manages the personal-data categories, the purposes and the defaults**, **Detection**.

- **Register** lists each category with the types, entries and documents that hold it. **Download the register (XLSX)** saves it as a spreadsheet.
- **Reasons for access** lists who opened which document, why, when, and how long the reason stays valid. The data protection officer cannot read the documents themselves, so each one shows as "Document you cannot open".
- **Documents** counts the documents the detection marked (**Detected automatically**) and those no person has confirmed yet (**Detected, not confirmed yet**), and each count opens the search for them.
- **Categories** and **Purposes** are the lists that classifications draw from. An administrator who holds **Manages the personal-data categories, the purposes and the defaults** can add, rename and remove them, and decide which categories require a reason.

![The Register tab of Personal data](../../../../assets/screenshots/dms-pd-register.png)

![The Reasons for access tab: who opened what and why](../../../../assets/screenshots/dms-pd-reasons.png)

![The Categories tab: ordinary and special categories and whether a reason is required](../../../../assets/screenshots/dms-pd-categories.png)

### The Detection tab

The tab holds the settings of the automatic detection and its patterns.

- **Scan documents for personal data** switches the scan on or off.
- **Mark documents automatically** decides whether a scan that reaches the score marks the document. It is off until someone switches it on, and the page then says "Marking is off: documents are scanned and what was found is kept, but no document is marked." Saving the setting makes you the person the marking is made in the name of: the page says "Marks in the name of" and your name, and each marking is recorded in that person's name.
- **Ask the language model too** sends the start of a document, the first 12,000 characters, that the patterns did not mark. A document with special categories is never sent. It does nothing if no language model is set up for the installation.
- **Threshold** is the score that marks a document (1 to 100): the weights of the patterns that fired are added.
- **Rejections before a type learns** is how many rejections of a pattern on one type of document make the pattern ask for more matches there (2 to 20).
- **Allowed values**, one per line, are the institution's own address, phone, e-mail or IBAN: they are never counted as personal data, by the scan or by an anonymization.
- **Patterns** lists each pattern with its **Category**, **Weight**, **Matches needed**, **Replacement** and **On**, and what people's verdicts taught it, such as "On Contract: 4 matches (3 rejected)". The shipped patterns can be changed and switched off, not deleted. **Add a pattern** writes one of your own. **Forget what was learned** takes back every verdict given on a pattern's findings, on every type and every document.
- **What a name is replaced with** sets what an anonymization writes for **A party**, **A correspondent** and **A text added by hand**: **A label** or **Initials**.
- **Scan every document** queues a scan of the current version of every document whose text has been read, up to 10,000 at a time. When it says "More documents are left: press again.", press it again.

The scans keep counts per pattern, never the values found. What the language model receives is the first 12,000 characters of a document the patterns did not decide, never one with special categories. When a person anonymizes a document, the text of that document goes to the model in up to 20 pieces of 12,000 characters, a document with special categories included, because a person asked for that one ([Anonymizing documents](/dms/work/anonymization/#what-is-replaced)).

A document type or a nomenclator entry can carry a default classification, so documents are classified as soon as they are filed. See [Document types](/dms/admin/document-types/).

![A document type with its personal-data defaults and its list of categories](../../../../assets/screenshots/dms-types-permit.png)
