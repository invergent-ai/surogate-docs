---
title: The Team page and supervisors
sidebar:
  label: Team page (supervisors)
---

As a supervisor, you run the people side of a project. You do most of it on the **Team** page: "Who works this project: its staff, its queues and its agents." From it, you invite and remove staff, put people and agents in queues, turn agents off and on, and set authority limits. You can also reassign work items, move cases by hand, and check how the project is doing on the [Overview](/keel/business/overview/).

The project's owners appoint the first supervisors in Keel Builder (see [Supervisors](/keel/builder/queues/#supervisors)). Staff who aren't supervisors have no **Team** row in the left rail, and a link to the page shows "Only the project's supervisors see the team."

## Staff

The **Staff** tab lists everyone on the project's staff: each person's **Name** (marked **Supervisor** if they are one), the **Queues** they work, and their **Authority limits**, or **None**.

![The Staff tab of the Team page: five people with their queues and authority limits, Set absence, Limits and Remove on each row, and Add from the organisation above the list.](../../../../assets/screenshots/keel-business-team-staff.png)

### Add someone

There are two ways to bring someone onto the staff:

- **Add from the organisation**, for someone who already has a work account in the project's organisation. Search by name and pick them. People already on the staff show dimmed. Keel confirms with *name* **is on the staff.**

  ![Add from the organisation open: a Type a name field and "Type at least two letters of a name."](../../../../assets/screenshots/keel-business-add-from-organisation.png)

- **Invite staff**, in the page header, for anyone, by email. "Add a person to this project's staff by their work email." Enter the **Email** and **Name**, then press **Invite**.

  ![The Invite staff dialog: Email and Name filled in, with Cancel and Invite.](../../../../assets/screenshots/keel-business-invite-staff.png)

Keel then tells you how the person signs in, and gives you a link to send them, if there is one. Where Keel sends email, it emails the link to the person itself and tells you so, for example **Keel emailed *name* a link to set their password. If it does not reach them, send them this one.** The link is still shown for you to copy. The answer is one of these:

- **Send *name* this link to set their password.** A new password account gets a set-password link. "It works once, until" the time shown.
- ***Name* signs in with** Google, GitHub or a password, **using** their email, with a sign-in link, when the project signs in that way.
- ***Name* is already on the staff.**
- ***Name* can sign in with the account they have.**, with a sign-in link. It adds: "If they have never set a password, their home organisation must invite them again to send a set-password link."

Press **Copy** to copy the link, then **Done**. The dialog shows the link only this once, so copy it before you close.

An invitation can be refused; see [Queues and supervisors](/keel/builder/queues/#invite-someone-new) for the messages.

### Absences

People who'll be away usually hand their work on themselves, from the [Work page](/keel/business/work/#delegate-while-away). When someone is off sick and can't, you can do it for them, from their row on the **Staff** tab:

- **Set absence** on a row opens **Set an absence for** the person's name: "While *name* is away, their items and the new ones that reach them go to a colleague, or back to their queues." Pick **Return their items to the queue** or a colleague under **People**. You're offered as a colleague; the absent person isn't. Pick a day under **Back on**, or leave it empty. Before you press **Set absence**, the dialog previews what would move and what would stay, just as it does when people set their own. Keel then confirms, for example **Mihai Ionescu is away. 1 item went back to its queue.**

  ![The Set an absence for Laura Constantin dialog: Return their items to the queue, four colleagues under People, and Back on.](../../../../assets/screenshots/keel-business-set-absence.png)

- Under **Kind of absence** you say why: **Leave** (the start), **Medical**, **Suspension**, **Secondment** or **Transfer**. It changes nothing about where the items go, and shows on the row, such as `Medical · out until they end it`. Colleagues see only that a person is away and until when, never why. A person never sets a kind other than leave for themselves: that is for a supervisor or the HR import.
- **A medical absence shuts the person out of the business app.** "A medical absence also shuts *name* out of this app until it ends." They open it and read "Your access is suspended" with the day they are back, such as "Your access is suspended while you are on medical leave, until 02 Jan 2027 22:00 UTC." They cannot end it themselves: another supervisor presses **End absence**, or it ends by itself on the day, and their access returns at once. This closes the door of this app only: the person's account at your identity provider is suspended and re-enabled there. A supervisor can be shut out too, so keep another supervisor on the project.
- **Absences from the HR system.** A job with the project's service key can set and end absences for any person on the staff, with their kind, so leave and sick leave come from the HR system and the directory without anyone typing them. An absence a key set says "A service key set it."
- A person who's away has a line beneath their name, such as `Out, back on 3 Nov · 2 items went to you`, or `Out until they end it`. Their row offers **End absence** instead. Keel asks "End *name*'s absence?" and explains "New items reach them again. What went to you stays with you." Then it confirms: "*Name*'s absence has ended."

Some items can't move: they have no queue to return to, or the substitute isn't allowed to do that step. Those stay with the absent person. Every other supervisor of the project then gets a notice in **Needs me**, "*Name* is away: *n* items stayed with them", listing the items, so one of you can [reassign](/keel/business/work/#reassign-an-item) them. If items would stay and the project has no other supervisor to see them, Keel refuses the absence: "Some items cannot return to a queue and the project has no other supervisor to see them: choose a substitute, or ask a builder to name a supervisor."

### Remove someone

Press **Remove** on their row. Keel asks **Remove *name* from the staff?**: "They leave the project's queues and lose their authority limits." If they were away, their absence ends.

You can't remove a supervisor: their row has no **Remove**, and under the list the tab says "The project's builders appoint and demote supervisors." Ask an owner to demote them first.

## Queues and members

The **Queues** tab lists the project's queues in the order Keel serves them. Above them, **Load by queue** charts how many items wait in each queue, fullest first, so you can spot where help is needed. A queue with items past their deadline says how many are late, such as `3, 1 late`. Under the bars: "Get next serves the queue with the lowest priority number first."

Each queue shows its name, its serving order in words (such as "Get next serves votes first, then the nearest deadline."), its priority (such as `Priority 10`) and who works it. "Serving order and priority are set by the project's builders."

![The Queues tab: Load by queue, then the Committee and Underwriting queues with their serving order, priority, members and Add a member.](../../../../assets/screenshots/keel-business-team-queues.png)

- Each member shows by name, with a mark for a person or an agent. Press × beside a member to take them out of the queue.
- To add someone, pick them from **Add a member**: staff are under **People**, agents under **Agents**. Agents a supervisor turned off aren't offered, and neither are the project's helpers. When everyone is already a member, it says "Everyone on the staff works this queue."

An agent you add to a queue starts taking its waiting items straight away, in the queue's serving order, and picks up new ones as they arrive. See [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates).

A queue with no members says "No one works this queue yet." Its work waits there until someone joins.

### A queue that follows a unit

When Keel holds the organisation chart of your DMS, each queue has **Follows a unit** on this tab, with **None** and every unit of the chart by name (two units of one name show with the name of the unit above them). Pick a unit and the queue's members become the staff of that unit and of the units under it, as the chart is next read: Keel reads it every few minutes, five unless your installation says otherwise. They stay in step as the chart changes: someone who moves to another unit leaves the queue, and someone new in the unit, or newly added to the staff, joins it at a later reading.

- Keel adds only people who are on the staff, and never makes anyone staff. Add them under [Staff](#add-someone) first.
- The chart takes out only the members it put in. Someone you added by hand stays, and so do the others you had before you picked the unit.
- A member the chart put in and you took out by hand comes back at the next reading. To stop that, pick **None**: the members the chart put in go, and the others stay.
- A queue whose unit has left the chart keeps its members, and says `<the unit's key> (no longer in the chart)` until you pick another unit or **None**.
- **Follows a unit** is on the Team page only. The **Queue settings** of the Work page lists the members but has no such control, and a member the chart put in that you take out there comes back too.

When Keel holds no organisation chart for the project, **Follows a unit** does not show.

You can also manage a queue's members from the Work page: **Queue settings** on a team queue opens the same list for that queue.

With no queues, the tab says **This project has no queues yet**: "The project's builders define its queues."

## Agents

The **Agents** tab lists the agents the project's case types and [processes](/keel/processes/) use. Each shows whether it **Works its steps**, and its **Authority limits**.

![The Agents tab: three agents, each with its Works its steps switch on, its authority limits and Limits.](../../../../assets/screenshots/keel-business-team-agents.png)

If an agent misbehaves, or you just want people on its work for a while, turn it off:

- Turning the switch off asks **Turn off *agent*?**: "People work each of its steps that opens from now on." Its new steps go to people in the queue that gets its questions, and steps it's already working carry on. Process tasks work the same way: each one that starts from then on goes to people in the queue named for the agent's questions, and a task the agent drafts for a person becomes the person's to work alone. The agent is no longer offered as a queue member, a delegate or a Reassign target. The row then reads **Off since** the date, with who turned it off.
- Turning it back on takes effect at once.

With no agents, the tab says **No case type or process of this project uses an agent**.

## Authority limits

An authority limit is the most a person or an agent may approve in a **scope**, such as `lending`. A step or process task with an authority check refuses anyone whose limit in its scope is lower than the amount, and anyone with no limit there at all.

To set limits, press **Limits** on a person's row on the **Staff** tab, or on an agent's row on the **Agents** tab. The dialog, **Authority limits of *name***, says "The most *name* may approve in each scope. A change applies at once."

![The Authority limits of Laura Constantin dialog: one limit held, Underwriting · 1,000,000, with Clear, and Set a limit with Scope and Amount.](../../../../assets/screenshots/keel-business-authority-limits.png)

- Each limit the person holds is listed with **Clear**. Keel checks before clearing: "*Name* may then approve nothing in *scope*."
- Under **Set a limit**, pick the **Scope**, type the **Amount** and press **Set limit**. The scopes on offer are the ones the project's published case types check, and each says which step checks it, such as "Checked by Approve the loan in Loan request". An amount is zero or more, with at most six decimal places.

A limit in a scope that no published case type checks any more says "No published case type checks it now." If no case type checks any scope yet, the dialog says "No published case type checks an authority limit yet."

## Reassign an item

You can give any open work item except a vote to someone on the staff or to an agent, whoever holds it now. Open the item on the Work page and press **Reassign**. See [Reassign an item](/keel/business/work/#reassign-an-item).

## Move a case by hand

When a case is stuck, or went somewhere it shouldn't have, you can move it to any stage, or to a step of a stage. You give a reason, and Keel keeps it.

1. Open the case and press **More actions**, then **Move by hand…**.
2. Under **Move to**, pick where the case goes: **From the start of** a stage, or one of the stage's steps, votes or waits.
3. Type the **Reason**. It is required: "Say why the case moves."
4. Press **Move case**.

"The case leaves its open steps and goes where you pick. The move and your reason are kept in its history." Keel confirms with **Moved to** and the place you picked.

**Move by hand…** is offered on open cases only. Steps on a parallel path aren't offered, because a case moved onto one would wait at the join for paths no move opens. If a move would leave the case with nothing to do, Keel refuses it and tells you why.

## Retry a process's incident and cancel a process

Sometimes a [BPMN process](/keel/processes/)'s instance needs a supervisor: an agent failed a task for good, a call to a system failed for good, or a timer couldn't fire. You'll find these instances on the **Processes** page, under its **Needs a supervisor** tab. The instance's own page shows the problem first, under **Needs a supervisor**.

- **Retry** starts the task again. If the failed call may have reached its system, Keel checks first: "Its call may have reached *system* before it failed. A retry calls *system* again." Check the system, then press **Retry**.
- **More actions** on a running instance has **Cancel the process…**, plus **Move to version 3…** when the process has a newer version than the one the instance runs. **Move to version 3…** checks whether the instance can carry over to the new version and, if it can, moves it: see [Move to the current version](/keel/business/open-process/#move-to-the-current-version). **Cancel the process…** asks for a **Reason**, which Keel keeps in the instance's history, and withdraws everything still open in the process. It's the way out when a timer couldn't fire.

See [An open process](/keel/business/open-process/).

## History

The **History** tab shows what the project's people and agents did: the work they closed and the votes they cast, newest first, a page at a time, with each one's outcome and who did it. It starts with everyone's; open the list that reads **Everyone** and pick a person or an agent to see theirs alone. **From**, **To**, **All flows** and **Outcome** narrow it as they do on the Work page's [**My history**](/keel/business/work/#your-history). An item several people voted on has a row for each of them.

**Export** offers a **CSV file** and an **Excel file** of what the tab shows with its filters, up to 50,000 rows, named `history-` and the day. The file has one row for each entry: when it was done, who did it and whether that was a person or an agent, whether it is a step, a vote or a raised hand, the number, the case type or process, its version and title, the step, the outcome, the queue, when the work was received and begun, and the service level. Times in the file are in UTC, not in your time zone. A history of more than 50,000 rows is refused with "The export holds more than 50,000 rows; narrow the filters." and nothing is saved. Keel records each case or process in the file as exported by you.

## Clearance

Each person on the staff has a **clearance**: their level of access to classified information, 0 (none) to 9. On the **Staff** tab, a row shows **Clearance N** when it is above 0, and **Clearance…** opens a dialog: set the **Level** and, if you like, a **Note** saying why. Every change is kept, with who made it, in the **Clearance changes** list under the table, newest first. If you lower someone's clearance, they leave the special panels of open cases that asked for more. A person who leaves the staff loses their clearance, and the list says so.

A case type can give each of its cases a **special panel**: Keel draws a few people with the clearance the case type asks for, who are present and not already on another special panel of an open case, and makes a queue of them for the case. Nobody is put in such a queue by hand. The case is seen by them alone, supervisors included, when the case type's Access setting takes the supervisors out. The queue is listed only to its members. When the case closes, its panel's people are free for the next case. See [Allocation](/keel/builder/case-type-settings/#allocation).

## Personal data

The fields a case type marks as [personal data](/keel/builder/data/#personal-data) are read by everyone on the staff until you withhold the right. On the **Staff** tab, each row has a **May read personal data** switch. Turn it off for a person, and from their next request they read `•••` for each such value: in the case and its data, in its history, in an export, in the cases list and in the titles and summaries of the lists and the Work page, and a search does not match them. Turn it on to give the right back. Each change is kept in the [Audit](/keel/business/audit/) with who made it. A service key has the same right, which an owner sets when creating the key.

![The Staff tab with a May read personal data switch on each row: on for Elena, Ioana and Mihai, off for Andrei Ionescu.](../../../../assets/screenshots/keel-business-team-personal-data.png)

**Anonymize…** is in the **More actions** menu of the case page of a closed case, for supervisors. It asks "Anonymize this case?" and tells you the values of its personal data fields are replaced for good.

![The confirmation: Anonymize this case? The values of its personal data fields are replaced for good. This cannot be undone. Cancel and Anonymize.](../../../../assets/screenshots/keel-business-case-anonymize.png)
 Afterwards the case shows **Anonymized** beside its title, every reader, supervisors included, reads `•••` for those values, and nobody can read them again.

![A closed case after it was anonymized: the title reads Loan for •••, the Applicant reads •••, and an Anonymized tag sits in the header.](../../../../assets/screenshots/keel-business-case-anonymized.png)
 Keel keeps who did it and when in the Audit. It refuses a case that is open, one a failed step closed (you may still reopen it), one already anonymized, and one that still has calls to send or that a process still waits on: try again in a few minutes. A case type can also anonymize its closed cases by itself after some days, see [Personal data retention](/keel/builder/case-type-settings/#personal-data-retention).

## Planning

The **Planning** tab of the Team page holds each panel's **duty plan** for a year: for each ISO week, the member **On duty** and the one **In reserve**. Pick the **Panel** and the **Year**; the grid shows every week of the year, with its Monday, and two lists of the staff for each week, **Nobody** for an empty one. Edit the weeks, add a **Note** if you like, and press **Save plan**: "Plan saved as version N". Each save is a new version; the latest is the one in force.

**Import CSV** takes lines of `week,duty,reserve` (a header line and an empty reserve are fine; a file saved with semicolons reads too) with the people's ids, which the dialog lists beside the staff. A line Keel cannot read is named by its number and nothing is saved. **Versions** lists the earlier saves: open one to read it, and **Back to the current plan** returns.

When a case has a procedural incident (a recusal, an abstention, an incompatibility), a step of its case type asks Keel to fill its panel from the plan: the member on duty the week of the pronouncing, else the one in reserve, else those of the weeks after. Keel passes over the member the incident is about, anyone who recused or abstained earlier in the case, who is away, who took part in the case's earlier panel, who ruled on another case of the same procedure, or who left the panel. If people are named in those weeks but none can sign, the case goes to another panel, drawn by chance. The case page lists its **Procedural incidents** with who was chosen and who was passed over and why.

## Allocation

When a case type hands its cases to panels by chance (see [Allocation](/keel/builder/case-type-settings/#allocation)), the **Allocation** page, after **Overview** in the left rail, shows how it went. It has three tabs.

**Distribution** counts the cases each panel took over a period. The period starts as this month so far; change **From** and **To** to read another. A line above the table says how many cases there were, how many were drawn and how many were sent to a panel by a rule (the procedure's). For each panel the table shows its **Present members** now, its **Cases**, how many were **Drawn** and how many **Sent by a rule**, what the draws would have given it by the people present (**Expected of the draws**), the **Difference**, and the **Cases for each present member**. **Export** offers a **CSV file** and an **Excel file** of the same table.

**Journal** lists each allocation, newest first: when, the case, the panel, the rule in words, whether the record **Reproduces** its answer, and **Replaced** for one a later allocation replaced. Pick a panel to see only its cases; **Load more** shows older ones. Open a row to see every panel the draw saw: its present members, its cases this month and quarter, why it was left out ("The panel was dissolved", "No one present", "The procedure had it before") and its chance, with the seed and the allowed differences.

**Panels** lists the panels that were dissolved, with the decision case, who dissolved them and the cases still to move. **Dissolve a panel** asks for the panel and for the decision: paste the address or the id of the case that holds the decision and its document. A panel can be dissolved once a case of the type the case type names for it, naming that panel and holding a document, exists; one case decides one panel. Every open case of the panel then goes to another panel, drawn by chance, with the work still waiting in its queue; work a person already holds stays with them. Closed cases stay with the panel that solved them. If there are many, Keel moves them in groups: press **Continue** until none is left. Dissolving a panel cannot be undone.

Who is in a queue also leaves a trail now: every time someone is put in or taken out, by a supervisor, by a staff member's removal, by a portal or by the organisation, Keel keeps who did it and when.

## What else supervisors see

- The [Planning](#planning) tab of the Team page, and the [Allocation](#allocation) page, after **Overview**, when a case type allocates cases to panels.
- The [Overview](/keel/business/overview/), after **Team** in the left rail: figures, what needs attention, case types and where cases wait. Its **Open the agents** link opens the **Agents** tab described above.
- The [Audit](/keel/business/audit/) page, under **Supervise**: what was done in the project, by whom and when, with filters and an export.
- **Queue settings** on each team queue on the Work page.
- **Reassign** on open work items, except votes.
- **Open Keel Builder**, in the bar at the bottom of the left rail, which opens the project in Keel Builder. To use it, you need a Surogate account that's a member of the project.
- Everything staff see. Supervisors work cases like anyone else.

## What staff who are not supervisors see

Staff see the **Work**, **Cases** and **Processes** pages. They start cases and processes, work the steps given to them or their queues, answer agents' questions, delegate and return their items, message agents and watch sessions. They don't see the Team page, the Overview, **Queue settings**, **Reassign**, **Move by hand…** or **Open Keel Builder**. On a process, they don't see **Retry**, **Move to version…**, **Cancel the process…** or the **Needs a supervisor** card.
