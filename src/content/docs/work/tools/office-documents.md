---
title: Office documents
---

Word documents, spreadsheets, presentations and PDFs in an agent's workspace open in an office editor beside the chat. Everyone who has a document open edits it together, and the agent can work in the same document live, with each change it makes shown under its name.

<!-- summary -->
- `.docx`, `.xlsx`, `.pptx` and `.pdf` open for editing; older and OpenDocument formats open read-only.
- Edits save as you type. While a document is open, only the editor writes to it.
- The agent edits live with `office_read` and `office_edit`, in chats that can show a document beside them.
- Mention the agent with `@` in a comment, and it replies in the thread.
- Elsewhere (Slack, WhatsApp, a phone call and more) the agent builds files with scripts and hands you the result.

This page is the reference. For the tasks step by step, start from the guide:

<!-- cards -->
- [Work with documents](/work/workflow/work-with-documents/): open, draft, edit, comment on and fill in documents with your agent, step by step.
- [Tool catalog](/develop/reference/tool-catalog/#office-documents): `office_read` and `office_edit` for developers.

:::note
If an office file in the chat only offers a download, with the message *Preview not available. Download the file to open it.*, the editor isn't available on this platform. Ask your administrator about it.
:::

## Opening a document

Open **Files** above the composer to see the chat's workspace and click a file, or click a file named in the conversation. It opens in the editor, in the file pane beside the chat, using your light or dark theme.

The editor is the same in Studio's Work chat, in the agent's own web app and in [Surogate Desktop](/work/desktop/overview/).

| Files | In the editor |
|---|---|
| `.docx`, `.xlsx`, `.pptx`, `.pdf` | Open for editing |
| `.doc`, `.odt`, `.rtf`, `.xls`, `.ods`, `.ppt`, `.odp` | Open read-only (the editor converts them to show them) |

A document also opens read-only when the chat is read-only: a scheduled run's conversation, or a chat you can read but not write in.

Documents in a folder on a computer connected through Surogate Desktop open too. Your saves go to that computer, and they wait if it is offline or hasn't allowed the save yet.

A file **over 50 MB** on a computer won't open in the pane, so open it from its folder on the computer instead.

### The file pane

| Control | What it does |
|---|---|
| **Download** | Downloads the file as the workspace holds it, that is, as of its last save |
| **Full screen** | Fills the screen with the pane. **Exit full screen** or Esc leaves it |
| **Close file** | Closes the pane. A document you close stays closed while the agent goes on editing it |

You can also download and print from the editor's own menus. Notices about saves appear under the pane's header (see [Save notices](#save-notices)).

## Editing and saving

- **No Save button.** What you type is saved to the workspace file as you work. A document the agent edited is saved when its turn ends.
- **Shared editing.** Everyone with the document open sees each other's edits as they happen, each under that person's name.
- **Only the editor writes.** While a document is open in the editor, the agent changes it through its own editor session, and a direct write with `write_file` or `patch` is refused.

If the file changes some other way in the meantime, for example on the computer it lives on, you don't lose your edits. They are saved to a copy next to it, named like `report (edited 2026-10-25 14.30 UTC).docx`, and the editor reopens the file as it now is.

### Save notices

A notice about a file on a computer names that computer. The table below says *your computer* in its place.

| Notice | What it means |
|---|---|
| *This document changed outside the editor. Your edits were saved to …* | The file changed while it was open. Your edits are in the copy the notice names. |
| *Your latest changes could not be saved yet.* | A save failed. Your edits are still in the editor, and the save is tried again. |
| *Saving to your computer once it is back online.* | The file is on a computer that is offline. The save goes through when it is back online. |
| *Saving to your computer… If it asks, allow the save there.* | The computer's user is asked to allow the save in Surogate Desktop. |
| *Your computer declined the save. Your changes are still here; the next save asks again.* | The computer's user said no to this save. |
| *The document is still being saved; try again in a moment.* | The document's last save hasn't finished yet. Open it again in a few seconds. |

These moments are also recorded in the session's events as `office.conflict`, `office.save_failed`, `office.save_waiting` and `office.saved` (see [Event types](/develop/reference/event-types/)).

## What the agent can do live

In a Word document (`.docx`), spreadsheet (`.xlsx`), presentation (`.pptx`) or PDF (`.pdf`), the agent works alongside you through its own editor session, with two tools:

<!-- cards -->
- **`office_read`.** Reads the document as it stands, with everyone's latest edits: an outline of its blocks (a spreadsheet's sheets, a presentation's slides, a PDF's pages and form fields), one block, range, slide or page in full, or a search for words. It also returns the comment threads, who else has the document open and, in Word, the tracked changes by author.
- **`office_edit`.** Changes the document, or creates it. A missing `.docx`, `.xlsx`, `.pptx` or `.pdf` is created blank and opens in your pane.

| Document | What `office_edit` does |
|---|---|
| Word | Inserts, replaces, deletes and moves blocks, and rewords quoted text while keeping its formatting. Headings, lists and tables use the document's own styles. Adds charts (bar, column, line, pie and more) and pictures from the workspace, and sets up placeholder sections that say what will go there, then fills them in one by one. Adds comments. |
| Spreadsheet | Sets cells and live formulas, formats ranges, adds charts (column, bar, line, pie, area, doughnut, scatter), and adds, renames or deletes sheets. |
| Presentation | Adds or rebuilds whole slides out of native shapes you can edit. Changes one shape's text while keeping its position and style. Sets speaker notes, and reorders and removes slides. |
| PDF | Fills form fields, adds text or checkbox fields, adds, removes or rotates pages, places notes or stamps, and redacts text. |
| Comments | Replies to and resolves comment threads in every document type. It can only start a new comment in Word. |

When the agent edits a document, the document opens beside the chat on its own, once per document, unless you are looking at another file. On a phone the chat stays in view.

Each call's changes appear all at once, under the agent's name, and the agent posts a short line in the chat between calls. In **Simple** view a call shows as *Edited report.docx*.

### Rules and limits

| Rule | Detail |
|---|---|
| **Your edits win** | All the changes in one call apply together or not at all. If you changed the part the agent was about to edit, none of them apply. The agent reads the document again and works from your version. |
| **Time** | An edit can take up to five minutes (a deck's slides are measured first). An edit that times out may still have gone through, so the agent is told to read the document again. |
| **Pictures** | They come from the workspace: PNG or JPEG up to 5 MB each (SVG is also allowed on slides), and at most 12 MB in one call. |
| **Slides** | They don't shrink to fit. A slide whose text doesn't fit its boxes is refused, and the agent splits it across two slides instead. |
| **PDFs** | A PDF's existing text can't be changed. A redaction is permanent once the document is saved. To create a new PDF with content, or to merge, split or encrypt PDFs, the agent uses the `pdf` skill and produces a new file (see [Files the agent builds with scripts](#files-the-agent-builds-with-scripts)). |
| **Protected Word documents** | A document protected with Restrict Editing, in Word or in the editor, refuses the agent's edits. Only you can remove the protection. |
| **Busy** | If the platform already has as many documents open for agents as it can handle, the agent is told *The office service has as many documents open as it can hold; try again in a minute.* |
| **Idle sessions** | The agent's editor session on a document closes after 10 minutes without a call, and the agent drops off the document's list of editors. |

### Where the agent edits live

The agent only has `office_read` and `office_edit` in a chat that can show documents beside it.

<!-- cards -->
- **Has the live tools.** In these chats:
  - the web chat, Studio's Work chat and Surogate Desktop, including a chat on a folder of your computer
  - a project's threads, where `office_edit` works on the project's real document, never a thread's copy
  - a chat your own app creates through the API with `"config": {"file_pane": true}` (see [Show the workspace and editor in your own app](/develop/features/sessions/#show-the-workspace-and-editor-in-your-own-app))
- **Builds files with scripts instead.** In these places:
  - Slack, Telegram, WhatsApp, Discord, Teams or a phone call
  - the website widget
  - a chat your app creates through the API without `file_pane`
  - a project's coordinator or a `/mission` chat
  - an agent that uses an allowed-tools list (the two tools can't be included in one)

### Tracked changes

In Word, turn on track changes for everyone (in the editor's **Collaboration** tab, **Track Changes**, *ON for me and everyone*) and the agent's edits arrive as tracked changes under its name, ready for you to accept or reject. `office_read` reports how many tracked changes each author has.

## Comment mentions

In a Word document, spreadsheet, presentation or PDF open in the file pane, type `@` in a comment or a reply and pick the agent from the list. The comment shows the agent's address, which ends in `@agent.invalid`. No mail is ever sent to that address.

What happens next:

1. The mention reaches the chat as your message, quoting the comment and naming the file.
2. The agent posts *On it, I'll reply here when done.* in the comment's thread.
3. It does the work with `office_read` and `office_edit`.
4. It replies in the thread with the result only, in one or two sentences (at most 400 characters), and resolves the thread. Its reasoning stays in the chat.

If the agent can't do what the comment asks, it explains why in the thread and leaves the thread open.

- **Who sees the agent in the list.** It appears only in a chat where it has the office tools, and only in a document you can edit. Mentions work the same in Studio's Work chat and in the agent's own web app.
- **Pending questions.** A mention never answers a question the agent is waiting on in the chat.
- **Failed mentions.** If a mention can't reach the chat, the pane shows *The agent was not told about your comment: …* with the reason.

## Templates for new files

When the agent creates a new Word document, spreadsheet or presentation, it starts from a template of the kind you asked for instead of a blank page:

| Type | Templates |
|---|---|
| Word | Report, letter, meeting minutes, proposal, FAQ, how-to guide |
| Spreadsheet | Budget, invoice, tracker |
| Presentation | Slide kinds: title, statement, big number, cards, table, chart, timeline, closing. Deck outlines for a pitch, an onboarding and a review, used when you don't list the slides |

You don't pick a template yourself. Ask the agent for the kind of document you want, and it adapts the sections to your request:

- **Undetailed parts** are drafted as a proposal and flagged in the chat for you to check.
- **Missing specifics** are left out: names, dates, figures and other details you didn't give it. A section that needs them comes out shorter.
- **Sample rows** from a spreadsheet template go in only when you gave no rows, and the agent says in the chat that they are samples.
- **A new PDF** is created blank.

## Files the agent builds with scripts

Where the agent has no live editor tools, it can still create and change office files, using built-in skills and scripts in its sandbox. The result is a file in the workspace that the agent hands you when it is done.

You don't watch it being built, and you can't edit it alongside the agent.

| Skill | What it covers | Offered |
|---|---|---|
| `office` | Drafting, filling, editing and commenting on documents live with `office_edit` | Only where the agent has `office_edit` |
| `docx`, `xlsx`, `pptx` | Building and changing Word documents, spreadsheets and decks with scripts | Only where the agent does not have `office_edit` |
| `pdf-forms` | Filling in a PDF form, adding notes, redacting, and adding, removing or rotating pages, with scripts | Only where the agent does not have `office_edit` |
| `pdf` | Creating a PDF with content, merging, splitting, watermarking, encrypting and decrypting, extracting tables or images, OCR of a scanned PDF | Always |
| `pdf-reading` | Reading a PDF that `read_file` cannot read well: figures, layout, attachments, form values | Always |

Where it has `office_edit`, the agent creates and changes `.docx`, `.xlsx` and `.pptx` files only through that tool, so you can watch and edit along with it. A `write_file` or `patch` to a `.docx`, `.xlsx`, `.pptx` or `.pdf` is refused, whether the file is open or not. Reading any of them with `read_file` still works.

## What's next

<!-- cards -->
- [Work with documents](/work/workflow/work-with-documents/): the tasks, step by step.
- [Run an agent](/work/workflow/run-agent/): the chat and its workspace.
- [Tool catalog](/develop/reference/tool-catalog/#office-documents): `office_read` and `office_edit`.
