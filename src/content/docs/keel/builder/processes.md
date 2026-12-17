---
title: Processes
---

The **Processes** page lists the project's [BPMN processes](/keel/processes/): "Upload, check and publish this project's BPMN processes." Press a row to open a process and see its drawing, its file, the problems the checks found in it, its versions and its connections.

You have three ways to make a process. Draw it on its page, in a draft. Make the file in a modeller such as Camunda Modeler or bpmn.io and upload it here. Or describe it in your own words and let the [designer agent](/keel/builder/designer-agent/) draft it for you.

## The list

| Column | What it shows |
|---|---|
| **Process** | The name, with the key under it. |
| **Version** | The current published version, such as `v2`. |
| **Published** | When the current version was published, and by whom; **Not published** for a process only drafts hold. |
| **Open drafts** | The open drafts that change this process. Each is a link that opens the process in that draft. **Cannot be read now** when the drafts could not be read. |
| **Running instances** | How many instances are open on each version, newest first, such as `3 on v2 · 1 on v1`; **None** when no instance is open. |

![The Processes page: four processes, each with its key, version, when it was published, its open drafts and its running instances](../../../../assets/screenshots/keel-builder-processes.png)

**Export**, in the page header, saves the project's flows as a **CSV file** or an **Excel file**: every published case type and process, with the cases open or instances running on each version. It is the file the [Case types](/keel/builder/case-types/#the-list) page offers too.

A process that exists only in a draft is listed too, under a readable form of its key, and opens in the newest draft that holds it. When the project has no process at all, the page says **No processes yet**, and editors and owners also read "Start one with New process." If the list cannot be read, the page says why and offers **Try again**.

## New process

Editors and owners see **New process** in the page header. It becomes available once the list has loaded.

1. Press **New process**. **Start from** offers three choices: **A BPMN file** (the default), **An empty diagram**, and **Describe it to the designer agent** (not offered at a phone's width). With a file, the dialog says: "Its file is saved in a draft as you upload it. Nothing published changes until the draft is published."
2. With **A BPMN file**, choose the **BPMN file**: "A BPMN 2.0 file from a modeller such as Camunda Modeler or bpmn.io, at most 5,000,000 bytes." With **An empty diagram**, type the process's **Name** instead, and the dialog says: "Its diagram is saved in a draft as you change it. Nothing published changes until the draft is published." With **Describe it to the designer agent**, type the **Name** and the **Description**, as [Describe it](#describe-it) explains.

   ![The New process dialog: Start from A BPMN file, An empty diagram or Describe it to the designer agent, then the BPMN file, Key, Draft and Draft title](../../../../assets/screenshots/keel-builder-new-process.png)

3. Check the **Key**. Keel fills it in for you. From a file, it uses the process's name, or the file's name if the process has none. From an empty diagram or a description, it uses the **Name**. The text is turned into a key: lower case, accents removed, and each run of other characters replaced by `-`. If another process in the project already has that key, Keel adds `-2`, `-3` and so on. Change it if you need to.
   - A key is letters, digits, `-` and `_`, starting with a letter or a digit. If yours is not, the dialog says "A key is letters, digits, - and _, starting with a letter or a digit."
   - If you type the key of a published process, or of a process the chosen draft holds, it says "A process has this key already."
4. Pick the **Draft** to put it in: **A new draft**, or one of the open drafts. A new draft asks for a **Draft title**. It starts as `New process: <the process's name>`, or uses the key when the file's process has no name. For an empty diagram or a description, it starts as `New process: <the Name>`.
5. Press **Create**.

**Create** becomes available once you have chosen a file or typed a **Name**, the key is valid, and the draft's processes have loaded. For a new draft, the title must not be empty either. Keel saves the file in the draft exactly as you chose it, and the new process opens in that draft. Nothing published changes until the draft is published.

An empty diagram is a process with the name you typed and a single start event. Keel's checks find two problems in it straight away, and the **Problems** tab of the **Details** panel lists them: `Process_loan-review needs an end event` and `StartEvent_1 has no flow leaving it: every path must end at an end event`, with your process's key in place of `loan-review`. Draw the rest as [Changing the diagram](#changing-the-diagram) describes.

If something goes wrong, the dialog stays open and tells you why:

- If the draft cannot be made, you see Keel's own words when it gave any, or else "The draft could not be started. Try again."
- If Keel refuses the file, you see Keel's reason when it is written for people, such as "A file is at most 5000000 bytes.", or "This draft is published or discarded." when the draft is no longer open.
- If the process was saved but cannot be opened, you see "The process could not be opened. Try again."

Pressing **Create** again is safe. Keel reuses the draft it already made and does not start a second one.

### Describe it

With **Describe it to the designer agent**, you write what the process should do and the [designer agent](/keel/builder/designer-agent/) drafts it for you. The dialog explains: "The designer agent drafts it from your description, in a draft, and you review what it changed. Nothing published changes until the draft is published."

1. Type the **Name**, and check the **Key** and the **Draft**, as for an empty diagram. You choose the key here because the process's file is named after it, and the agent cannot rename a file.
2. Type the **Description**: "What starts it, who does each task, the decisions on the way and how it ends. At most 4,000 characters." If you go over, the dialog says "A description is at most 4,000 characters: this one has 4,350." with your own count, and **Create** stays off. Nothing is cut. Put anything longer in the chat once it opens.
3. Press **Create**.

Under the description, the dialog checks that the designer agent is ready. It shows **Checking the designer agent…** while it looks, and **Create** stays off until the agent can work on processes. If the agent cannot, the dialog says why, using the messages the [designer agent's page](/keel/builder/designer-agent/#opening-the-panel) lists: **This project has no designer agent.**, **The designer agent is switched off in Studio.**, or **The designer agent has no tools for processes in this project yet. Ask an administrator.** If the check itself fails, the dialog says why and offers **Try again**. If you narrow the window to a phone's width, the choice switches to **An empty diagram**.

When you press **Create**, Keel makes the draft (if you picked **A new draft**), saves an empty process in it just as **An empty diagram** does, and opens the process's page in the draft. The designer agent's panel opens by itself, and Keel sends the first message for you: a request to draft the process in its file, followed by your description. The changes shown for that turn are only those made since the empty process was saved, even in an open draft that already holds other changes of yours.

If something fails on the way:

- The draft cannot be made, or Keel refuses the file: the dialog says why, as for any new process, and stays open. Pressing **Create** again reuses the draft already made.
- The empty process is saved, but the chat cannot open, for example because Studio cannot be reached: the empty process stays in the draft, and the panel says why and offers **Try again**, which then sends your description.
- The process's page cannot be opened: the dialog says "The process could not be opened. Try again."

Until it is sent, your description lives only in this browser tab, so reloading the page loses it. See [The designer agent](/keel/builder/designer-agent/#processes) for what the agent does with it.

## A process's page

The page's header shows the process's name and, under it, its published version, for example **Version 2 published 20 Oct 2026 · 3 instances running on it**, or **Not published yet**. When instances still run on older versions, it adds how many: **Version 3 published 20 Oct 2026 · 3 instances running on it · 5 on older versions**. While the draft's file is shown, the name is the one that file gives its process. Under the header are four tabs:

| Tab | What it holds |
|---|---|
| **Diagram** | The drawing of the file, its **Details** panel, and in a draft, the problems found in it. |
| **Connections** | The connections the process calls, and their credentials. |
| **Versions** | Every published version, what each changed, and its file, and the moves of running instances to the current version. |
| **Figures** | How the process's instances and tasks did over a period, by version and by task. |

![The Loan review process on its Diagram tab: the header with the Published chip, Change the diagram, Upload a file, Download and Ask the designer agent, and the drawing with its Details button](../../../../assets/screenshots/keel-builder-process-diagram.png)

On the right of the header, the [draft bar](/keel/builder/drafts/)'s chip comes first, showing **Published** or the draft's title. After it come the buttons:

- Everyone sees **Download** and **Export image**.
- Editors and owners also see **Upload a file**.
- With no draft open, editors and owners see **Change the diagram**.
- **Ask the designer agent** shows in a draft, or on the current version when no draft is open. It is not offered at a phone's width.
- In a draft, editors and owners see **Dry run** and **Review and publish**. See [Dry run and publish](/keel/builder/publish/).

If you open an unpublished process with no draft open, or in a draft that has no file for it, the Diagram tab says **This process is not here**: "Open it in the draft that holds it." A draft that has no file for a published process says **The draft has no file for this process.**

### Asking the designer agent

**Ask the designer agent** opens the [designer agent's](/keel/builder/designer-agent/) panel beside the page, in the open draft. With no draft open, it is offered on the current version only, and asks you for a draft first, as **Upload a file** does. The **Start a draft** dialog suggests a **Title**, such as `Change Loan review`, and **Start draft** makes the draft and opens the panel in it.

![The Start a draft dialog over the Loan review process: the Title Change Loan review, Cancel and Start draft](../../../../assets/screenshots/keel-builder-process-designer-agent.png)

The panel stays open as you move between the tabs and the draft's other processes, and closes when you leave the draft. While the agent takes its turn, the page waits (see [The designer agent](/keel/builder/designer-agent/#during-its-turn)). Afterwards the page reloads the file, and **Show changes** lists what the agent changed, apart from the diagram, with **Revert** beside it.

### Upload a file

**Upload a file** puts a BPMN file from another modeller into the draft as this process's file. Keel Builder keeps it exactly as you chose it and does not change it first.

With no draft open, Keel Builder asks for one first. The **Start a draft** dialog suggests a **Title**, such as `Change Loan review`. Press **Start draft** and the file is saved in the new draft. Cancel and nothing is uploaded.

Once the file is saved, a message confirms it with the file's name, such as `Uploaded loan-review.bpmn.`, and the page switches to the Diagram tab to show the draft's file, even if you uploaded from another tab. If Keel refuses the file, a message says why (in Keel's words when they are written for people, or "This draft is published or discarded." when the draft is no longer open) and the page stays as it was. If you choose a second file while one is still uploading, it waits its turn.

### Download

**Download** saves the file the page shows, exactly as Keel has it.

- In a draft, you get the draft's file, saved as `<key>.bpmn`. Any change to the diagram that is waiting to be saved is saved first. If it cannot be, a message says `Not saved:` and why, and nothing is downloaded.
- For a published version, you get that version's file, saved as `<key>-v<version>.bpmn`, such as `loan-review-v2.bpmn`.

### Export image

**Export image** saves the drawing as a picture, to put in a document or a presentation. Choose **SVG image** for a picture that stays sharp at any size, or **PNG image** for an ordinary picture file, twice the size of the drawing.

- The picture is of the file the page shows. In a draft, a change you have just made to the diagram is in it, even before it is saved.
- It is saved as `<key>.svg` or `<key>.png`, or `<key>-v<version>.svg` for a published version, such as `loan-review-v2.png`.
- It shows the whole diagram, in dark lines on a white ground, whatever theme you use. It has no selection, no problem marks and none of the editing tools.
- The button waits while the picture is made, so a second press does not save a second file. If the picture cannot be made, a message says so and nothing is saved.

**Export image** is offered on the **Diagram** tab once the file has been read and has a drawing. It is dimmed while the file is being read, when the file has no diagram layout, and, outside a draft, on the process's other tabs.

A file Keel Builder cannot draw still downloads like any other. If Keel refuses, a message says why and nothing is saved.

## The Diagram tab

The Diagram tab draws the process as it was laid out, fitted to the tab and centred. To get around:

- Drag the drawing to move it.
- Turn the mouse wheel to move up and down, or hold Shift to move sideways.
- Hold Ctrl (⌘ on a Mac) while you turn the wheel, or pinch on a touchpad, to zoom.

On a phone the tab is shorter. Drag with one finger to move the drawing, pinch with two to zoom, and touch outside the drawing to scroll the page.

When a draft is open, the tab shows the draft's file. Otherwise it shows the current published version. If you are looking at a published version inside a draft, or at an older version, a line such as `Version 2, as published.` tells you so. Beside it, **Show the draft's file** takes you back to the draft, or **Show the current version** takes you to the current one.

When there is no drawing, the tab tells you why:

- **This file cannot be read as a BPMN 2.0 file.** The file is not a BPMN 2.0 file Keel Builder can read.
- **This process's file has no diagram layout.** The file has no drawing, so there is nothing to draw. Editors and owners can have Keel draw one: see [Laying out the diagram](#laying-out-the-diagram).
- **This file could not be drawn.** The drawing could not make sense of the file.

If the file cannot be read from Keel, the tab shows Keel's reason, or "The process's file could not be read.", with **Try again**. The page does the same when it cannot read the project's processes ("The project's processes could not be read.") or the draft (in Keel's words).

### Laying out the diagram

A file from another tool often has no diagram, or one that leaves some elements out. Keel runs and publishes it all the same, but Keel Builder cannot draw the missing parts and an instance's page leaves them out. **Lay out the diagram** asks Keel to draw them for you.

**Who sees it.** Editors and owners, on a phone as well, in two places:

- the draft's file;
- the current version, with no draft open. There the button asks for a draft first, as **Upload a file** does. Press **Start draft** in the **Start a draft** dialog and the file is laid out in the new draft. Cancel and nothing is laid out.

It is not offered on an older published version, on a published version shown in a draft, or while the designer agent is taking its turn in the draft. Viewers see neither the button nor the line above the drawing.

**When.** Only when Keel Builder can read the file and something in it lacks a shape. A line above the drawing, beside **Lay out the diagram**, says what Keel can add:

| The line | When |
|---|---|
| **Keel can draw one: a shape for each element and a line for each flow. Nothing else in the file changes.** | The file has no diagram. The drawing says **This process's file has no diagram layout.** |
| **2 elements have no shape in this file's diagram. Keel can add them beside what is drawn.** | The file has a diagram, but some of its tasks, events, gateways, flows, lanes, pools or annotations have no shape or line in it. For one, it reads **1 element has no shape in this file's diagram. Keel can add it beside what is drawn.** |

**What it does.** Keel draws a shape for each element that has none, and a line for each flow that has none, next to what is already drawn. A file with no diagram gets a complete one, laid out left to right, with its lanes, subprocesses and event subprocesses. Keel also tidies away shapes that stand for nothing: a shape or line for an element the file no longer has, or a duplicate shape for an element. Wait for its message before you change the diagram again, because a change made while Keel works is saved after the layout, on top of it.

**What it never does.** It never changes an element, a name or a setting, and never moves or resizes a shape you placed. Only the file's diagram changes. There is one exception: a lane, pool or subprocess that is too small for what Keel puts in it grows, and everything beyond it shifts by the same amount. The notice below then names the container that had no room.

**What it leaves without a shape.** Keel does not draw:

- a second process in the file: only the first is laid out;
- a second pool, or a message flow between pools: Keel runs one process per file;
- a data object or a data store: Keel does not run them;
- a group: draw it round what it groups in Keel Builder;
- a lane inside a subprocess;
- an element that is in no lane, in a process that has lanes: put it in one;
- a lane, pool or subprocess with no shape whose elements are drawn outside it: draw it round them in Keel Builder;
- a flow or an association whose source or target has no shape.

**What it says.** While Keel works, the button is disabled. Then a message tells you how it went:

| The message | When |
|---|---|
| **Laid out the diagram.** | Keel drew something. |
| **Every element already has a shape.** | There was nothing to draw, and nothing was left out. |
| **Nothing could be laid out.** | Keel drew nothing, and left something without a shape. |

Under the line, an amber notice then lists what Keel left out and what it made larger. **Keel left these elements without a shape:** names each element (or gives its id if it has no name), its type and the reason, such as `Score the applicant · Script task: it is in no lane, and the process has lanes: put it in one`. When a container grew, the notice adds **To make room, Keel made Review the loan larger and moved what lay beyond by as much.**, naming each container that had no room. It lists only elements that still have no shape in the file.

While the notice shows, it takes the place of the line above the drawing and of **Lay out the diagram**. It stays as long as the draft is as the layout left it and the page shows the same process, even if you visit another tab and come back. Your next change to the draft clears it, and the line may then offer the layout again for the elements Keel could not place.

**When Keel refuses.** A message says why, and the file stays as it was. Keel does not lay out a file it cannot read as a process, a file whose subprocesses and lanes nest more than 100 levels deep, or a file with more than 5,000 elements to draw. In those cases the message is Keel's own and names the process. Keel also refuses if the laid-out file would be over 5,000,000 bytes. Other refusals come from the draft:

- A draft that is no longer open says **This draft is published or discarded.**
- While the designer agent works in the draft, it says "The designer agent is working in this draft. You can edit again when its turn ends."
- Any other draft that cannot be changed says **The draft cannot be changed now.**

If your last change to the file could not be saved, the layout is not sent. A message says `Your last change could not be saved:` and why, and your change stays.

**What it saves.** A layout is one saved change to the draft's file. Any change waiting to be saved is saved first, and **Review and publish** then shows the file as **Changed**, or **Added** for a process that is new in the draft. Nothing is saved when the diagram was already complete. Undo and Redo start afresh from the laid-out file, so you cannot undo the layout or anything before it. (The same reset happens after the designer agent's turn.) Once the layout is saved, the page draws the laid-out file and the draft's checks run again.

### Changing the diagram

In a draft, editors and owners can change the drawing right on this tab. There is no save button, because every change saves itself: see [Saving](#saving-a-change).

**When you can change it.** The tab turns into a modeller when all of these are true:

- you are an editor or an owner, and a draft is open;
- the tab shows the draft's file, not a published version;
- you are not on a phone;
- the designer agent is not taking its turn in the draft;
- Keel Builder can write the file back whole after a change.

Otherwise the drawing is read-only, and a sentence above it says why, when there is a reason to give. The designer agent's turn is the exception: its sentence appears once, above the tabs, on every tab, because the connection files have to wait too.

| The sentence | When |
|---|---|
| **Change the diagram on a larger screen.** | On a phone. |
| **The designer agent is working in this draft. You can edit again when its turn ends.** | While the designer agent takes its turn. It stands above the tabs, not above the drawing. |
| **This file is not in UTF-8, so it cannot be changed here. Upload it in UTF-8 to change it here.** | The file was saved in another text encoding. Save it again in UTF-8 in the modeller it came from, and upload it. |
| **Changing the diagram here would change part of this file: …. Change it where it was made and upload it again.** | Keel Builder cannot write the file back whole. The sentence names what it would alter. |

Viewers see the drawing with no sentence, and so does anyone looking at a published version.

To start changing a published process, open its Diagram tab with no draft open and the current version shown. Editors and owners see **Change the diagram** in the page header (not on a phone). It asks for a draft, as an upload does: the **Start a draft** dialog suggests a **Title**, such as `Change Loan review`. Press **Start draft** and the process opens in the new draft, ready to change. The button is not there in a draft, on the other tabs, when an older version is shown, or for a process that only a draft holds.

**What you can draw.** Keel Builder offers only what Keel runs.

The palette beside the drawing has the hand, lasso, space and connect tools, then **Create start event**, **Create end event**, **Create gateway**, **Create user task**, **Create timer intermediate catch event**, **Create expanded sub-process**, **Create pool/participant** and **Create group**.

Pick an element and a context pad appears next to it:

- A flow node that is not an end event has **Append end event**, **Append gateway**, **Append user task** and **Append timer intermediate catch event**.
- An event-based gateway has **Append receive task**, **Append message intermediate catch event**, **Append timer intermediate catch event** and **Append signal intermediate catch event**.
- An end event has no append entries.
- Most elements also have **Change element**, **Add text annotation**, a connect handle and a delete handle.

The palette and the context pad draw only one signal event: the one an event-based gateway appends. For the others, use **Change element**, or the **Next element**, **Boundary event** and **Event subprocess** picks on the panel's **Connect** tab.

Things Keel does not run are not offered at all: a plain task, a throw event that sends no signal, a message throw or end event, a signal start event on the process itself, a conditional or compensation event, a data object and a data store.

**Change element** lists only the kinds Keel runs, and never the kind the element already is. Here is what it offers, and what each change keeps or drops. One **Undo** reverses any of them.

- **On a user task:** **Service task**, **Receive task**, **Manual task**, **Business rule task**, **Call activity**, **Sub-process (collapsed)** and **Sub-process (expanded)**. A task changed into a call activity keeps its Keel settings, and the call activity's panel then says it holds settings it does not show. A call activity changed into a task loses the process it calls, but its passes and receives stay in the file, hidden behind the task's panel, which says it holds settings it does not show.
- **On an exclusive gateway:** **Parallel gateway**, **Inclusive gateway** and **Event-based gateway**. An inclusive gateway keeps the default flow and the flows' conditions. A parallel one drops them.
- **On a timer boundary event:** it also offers **Toggle non-interrupting**.
- **On a boundary event:** **Message boundary event** and **Signal boundary event**, but never one that does not interrupt. A timer boundary changed into a message or signal boundary loses its business time. A message boundary changed into a timer or signal boundary loses its key and what it writes.
- **On an intermediate catch event, and on a signal end event:** **Signal intermediate catch event** and **Signal intermediate throw event**. A timer catch event changed into a signal catch event loses its business time, and a message catch event loses its key and what it writes.
- **On a signal catch event, a signal throw event and every other end event:** **Signal end event** as well.
- **On an expanded subprocess:** **Event sub-process** and **Sub-process (collapsed)**. An event subprocess lists **Sub-process**. See [Event subprocesses](#event-subprocesses).

No event lists a plain **Intermediate throw event**, since a throw needs a signal.

**Running a task once per item.** On a user, manual, service or business rule task and on a call activity, **Change element** shows two icons at the top: **Parallel multi-instance** and **Sequential multi-instance** (the words their tooltips show). The first makes the task run several times, all at once. The second makes it run several times, one after another. The icon for the way the task runs now is highlighted. Press it to take the marker away, along with everything the file says about its instances, in a single **Undo** step. Press the other icon to switch the way it runs and keep the rest.

A receive task and a subprocess have no such icons, because Keel cannot run them once per item. A task changed into another kind that has the icons keeps its marker and settings. Changed into a receive task or a subprocess, it keeps the marker too, but Keel's checks then refuse the file at publish time and name the task (see [Problems](#problems)). The drawing shows the marker as BPMN does: three bars at the bottom of the task, vertical for all at once and horizontal for one after another, with a call activity's plus beside them. Set the rest in the panel's **Instances** section, as [Instances](#instances) describes.

A file from another modeller can hold elements Keel does not run, such as a script task. They stay on the drawing, and you can delete them or change them into a kind Keel runs. The settings the other modeller gave them survive every change.

On the drawing, **Delete** removes what is picked, **Ctrl+Z** undoes the last change, **Ctrl+Y** redoes it (**⌘** on a Mac), and **E** renames the picked element in place. The **Undo** and **Redo** buttons at the top right of the drawing, beside **Details**, do the same, and each is greyed out when there is nothing to undo or redo. An undo is a change like any other, so it is saved too. After **Load the latest**, an upload, a layout or the end of the designer agent's turn, the file is drawn afresh and there is nothing to undo.

Keel runs one pool per process, so you cannot draw a second pool on a drawing that has one. Lanes, pools, text annotations and groups are drawn with the pointer only. Once they are drawn, you name and delete them from the panel. A lane's name is the queue of the tasks in it: see [Lanes](/keel/processes/#tasks-that-people-do).

#### Saving a change

There is no save button. A moment after each change, Keel saves the process's file to the draft, just as it does for any other change in a draft. The [draft bar](/keel/builder/drafts/#saving) shows **Saving…**, then **Saved**. If a save fails, it shows **Not saved:** and the reason, with **Try again**, which sends your latest drawing. Your drawing stays as you left it until it is saved.

If someone else saved the draft in the meantime, the bar warns "This draft changed since you opened it. Each of your saves replaces the whole file as you have it." Your save still goes through and replaces the file they saved. To see their version instead, press **Load the latest**, which reads the draft again and draws its file as it is now.

The first change you make to a file from another modeller rewrites the whole file in Keel Builder's own format. The elements, their settings, the other modeller's settings and the diagram's layout are all kept, so the process stays the same. Even so, [Review and publish](/keel/builder/publish/#review-and-publish) may show many changed lines after that first change. If the file holds comments, the tab warns you before you change it: "This file holds XML comments. Your first change here drops them; its elements, their settings and its layout stay." **Upload a file** always keeps a file exactly as you chose it.

#### The panel

The **Details** panel opens over the right side of the tab. Pick an element on the drawing and the panel opens on that element. With nothing picked, the **Details** button at the top right of the drawing opens it on the process. In a draft, that button also shows how many problems the checks found. The close button (×) closes the panel and clears your pick. On a phone, the panel sits under the drawing.

The panel's heading is the picked element's name, or its kind (such as **User task**) when it has no name, or **Process** when nothing is picked. Its body is split into tabs. Viewers can read it but change nothing. The same goes for editors whenever the drawing cannot be changed: on a phone, during the designer agent's turn, for a file this page cannot write back, and for a published version. Where the drawing can be changed, a field saves when you leave it or press Enter in a one-line box. Escape restores the old value. Half-typed text in a box does not count as a change.

An element's panel has:

- beside its title, a pencil that renames it in place (for a text annotation, it changes its text), **Delete**, which removes it, and the close button;
- its settings: on a user or manual task, the tabs **Who**, **Fields**, **Outcomes** and **Rules**; on a service task, the tabs **Call**, **Fields** and **Outcomes** (once it calls an agent) and **Rules**; on any other element, a single **Settings** tab. The paragraphs below describe each one;
- a **Connect** tab, while the drawing can be changed, on the elements that offer these picks:
  - on a flow node that is not an end event or an event subprocess, a **Next element** pick with **Add after**, which adds that kind after the element, joined to it, and picks it: **User task**, **Manual task**, **Service task**, **Receive task**, **Business rule task**, **Exclusive gateway**, **Parallel gateway**, **Inclusive gateway**, **Event-based gateway**, **Timer catch event**, **Message catch event**, **Signal catch event**, **Signal throw event**, **Call activity**, **Subprocess**, **End event**, **Terminate end event**, **Error end event** or **Signal end event**; and a **Connect to** pick with **Connect**, which joins it to another element of its process or subprocess. If the drawing refuses, a message says "Nothing can be added after this element." or "These two cannot be connected.";
  - on a task, a call activity or a subprocess that is not an event subprocess, a **Boundary event** pick with **Attach**: **Timer**, **Timer that does not interrupt**, **Message**, **Signal** or **Error**. If it cannot be attached, "A boundary event cannot be put on this element.";
  - on an expanded subprocess, an **Event subprocess** pick with **Add inside**: see [Event subprocesses](#event-subprocesses);
- in a draft, a **Problems** tab: see [Problems](#problems).

**The process.** With nothing picked, the panel's **Settings** tab has:

- **Name**: the name the page's header shows;
- **Queue**, **None** or one of the project's queues, published or in the draft: "Tasks that name no queue and lie in no lane go to this queue."
- **Calendar**, **None** or one of the project's calendars, published or in the draft: "The working hours that business timers and deadlines count."
- **Knowledge**, the knowledge bases as chips, each with a remove button, and an **Add** menu: "The knowledge bases the process's agent tasks may use." With none: "Its agent tasks use no knowledge."
- **Document types**, the DMS document types the process takes, as chips with a remove button, and a box that says **Name a document type**, with **Add type**: "The DMS document types the process takes: a document of another type cannot be linked to an instance or start one from the DMS." With none: "It takes every type." A name is added once, whatever its capitals, and cannot hold a comma. A process takes up to 50 types.
- **Variables**, a table of **Variable**, **Type**, **Required** and **Personal data**, one row for each variable the process declares, with **Add variable**. With none, **No variables yet**: "A process keeps only the variables it declares."
- **Event subprocess**, last, a pick with **Add**, while the diagram can be changed: see [Event subprocesses](#event-subprocesses).

Beside **Settings**, the process's panel has the **Elements** tab (see [Elements, and the keyboard](#elements-and-the-keyboard)) and, in a draft, **Problems**.

![The Details panel of the Loan review process: the Settings tab with its Name, Queue, Calendar, Knowledge and Variables](../../../../assets/screenshots/keel-builder-process-details.png)

If the project's queues, calendars or knowledge bases cannot be read, the panel says "The project's queues could not be read.", "The project's calendars could not be read." or "The project's knowledge bases could not be read.", each with **Try again**.

Press a variable, or **Add variable**, to open the variable dialog. It is the [case type's field dialog](/keel/builder/data/), worded for variables, and is titled **Add variable** for a new one or the variable's label otherwise. It has a **Name** (for a new variable), a **Label**, a **Type** with whatever the type needs, **Required**, **Personal data** and **Save**. The types are the same as a case type's, except **File**, at every depth. A **Person** variable has **People from**, the queue whose members a form offers. A name is refused with "A variable name is lower-case letters, digits and _, starting with a letter.", "A variable has this name already." or `<name> is a reserved word.`. **Remove variable** takes the variable out of the file straight away.

**A sequence flow.**

- Leaving an exclusive gateway, and not its default: **Condition**, a box for a CEL condition: "A CEL condition over the process's variables, such as amount <= 250000.0. The gateway takes the first flow whose condition holds, in the file's order." Leave it blank to remove the condition.
- Leaving an inclusive gateway, and not its default: **Condition**, with the same box: "A CEL condition over the process's variables, such as amount <= 250000.0. The gateway takes every flow whose condition holds." Leave it blank to remove the condition.
- A gateway's default flow reads "The default flow of *the gateway*: taken when no condition holds." and has no condition.
- Any other flow reads "Only a flow that leaves an exclusive or an inclusive gateway carries a condition."

**An exclusive or an inclusive gateway** has **Default flow**: **None** or one of the flows that leave it, such as **Large · Sequence flow**: "Taken when no other flow's condition holds." A flow you pick as the default loses its condition.

**A timer event** (a timer catch event, or a timer boundary event):

- **Timer**: **After a duration**, **At a date** or, on a timer that does not interrupt, **Repeats**. The panel holds your pick until you type its value, so a duration is never saved as a date.
- **Duration**: "An ISO 8601 duration, such as PT2H or P3D." or **Date**: "A date and time with its offset, such as 2026-11-03T12:00:00+02:00, or a CEL expression over the variables." or **Cycle**: "R/PT1H fires every hour while the task is open, at most 500 times; R5/PT1H five times. The first firing is one interval after the task starts."
- **Business time**: "Counts working time on the process's calendar." With no calendar on the process, it also says "The process has no calendar: pick one in its settings." On a cycle, each interval counts working time.
- On a boundary event, **Interrupting**: "An interrupting timer withdraws the activity; one that does not interrupt starts its path beside it, and only one that does not interrupt may repeat." Switching **Interrupting** on for a timer that holds a cycle leaves the cycle in the file and shows "A repeating timer cannot interrupt: turn Interrupting off, or pick a duration or a date." Publishing is refused until you do.
- A cycle is at least one minute. A finished cycle (`R5/PT1H` after its fifth firing) stops.

**The process's own start event.** Pick it on the drawing. Its panel's **The process starts** has **When it is asked to** ("A person starts it, or something that calls Keel: a document system, another process.") and **On a schedule** ("Keel starts it by itself, every interval you set. It can still be started by hand."). **On a schedule** gives the start event a timer. The panel then shows **Timer** with **Repeats** alone, a **Cycle** and **Let instances run together** ("When off, a start is skipped while an instance this schedule started still runs."). The cycle's help says "R/PT1H starts the process every hour, R5/PT1H five times. To begin at a date, write it between R/ and the interval: R/2026-12-09T08:00:00+02:00/P1D." There is no **Business time**: the interval counts clock time. To take the schedule away, change the start event back to a plain start in the diagram's menu. A scheduled process cannot have a required variable, and Keel's checks name the one that is.

Keel itself starts a process on a schedule, not a person. A start that Keel refuses stops the schedule, and publishing the process again sets it going. See [Starting by itself](/keel/processes/#starting-by-itself).

**A message catch event, a receive task, a message boundary event or an event subprocess's message start:**

- **Message**: one of the file's messages by name, **None**, or **A new message**. A new one asks for a **Message name**, and **Add message** adds it to the file and picks it. "The instance waits for a message of this name."
- **Key**: **None** or one of the process's text, whole-number and choice variables by name: "A message sent to the project with a key reaches the instances whose variable holds it. Without one, only a message sent to this instance reaches it." A key the process does not declare, or declares with another type, shows as written until you pick another. Picking the key already set changes nothing, and **None** removes it.
- **Writes**: the variables the message may write, as chips, with an **Add** menu: "The variables a message may write." With none: "The message writes no variable."
- On a message boundary event, last: "A message boundary event always interrupts the task it sits on." A file from another modeller may mark it as not interrupting, which Keel's checks refuse. In that case the panel shows **Interrupting**, switched off, with that sentence under it, so you can switch it on.

**A signal catch event, a signal throw event, a signal end event, a signal boundary event or an event subprocess's signal start:**

- **Signal**: one of the file's signals by name, **None**, or **A new signal**. A new one asks for a **Signal name**, and **Add signal** adds it to the file and picks it. If the file already declares that name, Keel picks the existing signal instead of adding a second one. Under it, on a catch event, a boundary event and a start: "The instance waits for a signal of this name." On a throw event and an end event: "Sends a signal of this name to the instances of the project that wait for it, this one included."
- A signal the file names but does not declare shows as written. Picking the signal the file holds changes nothing, and **None** takes it away. A signal has no key and carries no values, so the panel has nothing more for it.
- On a signal boundary event, last: "A signal boundary event always interrupts the task it sits on." A file from another modeller may mark it as not interrupting, which Keel's checks refuse. In that case the panel shows **Interrupting**, switched off, with that sentence under it, so you can switch it on.

**An error end event or an error boundary event:**

- **Error**: one of the file's errors as *name* · *code* (the code alone when it has no name), or **A new error**, and on a boundary first **Any error**. A new one asks for an **Error name** and an **Error code**, says "An error needs a code." while the code is blank, and **Add error** adds it to the file and picks it.
- "Thrown when the path reaches this end." on an end event. On a boundary: "Catches the error of this code thrown inside the activity; Any error catches every code."

**A user or manual task.** Its panel has four tabs:

- **Who** holds **Done by** and, on a user task, **Drafted by**.
- **Fields** holds **Writes**.
- **Outcomes** holds **Outcomes**.
- **Rules** holds **Checks**, **Maker-checker**, **Authority**, **Service level** and **Instances**.

![The panel of the user task Review the application: the Who tab, with Done by (Queue, Person) and Drafted by (Agent, Raised hands go to)](../../../../assets/screenshots/keel-builder-process-task-panel.png)

Some sections need two things before Keel can use them, such as an agent and the queue its raised hands go to. Such a section saves nothing until both are given, and tells you what is missing. Every change is one step of **Undo**. Here are the sections, in order:

- **Done by**:
  - **Queue**, **None** or one of the project's queues, published or in the draft: "The queue whose members complete it."
  - While the task names no queue of its own, one line says where it goes: `It goes to <queue>, the queue of its lane <lane>.`, `It goes to <queue>, the process's queue.`, "It goes to its person alone." or "It goes to no queue." A queue the project does not have shows as written.
  - **Person**, a button that opens a search of the project's people by name: "The one person who completes it, else any member of its queue." It reads **Pick a person** until you pick someone, then shows their name (or their id until Keel has their name), or **Unnamed person** for someone Keel no longer has a name for. **Clear person** removes the person.
  - **Queue from a variable** and **Person from a variable**, **None** or one of the process's **Queue** or **Person** variables, then its text variables (**Person from a variable** also offers, for each **Person** variable, **Manager of** it and **Head of the unit of** it, as the organisation chart of the DMS has them; with no chart they name no one, and the task goes where it goes when it cannot be assigned): the task opens in the queue, or for the person, the instance holds in that variable when the task becomes ready, in place of a queue or a person of its own. Each of the instances of a task that runs for each item reads its own item, so a task over a list of people opens for each of them. A queue from a variable takes the place of the task's lane and of the process's queue.
  - **Where it goes when it cannot be assigned**: a queue, shown once either variable is picked; until you pick one the section says "Pick where it goes when it cannot be assigned." A variable that is empty, holds a queue the project does not have, holds a person who is not on the staff, or names a person who could not complete the task (they made a task its maker-checker names, or their authority limit is below the amount) opens the task in this queue, for no one, and the instance goes on.
- **Drafted by**, on a user task only: an agent that drafts for the person.
  - **Agent**, **None** or one of the project's agents: "An agent drafts the outcome and values; the person checks them and completes the task." **Raised hands go to** picks a queue. Until both are picked, the section says "Pick where its raised hands go to save it." or "Pick its agent to save it." and nothing is saved.
  - Once the agent is saved: **Tools**, **MCP servers** and **Knowledge**. Each reads "Everything *the agent* has" (for knowledge, "Everything the process has", or "The process has no knowledge.") until you press **Narrow**. **Narrow** starts an empty list, so the agent may use nothing until you add items from the list's **Add** menu. Beside the chips, **Use everything** goes back to the full set, and `Not allowed: …` names what your list leaves out. "A task can narrow these lists, never widen them." Picking another agent drops the narrowing of its tools and MCP servers.
  - Once the agent is saved, also **Reads**: "The variables the agent is sent when it starts." with an **Add** menu of the process's variables, and "It reads no variable." with none.
  - **None** takes the agent away; the task's other settings stay.
- **Writes**: the variables the task writes. Each row names the variable, then its type and whether it is needed: `Text · Required`, `Text · Required for Decline` (for the outcomes that need it) or `Text · Optional`. The row's switch makes it required whatever the outcome. Its remove button (×) takes the variable away and stops any outcome from requiring it. An **Add** menu offers the process's declared variables that the task does not write yet. With none: "It writes no variable."
- **Outcomes**: one box for each outcome. Each box shows the outcome's name in small type; a box for its label (left blank, it shows a readable form of the name); **Requires**, with the variables it requires as chips ("Nothing more." with none) and an **Add** menu offering the variables the task writes but does not always require; a **Counts as rejection** switch; and **Remove outcome**. To add an outcome, type in the box reading *Name an outcome* and press **Add outcome**. Keel makes the outcome's name from the label you type. Afterwards only the label can change, so a gateway condition that reads the name keeps working. A label with no letter or digit is refused: "Give it a name with letters or digits." With no outcome: "It has one outcome, done, until you add one." **Outcome variable** is **None** or one of the process's choice variables: "A choice variable that takes the outcome's name, for a gateway after the task to read. Its choices are the outcomes." A variable the file names that is not a choice variable shows as written until you pick another.

  Switch **Counts as rejection** on for an outcome that turns something down, such as **Decline**. An instance whose task ended with that outcome shows a red **Rejected** label in the [Processes](/keel/business/processes/#what-a-row-shows) list, in [Work](/keel/business/work/#what-a-row-shows), on the instance's page and beside its DMS documents, until that task is taken up again or ends with another outcome. The label stays on an instance that ends right after the rejection. The switch applies to the instances that run on the version you publish it in. Viewers see the switch but cannot change it. The label does not tell the document system by itself: to mark the document there too, add a system step after the rejecting outcome.
- **Checks**: "Each condition must hold once the completion's values are in, or Keel refuses the completion with its message." One box for each check, with its **Condition** (a CEL condition over the process's variables) and its **Message**, and **Remove check**. With none: "It has no checks." To add a check, fill in the empty **Condition** and **Message** below them. **Add check** becomes available once both are typed.
- **Maker-checker**: "Whoever completed one of these tasks may not complete this one." The tasks are chips, and an **Add** menu picks another user task, manual task or agent task of the process. A task the file names and no longer holds shows as written. With none: "Anyone may complete it."
- **Authority**: "The person completing it needs an authority limit in this scope at least as large as the amount." **Amount variable** picks a whole-number or decimal variable of the process (if the file names a variable of another type, it shows as written), and you type the **Scope**. While either is missing: "An authority check needs its amount variable and its scope." Emptying the **Scope** of a saved authority takes it out of the file, and the panel keeps the amount until you type a scope again. **Clear** removes the authority check.
- **Service level**: "An ISO 8601 duration from the moment the task is ready, such as PT4H or P2D." You type the **Goal** and the **Deadline**. A new service level is saved once it has a deadline. A goal on its own shows "A service level needs a deadline." and waits. A saved service level that loses its deadline shows the same message, and Keel's checks list it in **Problems**. Once it is saved: **Business time**, "Counts working time on the process's calendar." (with "The process has no calendar: pick one in its settings." when the process has none), and **Past the deadline, escalate to**, **None** or a queue. **Clear** takes it away.

The panel keeps a condition or a duration exactly as you typed it and does no checking of its own. Keel's checks list anything wrong in **Problems**, under the picked task: a check that is not a condition, for example, or an outcome variable whose choices are not the outcomes.

A task from another modeller can hold Keel settings the panel does not show. Its panel then says "It holds Keel settings this panel does not show. They stay in the file as written." and every change you make keeps them.

**A business rule task.** **Rule** is one of the project's rules, by name. A rule the project no longer has, or that only this draft holds, shows as a readable form of its key. If the rules cannot be read, the section says "The project's rules could not be read." with **Try again**.

**Assignments**: "Each result of the rule goes to a variable." There is one box for each assignment, with the rule's **Result**, the **Variable** it goes to and **Remove assignment**. With none, it says "It assigns none of the rule's results." To add one, fill in the empty **Result** and **Variable** below; **Add assignment** becomes available once both are given.

**A service task.** A service task does one thing, and its **Call** tab asks which. **What it does** has three choices: **Calls a system**, **Calls an agent** and **Starts a case**. A service task with no call says "It does nothing yet."

Picking a kind does not save anything yet. The panel holds your pick until you fill in the first settings that kind needs, as each section below describes. If the task already holds a call of another kind, a sentence warns you what saving will do: "Saving this replaces its call to a system and everything that call holds.", "Saving this replaces its call to an agent and everything that call holds." or "Saving this replaces its start of a case and everything that start holds." The old call goes completely, in the same change that adds the new one, and one **Undo** brings it back. Nothing carries over from one kind to another.

A task that holds more than one call, or a Keel setting the panel does not show, says "It holds Keel settings this panel does not show. They stay in the file as written." and shows its first call.

- **Calls an agent** has an **Agent** section. **Agent** is one of the project's agents, with "The agent that completes the task, under its contract." and "Pick an agent"; there is no **None**, since a service task needs its call, and **Delete** removes the task. **Raised hands go to** picks a queue: "The agent's questions go to this queue, and so does the task when the agent is switched off." Until both are picked, the section says "Pick where its raised hands go to save it." or "Pick its agent to save it." and nothing is saved. Once the agent is saved, the section has its **Tools**, **MCP servers**, **Knowledge** and **Reads**, as [a user task's drafting agent](#the-panel) does, and the panel adds the **Fields** and **Outcomes** tabs and fills **Rules** with the sections of a person's task: **Writes**, **Outcomes**, **Checks**, **Maker-checker**, **Authority**, **Service level**, in the same words. **Authority** says "Whoever completes it, the agent or a person when the agent is switched off, needs an authority limit in this scope at least as large as the amount." The **Add** menu of **Maker-checker** offers the process's user tasks, manual tasks and agent tasks.
- **Calls a system** has a **Call** section. **Connection** is one of the process's connections, "Pick a connection". In a draft these are the process's connection files; otherwise, the published ones. A connection the process no longer has shows as written. With none: "The process has no connections yet. Add one on its Connections tab." Picking the first connection saves the call.

  Once the call is saved, you get **Method**, "Pick a method"; **Path**, "After the connection's base URL. `{variable}` puts a variable's value in it."; **Accept statuses**, "Statuses outside 2xx that count as answers, such as 404."; and **Timeout (seconds)**, "Blank for the connection's." If the statuses are not whole numbers, the box says "Write each status as a number, such as 404." If the timeout is not a whole number, it says "Write a whole number of seconds." A refused box saves nothing and keeps what you typed. A blank box removes its setting.

  You also get **Request**, which says "Query and Headers are JSON objects of names and values, and Body is JSON. A value is a string, or `{"$field": "amount"}` for a variable's value." In **Query** and **Headers**, type each name and its value in quotes, separated by a colon, the pairs separated by commas, all inside braces, such as `{"channel": "branch"}`. To send a variable's value, write `{"$field": "amount"}` with the variable's name in place of the value. **Body** takes the same form. The [designer agent](/keel/builder/designer-agent/) can fill these boxes in for you. Each box saves when you leave it. A box not in this form says "Write this as a JSON object." or "Write this as JSON.", and an entry with no name says "Each entry needs a name." A blank **Body** removes the body. A query Keel cannot read is kept, and the panel says so.

  **Outputs** says "Each variable takes the value at a path of the answer, such as `$.body.clear`." It has a row for each variable: its name, a box for the path in the answer, and a remove button (×); with none, "It maps nothing from the answer." An **Add** menu offers the process's variables it does not map yet, and a new row is saved once you give it a path.
- **Starts a case** has a **Case type** section and a **Waits** section. **Case type** is one of the project's case types that is not retired, by name, "Pick a case type". If they cannot be read, the section says "The project's case types could not be read." with **Try again**. A case type the project no longer has, or that only this draft adds, shows as a readable form of its key.

  **Waits** is **Waits until the case closes** or **Goes on at once**, "Pick one". When it waits, there is also **If the process leaves the task first**, "What becomes of its case when the process leaves this task before the case closes.": **Leave the case running**, or `Send the case <event>` for each event of the case type that interrupts, by its label; an event the case type lacks shows as written. Once the start is saved and waits, it also has **Resolution variable**, **None** or a string or choice variable of the process that no result takes: "A string or choice variable that takes the case's resolution when the case closes." A new start is saved once it has its case type, whether it waits and, if it waits, what becomes of its case. Until then the section says "Pick its case type to save it.", "Pick whether it waits to save it." or "Pick what becomes of its case to save it." Switching to **Goes on at once** removes what only a waiting start holds: what becomes of its case, the resolution variable and what it receives. Switching to another case type keeps what the start names, and Keel's checks list in **Problems** whatever the new case type does not take.
- **Passes in** (once the start is saved) has a pick for each field of the case type, in its order, labelled by the field and described by its type, such as "Decimal · required". Each is **Not passed** or a variable of the process of that type. A field the start fills that the case type does not declare shows by its name with "Not declared by the case type". Without a case type it says "Pick a case type to see what it takes."; for one neither published nor added by the draft, "This case type is not published, and this draft does not add it."; if it cannot be read, "The case type could not be read." with **Try again**; and for one with no field, "The case type declares no fields."
- **Receives** (once the start is saved and waits) says "When the case closes, each variable takes a field of the case." One box for each result has a **Variable**, the **Field** of the case it takes, and **Remove**; with none, "It receives nothing when the case closes." To add one, pick a **Variable** and a **Field** below them; **Add result** becomes available once both are picked. Variables another result already takes, and the resolution variable, are not offered.

**A call activity.** A call activity starts another process of the project and, unless you say otherwise, waits for it. Its panel has four sections.

- **Process** is the process it calls, one of the project's other processes by name, published or added by the draft: "Each call starts the newest published version of the process, and waits until it ends." and "Pick a process". With none picked it says "It calls no process yet." A process the file names that the project lacks shows as written. If the project's processes cannot be read the section says "The project's processes could not be read." with **Try again**. Picking the process that is already picked changes nothing.
- **Waiting** has two switches. **Wait for it to end** is on: the call activity waits until the called process ends. Switch it off and the call activity goes on at once, and the called process runs on its own: it is not cancelled when this instance ends, and nothing it ends with comes back. The business app shows it under **Processes it called**. Use it to hand work to people the flow need not wait for, such as telling them a document was approved. **Counts its rejection as its own** is off. Switch it on and, when the called process ended wearing a red **Rejected** label (see **Counts as rejection** under **Outcomes** of a task), the call activity wears it too, and the label of the instance that called shows which task refused. It is not available while the call does not wait. A call that does not wait cannot also receive values or take the rejection: Keel's checks name the call activity.
- **Passes in** has a pick for each variable the called process declares, in its order, labelled by the variable and described by its type, such as "Text · required". Each is **Not passed** or a variable of this process of that type; **Not passed** takes the pass away. A pass the file holds for a variable the called process does not declare shows by its name with "Not declared by the process". Without a process it says "Pick a process to see what it takes."; for one neither published nor added by the draft, "This process is not published, and this draft does not add it."; if its variables cannot be read, Keel's own words when it says why (the process is not valid, its definition is broken or its file is unknown), else "The process's variables could not be read.", with **Try again**; and for one with no variable, "The process declares no variables."
- **Receives** says "When the process ends, each variable takes one of the process's variables." One box for each receive has a **Variable** of this process, the **From** variable of the called process it takes, and **Remove**; with none, "It receives nothing when the process ends." To add one, pick a **Variable** and a **From** below them; **Add** becomes available once both are picked. A variable that already receives a value is offered only in its own box. Picking another process starts the new one with a clean slate.

A call activity from another modeller can hold Keel settings the panel does not show, and says so just as a task does. Keel's checks report its problems at the call activity: see [Problems](#problems).

**A lane.** A lane's name is the queue of the tasks in it, as [Lanes](/keel/processes/#tasks-that-people-do) says. Its panel has **Name**, as every element does, and **Queue**: "A lane's name is the queue of the tasks in it. Picking a queue names the lane so that it reads as that queue's key." It offers the project's queues whose key a lane name can match. Picking one names the lane for you: with the queue's name when that name reads as its key, or with the key otherwise. A line says what the lane gives: `The tasks in it go to the queue <queue>, unless a task names its own.`, "Its name reads as no queue key." or "A lane with no name gives its tasks no queue." Watch out for a queue Keel Builder made from "Front desk": its key is `front-desk`, but a lane named "Front desk" reads as `front_desk`. Pick the queue from the list and the lane is named `front-desk`, which matches. When Keel holds your DMS's organisation chart and a supervisor has made queues follow its units, the panel also has **Unit**: it lists those units, each by name (a unit followed by several queues is listed once for each, as `Legal · Committee`), and picking one names the lane for that unit's queue, the same way.

#### Instances

A user task, a manual task, a service task, a business rule task and a call activity can run more than once each time the flow reaches them, for example once for each document in a list. See [A task that runs for each item](/keel/processes/#doing-a-task-several-times). Their panels end with an **Instances** section.

- **Runs** picks **Once**, **Several times, all at once** or **Several times, one after another**. A task that runs once reads **Once**. Picking one of the "several times" ways adds the marker, or switches the way and keeps what the file says about its instances. Picking **Once** removes the marker and everything the file says about its instances. Each is one step of **Undo**, and picking the way the task already runs changes nothing. The rest of the section appears once the task runs several times.
- **How many** picks **One for each item of a list** or **A number of times**. As with a service task's **What it does**, picking a way the file does not hold yet changes nothing until you give that way's first setting. Picking another element, another way of running, or a count changed by an Undo resets the pick.
  - **One for each item of a list** has **List**, "Each instance takes one item, in the list's order. The list is read once, when the task starts.", one of the process's list variables ("Pick a list"), or "The process declares no list variable." when it has none. It has **Each instance's item**, "A variable that holds the instance's item while it runs, and nothing outside it.": **Not given**, or a variable of the shape of the list's items that takes every choice they may hold. The list, the results and the result are not offered, and neither is a required variable.
  - **A number of times** has **Number of times**, "A whole number from 1 to 100, or an expression of the variables.", a box that saves when you leave it, and **Each instance's number**, "A variable that holds the instance's number, from 1, while it runs.": **Not given**, or one of the process's whole-number variables that is not required.
  - Picking a list, or typing a number, removes the other way's count in the same change, and keeps the item when it still fits. **Each instance's item** and **Each instance's number** are disabled while the file holds the other way's count, so you cannot remove that count by accident.
- **Results** picks the list the instances' results are collected in: **Not collected**, or one of the process's list variables. "When the task ends, a list of what each instance gave, in the order of the items. An instance that gave nothing adds nothing." **Each instance's result**, "The variable each instance writes. It goes into the list, never into the process's variables.", is a variable of the shape of the list's items whose choices the list takes ("Pick a variable"). Nothing is saved until both are picked, and then a single change writes both. **Not collected** removes both. Picking another list keeps the saved result when it still fits. Otherwise the new list waits for a result, and the file keeps the old pair until both are given. The list the instances take, and the item variable, are not offered here.
- **Ends early when** is a box for a CEL condition. It saves when you leave it, and leaving it blank removes the condition. "Read each time an instance completes, over the variables, the results so far, numberOfInstances, numberOfCompletedInstances, numberOfActiveInstances and numberOfRejectedInstances. When it holds, the instances still open are withdrawn. Left empty, the task ends when every instance has."
- On a user or manual task, a checkbox, **Each person completes one instance at most**. When it is ticked, no one person completes two of the task's instances. A service task, a business rule task and a call activity have no such box, because an agent, a call or a rule completes every instance as one actor.

If the file names a list, item, results list or result that the process does not declare, it shows as written in its pick and stays until you pick another. When the instances hold Keel settings the panel does not show, the top of the section says "It holds Keel settings this panel does not show. They stay in the file as written." and every change you make keeps them. A file from another modeller that names the list in its own way shows **How many** with neither way picked, and Keel's checks list in **Problems** that the task needs a number of times or a list. Pick one to fix it.

#### Event subprocesses

An event subprocess is a subprocess that no flow enters or leaves. It starts on its own while the process or subprocess around it runs, for example when a customer's message arrives or a timer fires. See [An event subprocess](/keel/processes/#when-something-goes-wrong-or-changes). In Keel Builder you work with one from the process's or a subprocess's panel, the Change element menu, and its start event's panel.

**Add one.** The process's **Settings** tab, with nothing picked, ends with **Event subprocess**: "Starts while the process runs: when its timer fires, its message or its signal arrives or an error is thrown in the process." An expanded subprocess's **Connect** tab has the same pick, "Starts while this subprocess runs: when its timer fires, its message or its signal arrives or an error is thrown inside it.", with **Add inside**. Pick what starts it, from "Pick what starts it":

- **On a timer**
- **On a timer, alongside the rest**
- **On a message**
- **On a message, alongside the rest**
- **On a signal**
- **On a signal, alongside the rest**
- **On an error**

**Add** (or **Add inside**) becomes available once something is picked. It adds an expanded event subprocess below what the process or subprocess already holds: a start event with the trigger you picked, joined by a flow to an end event. The new event subprocess is then picked, and you can pick its start event to set it up. "On a timer", "On a message" and "On a signal" interrupt; the "alongside the rest" choices do not. All of it is one step of **Undo**. A collapsed subprocess has no such pick. If the drawing refuses, a message says "An event subprocess cannot be added here." The pick only shows while the diagram can be changed.

**Change element.** An expanded subprocess lists **Event sub-process**, which turns it into an event subprocess and keeps what it holds. It is taken out of the flow, so its boundary events and flows are removed. If it had one flow in and one out, the elements before and after it are joined.

An event subprocess lists **Sub-process**, which changes it back. Its start event becomes a plain one, and a timer's or a message's Keel settings go with the trigger.

The start event of an event subprocess lists **Message start event**, **Timer start event**, **Signal start event**, **Error start event**, **Message start event (non-interrupting)**, **Timer start event (non-interrupting)** and **Signal start event (non-interrupting)**, leaving out the kind it already is. On a timer, message or signal start it also offers **Toggle non-interrupting**. As with **Starts on**, changing a timer into a message or signal drops its business time, and changing a message into a timer or signal drops its key and what it writes. One **Undo** puts it all back.

**An event subprocess's panel** has its title with the rename pencil, **Delete**, and, on its **Connect** tab, the same pick a subprocess has for adding an event subprocess inside it. It has no **Next element**, **Connect to** or **Boundary event**, because no flow enters or leaves it. It explains: "No flow enters or leaves an event subprocess: its start event starts it while the process or subprocess around it runs. Pick its start event to say what starts it."

**Its start event's panel**, headed **Start event**, has:

- **Starts on**: **A timer**, **A message**, **A signal** or **An error**. Picking the one the file holds changes nothing. Any other pick replaces the start event's trigger with an empty one of that kind, and removes what only the old one used: a timer's business time, or a message's writes and key. Picking **An error** makes it interrupting. With nothing picked it says "Pick what starts this event subprocess." A subprocess changed into an event subprocess keeps its plain start event, which has no trigger yet, so Keel's checks refuse it until you pick one.
- Then the settings of the trigger, as on a catch event or a boundary event. **A timer**: **Timer**, **Duration**, **Date** or, when it does not interrupt, **Repeats**, and **Business time**. **A message**: **Message**, **Key** and **Writes**. **A signal**: **Signal**. **An error**: **Error**, which offers **Any error** first, then the file's errors and **A new error**: "Catches the error of this code thrown inside its process or subprocess, unless a boundary event nearer to it catches it first; Any error catches every code."
- For a timer, a message or a signal, **Interrupting**: "An interrupting event subprocess stops everything else its process or subprocess is doing. One that does not interrupt runs alongside it, each time it starts." For an error: "An error always interrupts." A file from another modeller can say an error start event does not interrupt, which Keel's checks refuse: its panel then shows **Interrupting**, off, so you can switch it on.

The Elements list labels an event subprocess as such, for example **Chase the claim · Event subprocess**. A problem Keel places at an event subprocess's start event shows when you pick that start event.

#### Elements, and the keyboard

The drawing takes keyboard input when it has focus, but its palette and context pad do not. So you can also reach and build everything without the pointer or the canvas. The **Elements** tab of the process's panel (open **Details** with nothing picked) lists every element on the drawing, such as **Review the loan · User task**: its name (or its id), then its type. Type in **Find an element** to narrow the list; with no match it says "No element matches." Press an element to pick it. The panel shows it and the address keeps it. Viewers see the list too. From there, use **Add after**, **Connect to** and **Attach** on the element's **Connect** tab to draw. You can draw everything this way except lanes, pools, text annotations, groups and the start event, which you make from the palette.

#### Problems while you change

For editors and owners the checks still run by themselves, just not after every change. They wait until the draft is saved and you have paused for a moment, so a minute of drawing triggers a few checks rather than one per save. In the meantime the **Problems** tab says **You changed the draft since this dry run.** and the drawing shows no marks, so none sits on an element you moved, changed or deleted. Until the next check, a problem at an element you deleted names it in plain text, such as `score`, and is not a button.

### Problems

In a draft, the **Details** panel has a **Problems** tab showing how many problems the checks found, such as **Problems · 2**. The **Details** button shows the same number, and the tab opens first whenever there are problems. It lists what the checks found in this process: the problems in its file, and those Keel placed at it, such as one in its connection file. Problems in other files, such as a case type, are not listed here.

The checks run by themselves, so editors and owners do not need to press **Dry run**. Opening the draft's file checks the draft (unless it was already checked in its current state), and the draft is checked again whenever it changes, for example after an upload or **Load the latest**. While the checks run, the section says **Checking the draft…** Viewers read "Only the project's editors and owners run the draft's checks." and no check runs for them.

Each problem shows:

- an **Error** mark, for a problem that stops a publish, or a **Warning** mark, for one that does not, such as a setting from another modeller that Keel ignores, or a file whose diagram is missing or partial;
- Keel's message;
- where it is. A problem at an element of the drawing names it, such as **Score the applicant · Script task**: its name (or its id), then its type. Press it to pick the element. A problem at the process reads **The process**. A problem at an element the drawing does not show (such as **Documents · Message**), at a place Keel describes in its own words, or in another file of the process, is listed but is not a button. A problem in another file of the process names that file, such as `bureau · Process connection checking/bureau` for a connection file.

The drawing marks the elements the problems name. An element with an error gets a red outline and glow; one with only a warning gets an amber outline and glow. The element you picked is drawn in the focus colour with its own glow, and the drawing scrolls to it.

When you pick an element, from a problem or on the drawing, its **Problems** tab shows only that element's problems, with **Show every problem** and the total count. An element with none reads **No problem here.** Press the drawing's background, or **Show every problem**, to list them all again. The address keeps the element, so you can send a colleague a link straight to it.

The tab also says:

- **You changed the draft since this dry run.** when the draft changed after the checks ran. Until they run again, the list is from the older run and the drawing shows no marks.
- **Keel found no problem in this process.** when there is none.
- Keel's message, with **Try again**, when Keel refused to run the checks. They will not rerun by themselves for that state of the draft, so press **Try again**.

In a case type's designer, the **Dry run** panel links a problem placed at a process to that process, such as **Process loan-review**, with the named element already picked.

## The Versions tab

The Versions tab has one row for each publish that stored a version of the process, newest first. A row such as `v2 · 20 Oct 2026 · Ana Pop · Tighten KYC` gives the version, the day, who published it and the draft's title. Beside it you see how many instances run on that version: `3 instances running`, `1 instance running`, or **No instances running**. If the process was never published, the tab says **Not published yet.**

![The Versions tab of Loan review: one version, v1, with its day, who published it, the draft's title and 3 instances running](../../../../assets/screenshots/keel-builder-process-versions.png)

Press a row to open it:

- **Download v2** saves that version's file as `loan-review-v2.bpmn`.
- **Show the diagram** opens the Diagram tab on that version.
- Under them, what the version changed in the process's file, line by line: the file before the publish against the file after it, with three unchanged lines around each change. As on the review page, the diagram is left out ("Its diagram is left out."), and "Only its diagram changed." tells you when nothing else did. A version that did not change the process says so with its name, such as "This version did not change Loan review."

If the publishes cannot be read, the tab says why in Keel's words, or "The project's publishes could not be read." If a version's changes cannot be read, it says "What this version changed could not be read." Each comes with **Try again**.

### Moving the instances of an older version

Publishing a new version does not move the running instances. Each one stays on the version it started on until you move it ([Moving instances to a newer version](/keel/processes/#change-a-published-process) says when that is possible). Under each older version that still has instances running, a section such as **Move from v2** forecasts what a move would do. Keel checks the oldest thousand of those instances as they stand now:

- "Of the 12 instances running on v2, 10 can move to v3 and 2 cannot." When there are more than Keel checked: "Keel checked the 1000 oldest of the 4213 instances running on v2: 980 can move to v3 and 20 cannot."
- Under it, the reasons the others cannot move, most common first, each with how many instances it affects: "Pay is open, and version 3 has no element pay · 2 instances".
- If the check cannot be made, the section says why, in Keel's words, or "Keel could not check the instances running on v2.", with **Try again**.

Editors and owners can press **Move running instances to v3**. It asks first: **Move the instances running on v2 to v3?** "Each one that can move goes to v3 with its open tasks and their work. One that cannot stays on v2, and the move lists it with why. A move cannot be undone." **Move them** starts the move. The button is disabled for viewers, when no instance can move, and while a move of this process's instances is already running ("A move of this process's instances is running."). If Keel refuses to start the move, the section says why in Keel's words, such as "A move of the running instances of loan-review is running: wait until it is done."

Above the rows, **Moves** lists the process's moves, newest first. Each card shows:

- when and where, such as `v2 to v3 · 20 Oct 2026, 10:00`, with **Running** or **Done**;
- a progress bar labelled with how many instances it has handled so far, moved and stayed together ("8 of 10 instances handled");
- the breakdown, such as "6 moved · 2 stayed · 2 remaining".

A running move refreshes every five seconds until it is done, and then the counts of instances on each version refresh too. When a move left instances behind, **Instances that stayed (2)** opens a table with **Instance** and **Why**. It is sorted by number the way people count (P-000009 before P-000010) and shows fifty at a time, with **Show more**. Each row shows the instance's number and each reason on its own line, never its data. Those instances stay where they were, and their reasons use the same words as the forecast.

If the moves cannot be read, the tab says why in Keel's words, or "The moves of running instances could not be read." If the list of instances cannot be read, it says why in Keel's words, or "The instances that stayed could not be read." Each comes with **Try again**.

## The Figures tab

The Figures tab shows how the process's instances and tasks have done. Nothing loads until you open it. The address keeps the tab, the period and the version, so a link you share opens the same view.

- **Period** offers **Last 7 days**, **Last 30 days** and **Last 90 days**, and opens on 30 days.
- **Version** offers **All versions**, then, newest first, the current version and each version with instances that are running, need a supervisor, or started or finished in the period, such as `v3 · current` and `v2`.

Under them, six tiles show the instances' figures (screen readers hear them as *Figures of Loan review*, or *Figures of Loan review v2* when a version is picked): **Running**, **Needs a supervisor**, **Started**, **Finished**, **Failed or cancelled** and **Median to finish**, with the caption "Running and needs a supervisor are as of now. The other figures cover the last 30 days." **Finished** adds `28 completed · 2 ended` when any ended, **Failed or cancelled** adds `1 failed · 3 cancelled` when any failed or was cancelled, and **Median to finish** adds `90% within 4.2 d`. [Figures](/keel/processes/#figures) says what each counts. An instance counts under the version it runs on, or the one it ended on.

![The Figures tab of Loan review: Period and version picks, six figures, then the Versions and Tasks tables](../../../../assets/screenshots/keel-builder-process-figures.png)

- **Versions** is a table with a row for each version, `v3 · current` and `v2`, and the same six columns, whatever **Version** says.
- **Tasks** is a table of the process's tasks, for all versions or the version picked: **Task**, **Waits on**, **Open**, **Done**, **Median time**, **Met deadline**, **Waited to be taken**, **Waited to start**, **Worked for** and **Incidents**, with the caption "Open is as of now. The other figures cover the tasks done in the last 30 days. A task that runs for each item counts each of its instances." The columns are those of the [Processes page](/keel/business/processes/#figures-supervisors). A process with no task to measure says "This process has no task to measure." A version whose file no longer loads says "Version 2 no longer loads, so its tasks cannot be shown."

While a new choice loads, the tab keeps the last figures on screen, dimmed. If Keel cannot read them, the tab says **The figures could not be loaded** with Keel's reason, such as "The figures took too long to read. Try a shorter period." or, for a version the process does not have, "The project has no process loan-review v9.", and offers **Try again**. **Period** and **Version** stay available. A process that only a draft holds says **Not published yet.** and loads nothing.

## The Connections tab

The tab says: "The connections this process calls, with their credentials. Its connection files are changed in a draft."

With no draft open, each of the process's connections shows its **Base URL** and **Authentication**, read-only, as published. In a draft, each connection file looks just like one on a case type's [Connections tab](/keel/builder/connections/): **Base URL**, **Authentication** with whatever its kind needs, **Idempotency-key header** and **Default timeout (seconds)**. Editors and owners can change them, except during the designer agent's turn; viewers can only read them.

**New connection**, for editors and owners, asks for a **Name** in a dialog that says "It is made in the draft. Its calls need a base URL next." and creates the file in the draft. A connection file is never deleted.

Each connection also shows its credentials, as a case type's [Connections tab](/keel/builder/connections/#credentials) does:

- **Set credential**, or **Replace credential** when one is set, and **Delete credential**, which asks first. Editors and owners see these buttons; viewers can only read the credentials. The dialog is **Set the *kind* credential of *connection***, and the page says **Credential set. It is not shown again.**
- Each credential shows its kind, the hosts it is sent to, and who set it and when. It never shows the secret.
- A connection with no credential says **No credential is set.** One that authenticates with **None** says **It sends no credential.**
- If setting or deleting a credential is refused because your installation keeps no credentials, the tab says **Credentials are off in this installation.** and removes the credential buttons.

Under them, **Who changed credentials** lists the changes to this process's credentials, newest first, such as "Ana Marin set the API key credential of bureau for bureau.example · 20 Oct, 09:00". With none, "No one has changed a credential of this process yet."

A process with no connection says **This process has no connection yet.** If the connections cannot be read, the tab says why in Keel's words, or "The connections could not be read.", with **Try again**. In a draft, the tab does the same if the connection files cannot be listed. [A process's connections](/keel/processes/#calling-other-things) explains how a process's connections are kept.

## Processes that work with documents in the DMS

A process can ask the DMS, Surogate's document system, to do something once a person has decided it. Keel ships three samples, `dms-move`, `dms-approval-marks` and `dms-reply`, each a process and a connection. To use one, publish the process and its connection together in a draft, give the DMS's service key as the connection's credential, as on [the Connections tab](#the-connections-tab), and create the queue **documents** (and the units' queues, below). A DMS rule then starts the process with the document. The call acts in the DMS as the person who completed the task before it, so the DMS records who asked; that person has to have signed in to the DMS once and belong to its organisation.

A process that has to link its document to itself, so that the DMS lists it on the document and sends it events, does that with a call of its own. Keel ships it as the sample `dms-link-check`: see [Link a DMS document](/keel/examples/link-a-dms-document/).

When the DMS refuses, the instance waits in a task for a person: **The move was refused**, **The mark could not be applied** or **The reply could not be sent**. The task does nothing in the DMS: the person makes the change there, or starts the process again, and completing the task ends the instance. When the DMS cannot be reached or fails, the step fails and the instance needs attention, as for any call to another system.

- **File a document in the folder of a stage.** A person picks the stage, **Approved** or **Archived**, in **Choose the stage**, and the process files the document in that stage's folder. The folder of each stage is written in the step of that stage: replace the sample's placeholders with your DMS folders before you publish. The person who chooses needs the right to edit the document, and, to move it to another library, the right to move it out of its folder and to create one in the folder it enters, since the DMS records the move in their name. Another stage is one more branch of the same shape.
- **Apply the approver's signature or stamp.** With **Approve the document**, the approver picks **Signature** or **Stamp**, and the process asks the DMS to put the approver's scanned image on the document, in its PDF and its Word version. The approver has to be able to change the document, and an approver with no scanned image of that kind sends the instance to **The mark could not be applied**. The DMS has to offer this action first.
- **Reply to whoever sent a document.** A registrar registers the incoming document, the legal unit and the finance unit each do their part from their own queue, one after the other, and a person writes the reply in the DMS and gives its id; that person has to be able to read both documents. The units' tasks only record that they answered: what they said goes into the reply. The process then asks the DMS to mail the reply to the address of the person who sent the incoming document. A document with no sender address sends the instance to **The reply could not be sent**. Create the queues **legal** and **finance** before you publish. A unit can answer in a case of its own instead: use a step that starts a case. The DMS has to offer the mailing first.

## Review and publish

In **What changes** on the [review page](/keel/builder/publish/#review-and-publish), a process's file is listed by name, such as **Process Loan review**. The name comes from the draft's file, or from the published file, or failing both, the key. Beside it you see **Added**, **Changed** or **Removed**, and the file's lines, published against draft, with the diagram left out ("Its diagram is left out."). A changed connection file of a process reads **Process connection** with its process and name, such as **Process connection checking/bureau**.

When you open **Review and publish** from a process, the link back reads **Back to the process** and returns you to the process in the draft. After you publish, the confirmation page also offers **Back to the process**, which leads to the published process.

## Who can do what

| | Viewer | Editor | Owner |
|---|---|---|---|
| See the list, a drawing, its versions and connections | Yes | Yes | Yes |
| **Download** a file | Yes | Yes | Yes |
| **New process**, **Upload a file**, **Change the diagram** | No | Yes | Yes |
| **Lay out the diagram** | No | Yes | Yes |
| **Ask the designer agent**, and **Describe it to the designer agent** in **New process** | No | Yes | Yes |
| Change a draft's diagram, and set the process, a task, a service task, a rule task, a lane, a flow, a timer, a message, a signal or an error in the panel | No | Yes | Yes |
| Make and change a process's connection files in a draft | No | Yes | Yes |
| Read the panel and **Elements** | Yes | Yes | Yes |
| Run the draft's checks, **Dry run**, publish | No | Yes | Yes |
| Read the forecast of a move of running instances, and follow the moves | Yes | Yes | Yes |
| Read the process's figures | Yes | Yes | Yes |
| **Move running instances to v3** (an older version's, to the current one) | No | Yes | Yes |
| Set, replace and delete a connection's credential | No | Yes | Yes |

## Clone a process

**Clone**, at the end of each row on **Processes**, makes a new process from an existing one. It is a quick way to start a variant, such as a loan review for a second branch. Editors and owners can use it.

1. Press **Clone** on the row.
2. Give the copy a **Name**. The **Key** starts as the original's with `-copy` added; change it if you like. As with **New process**, it must not be taken already: "A process has this key already."
3. Choose the **Draft** the copy is saved in: a new one, or one that is open.
4. Press **Clone**. Keel Builder saves the copy in the draft and opens it there.

A published process is copied from its current published version. A process that only a draft holds has **Clone** too, and is copied from the draft's file. The copy gets the original's scenarios and connections, but not the connections' credentials, so set those on the copy.

Nothing published changes. The copy is published on its own, starting from version 1, and changing it never touches the original. In the file, only the process's name differs. Its messages and signals are the same as the original's, so the copy waits for the same things the original does.

When you test or publish, the check warns about each message that two processes wait for: "the message … is also awaited by the process …: rename it in one of them if both should not receive it". It is only a warning, so you can still publish. If only one process should receive the message, rename it in the copy.

When you clone from the portal's console, the dialog adds that the portal's settings for who changes, starts and sees the workflow are copied too. See [Workflows](/portal/console/workflows/#cloning-a-workflow).
