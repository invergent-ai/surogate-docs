---
title: Surogate DMS quickstart for administrators
sidebar:
  label: Quickstart for administrators
---

This page turns a new installation into one your staff can use. With your institution's data at hand, it takes about an hour.

You set up the org chart, the people, the nomenclator, the folders, the document types and the roles, in the order the DMS needs them.

The screenshots come from Example City Hall, a demo institution with made-up people and documents. You play Elena Marin, the first administrator.

You need:

- the sign-in details of the first administrator. Your operator makes you the first administrator, and also sets up your staff's accounts, the institution's name and the internal certificate authority;
- the list of your units and positions, and the e-mail addresses of your staff;
- the nomenclator the National Archives approved for your institution, as an Excel file, with its approval number and date.

## 1. Sign in

Sign in with your e-mail address and password. On a new installation, **My desk** is empty and the sidebar shows the **Archive** and **Administration** sections.

![My desk of the first administrator on a new installation](../../../assets/screenshots/dms-desk-first-admin.png)

## 2. Build the org chart

Open **Administration** › **Org chart**. In the panel on the right, add the **Unit types** your institution uses, for example Directorate, Department and Office.

![The Org chart page with the unit types and no units yet](../../../assets/screenshots/dms-org-unit-types.png)

Press **New unit at the top level**, name the unit, choose its type and, if you like, give it a short code. Each unit has a menu where you add its subunits and positions. See [The org chart](/dms/admin/org-chart/).

## 3. Add the people and name the holders

Open **People**, press **Add a person** and enter an **Email address** and a **Display name**. The person shows as "Pending" until they sign in for the first time.

![The Add a person dialog](../../../assets/screenshots/dms-people-add.png)

Back on the org chart, open a position's menu, choose **Holder…** and pick the person who holds it.

![Choosing the holder of the position Secretary General](../../../assets/screenshots/dms-org-holder.png)

When you are done, the chart shows every position with its holder, or "Vacant" where there is nobody.

![The whole org chart with positions and holders](../../../assets/screenshots/dms-org-chart.png)

## 4. Put the nomenclator in force

Open **Nomenclator**. A new installation does not have one yet.

![The Nomenclator page before any edition](../../../assets/screenshots/dms-nomenclator-empty.png)

Press **Import an edition**, choose the Excel file and give the edition a name. If the DMS could not match a compartment to a unit, choose the unit yourself. Fill in the **Approval number** and **Approval date**, and press **Put in force**.

![The dialog asking for confirmation before edition 2026.1 is put in force](../../../assets/screenshots/dms-nomenclator-force.png)

![Edition 2026.1 in force, with its entries](../../../assets/screenshots/dms-nomenclator-in-force.png)

See [The nomenclator](/dms/admin/nomenclator/).

## 5. Make the folders and the dosare

Open **Folders** and press **New folder at the root**. Every folder at the root belongs to a unit. Inside it, add the dosare. Each dosar has a nomenclator entry, a year and a closing rule.

![The New folder dialog at the root, for the Finance Department](../../../assets/screenshots/dms-folders-new-root.png)

You can also set a dosar's entry from its page in the library.

![The entry of the dosar Contracts 2026: Entry, Year of the dosar and Closes](../../../assets/screenshots/dms-dosar-entry.png)

## 6. Define the document types

Open **Document types** and press **New type**. Give the type a name, a default folder and its fields.

![The type Contract with its six fields](../../../assets/screenshots/dms-types-contract.png)

## 7. Grant roles

Open **Roles and permissions**, choose a role and press **Grant the role**. Choose who gets it (a **Person**, a **Position** or a **Unit**) and where it applies.

![Granting the role Standard user to the unit Urban Planning Department and its subunits](../../../assets/screenshots/dms-roles-grant.png)

## 8. Check the alert rules

Open **Archive** › **Alerts** and look at the **Rules** tab. The DMS uses the working hours set here to decide when activity on documents counts as unusual.

![The Rules tab of Alerts with the working days and hours](../../../assets/screenshots/dms-alerts-rules.png)

## 9. Check as a staff member

Ask a colleague who holds only **Standard user** to sign in and open their folders. If they see no folders, check their grant in [Roles and permissions](/dms/admin/roles/).

## 10. Read the audit log

Open **Audit log** and filter the **Entries** by person to see what someone did.

![The audit log of the entries of one person](../../../assets/screenshots/dms-audit-entries.png)

## Next steps

- [Set up a new department](/dms/examples/new-department/) repeats these steps for one department.
- [Roles and permissions](/dms/admin/roles/) explains grants in detail.
- [The Archive overview](/dms/archive/overview/) is where an archivist starts.
- [Quickstart for capture](/dms/quickstart-capture/) sets up a channel and a flow for scanned paper.
