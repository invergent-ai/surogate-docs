---
title: BPMN processes
sidebar:
  label: BPMN processes
---

A **process** is a business procedure drawn as a flowchart: who does what, in which order, what waits for what, and what happens when something goes wrong. Keel lets you draw it in BPMN 2.0, the notation used by modellers such as Camunda Modeler and bpmn.io, and then runs it for you. Each run of a process is an **instance**, numbered like **P-000001**.

Builders draw, set up and publish processes in **Keel Builder**. Staff start instances and work their tasks in the **business app**, in the same queues and on the same Work page as the steps of cases. Supervisors watch the instances that need them.

This guide takes one process from the first drawing to a running instance. Each part tells you where in the apps you do it, and links to the page that covers every screen.

## Processes and case types

Keel gives you two ways to describe work. They share the project's queues, people, agents, rules and connections, and they can hand work to each other.

| | A case type | A process |
|---|---|---|
| **What it is** | A file about a customer, a claim or a loan that goes through **stages** made of **steps**, with its own fields, files and history. | A flowchart of tasks, decisions, waits and calls, run from a start to an end. |
| **What staff open** | A **case**, on the Cases page. | An **instance**, on the Processes page. |
| **Good for** | Work that people carry through stages and add to over weeks. | Work with a route: parallel branches, timers, messages from other systems, calls to systems and agents, work repeated for each item of a list. |
| **Drawn in** | The designer, as stages and steps. | The process's drawing, in BPMN. |

Use a process when you already have a BPMN model, or when the work is mostly a route that decides, waits and calls other things. Use a case type when the work is a file that people work through in stages.

Use both when a file needs a routed procedure inside it. A case's [process node](/keel/builder/flow-nodes/#processes) starts a process, and a process's task can start a case. Keel starts the other side a moment later, and each side shows the other: a case's page names the process it waits for, and an instance's page names the case that started it. If the waiting side moves on first, Keel withdraws the other. A chain of starts stops at eight, so a case type and a process that start each other can never loop for ever.

## From a drawing to finished work

1. **Draw it** in Keel Builder, on the **Processes** page. Start from an empty diagram, from a BPMN file, or by describing the process to the designer agent.
2. **Set it up** in the **Details** panel of the drawing: the data it keeps, who does each task, how long they have, what each decision depends on.
3. **Check it.** The **Problems** tab of the **Details** panel lists what is wrong while you work.
4. **Publish it** in a draft, with **Review and publish**. The process has a new version.
5. **Start instances** in the business app, from a case, from another process, or from another system.
6. **Work the tasks** on the Work page and on each instance's page.
7. **Supervise.** Supervisors see what needs them and read the process's figures.
8. **Improve it.** Publish a new version. Running instances stay on the version they started on, until someone moves them.

![A published process in Keel Builder: the Loan review drawing on its Diagram tab, with Change the diagram, Upload a file, Download and Ask the designer agent in the header](../../../assets/screenshots/keel-builder-process-diagram.png)

## Build your first process

You will build a small loan review: an underwriter reviews every application, and a manager also approves the large ones. You need to be an editor or owner of the project.

Before you start, make sure the project has three queues, for the underwriters, the managers and the team leads, and that people are in them. You define queues on the [Queues page](/keel/builder/queues/), and a supervisor adds their members on the [Team page](/keel/business/supervisors/).

1. In Keel Builder, open **Processes** and press **New process**. Under **Start from**, pick **An empty diagram**, type the **Name** `Loan review`, and leave the **Key** `loan-review` and the **Draft** **A new draft**. Press **Create**. The process opens in the new draft, with one start event on the drawing. The [draft bar](/keel/builder/drafts/) saves every change you make, so there is no save button.

   ![The New process dialog: Start from A BPMN file, An empty diagram or Describe it to the designer agent, with the Key, Draft and Draft title below](../../../assets/screenshots/keel-builder-new-process.png)

2. **Say what data the process keeps.** Press **Details** at the top right of the drawing. With nothing picked, the panel is headed **Process**. On its **Settings** tab, under **Variables**, press **Add variable** and add two. The first is `amount`, with the **Label** `Amount`, **Type** **Decimal** and **Required** on. The second is `decision`, **Type** **Choice**, with the choices `approve` and `decline`. A process keeps only the variables it declares.

   ![The Details panel of a process: the Settings tab with Name, Queue, Calendar, Knowledge and the Variables table](../../../assets/screenshots/keel-builder-process-details.png)

3. **Draw the route.** Pick the start event. On the panel's **Connect** tab, pick **User task** under **Next element**, press **Add after**, and name it `Review the loan` with the pencil beside the panel's title. Add after it an **Exclusive gateway** named `Large?`. After the gateway, add a **User task** named `Manager approval` and, from the gateway, a second path to an **End event**. Join `Manager approval` to the same end event with **Connect to**. If you prefer, you can draw all of this with the palette and the pointer instead; the panel just saves you the mouse work.
4. **Say who does each task.** Pick `Review the loan`. On its **Who** tab, under **Done by**, set **Queue** to the underwriters' queue. Do the same for `Manager approval` with the managers' queue. A task goes to the queue its **Queue** names. Without one, it goes to the queue of its lane, and failing that to the process's own queue. Members take it from there.

   ![The panel of a user task on its Who tab: Done by with Queue and Person, and Drafted by with Agent and Raised hands go to](../../../assets/screenshots/keel-builder-process-task-panel.png)

5. **Say how a task ends.** On the **Outcomes** tab of `Review the loan`, add `Approve` and `Decline`. Their names are the lower-case forms of the labels. Set **Outcome variable** to `decision`: the task stores its outcome there, so a path after it can read it. A task with no outcomes listed has one, `done`.
6. **Say which way the gateway goes.** Pick the line from `Large?` to `Manager approval`, name it `Over 50,000`, and type `decision == "approve" && amount > 50000.0` in its **Condition**. Name the line from the gateway to the end event `Otherwise`. Pick the gateway and set its **Default flow** to **Otherwise · Sequence flow**, the path taken when no condition holds. A declined loan, or a small one, goes straight to the end.
7. **Give it a deadline.** On the **Rules** tab of `Review the loan`, under **Service level**, type a **Goal** of `PT4H` and a **Deadline** of `P2D`: four hours and two days, counted from the moment the task is ready. Set **Past the deadline, escalate to** to a team leads' queue.
8. **Read Problems.** A new process shows problems until the route is whole, such as a path that does not end at an end event. Press a problem to pick the element it names. Fix them until the **Problems** tab says **Keel found no problem in this process.**
9. **Publish.** Press **Review and publish**, read **What changes** and **Checks**, and press **Publish**. The process has version 1.
10. **Start an instance.** In the business app, open **Processes**, press **New process**, pick **Loan review**, type the **Amount** and press **Start**. The instance opens on its own page.
11. **Work the task.** An underwriter opens **Work**, then the underwriters' queue under **Team queues**, and presses **Claim** on **P-000001 · Loan review** under **Unclaimed**. (**Get next** claims the next task and opens it in one press.) The claimed task is now in **Needs me**: they open it and press **Open process**. Under **Your task** they pick an outcome and press **Submit**. An approved loan over 50,000 then opens the manager's task; any other loan ends the process.

The designer agent can do steps 2 to 7 for you from a description. See [Ask the designer agent](#ask-the-designer-agent).

## What a process can do

Each part below tells you what an element does and where you set it. The Builder's panels are covered in full on the [Processes page of Keel Builder](/keel/builder/processes/#the-panel).

### Tasks that people do

A **user task** waits for a person. A **manual task** is work done outside any application, which someone still marks as done. Both are worked from a queue, or by one named person.

- **Who does it.** The task's **Queue** in the panel. Without one, the queue of the **lane** it is drawn in: a lane sends its tasks to the queue its name matches, and picking the lane's **Queue** in its panel renames the lane to match. Without a lane, the process's own queue. You draw lanes with the pointer; the panel cannot add them. A **Person** in the panel names the one person who completes the task. Keel offers the task on the business app's **Work** page, in the queue's views and in **Get next**.
- **What they fill in.** **Writes** lists the variables the task may set, and which of them are needed. The form people see has these fields and nothing else.
- **How it ends.** **Outcomes** lists the task's results, such as `Approve` and `Decline`, and the variables each one needs. **Outcome variable** stores the outcome in a variable, so a gateway after the task can read it.
- **Rules about completing it.** **Checks** are conditions that must hold, with the message people see when one does not. **Maker-checker** stops a person who completed another named task from completing this one. **Authority** requires an authority limit (set on the Team page) at least as large as an amount.
- **Time.** **Service level** gives a goal and a deadline, with **Business time** to count only working hours on the process's calendar, and a queue to escalate to when the deadline passes. A missed goal is only recorded in the history. A missed deadline puts an escalation in the queue you name, and that queue's members may then complete the task.
- **An agent that drafts.** On a user task, **Drafted by** names an agent that fills in the form first. It proposes an outcome and values, and the form opens with them filled in. The person checks them, changes what they want and presses **Submit**. The person always decides: the agent never completes a user task.

### Decisions

A **gateway** is a fork or a join in the route.

| Gateway | What it does |
|---|---|
| **Exclusive** | Takes the first outgoing path whose condition holds, in the order drawn, else its **Default flow**. |
| **Parallel** | Splits into every outgoing path, or waits for every incoming one. |
| **Inclusive** | Takes every outgoing path whose condition holds, else its default. Where paths meet, it waits for the paths that can still arrive. |
| **Event-based** | Waits for whichever of its timers, messages or signals comes first. |

You type a **condition** on a path in the panel. It tests the process's variables, such as `amount <= 250000.0`. A condition that reads a variable with no value cannot be decided, and Keel refuses the step that reached the gateway, so make sure such a variable gets a value on every path. An exclusive or inclusive gateway with several paths needs a condition on every path except its default, and it needs a default path as soon as any path has a condition.

A **business rule task** applies one of the project's [rules](/keel/builder/rules/), a decision table or a scorecard, and writes the results into variables so a gateway after it can read them. Pick the **Rule**, and under **Assignments** say which variable takes each result. It never waits.

### Data

Variables are the process's memory. You declare them in the process panel, under **Variables**, each with a **Type**, whether the process **Requires** the value, and whether it is **Personal data**. A required variable is asked for on the start form. Tasks, rules, calls and messages write to variables; conditions, deadlines and calls read them. The instance's page shows them under **Data**.

### Waiting

- **A timer** waits for a duration such as `PT2H` (two hours) or `P3D` (three days), or until a date. With **Business time**, it counts working hours on the process's **Calendar**, which you pick in the process panel. You make calendars on the [Rules page](/keel/builder/rules/#calendars). A timer that does not interrupt can also **repeat**: `R/PT1H` fires every hour for as long as the task is open, and `R5/PT1H` fires five times. The first firing comes one interval after the timer starts.
- **A message** reaches one instance. A message can carry a **Key**, a variable such as a claim number, so a system that knows only the claim number still reaches the right instance. A message can also write values into variables you list.
- **A signal** reaches every instance that waits for it, such as "the rates changed". It carries nothing. A **signal throw event** or **signal end event** sends one.
- **A receive task** and a **message catch event** wait for a message.

The apps have no button to send a message or a signal. Another system your team connects to the project sends them, using one of the project's [service keys](/keel/builder/settings/#service-keys). An instance's page shows what it waits for under **Waiting for**.

### Calling other things

A **service task** does one thing, which you choose with **What it does**:

- **Calls a system.** Calls another system through one of the process's **connections**, with a method, a path and the values to send. It waits for the answer, writes the values you name into variables and moves on. A connection holds the system's address and its credentials; you make it on the process's **Connections** tab. Credentials go on the published connection, so publish first, then set the credential on the same tab. It applies at once. If a call fails for good, the instance does not stop silently: the task shows an **incident** for a supervisor.
- **Calls an agent.** Starts an agent on the task. The agent completes it under the task's contract: the variables it reads, the ones it writes, its outcomes. If it needs a person, its question goes to the queue you name under **Raised hands go to**. If the agent is switched off, the whole task goes there.
- **Starts a case.** Starts a case of one of the project's case types, filling its fields from variables. It either waits until the case closes and takes back values and the case's resolution, or moves on at once.

A **call activity** starts another of the project's processes and waits for it to end. You say which variables go in (**Passes in**) and which come back (**Receives**). The called process runs as an instance of its own, with its own number and page. A process cannot call itself, even through other processes. A call activity can also go on without waiting, so the called process runs on its own, or take the red **Rejected** label of the process it called as its own; see [the builder's guide to processes](/keel/builder/processes/).

### Doing a task several times

Need the same task for every document in a list, or three approvals instead of one? A user, manual, service or business rule task, or a call activity, can run more than once: **once for each item of a list**, or a fixed number of times. Set it up in the **Instances** section on the task's **Rules** tab.

- **Runs** is **Once**, **Several times, all at once** or **Several times, one after another**.
- **How many** is **One for each item of a list**, with the **List** variable and a variable that holds **Each instance's item**, or **A number of times**, from 1 to 100.
- **Results** collects what each run gives into a list, in the order of the items.
- **Ends early when** is a condition that ends the task before every run has finished. The runs still open are withdrawn. It can read the number of runs that ended rejected, as `numberOfRejectedInstances > 0`, to stop at the first refusal.
- On a user or manual task, **Each person completes one instance at most** keeps one person from completing two of the runs. The business app words it "Someone else must finish this step."

Each run of a person's task is its own work item, shown as `Approve · 2 of 3`, with its own goal and deadline. The instance's page shows the item under the name. Each run of a call activity is its own instance of the called process. A task that would run more than 100 times is refused, and the business app says "This would run a step more than 100 times. Ask your supervisor." A receive task or a subprocess cannot run for each item. Instead, draw its steps as a process of their own and call that from a call activity that does.

### Starting by itself

A process can start on a schedule instead of waiting for a person. Put a repeating timer on its start event, in Keel Builder: **The process starts**, **On a schedule**, with a cycle such as `R/PT1H` (every hour), `R5/PT1H` (five times) or `R/2026-12-09T08:00:00+02:00/P1D` (every day at 08:00, from 9 December 2026). The first start comes one interval after you publish, or at the first date of the cycle that is still ahead. A start in the past starts nothing at once.

- A scheduled process asks for no data when it starts, so it cannot have a variable the start form requires. A person can still start it by hand.
- The interval counts clock time, not working hours.
- By default, a start is skipped while an instance that the schedule started is still running, so a service that is down does not pile up one instance an interval. Turn on **Let instances run together** to start one at every interval whatever the others do.
- When Keel was off or too busy at the due time, it starts the instances it missed, one at a time, up to 10. Past that it skips ahead to the next date on the schedule.
- Publishing the process again with the same cycle keeps the schedule where it is. A different cycle starts it again from now. A newer version without a timer on its start event ends the schedule.
- A start that Keel refuses, for example because the process's queue no longer exists, stops the schedule: it is not tried again until you publish the process again.

See the [external sync example](/keel/examples/external-sync/).

### When something goes wrong, or changes

- **A boundary event** sits on a task, a call activity or a subprocess. A timer boundary event fires after a duration or at a date. A message or signal boundary event fires when one arrives. An error boundary event catches an error thrown inside. An interrupting one withdraws the task and takes its own path; a timer that does not interrupt starts its path alongside the task, and can repeat: each firing starts the path again, up to 500 times while the task is open.
- **An error end event** throws an error with a code. To catch an error, attach an **Error** boundary event, pick **A new error** and type the code under **Error code**, or pick **Any error**. A task that starts a case, and a call activity, throw these codes: `case-not-started` (Keel could not start the case), `case-failed` (a step's failure closed it), `case-values` and `process-values` (it ended with a value your variables cannot hold), `process-not-started` (the called process is not published, or the values passed do not fit it) and `process-cancelled` (a supervisor cancelled it). An error nothing catches fails the instance.
- **An event subprocess** is a part of the process that no path enters. It waits while the process or subprocess around it runs, and starts when its timer fires, its message or signal arrives, or an error is thrown. It either stops the rest or runs alongside it. Add one from the **Event subprocess** pick at the end of the process's **Settings** tab, or on a subprocess's **Connect** tab, choosing something like **On a timer** or **On a message, alongside the rest**. Then pick its start event to set it up. The business app draws it dotted, and says **Waiting to start** while it waits. A timer that does not interrupt can repeat here too: the event subprocess starts again at each firing, at most 100 at a time. A firing that would start a 101st is skipped, and the timer goes on.
- **A terminate end event** ends everything still open in its process or subprocess.
- A **subprocess** groups steps and can carry boundary events.

## Ask the designer agent

Rather draw in words? The project's [designer agent](/keel/builder/designer-agent/) can draw a process from your description, or change one in a draft. Open a process's page and press **Ask the designer agent**, or start from **New process** and pick **Describe it to the designer agent**. Type a **Name** and a **Description**: what starts the process, who does each task, the decisions along the way and how it ends.

The agent reads what Keel supports, sets up each element as the panel would, has Keel draw the diagram, checks what it wrote, and asks you about anything the description leaves open. It works in a draft and never publishes.

While it works, the process's page is read-only. When its turn ends, **Show changes** lists what it changed (without the diagram), and **Revert** puts a file back. Then you review the drawing and the **Problems**, change what you want, and publish the draft yourself.

## Bring a BPMN file from another modeller

Already have a model from Camunda Modeler or another tool? Press **Upload a file** on a process's page, or pick **A BPMN file** in **New process**. Keel keeps the file exactly as you chose it. A file holds one process, at most 5,000,000 bytes.

- Keel runs start events, user and manual tasks, business rule tasks, service tasks, call activities, receive tasks, timers, messages, signals, the four gateways, subprocesses, event subprocesses, boundary events and end events.
- Anything Keel does not run is refused when you publish, and the **Problems** section names each element. That includes script tasks, plain tasks, send tasks, message throw and message end events, a start event that waits for a message or a signal (only an event subprocess starts that way), a timer on the process's start event that is not a cycle, a repeating timer on an event that interrupts or on a catch event, message and signal boundary events that do not interrupt, loops drawn on a task (draw the loop with a gateway), escalations, compensation, transactions, ad hoc subprocesses, complex gateways, conditional and link events, and data objects. Delete or change these in Keel Builder.
- A second pool, or a message between pools, is not run: Keel runs one process per file.
- Another tool's settings stay in the file through every change. Keel ignores them and warns you.
- A file without a diagram, or with only part of one, can run, but the apps cannot draw what is missing. Press **Lay out the diagram** and Keel draws every missing shape and line, without moving any shape you placed. See [Laying out the diagram](/keel/builder/processes/#laying-out-the-diagram).
- The first change you make to an uploaded file in Keel Builder rewrites the whole file in Keel's own layout. The elements, their settings and the layout stay, but comments in the file are dropped. Keel Builder warns you before that first change.

## Check and publish

A process is saved in a draft and published with it, like any other definition. For editors and owners, the Diagram tab checks the draft as you go and lists the problems on the **Problems** tab of the **Details** panel (see [Problems](/keel/builder/processes/#problems)). Each problem is either an **Error**, which stops the publish, or a **Warning**, which does not. Each one names an element; press it to pick that element on the drawing.

The checks also read the process against the rest of the project:

| What Problems says | What to do |
|---|---|
| A task names a queue the project does not have. | Pick one of the project's queues, or make the queue on the Queues page. |
| A service task calls a connection the process has none of. | Add the connection on the process's **Connections** tab. |
| A task sets a header that its connection already sends, such as the one that carries its key. | Take the header out. Credentials belong to the connection, never to a task. |
| An agent is not one of the project's agents, or lacks a tool, an MCP server or a knowledge base you named. | Pick an agent the project has, or take the tool away from the task. A task can narrow what an agent has but never widen it. |
| A knowledge base is not one the process grants. | Add it to the process's **Knowledge**. |
| A business rule task names a rule the project does not have, a rule with no version in force, or a rule whose tests fail. | Fix the rule, or pick another. |
| A task starts a case type the project does not have, or one that is retired. | Pick a case type that is published and not retired. |
| A call activity calls a process the project does not have, or a variable the called process requires is not passed. | Publish the called process in the same draft, or fill every required variable under **Passes in**. |
| A process calls itself, directly or through others. | Break the cycle. |
| A path does not end at an end event. | Draw it to an end event. |
| A condition cannot be read, or is not a yes or no. | Rewrite it over the process's variables. |
| A task that runs for each item names a variable that is not a list, or a number of times outside 1 to 100. | Pick a list variable, or a number from 1 to 100. |

When you publish a case type or a process that others use, Keel checks it against them too. If a change would break a process that starts or calls it, or a case type that starts it, the publish lists the process and the task. A problem with an older version that cases or instances still run on lasts until they finish or move. A problem with the current version of another process lasts until you publish a new version of it in the same draft.

Press **Dry run** for a full report, or open **Review and publish**, which shows what the draft changes, runs the checks again and publishes once they pass. See [Dry run and publish](/keel/builder/publish/).

## Start and work instances

Staff start instances in the business app, on the [Processes](/keel/business/processes/#starting-a-process) page: press **New process**, pick the process, fill in its required variables and press **Start**. Instances can also start from a case's process node, from another process's call activity, or from another system. Wherever the work shows up, it carries the process's name and the instance number, such as **P-000001**.

**Work.** A user or manual task waits in its queue or with its person. It shows on the Work page in **Needs me** when it is yours, in the queue's views, and in **Get next**. Its row reads the instance and the process, such as **P-000001 · Loan review**. Open it to reach the instance's page. There, **Your task** has the form, with **Submit** and **Return to queue**; **Claim** takes a task that waits in your queue; and **Now** shows tasks others hold. **Delegate** and **Reassign** hand the task to a person or an agent, just as they do for a case's steps.

**The instance's page** shows the process's name, the instance number, its version and start date, its status, the tasks, what it waits for, its diagram, its data and its history. It updates itself as things change. See [An open process](/keel/business/open-process/).

![An instance of Loan review in the business app: Your task with Claim, the diagram with the active task, and the Data tab on the right](../../../assets/screenshots/keel-business-process-instance.png)

**Agents and tasks.** When an agent works a task, you see what it is doing, its plan, and its question if it has one. **Message the agent** sends it a note while it works, and **Open its session** lets you read the session. An agent that drafts a user task fills in the form for you. **Ask to revise** has it draft again with your note, and nothing is sent until you press **Submit**. The page tells you when an agent has failed or is switched off, and what to do then. **Answer in Work** takes you to an agent's question. See [Agents in processes](/keel/business/agents/#agents-in-processes) and [Watch](/keel/business/watch/).

**The Process agent tab.** Ask the project's case agent about the instance, or have it fill in the form of a task you hold with values from the instance's data. It never submits, never picks the outcome and never acts on the instance. See [An open process](/keel/business/open-process/#the-process-agent-tab).

**When a task is no longer open.** If someone else completes a task, or a timer withdraws it, before your submission arrives, the page says "This step is no longer open." and shows the instance as it is now.

**Away.** While you are away, a process's tasks assigned to you move as your absence says, just like a case's steps.

**Agents in queues.** An agent can be a queue's member or a delegate, and take a process's tasks the same way it takes a case's: user tasks that no agent drafts for, and other agents' questions. It never takes a manual task, a task its own agent drafts for, or an escalation. See [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates).

## Supervise

Supervisors find the instances that need them on the **Processes** page, in the **Needs a supervisor** tab. On an instance's page, **Needs a supervisor** lists each task or timer with an incident, and what you can do about it:

- An agent task whose agent failed for good: **Retry** starts the task again with a fresh run.
- A call to a system that failed for good: **Retry** makes the call again as a new call. If the call may have reached the system before it failed, **Retry** asks first, so check the system before you retry.
- A timer that could not fire: Keel cannot retry it. Cancel the process, fix the cause in a new version (for example, a condition that reads a variable with no value), and start a new instance.

Other staff see the same incident on the task's **Now** card, without the button.

To cancel an instance, a supervisor picks **Cancel the process…** under **More actions** and writes a reason. Everything open is withdrawn. A case the instance waits on is cancelled or left running, as the process says, and any process it called is cancelled too. **Move to version…**, also under **More actions**, puts an instance on the process's current version (see below).

The Processes page lists the instances with their status and lets you filter them. Supervisors also see the process's figures there (see [Figures](#figures)).

![The business app's Processes page for a supervisor: the status tabs, the Figures of each process, and the list of running instances](../../../assets/screenshots/keel-business-processes.png)

## Change a published process

You change a published process in a draft, like any definition: open the process, press **Change the diagram**, and publish the draft. Each publish creates a new version, and new instances start on the newest one. **Running instances stay on the version they started on**, with their number, data and history, until they are moved.

**Moving instances.** A move puts an instance on the process's current version, picking up from where it stands. It keeps its tasks, who holds them, their goals and deadlines, the timers it armed, the calls it made, its data and its history.

- A **supervisor** moves one instance from its page: **More actions**, then **Move to version 3…**, where 3 is the current version. The dialog checks first, and tells you if the instance cannot move and why.
- An **editor or owner** moves every running instance of an older version from the process's **Versions** tab, under **Move from v2**. Keel first tells you how many can move and why the others cannot. The move runs in the background, and the **Moves** list shows its progress. An instance that cannot move stays where it is and is listed with the reason.

An instance can move when everything it holds carries over:

- the task it is at still exists in the new version, with the same kind and place;
- that task is worked the same way (the same queue, the same agent and contract, the same call, the same case type, the same called process);
- the new version adds no boundary event to an open task and no event subprocess to a running scope;
- the data fits the new variables.

Anything ahead of where it stands may change freely. Typical reasons an instance cannot move:

| Keel says | What to do |
|---|---|
| "*Task* is open, and version 3 has no element *id*" | Publish a version that keeps the element, or move the instance once it is past it. |
| "*Task* is open for the queue *q*, and version 3 gives it to the queue *r*" | Keep the task's queue, or wait until it is done. |
| "*Task* is open, and version 3 adds the boundary event *B*" | Move once the task is done. |
| "Version 3 refuses its data: *amount*: required" | Declare the variable the way the instance holds it. |

Keel matches the task an instance is at by its id, so you can rename a task safely. A task you delete and draw again is a new element, and an instance at it cannot move. A move cannot be undone: an instance moves only forward, to the current version.

## Figures

Keel counts a process's instances and tasks over the last 7, 30 or 90 days, separately from the cases' figures. Supervisors see them above the instance list on the business app's [Processes](/keel/business/processes/#figures-supervisors) page. Builders see them by version on a process's **Figures** tab (see [the Figures tab](/keel/builder/processes/#the-figures-tab)). The instance figures are **Running**, **Needs a supervisor**, **Started**, **Finished**, **Failed or cancelled** and **Median to finish**. For each task, the task table shows what it waits on, how many are open and past deadline, how many were done, the median time, the share that met the deadline, how long a person's task waited to be taken, and how many incidents it raised. The figures never name an instance or show any of its data.

## Who can do what

| | Viewer | Editor | Owner | Staff | Supervisor |
|---|---|---|---|---|---|
| Read a process's drawing, versions and figures in Keel Builder | Yes | Yes | Yes | — | — |
| Draw, upload, lay out, ask the designer agent, publish | No | Yes | Yes | — | — |
| Move every running instance of an older version | No | Yes | Yes | — | — |
| Start an instance and work the tasks given to you | — | — | — | Yes | Yes |
| Retry a task, cancel an instance, move one instance, read the figures | — | — | — | No | Yes |

Builders sign in to Keel Builder with their Studio account. Staff sign in to the business app with a work account of the project. [Roles and permissions](/keel/reference/roles/) lists the rest.

## Where to go next

- [Keel Builder's Processes page](/keel/builder/processes/): every tab and panel of a process.
- [The designer agent](/keel/builder/designer-agent/): drafting and changing processes in a draft.
- [Processes in the business app](/keel/business/processes/) and [An open process](/keel/business/open-process/): starting, finding and working instances.
- [Team queues](/keel/business/queues/) and [Supervisors](/keel/business/supervisors/): who works what.
- [Project settings](/keel/builder/settings/): the service keys another system uses to start instances and send messages and signals.
