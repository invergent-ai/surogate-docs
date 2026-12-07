---
title: Case types
---

The **Case types** page is your starting point for every case type in the project. Its subtitle sums it up: "Draw, check and publish this project's case types." Press a row to open that case type in the designer.

![The Case types page: the figures Published, Running cases and Open drafts, then the table with Mortgage pre-approval, its version, when it was published, its open drafts and Retire.](../../../../assets/screenshots/keel-builder-case-types.png)

## The list

Above the table, three figures count the case types **Published**, the **Running cases** and the **Open drafts**.

| Column | What it shows |
|---|---|
| **Case type** | The name, with the key under it. A retired case type is marked **Retired**. |
| **Version** | The current published version, such as `v3`. |
| **Published** | When the current version was published, and by whom. A case type that exists only in drafts shows **Not published**. |
| **Open drafts** | The open drafts that change this case type. Each one links to the designer in that draft. |
| **Running cases** | How many cases are open on each version, newest first, such as `41 on v3 · 2 on v2`, or **None** when no case is open. |

**Export**, in the page header, saves the project's flows as a **CSV file** or an **Excel file**, whatever your role: every published case type and process, with a row for each version that has open cases or running instances and for the current version when none has. Flows only a draft holds are not in it. Each row says the kind (case type or process), the key and the name, the version and whether it is the current one, how many cases are open or instances running on it, and, on the current version's row, when it was published and by whom, and when a case type was retired and by whom. The Processes page offers the same file. It is named `flows-` and the day, such as `flows-20261207.xlsx`.

A case type that exists only in a draft is listed too, under a readable form of its key. It opens in the newest draft that holds it. If the project has no case types, the page says **No case types yet**.

## Create a case type

Editors and owners see **New case type** in the page header.

1. Press **New case type**. The dialog says: "It is made in a draft, with one stage. Nothing published changes until the draft is published."
2. Type a **Name**, such as `Loan request`.
3. Check the **Key** and the **Number prefix**. Both fill in from the name, and you can change them.
   - The key identifies the case type. It may hold letters, digits, `-` and `_`, must start with a letter or a digit, and must be unique in the project.
   - The number prefix starts every case number, such as `LR-000001`. It may be up to 32 letters, digits, `-` and `_`, starting with a letter or a digit. No two case types in a project can share a prefix.
4. Pick the **Draft** to create it in: **A new draft**, or one of the open drafts. A new draft asks for a **Draft title**, which starts as `New case type: <name>`.
5. Press **Create**.

![The New case type dialog: Name Loan request, Key loan-request, Number prefix LR, Draft A new draft, Draft title New case type: Loan request.](../../../../assets/screenshots/keel-builder-new-case-type.png)

The new case type starts with one empty stage, **First stage**, and no fields. The designer opens on it in the draft. Nothing published changes until you publish the draft.

## Clone a case type

Cloning gives you a head start: a new case type built from an existing one. Editors and owners see **Clone** at the end of each row, beside **Retire**.

1. Press **Clone** on the row.
2. Give the copy a **Name**. The **Key** starts as the original's plus `-copy`, and the **Number prefix** as the original's plus `2`. Change them if you like. They follow the same rules as for **New case type**, so the prefix must be unique.
3. Pick the **Draft** to save the copy in: a new one, or an open one.
4. Press **Clone**. The builder saves the copy in the draft and opens it in the designer.

A published case type is copied from its current published version. A case type that exists only in a draft can be cloned too, and is copied as the draft holds it. The copy gets the original's scenarios and connections, but not the connections' credentials, so set those on the copy. Nothing published changes, and the copy is published on its own, starting at version 1.

## Retire a case type

Retire a case type when you want to stop new cases, for example when a product is withdrawn. Cases already running carry on to the end. Editors and owners see **Retire** at the end of each published case type's row.

1. Press **Retire**. The dialog asks **Retire *name*?**, explains "Nobody will be able to start new cases of *name*.", and tells you how many running cases will continue.
2. Press **Retire**.

A retired case type shows **Retired** beside its name, and **Reinstate** in place of **Retire**. **Reinstate** lets people start its cases again straight away. Neither action needs a draft or a publish.

## The designer

The designer's header shows the case type's name with its published version underneath, for example **Version 3 published 12 Oct 2026 · 41 cases running on it**, or **Not published yet**. The [draft bar](/keel/builder/drafts/) sits on the right. In a draft, editors and owners also see **Ask the designer agent**, **Dry run** and **Review and publish** there.

![A new case type in the designer: the header with the draft chip, Saved, Ask the designer agent, Dry run and Review and publish; the tabs; and the board with one stage, First stage.](../../../../assets/screenshots/keel-builder-new-draft-designer.png)

Below the header are the designer's tabs:

| Tab | What it holds |
|---|---|
| **Workflow** | The stage board, each stage's flow, and the panel of the node you pick. See [Workflow](/keel/builder/workflow/). |
| **Data** | The case type's fields. See [Data](/keel/builder/data/). |
| **Forms** | The layout of each step's form and of the start form. See [Forms](/keel/builder/forms/). |
| **Scenarios** | Stored test cases that every dry run plays. See [Scenarios](/keel/builder/scenarios/). |
| **Connections** | The other systems its system steps call, and their credentials. See [Connections](/keel/builder/connections/). |
| **Settings** | Name, number prefix, calendar, service level, pinned rules, knowledge, intake agents, case events, title and summary fields. See [Case type settings](/keel/builder/case-type-settings/). |
| **Versions** | Every published version, and moving running cases. See [Versions](/keel/builder/versions/). |

The page address remembers the tab, the draft and what you have open, so you can copy a link to a node or a form and send it to a colleague.
