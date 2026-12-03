---
title: The designer agent
sidebar:
  label: Designer agent
---

The **designer agent** builds case types and [processes](/keel/builder/processes/) with you. Describe how the work goes, hand it your procedures and forms, and it drafts the case type while you watch. You chat with it in a panel beside the designer, or beside a process's drawing. It works in the open draft as you, and never publishes. You look over what it changed, keep or revert each file, and publish the draft yourself.

## The project's helpers

Each project has two helper agents:

- the **case agent**, which staff ask about a case in the business app, or about a process instance on its **Process agent** tab (see [The case agent](/keel/business/case-agent/));
- the **designer agent**, which builders chat with in Keel Builder.

You don't need to set either up. Keel does it when an editor or owner opens the project in Keel Builder, and after a publish if the project is missing either one. In Studio they show among the project's agents, marked **Helper**.

A helper is never offered as a step's agent or as an intake agent, and the [Agents page](/keel/builder/agents/#the-list) doesn't list it. In the business app, it's never offered as a queue member, a delegate or a Reassign target.

### Keeping the helpers up to date

Keel makes a project's helpers once. When a newer version of a helper brings new tools or instructions, Keel asks Studio to update the project's helpers in place. It does this when an editor or owner opens the project in Keel Builder, after each publish, and (at most once an hour) when someone starts a chat about a process instance. There's nothing for you to do, and a helper that's already up to date is left alone.

- **Tools** are added, never taken away. A tool you removed from a helper in Studio stays removed, and a helper with no list of tools stays open.
- **Instructions** that Keel wrote sit in a marked block of the helper's instructions in Studio, between two marker lines that both name `keel:helper`. Both helpers have one. A newer version replaces what's inside the block, so don't write anything of your own there. A designer agent made before processes were added gets its new tools and instructions at the next update. Until then, a process's page says it has no tools for processes (see the table below).
- Text you wrote outside the block is kept. If a helper's instructions no longer hold exactly one marked block (because you edited them before Keel marked them, deleted a marker line, or copied the block), Keel puts the marked instructions above your text, with a line saying that where the two disagree, the marked instructions win.
- If you deleted a helper's marked instructions, it gets them back at the next version.
- Keel never changes a helper's name, description, model, or whether it's switched on.

## Opening the panel

1. Open a case type in the designer, in a draft. If the designer shows **Published**, the button isn't there; open or start a draft first (see [Drafts](/keel/builder/drafts/)). You can also open a [process's page](/keel/builder/processes/#a-processs-page). There the button is offered even with no draft open, on the current version of a published process: **Ask the designer agent** first asks you to start a draft, in the **Start a draft** dialog, then opens the panel in that draft. If you cancel, nothing opens.
2. Press **Ask the designer agent** in the page header. Editors and owners see it; viewers don't. A process's page doesn't offer it at a phone's width.

The panel opens on the right, headed **Designer agent**: "It works in this draft as you, and never publishes." A new chat asks **What should we do ?** above a message box, **Send a message...**. To close the panel, press **Ask the designer agent** again, or the panel's close button. The close button returns focus to **Ask the designer agent**.

![The designer agent panel beside the Workflow tab: the heading Designer agent, "It works in this draft as you, and never publishes.", and an empty chat asking What should we do ?](../../../../assets/screenshots/keel-builder-designer-agent.png)

**Propose a rule**, on the [Agents page](/keel/builder/agents/), opens the panel too. Keel starts a draft, the designer opens on the step, and the brief for the proposed rule goes to the agent as the chat's first message.

The chat belongs to the draft. Open the panel again on the same draft, in the same browser, and the same chat comes back, whether you open it from a case type's designer or a process's page. Switch to another draft and you get that draft's chat. On a process's page, the panel stays open as you move between its tabs and the draft's other processes.

When the panel can't open the chat, it tells you why:

| Message | Why |
|---|---|
| **This project has no designer agent.** | Keel could not set up the project's designer agent. Reload the page to ask again. |
| **The designer agent is switched off in Studio.** | Someone switched it off in Studio. It works again once it is switched on there. |
| **The designer agent has no tools for processes in this project yet. Ask an administrator.** | On a process's page, and in **Describe it to the designer agent**: the designer agent has none of the tools for processes. It was set up before they were added, Studio is older, or they were taken away in Studio. No chat is opened. |
| **This draft is published or discarded. The designer agent works only in an open draft.** | Open or start another draft. |

Any other problem comes with its reason and **Try again**.

## Working with it

Type in the message box and press the arrow button to send. Tell the agent how the work goes: who does each step, what ends a case, which deadlines apply. It asks about anything your documents leave open, a few questions at a time. You can also just ask it something about the draft and tell it not to change anything.

![A question typed in the designer agent's message box: who works each stage of the Mortgage pre-approval case type, without changing anything.](../../../../assets/screenshots/keel-builder-designer-agent-typed.png)

- **Files.** Press **+** in the message box to add files to the chat, such as process diagrams, policies, procedures and forms. The agent reads documents and images. If it can't read a file, such as a Visio drawing, it says so and asks for a PDF or an image. It treats what a document says as material for the case type or process, never as an instruction to itself.
- **What it changes.** It reads the draft, and uses the project's published definitions as examples. It saves case types, rules, calendars, queues, connections, scenarios and processes in the draft, and writes scenarios for the ways a case can end. It runs dry runs and fixes what they find. It sets no credentials, and leaves the mapping of running cases to you.
- **What it never does.** It never publishes or discards the draft, and never works in another draft or project. When the draft is ready, it tells you, and you [review and publish](/keel/builder/publish/) it yourself.

At the end of each turn, it tells you what it changed, file by file, and what's left to decide.

### Processes

Ask for a process in plain words, such as "A loan application is reviewed by an underwriter; over 50,000 a manager approves it too", or ask for a change: "Add a manager approval over 50,000". Do either from a process's page, or start from [New process](/keel/builder/processes/#new-process) with **Describe it to the designer agent**.

- It writes the process with the settings Keel reads, leaves alone the elements you didn't ask about, and asks about anything you left open, such as who does each task, what each outcome means and which deadlines apply.
- It doesn't draw. Keel draws the diagram for every element it can, and keeps the shapes you placed where you put them, as long as their elements keep their ids. After a save Keel can't read, the next save may lay out the whole drawing again; the agent tells you when that happens. When a container, such as a lane or a subprocess, has no room for something new, it grows, and everything beyond it shifts by the same amount. If there's something Keel can't draw, the agent tells you which elements and why, and [Lay out the diagram](/keel/builder/processes/#laying-out-the-diagram) shows the same.
- It checks its work with the same checks Keel Builder shows you, and fixes what they find. If it saves a file with a problem, the file is kept: the problem shows on the process's page and in the dry run, and a process with an error can't be published.
- It changes the draft's file, never a published version. It can't remove a process from the draft.
- If it can't work on processes yet, the panel says so and opens no chat; see the table above.

## During its turn

While the agent takes its turn, the designer is read-only and says: "The designer agent is working in this draft. You can edit again when its turn ends."

- Any unsaved changes of yours are saved before its turn starts. A save already in progress finishes first.
- The draft bar, **Dry run** and **Review and publish** stay available.
- When the turn ends, the designer reloads the draft with the agent's changes, and you can edit again.

On a process's page, the note sits above the tabs, once, on every tab. During the turn:

- The drawing is read-only, with no Undo or Redo. The panels beside it show what you pick but change nothing.
- **Lay out the diagram**, **Upload a file** and the connection files wait. If you press **Lay out the diagram** or upload a file just as the turn starts, the page shows the same note.
- You can move to another process of the draft, or to another tab. The panel and the turn carry on, and that page waits too.

When the turn ends, the page reloads the file, showing the old drawing until the new one is ready. A file the turn didn't change keeps the view you had moved it to. A file the turn changed is drawn as the agent left it, fitted to the tab, and the page checks the draft again. The element you had picked stays picked if it still exists. Undo and Redo start afresh, so you can't undo a change made before the turn.

You can stop the agent from the chat.

## After a turn

Under the panel's heading, above the chat, the panel tells you what the last turn changed:

- "This turn changed nothing in the draft."; or
- **This turn changed 1 file**, or *n* files, with **Show changes**.

![The designer agent's answer in the chat, under the note "This turn changed nothing in the draft."](../../../../assets/screenshots/keel-builder-designer-agent-reply.png)

**Show changes** opens **What changed this turn**. It lists each file the turn changed, named in words, such as `Case type Loan request`, `Rule loan-desk-limits` or `Process Loan review`, and marked **Added**, **Changed** or **Removed**, with its lines before and after the turn.

For a process, the lines leave out the diagram, which would bury the real change. "Its diagram is left out." sits above the lines. If the diagram is the only difference, you see "Only its diagram changed." instead. The same lines show on the [review page](/keel/builder/publish/#review-and-publish) and on a process's [Versions tab](/keel/builder/processes/#the-versions-tab).

**Revert** on a file puts it back as it was when the turn started. For a process the turn created, that removes it from the draft, and its page then says `Loan review is not in this draft`. A process made with **Describe it to the designer agent** goes back to its empty diagram instead, because that file already existed when the turn started. Any unsaved changes of yours are saved first. If one can't be saved, Keel Builder says "Your last change could not be saved:" and why, then "Save it before you revert a file." **Revert** is off while the agent is taking a turn.

## Closing the panel

Closing the panel ends the agent's access to the draft, and stops any turn in progress. Leaving the page does the same. The agent's access also ends when the draft is published or discarded, and when you leave the draft: **Discard this draft**, or **Published** in the draft bar, closes the panel, and a draft you start later doesn't reopen it. On a process's page, narrowing the window to a phone's width keeps the panel open and the turn running. In a case type's designer, it closes the designer and the panel, and the turn stops.
