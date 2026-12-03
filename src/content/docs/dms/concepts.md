---
title: Surogate DMS concepts
sidebar:
  label: Concepts
---

The words this guide uses, in the order a document meets them. Each term also has a row in the [Glossary](/dms/reference/glossary/).

## Documents and versions

A **document** is a file with a title, a type, metadata and a state. When you upload a new file to a document, you make a new **version**. The older versions stay, and you can go back to any of them. See [The document page](/dms/work/document-page/) and [Viewing, editing and versions](/dms/work/versions/).

## Folders

![The library: the folders a staff member may read, with the dosar of Building permits 2026 open](../../../assets/screenshots/dms-library-folder.png)

- A **library folder** belongs to a unit of the institution. An administrator makes it.
- A **dosar** is a library folder with a nomenclator entry, a year and a closing rule. The entry says how long its documents are kept.
- A **user folder** is a plain folder inside a library folder. Anyone who may file in the library folder can make one.
- A **virtual folder** is a saved search that shows up in the sidebar.

See [The library](/dms/work/library/) and [Folders and dosare](/dms/admin/folders/).

## Types and metadata

A **document type**, such as Contract or Building permit, sets three things: the fields a document of that type has, the folder it goes to by default, and its personal-data defaults. The values you fill in are the document's **metadata**. See [Document types](/dms/admin/document-types/).

## Units, positions, roles and grants

![The org chart: units with their positions and the people who hold them](../../../assets/screenshots/dms-org-chart.png)

The **org chart** lists the **units** (a directorate, a department, an office), the **positions** in each unit and the **holder** of each position.

A **role** is a set of permissions. A **grant** gives a role to a person, a position or a unit, either for the whole institution or for one unit. What you may do is the sum of all your grants. See [The org chart](/dms/admin/org-chart/) and [Roles and permissions](/dms/admin/roles/).

![The grants of a role: who holds it and where it applies](../../../assets/screenshots/dms-roles-grants.png)

## The five states

A document is always in one of five states: **Draft**, **Validated**, **Approved**, **Published** or **Archived**. Each step has its own button and needs its own permission. Once archived, a document is read only. See [The life of a document](/dms/work/lifecycle/).

## Retention and the nomenclator

![The nomenclator in force: the entries of the dosare with their terms](../../../assets/screenshots/dms-nomenclator-in-force.png)

The **nomenclator** is the list of dosare an institution keeps and how long it keeps each one. The National Archives approve it.

An **edition** is one approved version of the nomenclator. It stays a draft until an administrator puts it in force, and the next edition supersedes it. Each **entry** has an **indicativ** (its code), a compartment (the unit it belongs to), a short description of its content and a **term**: a number of years, or **Permanent**. See [The nomenclator](/dms/admin/nomenclator/).

## Reception and archival copies

When a file arrives, the DMS checks it and, where it can, makes a copy in a format meant to last. If the checks fail, the document shows **Not accepted** until an archivist accepts it with a reason. You find both the checks and the copy on the document's **Archive** tab.

## Selection and handover

Once a closed dosar's term has ended, an archivist starts a **selection**. A commission proposes which dosare to eliminate, a **proces-verbal** is issued (plural **procese-verbale**: the signed record of a meeting or an act), the National Archives answer, and the deletion runs after a delay. Dosare kept permanently are **handed over** to the National Archives instead. See [Selection and deletion](/dms/archive/selection/) and [Handover](/dms/archive/handover/).

## Registrations

The institution's **registry** gives a number to every document that comes in, goes out or stays inside. A **registration** takes a number in the **main register**. If it is made in a **service register** kept by a unit, it gets a second number there as well.

A registration names the **correspondent** and the units it concerns, and it holds the documents, which those units may then read. The registrations of one exchange form a **thread**.

See [Registering documents](/dms/work/registry/) and [Registers and address lists](/dms/admin/registers/).

## Captures

A **capture** is a batch of pages on its way to becoming documents: a scanned stack, some photographs, a PDF, the attachments of a message, or a printout. It comes in through a **channel**, which can be a web page, a scanner's watched folder, a mailbox or a virtual printer. The DMS cuts the pages into **parts**, and each part becomes one document.

Put a **separator sheet** between two documents and the stack is cut there. A registration's **label** starts a part that is linked to that registration. A **capture template** describes one kind of form: where each value sits on the page, how it is read and which **checks** it must pass. If a part's data fail a check, the part is **not conforming at capture**, and the document it becomes carries a mark until someone checks it.

A **capture flow** is the sequence of steps a channel's captures go through. Its **rules** send each part to a folder, a type and a title. A capture waits for a person only when it needs one, for example to check a value or choose a folder.

![A capture ready to file: the channel it came by, its pages, and the parts the pages make, with the separator sheets left out](../../../assets/screenshots/dms-capture-page.png)

See [Capturing documents](/dms/work/capture/), [Processing captures](/dms/work/capture-inbox/), [Capture channels](/dms/admin/capture-channels/), [Capture templates](/dms/admin/capture-templates/), [Capture flows](/dms/admin/capture-flows/) and the [Glossary](/dms/reference/glossary/).

## Personal data

Some documents hold personal data, and they carry a **Personal data** pill. For some categories, such as health data, you must give a **reason for access** before the document opens. See [Personal data](/dms/work/personal-data/).
