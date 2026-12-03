---
title: Personal data and the reason for access
sidebar:
  label: Personal data
---

For everyone who opens documents: how to spot a document with personal data, when the DMS asks why you are opening it, and who classifies documents. Pages for data protection staff come at the end.

## What you see

A document that holds personal data has a **Personal data** pill beside its title. Its **Metadata** tab ends with a **Personal data** card showing the level, the categories of data and the purpose, and where each comes from: the document's type, its dosar or a person's classification.

![A document with the Personal data card: contact data, answering petitions](../../../../assets/screenshots/dms-pd-document.png)

To open such a document you need the **Access to documents with personal data** permission, which the built-in Standard user role includes. Special categories, such as health data, also need **Access to documents with special data**.

## The reason for access

For some categories, the DMS asks you to write down why you are opening the document. Your reason goes into the audit log, where the data protection officer can see it, and it covers that document for 8 hours. Type it in **Reason**, add a registration number or reference if you have one, and press **Open the document**.

![The Reason for access dialog over a petition that holds health data](../../../../assets/screenshots/dms-pd-reason.png)

## Classify a document

A document usually inherits its personal-data classification from its type and its dosar. People who hold **Classifies a document's personal data** can change it. Choose **Change the classification**, then pick **Inherited (from type and dosar)**, **No personal data** or **Holds personal data**. Tick the categories and the processing purpose, write the **Reason for the change** and press **Save the classification**.

![The classification dialog: Holds personal data, the Health data category and a reason](../../../../assets/screenshots/dms-pd-classify.png)

## For the data protection officer and administrators

**Archive** › **Personal data** has the tabs **Register**, **Documents**, **Reasons for access**, **Categories** and **Purposes**.

- **Register** lists each category with the types, entries and documents that hold it. **Download the register (XLSX)** saves it as a spreadsheet.
- **Reasons for access** lists who opened which document, why, when, and how long the reason stays valid. The data protection officer cannot read the documents themselves, so each one shows as "Document you cannot open".
- **Categories** and **Purposes** are the lists that classifications draw from. An administrator who holds **Manages the personal-data categories, the purposes and the defaults** can add, rename and remove them, and decide which categories require a reason.

![The Register tab of Personal data](../../../../assets/screenshots/dms-pd-register.png)

![The Reasons for access tab: who opened what and why](../../../../assets/screenshots/dms-pd-reasons.png)

![The Categories tab: ordinary and special categories and whether a reason is required](../../../../assets/screenshots/dms-pd-categories.png)

A document type or a nomenclator entry can carry a default classification, so documents are classified as soon as they are filed. See [Document types](/dms/admin/document-types/).

![A document type with its personal-data defaults and its list of categories](../../../../assets/screenshots/dms-types-permit.png)
