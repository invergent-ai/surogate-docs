---
title: The Work page
sidebar:
  label: Work
---

**Work** is your home page in the business app: "your items and your teams' queues". Open it and you see what needs you, what you handed to others, what you did today, the queues you work in, and the agents at work. The page keeps itself up to date, so there's nothing to refresh.

On a desktop, four figures sit at the top: **Needs me**, **I delegated**, **Waiting in my queues** (the open items in the queues you belong to) and **Done today**. A count of zero reads **None**.

Below them, the page has three columns:

- on the left, the lists you can open: **Mine**, **Team queues** and **Agents at work**;
- in the middle, the list you picked, labelled with its sort order;
- on the right, the item you picked.

![The Work page with nothing in Needs me: the four figures, the lists on the left, "Nothing needs you" in the middle.](../../../../assets/screenshots/keel-business-work.png)

On a phone, the lists come first, and an item opens on its own screen with **Back**.

## Mine

| List | What it holds | Order |
|---|---|---|
| **Needs me** | Work you hold: steps assigned to you or that you claimed, items delegated to you, votes you owe, and agents' questions assigned to you. Below the items, [notices](#notices-in-needs-me). | Nearest deadline first |
| **Updates** | What changed on the cases you [follow](/keel/business/open-case/#follow-a-case). | Newest first |
| **I delegated** | Open items you handed to someone else, until they are done. | Nearest deadline first |
| **Done today** | What you did since midnight, in your time zone. | Most recent first |

**Done today** is only today. For everything you did, press **History**, beside the page's other buttons: see [Your history](#your-history).

Each list shows its count in the column. **Updates** shows how many are new, such as `8 new`. The **Work** row in the left rail carries a badge with the **Needs me** count: items and open notices together.

Unclaimed work in your queues stays out of **Needs me** until you take it. You'll find it in your [team queues](/keel/business/queues/), or you can press **Get next**.

### What a row shows

Each item tells you:

- its kind: **Your step**, **Delegated to you**, **Step**, **Your vote**, **Vote**, **Agent question** or **Escalation**;
- its case or process: number and title, and a red **Rejected** label when a step's rejecting outcome marked the case (see [Allowed outcomes](/keel/builder/steps/#allowed-outcomes)), or a task's rejecting outcome marked the process instance (see [the task panel](/keel/builder/processes/#the-panel)); the item's pane also says which step and outcome, as "Rejected: Approve ended with More info", with the time;
- what it needs: the step's name, an agent's question, or **A deadline was missed** for an escalation;
- why it is here, in a sentence, such as "Assigned to you", "Ana Marin handed it over", "Underwriting agent asks you", "Your vote is owed", or "Escalated to Underwriting". An agent that holds an item is named like a person, such as "Assigned to Document checker";
- its service level: **Past deadline**, with how long ago, such as **Past deadline · 2 h**; **Past goal**; **Due today**; the time left to its deadline, such as **3 d left**; or **On time** when it has no deadline. A finished item shows when it was done.

## An item

Pick an item to see it on the right. You get its kind and service level, what it needs, its case, and:

- **Why**: why it reached you;
- **Returned**, for an item an agent gave back: why, and when, such as "Document checker returned it: The payslip is unreadable." See [When an agent returns an item](/keel/business/agents/#when-an-agent-returns-an-item);
- **Since**, **Goal**, **Deadline**: when it opened, and its service level's times;
- **Done**, for a finished item.

![An agent's question picked in Done today: on the right, the question, who asked, its case, and Why, Since, Goal, Deadline and Done.](../../../../assets/screenshots/keel-business-work-done-item.png)

**Open case** opens the case. You work steps and votes in the case itself, where their form and the case's files are. See [An open case](/keel/business/open-case/).

A task of a [BPMN process](/keel/processes/#start-and-work-instances) shows **Open process** instead. It opens [the instance's page](/keel/business/open-process/), where the task's form is.

If you follow a link to an item that has left the list, the pane says so: "This item is no longer in this list. It may have been answered, returned or handed to someone else, or it is not yours."

### Open an item from an email

An email about an item links to the item itself, not to the start of Work. The link ends in the address of the item, so one click opens it. Work shows the list and the item's detail next to it, as on any other day. On a phone, the item opens alone, with **Back** above it to return to the list.

![Work opened from an email link to an item for you: Needs me with the item's row marked, and on the right the item's step, Why, Since and Received.](../../../../assets/screenshots/keel-business-work-email-link.png)

![The same link on a phone: the item opens alone, with Back above it, and its Why, Since and Received.](../../../../assets/screenshots/keel-business-work-email-link-phone.png)

- **An item for you.** The email goes to **Needs me**: the link ends in `/work?view=mine&item=` and the item's id. The item is picked in your list, and its row is marked.
- **An item in a queue.** The email goes to the queue's page: the link ends in `/work?view=queue%3A` and the queue's key, then `&item=` and the id. The item opens in the queue's **Unclaimed** tab, where you can claim it. When the email lists more items than it shows (it shows 50), its last line links to the queue.
- **When you are signed out**, Keel asks you to sign in and then takes you to the same item.
- **When the item has left the list**, because someone answered it, claimed it or handed it on, the pane says so: "This item is no longer in this list. It may have been answered, returned or handed to someone else, or it is not yours."

Five kinds of email carry such a link: an item reaches you, an item or an agent's question reaches a queue, and a goal or a deadline nears. The other emails link to a page of a case or of a process instead: a case you follow moved, someone mentioned you, a call to another system failed, and a date was set or moved. See [Your settings](/keel/business/settings/) for the emails you get.

### Start work

Taking an item and beginning to work on it are two moments. When you hold a step you have not begun, the pane shows **Start work**. Press it to mark that you began: Keel says **Work started.** and the pane shows **Started** with the time, and **Waited to start**, how long the item waited from its opening (**Since**) until you began. **Received**, above them, is the time the item came to you: you took it from its queue, or someone handed it to you. An item that was given to you when it opened has no **Received**. Once the step is done, the pane also shows **Worked for**, the time from your start to its end.

The same two spans are what the [Overview](/keel/business/overview/#figures) reports, as medians, as **Waited to start** and **Worked for**, and a supervisor reads them for each task of a process on its [figures](/keel/business/processes/#figures-supervisors). A step you hold but never mark as started is left out of those two figures. If you return the step to its queue or hand it to someone else, the start goes with you: the next holder has not begun. Your administrator can make taking an item from a queue start the work too, so that **Start work** has nothing left to mark there.

Only a step shows **Start work**: not a vote, an agent's question or an escalation, and not an item an agent holds.

### Hand an item to someone else

When you hold a step or an agent's question, the pane shows **Delegate**. If the item has a queue, it also shows **Return to queue**.

- **Return to queue** puts the item back in its queue, unclaimed, for someone else to take.
- **Delegate** opens the **Delegate** dialog: "Hand this item to someone on the staff or to an agent. It leaves your work and shows in I delegated until it is done." Pick a person under **People** or an agent under **Agents**, and press **Delegate**. Keel says **Handed to** and the name.

A person you delegate to sees the item in their **Needs me** as **Delegated to you**. An agent starts on it straight away, and if it can't finish, it returns the item to you. Not every item can go to an agent: see [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates), and, for a [BPMN process](/keel/processes/)'s tasks, [Agents in a process's queues](/keel/processes/#start-and-work-instances). You hand on a process's task the same way. You can't delegate a vote, because every member of its queue votes for themselves.

When you return or delegate an item, or a supervisor reassigns it, Keel drops any draft the [case agent](/keel/business/case-agent/) made of its form for you. The next holder starts with a blank form. There's one exception: when you're away and the item goes to your substitute, the draft goes with it. If it goes back to its queue instead, the draft is dropped.

### Reassign an item

Supervisors see **Reassign** on any open item except a vote, whoever holds it. It opens the **Reassign** dialog: "Give this item to someone on the staff or to an agent. Whoever holds it now no longer does." Pick a person under **People** or an agent under **Agents**, and press **Reassign**. Keel says **Given to** and the name.

The current holder isn't offered. If there's nobody else to offer, the dialog says "There is no one to hand it to." Taking an item away from an agent stops its work on it. You reassign a process's task the same way, to people and agents.

### Answer an agent's question

When an agent working a step needs a person, it raises a hand, and its question becomes an **Agent question**. You can answer it when it's assigned to you, or when it's waiting unclaimed in one of your queues. The item shows:

- who asks, such as "Underwriting agent asks you", and when it asked;
- the question;
- the case, and the step it paused: "*step* · paused until you answer";
- the agent's progress on that step: its plan, and when it was last active;
- the agent's **Evidence**: notes, and cards with a value and the file it came from (a card opens the case on that file);
- **Your answer**: one of the agent's choices, or a text box if it offered none;
- **Note for the agent and the case history**, which is optional.

Press **Send answer**. "Your answer goes back to the step. The note goes to the agent and is kept in the case history." The agent picks the step up again with your answer.

Agents working a task of a [BPMN process](/keel/processes/#calling-other-things) ask questions the same way, and you answer them here too. The item shows the process instead of a case: its number and name, such as **P-000001 · Loan review**, which open the instance's page; "*task* · paused until you answer"; and the agent's progress on the task. Evidence cards have no file to open, since a process keeps no files. The note field reads **Note for the agent and the process history**, and under **Send answer** it says: "Your answer goes back to the task. The note goes to the agent and is kept in the process history." The agent then resumes the task. A question from an agent that drafts a task for a person is answered the same way, by a person.

An agent never gives up waiting on its own. A question stays open until someone answers it. See [Working with agents](/keel/business/agents/).

## Your history

**History**, in the header of the Work page, opens **My history**: the work you closed and the votes you cast in the project, newest first, as a table of **Done** (when), **Work** (the case or process number, with its title and the step) and **Outcome**, such as **Approved** or **Done**. The number opens the case or the process. It holds the work you closed and the votes you cast, whichever day, a page at a time: **Show more** adds the next. Press **Back to work** to return.

The filters narrow it:

- **From** and **To**: the days the work was done, from the start of the first to the end of the last. Leave one empty to leave that end open.
- **All flows**, or one case type or process.
- **Outcome**: the outcome's name, such as `approved`, whatever its capitals. A row whose outcome reads differently from its name, such as **Loan granted** for `loan_granted`, shows the name under it.

With nothing in the period, the page says **Nothing in this period**; with **From** after **To**, **From is after To**. Each step you closed is a row of its own, and so is each vote you cast. Work closed before Keel recorded who did it is not in it, and neither is anything that is not a step, a vote or an agent's question you answered, such as starting a case. When a long history takes too long to read, Keel says "The figures took too long to read. Try a shorter period." Narrow **From** and **To**, above all with an **Outcome** or a flow.

## Notices in Needs me

When you have notices, **Needs me** lists them under **Notices**, below the items, newest first. A notice isn't work for you to do. It tells you something, and you close it. **Show more notices** loads more. Pick one to read it on the right. There are two kinds:

- **Mention**: "*Name* mentioned you in *document*". A colleague mentioned you in a comment in one of a case's documents. The notice names the case, the document and when, but never copies the comment, so press **Open the document** to read it. "It closes once you open the document, or when you dismiss it."
- **Absence**, for supervisors: "*Name* is away: *n* items stayed with them". A colleague went away and some of their items couldn't move on, because they have no queue to return to, or the substitute isn't allowed to do that step. The notice lists each item with its case and current holder, as many as fit, with "Showing *n* of *m* items." when there are more. See [Delegate while away](#delegate-while-away).

**Dismiss** closes a notice, and Keel says **Dismissed.** Closed notices are kept for 30 days and then deleted.

## Updates

**Updates** lists what changed on the cases you follow, newest first. Each update gives the case's number and title (which open the case), a sentence on what happened, such as who finished a step and how, and when. Your own changes never appear here.

![The Updates list: three changes on case MPA-000001, newest first, each with Unfollow.](../../../../assets/screenshots/keel-business-work-updates.png)

- An update you haven't seen is marked **New**, and the **Updates** row counts them: `8 new`, or `99+ new` when there are many.
- Updates count as seen once you've listed them all. When there are more than the list shows, **Show more updates** loads the rest, and **Mark all as seen** marks them all at once.
- **Unfollow** on an update stops following its case. The update then reads **Unfollowed**.
- With nothing to show, the list says **Nothing new on the cases you follow**: "You follow a case once you act on it, or with Follow on its page."

Updates are kept for 30 days and then deleted. Whether you also get an email when a case you follow moves is up to [Your settings](/keel/business/settings/).

## Delegate while away

Going on holiday? **Delegate while away**, in the page's header, hands your work to someone else while you're gone, and **Get next** gives you nothing until you're back. The dialog explains: "While you are away, your items and the new ones that reach you go to a colleague, or back to their queues. Get next gives you nothing until you end it."

Under **Your items go to**, pick one:

- **Return my items to the queue**: your items go back to their queues, unclaimed, for their members to take.
- A colleague, by name under **People**. You aren't offered, and neither are agents.

Under **Back on**, pick the day you're back, or leave it empty: "Leave it empty to end the absence by hand." If you set a day, the absence ends by itself at the start of that day, in your time zone.

![The Delegate while away dialog: Return my items to the queue, four colleagues under People, the Back on day, and Set absence.](../../../../assets/screenshots/keel-business-delegate-while-away.png)

Once you've chosen, the dialog previews what would happen, before anything moves. For example:

- "You hold 3 items:", then "1 goes to *Mihai Ionescu*" and "1 goes back to its queue".
- "1 stays with you:", with the list **Items that stay** under it. Each shows its case, its step and the reason: "it has no queue", or "*Mihai Ionescu* may not do this step". A long list shows the first hundred and then "and 140 more".
- Who will find what: your colleague finds their items in **Needs me**, along with any new items that reach you while you're away. Queue members find returned items in their queues. The project's other supervisors see what stays with you, in their **Needs me**.

Everything you hold moves, however it reached you, and so does each new item that arrives. Votes don't move, because every member of a vote's queue votes for themselves. Keel never gives an item to a colleague who is also away. It also won't give a colleague a step they aren't allowed to do, because the step needs someone other than you or an authority limit they don't have. That item goes back to its queue instead, or stays with you if it has no queue.

If some items would stay with you and no other supervisor could see them, the dialog says: "No other supervisor can see what stays. Choose someone who may take it, or ask a builder to name another supervisor." In that case **Set absence** isn't offered. If a colleague can't be your substitute, Keel says why, such as "The substitute is away too: choose someone else, or return the items to the queue."

Press **Set absence**. Keel confirms, for example **You are away. 2 items went to Mihai Ionescu.**

### While you are away

A box under the page's header shows how things stand:

- "You are away, back on 3 Nov.", or "You are away until 2 Nov, 22:00." when the absence was set to end at another hour, or "You are away until you end your absence."
- "New items go to *Mihai Ionescu*.", or "New items go back to their queues, or stay with you when they have none."
- "So far 2 items went to *Mihai Ionescu*." and what went back to queues or stayed.
- "*Name* set it." when a supervisor set your absence for you.
- "*Name* is no longer on the staff: new items go back to their queues, or stay with you when they have none." when your substitute left the project.

While you're away, **Get next** answers "You are away: end your absence to take work." You can't claim from a queue either. Mentions from colleagues still reach you.

To come back early, press **End absence** in the header. Keel checks first: "End your absence?" "New items reach you again. What went to *Mihai Ionescu* stays with them." Press **End absence**, and Keel says **Your absence has ended.** The same happens on its own when the day you set arrives. Your absence also ends if a supervisor removes you from the staff.

Supervisors can also set and end a colleague's absence from the [Team page](/keel/business/supervisors/#absences).

## Get next

**Get next**, in the page header, hands you your next piece of work, so you don't have to choose (unless you're [away](#delegate-while-away)):

1. If **Needs me** holds anything, it opens the first item there.
2. Otherwise, it takes the first unclaimed item from your team queues and opens it. It goes through your queues in priority order, and within each queue follows that queue's serving order. The item is yours from then on.

When nothing is waiting, it says **Nothing is waiting for you.** Two people pressing **Get next** at the same moment never get the same item.

**Get next case** on the [Cases page](/keel/business/cases/) does the same, then opens the item's case.

## Notification settings

**Notification settings**, in the page's header, opens [Your settings](/keel/business/settings/), where you choose which emails Keel sends you. On a phone, open the menu: **Your settings** is in the bar at the bottom.

## Team queues and agents at work

Below **Mine**, the left column lists:

- **Team queues**: each queue you belong to, with how many items are open in it, plus **All queues**. See [Team queues](/keel/business/queues/).
- **Agents at work**: each agent working on the project's cases and processes right now, on its own steps or tasks or on work items, with a count. With none, it says "No agent is at work." See [Working with agents](/keel/business/agents/#agents-at-work).

Pick a queue and the middle and right of the page fill with its figures, its members and its items:

![The Intake queue on the Work page: its figures, its members, the Unclaimed tab and one step with Claim.](../../../../assets/screenshots/keel-business-work-queue.png)

**All queues** lists every queue of the project, with your own marked **Yours**:

![All queues: Committee, Underwriting and Intake, each with Waiting, Unclaimed, Agent questions, Past deadline and Done today.](../../../../assets/screenshots/keel-business-work-all-queues.png)
