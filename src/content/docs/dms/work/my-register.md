---
title: My register
sidebar:
  label: My register
---

For everyone who is signed in: one list of what you registered, made, were asked to sign and hold in a Keel workflow. It lists only your own entries; nobody else's work appears in it.

**My register** is in the first group of the menu, under **My desk**.

## What is listed

Each line is one of four kinds, newest first:

- **Registered by me**: a registration you made. The line shows its numbers and the first document it holds, if it holds one.
- **Made by me**: a document you made, as long as you may still read it. A document that was moved where you may not read it is no longer listed.
- **To sign**: a document someone asked you to sign, whether you have signed it yet or not. See [Signing documents](/dms/work/signing/).
- **In a workflow**: a document held by a [Keel](/dms/work/workflows/) case or process in which an item came to you in the period and is still open, or in which you closed or voted on an item in the period. An item open since before the first day is not listed: choose an earlier first day, or look at [My desk](/dms/work/my-desk/) for what waits for you now. The line shows the case or process number and the step, and the number opens it in Keel.

The columns are **When**, **What**, **Document**, **Registration** and **Workflow**. A document you may not read is not shown, on a workflow line or on a line to sign: the line says **A document you may not read**.

## The filters

Tick the **Kinds of entry** you want (none ticked means all four), choose the first and last day (**From** and **To**) and a **Document type**. Each change goes to the address of the page, so you can send the link or come back to the same list. Without dates, the list shows the last 30 days. The document type matches the document of the line. A registration line matches when any document it holds has the type, and it shows the first document it holds. The list shows 50 lines a page, and **Nothing in this period.** when there is nothing.

## When the workflow lines are missing

The workflow lines are read from Keel with your own sign-in, so they depend on Keel answering. When they cannot be given, the page says why under the table, and the other three kinds are listed as usual.

| The page says | It means |
|---|---|
| The workflow engine is not connected, so entries from workflows are not shown. | Your installation has no Keel. |
| The workflow engine did not answer, so entries from workflows are missing for now. Try again later. | Keel is down or slow. |
| The workflow engine did not accept your sign-in, so entries from workflows are not shown. | Keel refused the sign-in you used. Tell your administrator. |
| You signed in in a way that has no workflow entries (a portal or a service account), so none are shown. | A portal or a service account has no sign-in of its own in Keel. |
| The workflow engine has more history than was read. Choose a shorter period to see the rest. | Your period holds more than 2,000 entries in Keel. |

The page asks Keel only when the workflow kind is among those you want, so a list of another kind never waits for it.

## What reading it leaves behind

Opening My register writes nothing to the DMS audit log. In Keel, reading your history is recorded as a list view of each case or process it answers for, once a day for each, in Keel's own log of case views.
