---
title: Drafts
---

Every change you make in Keel Builder goes into a **draft**, so you can experiment freely without touching live work. A draft holds changed copies of the project's definitions: case types, rules, calendars, queues, scenarios, connections, processes and mappings of running cases. Nothing published changes until you publish the draft. A project can have several drafts open at once.

## The draft bar

The designer, a process's page, the **Rules** page and the **Queues** page all show a draft bar. In the designer and on a process's page it sits on the right of the page header. On the Rules and Queues pages it sits under the header. It starts with a chip that tells you what you are looking at:

- **Draft: *title***: the open draft.
- **Published**: the published definitions, with no draft open.

Press the chip to open its menu:

- Under **Change this case type** (in the designer) or **Change this process** (on a process's page), the drafts that change what you are looking at.
- Under **Other drafts in this project**, or **Drafts in this project**, the project's other open drafts.
- **Published**, to show the published definitions. In the designer and on a process's page, this appears only when the case type or process has been published.
- **New draft…** starts another draft (editors and owners).
- **Discard this draft** throws the open draft away (see below).

Pick a draft, or **Published**, to switch to it.

![The draft bar's menu in the designer: under Change this case type the open draft, under Other drafts in this project four more drafts, then New draft… and Discard this draft.](../../../../assets/screenshots/keel-builder-draft-bar.png)

Viewers see the chip and the menu, and the bar tells them: "You can view this project. Its editors and owners change it."

## Starting a draft

You can start one in three ways:

- **New case type** creates a new draft for the case type, unless you pick an open one. See [Case types](/keel/builder/case-types/#create-a-case-type).
- **New draft…** in the draft bar's menu.
- Change something while **Published** is showing. Keel Builder asks you to start a draft first.

![The menu of the Published chip on a published case type: the drafts that change it, the other drafts, Published picked, and New draft….](../../../../assets/screenshots/keel-builder-published-menu.png)

The last two open the **Start a draft** dialog: "Changes are saved to the draft. Nothing published changes until it is published." Its **Title** is filled in for you, such as `Change Loan request`, `Change rules` or `Change queues`, and you can change it. Press **Start draft**. If you got here by changing something, that change goes into the new draft. If you cancel, the change is dropped.

![The Start a draft dialog: the Title Change Mortgage pre-approval, with Cancel and Start draft.](../../../../assets/screenshots/keel-builder-new-draft.png)

## Saving

There is no save button. Each change is saved to the draft a moment after you make it. Beside the chip, the bar shows:

- **Saving…** while a change is on its way.
- **Saved** once the draft has it.
- **Not saved:** and the reason, with **Try again**, when a save fails. Your change stays on screen until it is saved.

If someone published or discarded the draft while you were working, the bar offers **Open another draft** instead of **Try again**.

If a change is still unsaved, the browser warns you before you close or reload the page.

## When someone else saves the same draft

Several builders can work in one draft. If someone else saved it after you opened it, you see a warning: **This draft changed since you opened it. Each of your saves replaces the whole file as you have it.**

Each save replaces the whole file (the whole case type, say), so the last save of a file wins. Press **Load the latest** to reload the draft. If you have unsaved changes, Keel Builder asks **Load the latest?** first, because loading drops them.

## Working with the designer agent

In the designer, and on a [process's page](/keel/builder/processes/), **Ask the designer agent** opens a chat with the project's designer agent, tied to the open draft. The agent works in the draft on your behalf and saves its changes there. It never publishes or discards the draft.

While the agent takes its turn, the designer (or the process's page) is read-only: "The designer agent is working in this draft. You can edit again when its turn ends." Any unsaved changes of yours are saved before its turn starts, and the draft bar stays available. After the turn, **Show changes** lists what it changed, with **Revert** for each file. See [The designer agent](/keel/builder/designer-agent/).

## Seeing what a draft changes

The **Review and publish** page lists, file by file, what the draft changes compared with what is published. See [Dry run and publish](/keel/builder/publish/).

If another draft was published after yours started, the dry run says **Main changed** and the review page offers **Update from main**.

## Discarding a draft

Choose **Discard this draft** in the draft bar's menu. Keel asks **Discard *title*?** and warns "Its changes are lost. Nothing published changes." Press **Discard** to confirm.

![The discard confirmation: Discard New case type: Loan request?, with Cancel and Discard.](../../../../assets/screenshots/keel-builder-discard-draft.png)

Owners can discard any draft. Editors can discard drafts they created, and the menu offers **Discard this draft** only to people who may use it. Viewers cannot discard drafts, not even one they created while they were an editor.

## Who can do what

| | Viewer | Editor | Owner |
|---|---|---|---|
| See drafts and their files | Yes | Yes | Yes |
| Start a draft, change it, dry run it | No | Yes | Yes |
| Ask the designer agent in a draft | No | Yes | Yes |
| Publish a draft | No | Yes | Yes |
| Discard a draft | No | Their own | Any |
