---
title: Correspondents
sidebar:
  label: Correspondents
---

For staff who register documents: finding and adding the people, companies and institutions you correspond with, what the CNP and CUI checks mean, and how to change or deactivate an entry.

## The directory

A **correspondent** is the person, company or institution a registration comes from or goes to. The directory keeps one row for each, so the next time you register something from them you can find them with a search. A registration keeps a copy of the correspondent's details as they were when you saved it. If the directory row has changed since, the registration's page says "The directory's data changed since." The correspondents that a migration from an earlier registry system made or found, by their CNP or CUI or by the earlier system's own code, are in the directory like the others, and a migration never changes a row that was already there.

## Find a correspondent

In the registration form, type in **Search by CNP, CUI or name**. The DMS offers up to twenty rows. A CNP or CUI finds its exact row. A name finds every row with a word that starts with what you typed, ignoring case and accents. Use **Choose** beside a row to pick it, and **Change** to go back to the search.

**Registry** › **Correspondents** lists the whole directory.

![The directory of correspondents: a legal person, two institutions and a natural person, with the CNP shown as its last four digits](../../../../assets/screenshots/dms-registry-correspondents.png)

Search by name, CNP or CUI and choose **Find**. **Show deactivated correspondents too** adds the rows that were switched off. Opening a row shows its details and **This correspondent's registrations**. You can see the **Correspondents** page if you are allowed to register documents, manage the registers or see the personal-data register.

## Add a correspondent

Choose **New correspondent**, either in the directory or in the registration form, and pick the **Kind of correspondent**:

- **Natural person**: **Last name**, **First name**, **Personal number (CNP)**, and the identity document: **Identified by** (**Old identity booklet**, **Identity card**, **Provisional identity card** or **Electronic identity card**) with its **Series**, **Number**, **Issued by** and **Issued on**.
- **Legal person** and **Institution**: **Name**, **Tax id (CUI)**, **Trade register number** and the **Legal representative**.

Next comes the address: the **Country** and, for Romania, the **County**. Pick the **Locality** from the list, which only offers localities in the county you chose, or type in **Search the locality** when the list is long. Then add the **Street**, **No.**, **Bldg.**, **Entr.**, **Floor**, **Apt.**, the **Postal code** (six digits in Romania), **Other details**, and the **Mobile phone**, **Landline** and **E-mail**.

### What the checks say

The **CNP** has 13 digits, and the DMS checks its first digit, date of birth, county code, serial number and check digit. The **CUI** has two to ten digits, with or without `RO` in front, plus a check digit. When a check fails, the message tells you which one.

![The dialog New correspondent for a natural person, with a CNP that has a wrong check digit and the message beside it](../../../../assets/screenshots/dms-registry-correspondent-new.png)

Each CNP and CUI can appear in the directory only once. If you type one that is already there, the registration form offers you the existing row. Use it rather than creating a duplicate.

## Change and deactivate

Open a row and choose **Edit** to correct its details. In a registration form, **Correct the details** updates the row for this registration and future ones, while **Keep the details as they are** leaves it alone. Registrations already made keep the copy they were saved with.

Correspondents are never deleted. Someone allowed to manage the registers can **Deactivate** a row: it no longer appears in the form's search, and its existing registrations keep it. **Activate** brings it back.

## What is recorded

Creating, changing and opening a correspondent are recorded in the audit log by the row's id only, never by name, CNP or address. See [The audit log](/dms/admin/audit-log/).
