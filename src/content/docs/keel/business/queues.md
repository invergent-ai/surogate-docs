---
title: Team queues
---

A **queue** is a team's shared list of work, such as an Underwriting queue that any underwriter can pick from. Steps, votes, agents' questions and escalations can go to a queue instead of to one person. Members claim the work themselves, or get it with **Get next**. Builders define each queue and its serving order, and supervisors decide who works it. Members can be people or agents.

Open a queue from the left column of the **Work** page. Under **Team queues** you see each queue you belong to, with how many items are open in it. **All queues** lists every queue in the project.

## A queue

The queue's page shows:

- Its name and its **serving order** in words, such as "Get next serves past-deadline work first, then agents' questions, then the nearest deadline."
- Its figures: **Waiting** (its open items, claimed or not), **Agent questions**, **Past deadline**, **Oldest** (how long the oldest item has waited) and **Done today**. When votes run in the queue, **Votes** counts them too. A vote is each member's own work and never waits in the queue.
- **New documents, 24 hours** and **New documents, 7 days**: how many documents the cases waiting in the queue gained in the last 24 hours and the last 7 days, counted from now, not from midnight. Under the figures, **Show the new documents** lists them, newest first, each with its name, its case (a link), who added it and when. **Hide the new documents** closes the list. A list longer than 200 says "The newest 200 of …", and the figures count them all.
- Its members, people and agents, each with how many of its open items they hold, such as `Ana Marin · 3 open`. You appear as **You**. A member who is [away](/keel/business/work/#delegate-while-away) shows muted, with a note on what became of their items, such as `Ana Marin · out, back on 3 Nov · 2 items went back to their queues`.
- Its views, as tabs with their counts.

| Tab | What it lists | Order |
|---|---|---|
| **Unclaimed** | Open items no one holds. | The order Get next serves them |
| **Claimed** | Open items someone holds. | The queue's serving order |
| **Agent questions** | Agents' raised hands, held or not. | The queue's serving order |
| **Done today** | Items closed since midnight. | The latest first |

Each row shows the item's **Kind**, its **Case or process**, what is **Needed and why**, how long it **Waited**, and its **Service level**. Under the table, a line such as `7 of 13 unclaimed, in the order Get next serves them` tells you how many are showing, and **Show more** lists more. Pick a row's case or process to see the item on the right, as in [Needs me](/keel/business/work/#an-item).

![The Intake queue: "Get next serves the oldest work first.", its figures, two members, the Unclaimed tab with one step, and Claim.](../../../../assets/screenshots/keel-business-work-queue.png)

## Taking work from a queue

The button at the end of a row depends on the item:

- **Claim**, on an open step no one holds, in one of your queues. Keel confirms **Claimed. It is in Needs me.** If someone beat you to it, it says **Someone took it first.**
- **Answer**, on an agent's question you may answer. The question opens on the right, and you answer it as in [Needs me](/keel/business/work/#answer-an-agents-question).
- **Open case**, or **Open process** for a process's task, on an escalation. An escalation tells you a deadline was missed. The step stays with whoever is working it, and the escalation closes when the step or stage it is about moves on.

Only members of a queue can claim its items, and a member who is away cannot claim, so the others pick up the work. A vote is never claimed: every member votes from the case.

An agent that is a member takes the queue's waiting items on its own, in the queue's serving order. See [Agents in queues and as delegates](/keel/business/agents/#agents-in-queues-and-as-delegates).

**Get next** takes the first unclaimed item for you, without opening the queue. See [Get next](/keel/business/work/#get-next).

## All queues

**All queues** lists every queue in the project, in the order Keel serves them, with how many items are **Waiting**, **Unclaimed**, **Agent questions**, **Past deadline** and **Done today**. Your queues are marked **Yours**. Pick one to open it.

![All queues: three queues of the project, Intake marked Yours.](../../../../assets/screenshots/keel-business-work-all-queues.png)

## Queue settings

Supervisors see **Queue settings** in a queue's header. It shows the queue's members, which you can add and remove, along with the serving order and priority that the builders set. **Done** closes it. The **Queues** tab of the Team page has the same settings for every queue. See [Queues and members](/keel/business/supervisors/#queues-and-members).

![The Team page's Queues tab: the load of each queue, then each queue's serving order, priority and members, with Add a member.](../../../../assets/screenshots/keel-business-team-queues.png)

## New documents

A document counts as new in two ways. A **file** counts when a step puts it in one of the case's file fields (an upload, an agent's file, a file a rule copies), the day the step is completed; the same file in two fields counts once, and a file that was already there does not count again. A **DMS document** counts when a person links it to the case from the case's page in Keel. A document linked inside the document system itself, from its own screens or by its rules, is not counted here, because Keel is not told. A DMS document is listed as "Document from the DMS": its title stays in the document system, which decides who may read it. A document you unlink stops counting, and one you link again counts again. A file counts on the day a step added it, even if it is removed later.

The figures cover the cases that wait in the queue now, so a case that left the queue, or closed, stops counting. They hide what you may not see: a case type that your portal hides stays out of the count unless you hold a step of it. Anyone on the staff can read any queue's figures.
